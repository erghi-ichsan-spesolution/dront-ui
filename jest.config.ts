import type { Config } from 'jest';

const jestConfig: Config = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  collectCoverage: true,
  collectCoverageFrom: [
    '<rootDir>/src/**/*.{ts,tsx}',
    '!<rootDir>/src/examples/**',
    '!<rootDir>/src/**/*.stories.*',
    '!<rootDir>/src/**/*.d.ts'
  ],
  testMatch: ['<rootDir>/src/**/*.test.*'],
  coverageReporters: ['text', 'lcov', 'json', 'html'],
  moduleNameMapper: {
    '^src$': '<rootDir>/src/index.ts',
    '^src/(.*)$': '<rootDir>/src/$1',
    '^@/(.*)$': '<rootDir>/src/$1',
    '\\.module\\.scss$': 'identity-obj-proxy',
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy'
  },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts']
};

export default jestConfig;
