<script setup lang="ts">
import { businessInfo, type ArticleItem } from '~/data/business'

const activeArticle = ref<ArticleItem | null>(null)
</script>

<template>
  <section id="articles" class="py-16 sm:py-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center" data-aos="fade-up">
        <span
          class="inline-block rounded-full bg-amber-500/10 px-4 py-1 text-sm font-semibold text-amber-700 dark:text-amber-400"
        >
          المقالات والنصائح
        </span>
        <h2 class="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
          نصائح وإرشادات لنقل أثاث آمن
        </h2>
        <p class="mt-3 text-base text-slate-600 dark:text-slate-400">
          مقالات عملية تساعدك على تجهيز منزلك والاستفادة القصوى من أوناش الرفع والتغليف.
        </p>
      </div>

      <div class="mt-12 grid gap-6 md:grid-cols-3">
        <article
          v-for="(article, index) in businessInfo.articles"
          :key="article.id"
          class="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/70"
          data-aos="fade-up"
          :data-aos-delay="index * 100"
        >
          <div class="aspect-[16/10] w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
            <img
              :src="article.image"
              :alt="article.title"
              class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </div>

          <div class="flex flex-1 flex-col justify-between p-6">
            <div>
              <div class="flex items-center justify-between gap-2 text-xs">
                <span
                  class="rounded-full bg-amber-500/10 px-3 py-1 font-semibold text-amber-700 dark:text-amber-400"
                >
                  {{ article.category }}
                </span>
                <span class="text-slate-500 dark:text-slate-400">
                  {{ article.readTime }}
                </span>
              </div>

              <h3 class="mt-4 text-lg font-bold leading-snug text-slate-900 dark:text-white">
                {{ article.title }}
              </h3>
              <p class="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {{ article.excerpt }}
              </p>
            </div>

            <button
              type="button"
              class="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-amber-600 transition hover:text-amber-500 dark:text-amber-400"
              @click="activeArticle = article"
            >
              <span>اقرأ المقال كاملاً</span>
              <span>←</span>
            </button>
          </div>
        </article>
      </div>
    </div>

    <!-- Article Reader Modal -->
    <div
      v-if="activeArticle"
      class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      @click.self="activeArticle = null"
    >
      <div
        class="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-navy-950"
      >
        <div class="relative aspect-[16/9] w-full overflow-hidden">
          <img
            :src="activeArticle.image"
            :alt="activeArticle.title"
            class="h-full w-full object-cover"
          />
          <button
            type="button"
            aria-label="إغلاق المقال"
            class="absolute top-4 left-4 flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/75 text-white transition hover:bg-amber-500 hover:text-slate-950"
            @click="activeArticle = null"
          >
            ✕
          </button>
        </div>

        <div class="p-6 sm:p-8">
          <div class="flex items-center gap-3 text-xs">
            <span
              class="rounded-full bg-amber-500/15 px-3 py-1 font-semibold text-amber-700 dark:text-amber-400"
            >
              {{ activeArticle.category }}
            </span>
            <span class="text-slate-500 dark:text-slate-400">{{ activeArticle.readTime }}</span>
          </div>

          <h3 class="mt-4 text-2xl font-bold leading-snug text-slate-900 dark:text-white">
            {{ activeArticle.title }}
          </h3>

          <div class="mt-5 space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
            <p v-for="(paragraph, idx) in activeArticle.content" :key="idx">
              {{ paragraph }}
            </p>
          </div>

          <div class="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5 dark:border-slate-800">
            <a
              :href="businessInfo.phones[0].whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-400"
            >
              احجز خدمتك الآن عبر واتساب
            </a>
            <button
              type="button"
              class="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-900"
              @click="activeArticle = null"
            >
              إغلاق
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
