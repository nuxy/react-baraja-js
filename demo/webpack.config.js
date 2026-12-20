const path = require('path');
const webpack = require('webpack');

module.exports = {
  entry: path.join(__dirname, 'index.js'),
  module: {
    rules: [
      {
        test: /\.jsx?$/,
        loader: 'babel-loader',
        exclude: /node_modules/
      }
    ]
  },
  mode: 'development',
  output: {
    path: 'assets',
    filename: 'bundle.js',
  },
  resolve: {
    extensions: ['.js']
  }
};
