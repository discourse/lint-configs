import EmberEslintParser from "ember-eslint-parser";
import { RuleTester } from "eslint";
import rule from "../../lint-configs/eslint-rules/template-no-redundant-fn.mjs";

const ruleTester = new RuleTester({
  languageOptions: {
    parser: EmberEslintParser,
  },
});

ruleTester.run("template-no-redundant-fn", rule, {
  valid: [
    `<template><Foo @onChange={{fn (mut this.value)}} /></template>`,
    `<template><Foo @onChange={{fn @onChange 1}} /></template>`,
  ],
  invalid: [
    {
      code: `<template><Foo @onChange={{fn @onChange}} /></template>`,
      errors: [{ messageId: "redundant" }],
      output: `<template><Foo @onChange={{@onChange}} /></template>`,
    },
  ],
});
