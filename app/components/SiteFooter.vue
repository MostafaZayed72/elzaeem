<script setup lang="ts">
import { businessInfo } from '~/data/business'
</script>

<template>
  <footer class="border-t border-slate-200 bg-white py-12 dark:border-slate-800 dark:bg-navy-950">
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
            class="font-semibold text-slate-700 transition hover:text-amber-600 dark:text-slate-300 dark:hover:text-amber-400"
          >
            {{ businessInfo.phones[0].display }}
          </a>
          <span class="text-slate-300 dark:text-slate-700">|</span>
          <a
            :href="businessInfo.phones[1].tel"
            dir="ltr"
            class="font-semibold text-slate-700 transition hover:text-amber-600 dark:text-slate-300 dark:hover:text-amber-400"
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
        class="mt-8 border-t border-slate-200/80 pt-6 text-center text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-500"
      >
        جميع الحقوق محفوظة © {{ new Date().getFullYear() }} {{ businessInfo.fullName }}
      </div>
    </div>
  </footer>
</template>
