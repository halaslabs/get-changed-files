module.exports = {
  clearMocks: true,
  moduleFileExtensions: ['js', 'ts'],
  resolver: '<rootDir>/jest.resolver.js',
  testMatch: ['**/*.test.ts'],
  transform: {
    '^.+\\.[jt]s$': ['ts-jest', {tsconfig: {allowJs: true}}]
  },
  transformIgnorePatterns: ['node_modules/(?!@actions/)'],
  verbose: true
}
