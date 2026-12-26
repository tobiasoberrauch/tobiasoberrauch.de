import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/communitas/unit/**/*.test.ts', 'tests/newsletter/**/*.test.ts'],
    environment: 'node',
    globals: false,
    testTimeout: 10_000,
  },
});
