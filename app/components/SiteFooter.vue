<script setup lang="ts">
import { businessInfo } from '~/data/business'
</script>

<template>
  <footer class="border-t border-slate-200 bg-white py-12 dark:border-slate-800 dark:bg-brand-950">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col items-center justify-between gap-8 md:flex-row">
        <div class="flex items-center gap-4">
          <BrandLogo size="md" />
          <div>
            <div class="text-base font-bold text-slate-900 dark:text-white">
              {{ businessInfo.fullName }}
            </div>
            <p class="mt-1 max-w-md text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {{ businessInfo.tagline }}
            </p>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-4 text-sm">
          <a
            :href="businessInfo.phones[0].tel"
            dir="ltr"
            class="font-semibold text-slate-700 transition hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-400"
          >
            {{ businessInfo.phones[0].display }}
          </a>
          <span class="text-slate-300 dark:text-slate-700">|</span>
          <a
            :href="businessInfo.phones[1].tel"
            dir="ltr"
            class="font-semibold text-slate-700 transition hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-400"
          >
            {{ businessInfo.phones[1].display }}
          </a>
          <span class="text-slate-300 dark:text-slate-700">|</span>
          <a
            :href="businessInfo.facebookUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="font-semibold text-blue-600 transition hover:underline dark:text-blue-400"
          >
            فيسبوك
          </a>
        </div>
      </div>

      <div
        class="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800/80 dark:text-slate-400"
      >
        <p>
          جميع الحقوق محفوظة © {{ new Date().getFullYear() }} {{ businessInfo.fullName }}
        </p>

        <a
          :href="`https://wa.me/201099658770?text=${encodeURIComponent('مرحباً، أريد الاستفسار عن إنشاء موقع مثل موقع مكتب الحاج محمد الزعيم عبر منصة Zaydex')}`"
          target="_blank"
          rel="noopener noreferrer"
          class="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-3.5 py-1.5 shadow-xs transition-all hover:bg-slate-200 hover:shadow-sm dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
          dir="ltr"
        >
          <span class="text-[11px] font-bold text-slate-500 dark:text-slate-400">Powered by</span>
          <img
            src="/images/zaydex/logo.png"
            alt="Zaydex"
            class="h-5 w-auto object-contain transition-transform group-hover:scale-105 dark:hidden"
          />
          <img
            src="/images/zaydex/logo-dark.png"
            alt="Zaydex"
            class="hidden h-5 w-auto object-contain transition-transform group-hover:scale-105 dark:block"
          />
          <span class="text-xs font-black tracking-tight text-slate-900 dark:text-white">Zaydex</span>
        </a>
      </div>
    </div>
  </footer>
</template>
