import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/unit/**/*.test.ts'],
    environment: 'node',
    reporters: ['default'],
    // The suite includes timing assertions and large-file fixtures. Two workers keep
    // CPU contention from turning those checks into flaky failures on 4-core machines.
    maxWorkers: 2,
  },
});
