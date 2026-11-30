import BabelParser from "@babel/eslint-parser";
import js from "@eslint/js";
import EmberParser from "ember-eslint-parser";
import DecoratorPosition from "eslint-plugin-decorator-position";
import EmberPlugin from "eslint-plugin-ember";
import EmberRecommended from "eslint-plugin-ember/configs/recommended";
import EmberTemplateLintMigration from "eslint-plugin-ember/configs/template-lint-migration";
import QUnitPlugin from "eslint-plugin-qunit";
import QUnitRecommended from "eslint-plugin-qunit/configs/recommended";
import SimpleImportSort from "eslint-plugin-simple-import-sort";
import TSDoc from "eslint-plugin-tsdoc";
import globals from "globals";
import tseslint from "typescript-eslint";
import capitalComponents from "./eslint-rules/capital-components.mjs";
import deprecatedImports from "./eslint-rules/deprecated-imports.mjs";
import deprecatedLookups from "./eslint-rules/deprecated-lookups.mjs";
import deprecatedPluginApis from "./eslint-rules/deprecated-plugin-apis.mjs";
import discourseCommonImports from "./eslint-rules/discourse-common-imports.mjs";
import emberKeywords from "./eslint-rules/ember-keywords.mjs";
import i18nImport from "./eslint-rules/i18n-import-location.mjs";
import i18nT from "./eslint-rules/i18n-t.mjs";
import keepArraySorted from "./eslint-rules/keep-array-sorted.mjs";
import lineAfterImports from "./eslint-rules/line-after-imports.mjs";
import lineBeforeDefaultExport from "./eslint-rules/line-before-default-export.mjs";
import linesBetweenClassMembers from "./eslint-rules/lines-between-class-members.mjs";
import migrateTrackedBuiltInsToEmberCollections from "./eslint-rules/migrate-tracked-built-ins-to-ember-collections.mjs";
import movedPackagesImportPaths from "./eslint-rules/moved-packages-import-paths.mjs";
import noAccidentalTrackedDecorator from "./eslint-rules/no-accidental-tracked-decorator.mjs";
import noAtClass from "./eslint-rules/no-at-class.mjs";
import noBannerComments from "./eslint-rules/no-banner-comments.mjs";
import noComputedMacros from "./eslint-rules/no-computed-macros.mjs";
import noCurlyComponents from "./eslint-rules/no-curly-components.mjs";
import noDiscourseComputed from "./eslint-rules/no-discourse-computed.mjs";
import noDuplicateImports from "./eslint-rules/no-duplicate-imports.mjs";
import noOnclick from "./eslint-rules/no-onclick.mjs";
import noRedundantDestroyedCheck from "./eslint-rules/no-redundant-destroyed-check.mjs";
import noRouteTemplate from "./eslint-rules/no-route-template.mjs";
import noSimpleQuerySelector from "./eslint-rules/no-simple-query-selector.mjs";
import noTestContextSet from "./eslint-rules/no-test-context-set.mjs";
import noTrackedStateClass from "./eslint-rules/no-tracked-state-class.mjs";
import noUnnecessaryTracked from "./eslint-rules/no-unnecessary-tracked.mjs";
import noUnusedServices from "./eslint-rules/no-unused-services.mjs";
import pluginApiNoVersion from "./eslint-rules/plugin-api-no-version.mjs";
import pluginOutletLazyHash from "./eslint-rules/plugin-outlet-lazy-hash.mjs";
import relativeImportExtensions from "./eslint-rules/relative-import-extensions.mjs";
import renderGlimmerNoInlineComponent from "./eslint-rules/render-glimmer-no-inline-component.mjs";
import serviceInjectImport from "./eslint-rules/service-inject-import.mjs";
import sortClassMembers from "./eslint-rules/sort-class-members.mjs";
import templateAttributeGrouping from "./eslint-rules/template-attribute-grouping.mjs";
import templateNoRedundantFn from "./eslint-rules/template-no-redundant-fn.mjs";
import templateTagNoSelfThis from "./eslint-rules/template-tag-no-self-this.mjs";
import testFilenameSuffix from "./eslint-rules/test-filename-suffix.mjs";
import themeImports from "./eslint-rules/theme-imports.mjs";
import truthHelpersImports from "./eslint-rules/truth-helpers-imports.mjs";
import uiKitImports from "./eslint-rules/ui-kit-imports.mjs";

