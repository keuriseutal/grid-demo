module.exports = {
  extends: ['./node_modules/gts/', 'plugin:storybook/recommended'],
  rules: {
    '@typescript-eslint/no-unused-vars': 'error',
    'node/no-extraneous-import': 'off',
    'prettier/prettier': ['error', {endOfLine: 'auto'}],
  },
};
