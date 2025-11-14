import { defineConfig } from "umi";

export default defineConfig({
  npmClient: 'pnpm',
  presets: [require.resolve('@umijs/preset-vue')],
  routes: [
    { path: "/", component: "index" },
    { path: "/climbing", component: "@/pages/climbing-approval" },
    { path: "/fire", component: "@/pages/fire-approval" },
  ],
});
