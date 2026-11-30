import EmberPlugin from "eslint-plugin-ember";

const rule = EmberPlugin.rules["template-no-redundant-fn"];

// `(fn (mut this.x))` is not redundant: `fn` turns the `mut` cell into a
// callable, so dropping it breaks the template.
function isMutCell(node) {
  return (
    node?.type === "GlimmerSubExpression" &&
    node.path?.type === "GlimmerPathExpression" &&
    node.path.original === "mut"
  );
}

export default {
  meta: rule.meta,

  create(context) {
    // The context is frozen, so shadow `report` instead of overriding it.
    const wrappedContext = Object.create(context, {
      report: {
        value(descriptor) {
          if (!isMutCell(descriptor.node?.params?.[0])) {
            context.report(descriptor);
          }
        },
      },
    });

    return rule.create(wrappedContext);
  },
};
