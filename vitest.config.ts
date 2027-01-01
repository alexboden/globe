import { defineConfig, mergeConfig } from 'vitest/config';
import viteConfig from './vite.config';

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      pool: 'forks',
      clearMocks: true,
      restoreMocks: true,
      unstubGlobals: true,
      coverage: {
        provider: 'v8',
        reporter: ['text', 'html'],
        reportsDirectory: './coverage',
        include: ['src/data/**/*.ts', 'src/game/**/*.ts', 'src/hooks/**/*.ts'],
        exclude: [
          '**/*.test.ts',
          '**/*.d.ts',
          'src/data/countryFacts.ts',
          'src/data/countryStats.ts',
        ],
      },
      projects: [
        {
          extends: true,
          test: {
            name: 'unit',
            environment: 'node',
            include: ['src/**/*.test.ts', 'scripts/**/*.test.ts'],
            exclude: ['src/hooks/**/*.test.ts'],
          },
        },
        {
          extends: true,
          test: {
            name: 'hooks',
            environment: 'happy-dom',
            include: ['src/hooks/**/*.test.ts', 'src/components/**/*.test.tsx'],
          },
        },
      ],
    },
  }),
);