let decoratorsPluginPath = import.meta
  .resolve("@babel/plugin-proposal-decorators")
  .replace(/^file:\/\//, "");

// Copied from "ember-template-imports/lib/utils"
const TEMPLATE_TAG_PLACEHOLDER = "__GLIMMER_TEMPLATE";

// The Ember version of Discourse core
const EMBER_VERSION = "7.3.0";

const unusedExpressionOptions = {
  allowShortCircuit: true,
  allowTernary: true,
  allowTaggedTemplates: true,
};

export default [
  js.configs.recommended,
  QUnitRecommended,
  ...EmberRecommended,
  ...EmberTemplateLintMigration,
  {
    ignores: ["assets/vendor/**/*", "public/**/*"],
  },
  {
    // Scope the Babel parser to non-template JS so it doesn't clobber the
    // ember-eslint-parser that the upstream `base` config sets up for
    // .gjs/.gts files. The parserOptions live in the main block below so
    // they also flow through to ember-eslint-parser, which delegates the JS
    // portion of gjs/gts to @babel/eslint-parser internally.
    files: ["**/*.{js,mjs,cjs}"],
    languageOptions: {
      parser: BabelParser,
    },
  },
  {
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      parserOptions: {
        emberSourceVersion: EMBER_VERSION,
        useBabel: true,
        requireConfigFile: false,
        babelOptions: {
          configFile: false,
          plugins: [[decoratorsPluginPath, { version: "legacy" }]],
        },
      },
      globals: {
        ...globals.browser,
        ...globals.node,
        _: "off",
        $: "readonly", // covered by ember/no-global-jquery
        acceptance: "off",
        asyncRender: "off",
        Blob: "readonly",
        bootbox: "off",
        click: "off",
        count: "off",
        currentPath: "off",
        currentRouteName: "off",
        currentURL: "off",
        currentUser: "off",
        define: "readonly",
        Discourse: "off",
        Ember: "off",
        exists: "off",
        File: "readonly",
        fillIn: "off",
        find: "off",
        getSettledState: "off",
        globalThis: "readonly",
        hasModule: "off",
        invisible: "off",
        jQuery: "readonly", // covered by ember/no-global-jquery
        keyboardHelper: "off",
        keyEvent: "off",
        moduleFor: "off",
        moment: "readonly",
        pauseTest: "off",
        Pretender: "off",
        Promise: "readonly",
        query: "off",
        queryAll: "off",
        QUnit: "off",
        require: "readonly",
        requirejs: "readonly",
        sandbox: "off",
        sinon: "off",
        test: "off",
        testDone: "off",
        testStart: "off",
        triggerEvent: "off",
        visible: "off",
        visit: "off",
        waitUntil: "off",
      },
    },
    settings: {
      ember: { version: EMBER_VERSION },
    },
    plugins: {
      ember: EmberPlugin,
      "decorator-position": DecoratorPosition,
      "simple-import-sort": SimpleImportSort,
      qunit: QUnitPlugin,
      discourse: {
        rules: {
          "i18n-import-location": i18nImport,
          "i18n-t": i18nT,
          "keep-array-sorted": keepArraySorted,
          "service-inject-import": serviceInjectImport,
          "truth-helpers-imports": truthHelpersImports,
          "ember-keywords": emberKeywords,
          "template-no-redundant-fn": templateNoRedundantFn,
          "no-unused-services": noUnusedServices,
          "plugin-api-no-version": pluginApiNoVersion,
          "theme-imports": themeImports,
          "no-simple-query-selector": noSimpleQuerySelector,
          "deprecated-lookups": deprecatedLookups,
          "discourse-common-imports": discourseCommonImports,
          "deprecated-imports": deprecatedImports,
          "lines-between-class-members": linesBetweenClassMembers,
          "deprecated-plugin-apis": deprecatedPluginApis,
          "line-after-imports": lineAfterImports,
          "line-before-default-export": lineBeforeDefaultExport,
          "no-curly-components": noCurlyComponents,
          "capital-components": capitalComponents,
          "no-onclick": noOnclick,
          "no-redundant-destroyed-check": noRedundantDestroyedCheck,
          "no-route-template": noRouteTemplate,
          "template-attribute-grouping": templateAttributeGrouping,
          "template-tag-no-self-this": templateTagNoSelfThis,
          "render-glimmer-no-inline-component": renderGlimmerNoInlineComponent,
          "moved-packages-import-paths": movedPackagesImportPaths,
          "no-computed-macros": noComputedMacros,
          "no-discourse-computed": noDiscourseComputed,
          "no-duplicate-imports": noDuplicateImports,
          "test-filename-suffix": testFilenameSuffix,
          "no-unnecessary-tracked": noUnnecessaryTracked,
          "no-accidental-tracked-decorator": noAccidentalTrackedDecorator,
          "no-tracked-state-class": noTrackedStateClass,
          "no-test-context-set": noTestContextSet,
          "migrate-tracked-built-ins-to-ember-collections":
            migrateTrackedBuiltInsToEmberCollections,
          "ui-kit-imports": uiKitImports,
          "no-at-class": noAtClass,
          "no-banner-comments": noBannerComments,
          "plugin-outlet-lazy-hash": pluginOutletLazyHash,
          "relative-import-extensions": relativeImportExtensions,
          "sort-class-members": sortClassMembers,
        },
      },
    },
    rules: {
      "block-scoped-var": "error",
      eqeqeq: ["error", "allow-null"],
      "getter-return": "off",
      "guard-for-in": "error",
      "no-alert": "error",
      "no-bitwise": "error",
      "no-caller": "error",
      "no-case-declarations": "off",
      "no-cond-assign": "off",
      "no-console": "error",
      "no-constant-condition": "off",
      "no-control-regex": "off",
      "no-debugger": "error",
      "no-empty": ["error", { allowEmptyCatch: true }],
      "no-eval": "error",
      "no-extend-native": "error",
      "no-inner-declarations": "error",
      "no-irregular-whitespace": "error",
      "no-iterator": "error",
      "no-loop-func": "error",
      "no-misleading-character-class": "off",
      "no-multi-str": "error",
      "no-new": "error",
      "no-proto": "error",
      "no-prototype-builtins": "off",
      "no-regex-spaces": "off",
      "no-script-url": "error",
      "no-sequences": "error",
      "no-shadow": "error",
      "no-this-before-super": "error",
      "no-undef": "error",
      "no-unexpected-multiline": "off",
      "no-unused-expressions": ["error", unusedExpressionOptions],
      "no-unused-vars": "error",
      "no-useless-escape": "off",
      "no-var": "error",
      "no-with": "error",
      radix: "error",
      "valid-typeof": "error",
      curly: "error",
      "discourse/no-duplicate-imports": "error",
      "object-shorthand": ["error", "properties"],
      "no-dupe-class-members": "error",
      "ember/no-component-lifecycle-hooks": "off", // too much noise for now; classic components should be converted to glimmer wholesale instead
      "ember/no-assignment-of-untracked-properties-used-in-tracking-contexts":
        "off", // TODO? needs to understand `@trackedArray` though
      "ember/no-computed-properties-in-native-classes": "off", // too many for now
      "ember/require-computed-property-dependencies": "off", // we no longer recommend using @computed
      "ember/require-return-from-computed": "off", // we no longer recommend using @computed
      "ember/use-brace-expansion": "off", // we no longer recommend using @computed
      "ember/no-deprecated-router-transition-methods": "off", // this rule is broken
      "ember/no-get": "off", // TODO: still too many uses, and is required when crossing `@tracked`/`EmberObject` boundary
      "ember/no-implicit-injections": "off", // this rule is broken
      "ember/no-array-prototype-extensions": "off", // too many false-positives
      "ember/no-at-ember-render-modifiers": "off", // TODO: @ember/render-modifiers are considered an anti-pattern
      "ember/classic-decorator-hooks": "off", // too much noise; doesn't consider EmberObject/Controller/EmberComponent as classic w/o the decorator
      "ember/classic-decorator-no-classic-methods": "off", // same as ember/classic-decorator-hooks
      "ember/no-runloop": "off", // TODO: though not in the foreseeable future
      "ember/no-capital-letters-in-routes": "off", // TODO: too many errors for now
      "ember/no-controller-access-in-routes": "off", // TODO: maybe?
      "ember/no-shadow-route-definition": "off", // TODO: but there seems to be a bug in the rule (a nested route can't shadow the parent)
      "ember/no-unnecessary-index-route": "off", // the assumption made in this rule doesn't seem to be true in discourse router
      "ember/no-unnecessary-service-injection-argument": "error",
      "ember/no-replace-test-comments": "error",
      "ember/route-path-style": "error",

      // Intentionally disabled template rules
      "ember/template-no-autofocus-attribute": "off",
      "ember/template-no-positive-tabindex": "off",
      "ember/template-require-mandatory-role-attributes": "off",
      "ember/template-require-media-caption": "off",
      "ember/template-builtin-component-arguments": "off",
      "ember/template-no-builtin-form-components": "off",
      "ember/template-no-unknown-arguments-for-builtin-components": "off",

      // Pending default template rules
      "ember/template-link-href-attributes": "off",
      "ember/template-no-at-ember-render-modifiers": "off",
      "ember/template-no-curly-component-invocation": "off",
      "ember/template-no-duplicate-landmark-elements": "off",
      "ember/template-no-inline-styles": "off",
      "ember/template-no-link-to-tagname": "off",
      "ember/template-no-passed-in-event-handlers": "off",
      "ember/template-no-route-action": "off",
      "ember/template-require-input-label": "off",
      "ember/template-require-presentational-children": "off",
      "ember/template-require-valid-alt-text": "off",

      // Non-default rules
      "ember/template-no-chained-this": "error",
      "ember/template-require-strict-mode": "error",

      // From `ember-template-lint`'s old `stylistic` preset
      "ember/template-linebreak-style": "error",
      "ember/template-no-trailing-spaces": "error",
      "ember/template-no-unnecessary-concat": "error",

      "qunit/no-loose-assertions": "error",
      "qunit/no-identical-names": "off", // the rule doesn't consider that tests might be in different `acceptance` modules
      "discourse/sort-class-members": [
        "error",
        {
          order: [
            "[static-properties]",
            "[static-methods]",
            "[injected-services]",
            "[injected-controllers]",
            "[tracked-properties]",
            "[properties]",
            "[private-properties]",
            "constructor",
            "init",
            "willDestroy",
            "[accessor-pairs]",
            "[getters]",
            "[setters]",
            "[public-methods]",
            "[hash-private-methods]",
            "[underscore-private-methods]",
            "[everything-else]",
            "[template-tag]",
          ],
          groups: {
            "template-tag": [
              { type: "property", name: `/${TEMPLATE_TAG_PLACEHOLDER}/` },
            ],
            "injected-services": [
              { groupByDecorator: "service", type: "property" },
              { groupByDecorator: "optionalService", type: "property" },
            ],
            "injected-controllers": [
              { groupByDecorator: "controller", type: "property" },
            ],
            "tracked-properties": [
              { groupByDecorator: "tracked", type: "property" },
            ],
            "private-properties": [
              { type: "property", private: true },
              { type: "property", name: "/_.+/" },
            ],
            // Method groups carry no `name` matcher: a name match outscores
            // every other matcher and would pull `constructor`, `init` and
            // `willDestroy` out of their own slots.
            "public-methods": [
              {
                type: "method",
                kind: "nonAccessor",
                private: false,
                static: false,
              },
            ],
            "hash-private-methods": [
              {
                type: "method",
                kind: "nonAccessor",
                private: true,
                static: false,
              },
            ],
            "underscore-private-methods": [
              {
                type: "method",
                kind: "nonAccessor",
                private: false,
                static: false,
                name: "/^_.+/",
              },
            ],
          },
          accessorPairPositioning: "getThenSet",
          stopAfterFirstProblem: false,
        },
      ],
      "decorator-position/decorator-position": ["error", { printWidth: 80 }],
      "simple-import-sort/imports": [
        "error",
        {
          groups: [
            [
              // Ember/glimmer
              "^@glimmer/",
              "^@ember/",
              // Any other packages ('longest match wins')
              "",
              // Internal
              "^discourse/",
              "^discourse-.+",
              // Plugins
              "^discourse/plugins/",
              // Relative
              "^\\.\\./",
              "^\\./",
            ],
          ],
        },
      ],
      "discourse/i18n-import-location": ["error"],
      "discourse/i18n-t": ["error"],
      "discourse/service-inject-import": ["error"],
      "discourse/truth-helpers-imports": ["error"],
      "discourse/ember-keywords": ["error"],
      "ember/template-no-redundant-fn": "off",
      "discourse/template-no-redundant-fn": ["error"],
      "discourse/no-unused-services": ["error"],
      "discourse/plugin-api-no-version": ["error"],
      "discourse/theme-imports": ["error"],
      "discourse/no-simple-query-selector": ["error"],
      "discourse/deprecated-lookups": ["error"],
      "discourse/discourse-common-imports": ["error"],
      "discourse/deprecated-imports": ["error"],
      "discourse/lines-between-class-members": ["error"],
      "discourse/deprecated-plugin-apis": ["error"],
      "discourse/line-after-imports": ["error"],
      "discourse/line-before-default-export": ["error"],
      "discourse/no-curly-components": ["error"],
      "discourse/capital-components": ["error"],
      "discourse/no-onclick": ["error"],
      "discourse/no-redundant-destroyed-check": ["error"],
      "discourse/template-attribute-grouping": ["error"],
      "discourse/template-tag-no-self-this": ["error"],
      "discourse/render-glimmer-no-inline-component": ["error"],
      "discourse/no-route-template": ["error"],
      "discourse/moved-packages-import-paths": ["error"],
      "discourse/test-filename-suffix": ["error"],
      "discourse/no-computed-macros": ["error"],
      "discourse/no-discourse-computed": ["error"],
      "discourse/keep-array-sorted": ["error"],
      "discourse/no-unnecessary-tracked": ["warn"],
      "discourse/no-accidental-tracked-decorator": ["error"],
      "discourse/no-tracked-state-class": ["error"],
      "discourse/no-test-context-set": ["warn"],
      "discourse/migrate-tracked-built-ins-to-ember-collections": ["error"],
      "discourse/ui-kit-imports": ["error"],
      "discourse/no-at-class": ["error"],
      "discourse/no-banner-comments": ["error"],
      "discourse/plugin-outlet-lazy-hash": ["error"],
      "discourse/relative-import-extensions": ["error"],
    },
  },

  {
    files: ["**/*.{ts,mts,cts,tsx,gts}"],
    languageOptions: { parser: EmberParser },
    plugins: { "@typescript-eslint": tseslint.plugin, tsdoc: TSDoc },
    rules: Object.assign(
      {},
      ...tseslint.configs.recommended.map((config) => config.rules),
      {
        "@typescript-eslint/no-unused-expressions": [
          "error",
          unusedExpressionOptions,
        ],
        "tsdoc/syntax": "error",
      }
    ),
  },
];
