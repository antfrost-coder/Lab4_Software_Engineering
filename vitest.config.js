/**
 * Vitest configuration.
 * Coverage thresholds from the lab (lines, functions, statements >= 80%, branches >= 70%).
 * They live here because Vitest ignores a "vitest" block in package.json:
 * `npm test -- --coverage` fails (and so does CI) if coverage drops below them.
 */
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    include: ['test/**/*.test.js'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.js'],
      exclude: ['src/index.js'],
      reporter: ['text', 'html'],
      thresholds: {
        lines: 80,
        functions: 80,
        branches: 70,
        statements: 80
      }
    }
  }
})
