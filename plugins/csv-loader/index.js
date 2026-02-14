/**
 * Docusaurus で .csv を import できるようにする webpack プラグイン。
 * 依存ゼロの自作ローダーを使用（dsv-loader は使用しない）。
 */
const path = require('path');

module.exports = function () {
  return {
    name: 'csv-loader-plugin',
    configureWebpack() {
      const loaderPath = path.resolve(__dirname, 'csv-parser-loader.js');
      return {
        module: {
          rules: [
            {
              test: /\.csv$/,
              use: loaderPath,
              type: 'javascript/auto',
            },
          ],
        },
      };
    },
  };
};
