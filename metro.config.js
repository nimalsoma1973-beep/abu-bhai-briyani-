const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Fix: Metro can't resolve .mjs files used by lucide-react-native
config.resolver.sourceExts = [
  ...config.resolver.sourceExts,
  'mjs',
];

// Fix: Ensure Metro resolves ESM modules from lucide-react-native correctly
// config.resolver.unstable_enablePackageExports = false;

module.exports = config;
