import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import pluginVue from "eslint-plugin-vue";
import { defineConfig, globalIgnores } from "eslint/config";

const vueEssential = pluginVue.configs["flat/essential"];
const vueStronglyRecommended = pluginVue.configs["flat/strongly-recommended"];
const vueRecommended = pluginVue.configs["flat/recommended"];

export default defineConfig([
  // 全局忽略
  globalIgnores(["dist", "node_modules"]),

  // 全局语言环境
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.es2021,
        ...globals.node,
      },
      ecmaVersion: "latest",
      sourceType: "module",
    },
  },

  // JS 推荐规则
  js.configs.recommended,

  // TypeScript 推荐规则
  ...tseslint.configs.recommended,

  // Vue 规则：essential → strongly → recommended
  ...vueEssential,
  ...vueStronglyRecommended,
  ...vueRecommended,

  // Vue 文件解析器 + TS 项目支持
  {
    files: ["**/*.vue"],
    languageOptions: { parserOptions: { parser: tseslint.parser } },
  },

  // 自定义规则（生产常用）
  {
    files: ["**/*.{js,ts,vue}"],
    rules: {},
  },

  // 配置文件放宽 console（可选：覆盖 globalIgnores 忽略的文件）
  {
    files: ["vite.config.{js,ts}", "eslint.config.ts", "scripts/**/*"],
    rules: {},
  },
]);
