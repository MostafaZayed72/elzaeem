<script setup lang="ts">
interface Props {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  decorative?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  decorative: false,
})

const sizeClasses: Record<NonNullable<Props['size']>, string> = {
  sm: 'h-12 w-12 ring-2',
  md: 'h-14 w-14 sm:h-16 sm:w-16 ring-2',
  lg: 'h-48 w-48 sm:h-56 sm:w-56 ring-4',
  xl: 'h-64 w-64 sm:h-80 sm:w-80 lg:h-[360px] lg:w-[360px] ring-4',
}
</script>

<template>
  <div class="relative inline-flex items-center justify-center">
    <div
      v-if="decorative"
      aria-hidden="true"
      class="absolute -inset-3 rounded-full bg-gradient-to-tr from-amber-500/25 via-amber-400/10 to-slate-900/10 blur-xl dark:from-amber-400/25 dark:via-amber-500/15 dark:to-sky-500/10"
    />
    <div
      :class="[
        sizeClasses[props.size],
        'relative overflow-hidden rounded-full bg-navy-900 ring-amber-500/80 shadow-lg shadow-slate-900/15 transition-all duration-300 dark:ring-amber-400/90 dark:shadow-amber-500/15',
      ]"
    >
      <img
        src="/images/logo.jpg"
        alt="شعار مكتب الحاج محمد الزعيم للنقل ورفع الأثاث"
        class="h-full w-full scale-[1.06] rounded-full object-cover object-center"
        loading="eager"
      />
    </div>
  </div>
</template>
