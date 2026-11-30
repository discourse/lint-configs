import { fixImport } from "./utils/fix-import.mjs";

const TRUTH_HELPERS = new Map([
  ["and", "and"],
  ["eq", "eq"],
  ["gt", "gt"],
  ["gte", "gte"],
  ["lt", "lt"],
  ["lte", "lte"],
  ["not", "not"],
  ["notEq", "neq"],
  ["or", "or"],
]);

// Imported name → built-in template keyword, per import source.
const KEYWORDS_BY_SOURCE = new Map([
  [
    "@ember/helper",
    new Map([
      ["array", "array"],
      ["element", "element"],
      ["fn", "fn"],
      ["hash", "hash"],
    ]),
  ],
  ["@ember/modifier", new Map([["on", "on"]])],
  ["discourse/truth-helpers", TRUTH_HELPERS],
  ["truth-helpers", TRUTH_HELPERS],
]);

// Keywords only resolve in templates, and template linting only accepts them
// when invoked (e.g. not as a value in `(modifier on "click" …)`).
function isKeywordInvocation(reference) {
  const path = reference.identifier.parent;
  return (
    reference.identifier.type === "VarHead" &&
    path?.type === "GlimmerPathExpression" &&
    path.parent?.path === path
  );
}

export default {
  meta: {
    type: "suggestion",
    docs: {
      description:
        "Use Ember's built-in template keywords instead of importing helpers and modifiers",
    },
    fixable: "code",
    schema: [], // no options
    messages: {
      useKeyword:
        "Use the built-in `{{keyword}}` template keyword instead of importing `{{name}}`.",
    },
  },

  create(context) {
    const { sourceCode } = context;

    return {
      ImportDeclaration(node) {
        const keywords = KEYWORDS_BY_SOURCE.get(node.source.value);
        if (!keywords || node.importKind === "type") {
          return;
        }

        const removable = node.specifiers
          .filter(
            (s) =>
              s.type === "ImportSpecifier" &&
              s.importKind !== "type" &&
              keywords.has(s.imported.name)
          )
          .map((specifier) => ({
            specifier,
            keyword: keywords.get(specifier.imported.name),
            references:
              sourceCode.getDeclaredVariables(specifier)[0].references,
          }))
          .filter(({ references }) => references.every(isKeywordInvocation));

        function fixDeclaration(fixer) {
          if (removable.length === node.specifiers.length) {
            const [start, end] = node.range;
            const newline = sourceCode.text[end] === "\n" ? 1 : 0;
            return fixer.removeRange([start, end + newline]);
          }

          return fixImport(fixer, node, {
            namedImportsToRemove: removable.map(
              ({ specifier }) => specifier.imported.name
            ),
          });
        }

        function fix(fixer) {
          const fixes = [fixDeclaration(fixer)];

          for (const { specifier, keyword, references } of removable) {
            if (specifier.local.name !== keyword) {
              for (const ref of references) {
                fixes.push(fixer.replaceText(ref.identifier, keyword));
              }
            }
          }

          return fixes;
        }

        for (const { specifier, keyword } of removable) {
          context.report({
            node: specifier,
            messageId: "useKeyword",
            data: { keyword, name: specifier.local.name },
            fix,
          });
        }
      },
    };
  },
};
