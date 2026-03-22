/** @type {import('jest').Config} */
const config = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  moduleNameMapper: {
    // Path alias resolution
    '^@/(.*)$': '<rootDir>/$1',
    // Strip 'use client' / 'use server' directives that confuse Jest
    '\\.(css|less|scss|sass)$': '<rootDir>/tests/__mocks__/fileMock.js',
  },
  transform: {
    '^.+\\.tsx?$': [
      'ts-jest',
      {
        tsconfig: {
          jsx: 'react-jsx',
          esModuleInterop: true,
          module: 'commonjs',
          moduleResolution: 'node',
          strict: true,
          skipLibCheck: true,
        },
      },
    ],
  },
  testMatch: [
    '<rootDir>/tests/**/*.test.ts',
    '<rootDir>/tests/**/*.test.tsx',
  ],
  modulePathIgnorePatterns: ['<rootDir>/.next/'],
  collectCoverageFrom: [
    'lib/**/*.ts',
    'data/**/*.ts',
    '!**/*.d.ts',
    '!**/node_modules/**',
  ],
  // Ignore 'use client' directive — it's not valid in Node.js test env
  transformIgnorePatterns: [
    '/node_modules/',
  ],
}

module.exports = config
