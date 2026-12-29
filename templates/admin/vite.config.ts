import { Options } from '@swc/core';
import react from '@vitejs/plugin-react-swc';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig, PluginOption } from 'vite';
import {
  cspConfigurationFileGenerationPlugin,
  cspProxyPlugin,
} from 'vite-plugin-content-security-policy';
import {
  AppEnvironment,
  cspRules,
  ENVIRONMENTS,
} from './content-security-policy/csp-configuration.ts';

const rootDir: string = path.dirname(fileURLToPath(import.meta.url));

const vitePlugins: PluginOption[] = [];

const isVitest: boolean = process.env.VITEST === 'true';

// Vite CSP plugins must not be added when running tests
if (!isVitest) {
  vitePlugins.push(
    cspProxyPlugin<AppEnvironment>(
      {
        developmentKey: 'dev',
        rules: cspRules,
        noncesConfiguration: {
          nonceTemplate: '{RANDOM}',
        },
      },
    ),
    cspConfigurationFileGenerationPlugin<AppEnvironment>(
      {
        rules: cspRules,
        environments: new Set<AppEnvironment>(ENVIRONMENTS),
      },
    ));
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react({
      plugins: [['swc-class-decorator-plugin', {}]],
      useAtYourOwnRisk_mutateSwcOptions: (options: Options) => {
        options.jsc!.experimental!.runPluginFirst = true;
      },
    }),
    ...vitePlugins,
  ],
  html: {
    // Overridden by cspProxyPlugin in dev, used nominally when building the project
    cspNonce: `<!--#echo var='CSP_NONCE' -->`,
  },
  // uncomment the line with the base attribute to use the context path /admin/
  // base: '/admin/',
  build: {
    outDir: 'build',
  },
  server: {
    proxy: {
      '/api': 'http://localhost:8080',
    },
  },
  css: {
    modules: {
      localsConvention: 'camelCase',
      globalModulePaths: [/.+\.global\.module\.(css|scss)$/],
      exportGlobals: true,
    },
    preprocessorOptions: {
      scss: {
        additionalData: '@use \'@scssVariables\' as *; @use \'@scssMixins\' as *;',
      },
    },
  },
  resolve: {
    alias: {
      '@scssVariables': path.resolve(rootDir, 'assets/scss/variables'),
      '@scssMixins': path.resolve(rootDir, 'assets/scss/mixins'),
      '@api': path.resolve(rootDir, 'src/api'),
      '@components': path.resolve(rootDir, 'src/components'),
      '@theme': path.resolve(rootDir, 'src/components/theme'),
      '@i18n': path.resolve(rootDir, 'src/i18n'),
      '@lib': path.resolve(rootDir, 'src/lib'),
      '@services': path.resolve(rootDir, 'src/services'),
    },
  },
});
