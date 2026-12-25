<script setup lang="ts">
import { businessInfo } from '~/data/business'
</script>

<template>
  <section
    id="testimonials"
    class="border-y border-slate-200/70 bg-slate-100/70 py-16 sm:py-24 dark:border-slate-800/70 dark:bg-brand-900/40"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center" data-aos="fade-up">
        <span
          class="inline-block rounded-full bg-brand-500/10 px-4 py-1 text-sm font-semibold text-brand-700 dark:text-brand-400"
        >
          آراء عملائنا
        </span>
        <h2 class="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
          ماذا يقول عملاؤنا عن خدماتنا؟
        </h2>
        <p class="mt-3 text-base text-slate-600 dark:text-slate-400">
          ثقة عملائنا في الإسكندرية والمحافظات هي أكبر شهادة على التزامنا بالأمان والسرعة.
        </p>
      </div>

      <div class="mt-12 grid gap-6 md:grid-cols-2">
        <article
          v-for="(review, index) in businessInfo.testimonials"
          :key="review.id"
          class="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:border-brand-500/40 dark:border-slate-800 dark:bg-slate-900/80"
          data-aos="fade-up"
          :data-aos-delay="(index % 2) * 100"
        >
          <div>
            <!-- Stars -->
            <div class="flex items-center gap-1 text-amber-500" aria-label="تقييم ٥ من ٥">
              <svg
                v-for="star in review.rating"
                :key="star"
                xmlns="http://www.w3.org/2000/svg"
                class="h-4 w-4 fill-current"
                viewBox="0 0 24 24"
              >
                <path
                  d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                />
              </svg>
            </div>

            <p class="mt-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
              "{{ review.quote }}"
            </p>
          </div>

          <div
            class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800"
          >
            <div>
              <div class="text-sm font-bold text-slate-900 dark:text-white">
                {{ review.name }}
              </div>
              <div class="text-xs text-slate-500 dark:text-slate-400">
                {{ review.area }}
              </div>
            </div>
            <span
              class="rounded-full bg-brand-500/10 px-3 py-1 text-xs font-medium text-brand-700 dark:text-brand-400"
            >
              {{ review.service }}
            </span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
