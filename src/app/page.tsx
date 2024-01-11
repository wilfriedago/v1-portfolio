'use client'

import { AboutSection, ContactSection, Footer, Header, ProjectsSection } from '@/widgets'

export default function HomePage() {
  return (
    <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
      <div className="lg:flex lg:justify-between lg:gap-4">
        <Header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24" />
        <main className="lg:w-1/2 lg:py-24">
          <AboutSection />
          <ProjectsSection />
          <ContactSection />
          <Footer />
        </main>
      </div>
    </div>
  )
}
