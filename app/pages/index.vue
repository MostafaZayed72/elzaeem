<script setup lang="ts">
import { businessInfo } from '~/data/business'

useSeoMeta({
  title: `${businessInfo.name} | لنقل ورفع الأثاث`,
  description: businessInfo.tagline,
  ogTitle: `${businessInfo.name} | لنقل ورفع الأثاث`,
  ogDescription: businessInfo.tagline,
  ogImage: '/images/logo.jpg',
})
</script>

<template>
  <div>
    <HeroSection />
    <ServicesSection />
    <GallerySection />
    <WhyUsSection />
    <ProcessSection />
    <TestimonialsSection />
    <ArticlesSection />
    <ContactSection />
  </div>
</template>
