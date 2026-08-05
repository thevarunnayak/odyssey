module.exports = function (api) {
  api.cache(true);
  return {
    presets: [['babel-preset-expo', { jsxImportSource: 'nativewind' }], 'nativewind/babel'],
    plugins: [
      [
        'module-resolver',
        {
          root: ['./'],
          alias: {
            '@': './src',
            '@/core': './src/core',
            '@/shared': './src/shared',
            '@/features': './src/features',
            '@/engine': './src/engine',
            '@/infrastructure': './src/infrastructure',
            '@/assets': './assets',
            '@/styles': './src/styles',
            '@/types': './src/types',
          },
        },
      ],
      'react-native-reanimated/plugin',
    ],
  };
};
