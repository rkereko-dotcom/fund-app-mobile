const { getDefaultConfig } = require('expo/metro-config');

const path = require('path');

const config = getDefaultConfig(__dirname);

config.resolver.extraNodeModules = {
  ...config.resolver.extraNodeModules,
  '@splinetool/runtime': path.resolve(__dirname, 'node_modules/@splinetool/runtime/build/runtime.js'),
};

module.exports = config;
