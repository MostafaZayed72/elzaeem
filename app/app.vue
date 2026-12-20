<template>
  <div class="min-h-screen flex flex-col">
    <NuxtRouteAnnouncer />
    <ScrollProgressBar />
    <SiteHeader />

    <main class="flex-1">
      <HeroSection />
      <ServicesSection />
      <GallerySection />
      <WhyUsSection />
      <ProcessSection />
      <TestimonialsSection />
      <ArticlesSection />
      <ContactSection />
    </main>

    <SiteFooter />
    <FloatingContact />
    <ScrollToTop />
  </div>
</template>
