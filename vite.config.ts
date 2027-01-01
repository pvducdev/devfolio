import { cloudflare } from "@cloudflare/vite-plugin";
import { paraglideVitePlugin } from "@inlang/paraglide-js";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact, { reactCompilerPreset } from "@vitejs/plugin-react";
import ultraciteFormat from "ultracite/oxfmt";
import core from "ultracite/oxlint/core";
import tanstack from "ultracite/oxlint/tanstack";
import { defineConfig, lazyPlugins } from "vite-plus";

import packageJson from "./package.json" with { type: "json" };

const ignorePatterns = [
  ".claude/skills/**",
  "src/routeTree.gen.ts",
  "/src/components/ui/*",
  "src/paraglide/*",
  ".wrangler/*",
  ".github/*",
];

export default defineConfig({
  define: {
    __APP_VERSION__: JSON.stringify(packageJson.version),
  },
  fmt: {
    ...ultraciteFormat,
    proseWrap: "preserve",
    sortTailwindcss: false,
    ignorePatterns: [...ultraciteFormat.ignorePatterns, ...ignorePatterns],
  },
  lint: {
    env: core.env,
    extends: [core, tanstack],
    ignorePatterns: [...core.ignorePatterns, ...ignorePatterns],
    rules: {
      "no-unused-vars": "error",
      "no-use-before-define": "error",
      "promise/prefer-await-to-then": "error",
      "typescript/consistent-type-imports": "error",
      "unicorn/no-useless-undefined": "error",
    },
  },
  plugins: lazyPlugins(() =>
    process.env.VITEST
      ? []
      : [
          devtools(),
          cloudflare({ viteEnvironment: { name: "ssr" } }),
          tailwindcss(),
          paraglideVitePlugin({
            cookieName: "PARAGLIDE_LOCALE",
            outdir: "./src/paraglide",
            outputStructure: "message-modules",
            project: "./project.inlang",
            strategy: ["cookie", "preferredLanguage", "baseLocale"],
          }),
          tanstackStart({
            prerender: {
              enabled: false,
            },
          }),
          viteReact(),
          babel({ presets: [reactCompilerPreset()] }),
        ]
  ),
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    host: true,
  },
  ssr: {
    noExternal: ["streamdown"],
  },
  staged: {
    "*.{js,jsx,ts,tsx,json,jsonc,css}": "vp check --fix",
  },
  test: {
    globals: true,
    passWithNoTests: true,
  },
});
