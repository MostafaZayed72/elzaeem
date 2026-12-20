import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@nuxtjs/color-mode'],

  runtimeConfig: {
    public: {
      siteUrl: 'https://elhagmohamedelzaeem.com',
    },
  },

  colorMode: {
    classSuffix: '',
    preference: 'system',
    fallback: 'light',
  },

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'ar',
        dir: 'rtl',
      },
      title: 'مكتب الحاج محمد الزعيم | لنقل ورفع الأثاث',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'مكتب الحاج محمد الزعيم للنقل ورفع الأثاث - نقل ورفع الأثاث باحتراف وأمان، سيارات مغلقة، أوناش هيدروليك، فك وتركيب، وتغليف شامل في الإسكندرية والمحافظات.',
        },
      ],
      link: [
        { rel: 'icon', type: 'image/jpeg', href: '/images/logo.jpg' },
      ],
    },
  },
})
