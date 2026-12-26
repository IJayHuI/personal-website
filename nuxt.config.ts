// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    // UI
    "@nuxt/ui",
    // 数据与状态管理
    "@nuxtjs/supabase",
    "@pinia/nuxt",
    "pinia-plugin-persistedstate/nuxt",
    // 动画
    "v-gsap-nuxt",
    // 图片、图标、字体
    "@nuxt/image",
    "@nuxt/icon",
    "@nuxt/fonts",
  ],
  compatibilityDate: "2026-12-26",
  devtools: { enabled: true },
  routeRules: { "/": { redirect: "/home" } },
});
