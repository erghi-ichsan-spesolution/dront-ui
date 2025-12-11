/** @type {import("knip").KnipConfig} */
const knipConfig = {
  project: ['src/**/*.{ts,tsx}'],
  ignore: ['node_modules/**', 'dist/**', 'src/examples/**', 'jest.config.ts', 'jest.setup.ts'],
  ignoreDependencies: [
    '@babel/preset-env',
    '@babel/preset-react',
    'conventional-changelog-conventionalcommits',
    'husky',
    'sass',
    'ts-node',
    'broadcast-channel'
  ]
};

export default knipConfig;
