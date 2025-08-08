const globals = require("globals");

module.exports = {
  env: {
    node: true,
    es2021: true,
  },
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "commonjs",
  },
  globals: globals.node,
  extends: [
    "eslint:recommended"
  ],
  rules: {
    "no-unused-vars": "warn",
    "no-console": "off",
    "semi": ["error", "always"],
  },
};
