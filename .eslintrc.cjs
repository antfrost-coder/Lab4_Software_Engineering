// .eslintrc.js (CommonJS, compatible ESLint v8)
module.exports = {
  root: true,
  ignorePatterns: ['coverage/', 'node_modules/'],
  env: {
    node: true,
    es2021: true,
  },
  extends: [
    'standard'
  ],
  parserOptions: {
    ecmaVersion: 2022,
    sourceType: 'module',
  },
  rules: {
    // Ajoute ici tes règles personnalisées si besoin
  },
};