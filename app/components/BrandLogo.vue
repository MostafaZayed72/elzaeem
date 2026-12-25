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
      class="absolute -inset-3 rounded-full bg-gradient-to-tr from-brand-600/35 via-brand-400/15 to-amber-500/20 blur-xl dark:from-brand-500/30 dark:via-brand-400/15 dark:to-amber-400/15"
    />
    <div
      :class="[
        sizeClasses[props.size],
        'relative overflow-hidden rounded-full bg-brand-900 ring-brand-600/85 shadow-lg shadow-brand-950/20 transition-all duration-300 dark:ring-brand-400/90 dark:shadow-brand-500/20',
      ]"
    >
      <img
        src="/images/logo.jpg"
        alt="شعار مكتب الحاج محمد الزعيم للنقل ورفع الأثاث"
        class="h-full w-full rounded-full object-cover object-center"
        loading="eager"
      />
    </div>
  </div>
</template>
