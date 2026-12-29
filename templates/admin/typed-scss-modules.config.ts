// This is configuration for the `typed-scss-modules` package to enable SCSS modules
export default {
  aliases: { '@scssVariables': 'assets/scss/variables/', '@scssMixins': 'assets/scss/mixins/' },
  outputFolder: 'scss-types',
  nameFormat: ['camel', 'none'],
  additionalData: '@use \'@scssVariables\' as *; @use \'@scssMixins\' as *;',
  exportType: 'default',
};
