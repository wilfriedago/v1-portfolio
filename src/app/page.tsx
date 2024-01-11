import { type Metadata } from 'next';

import { AboutSection, ContactSection, Footer, Header, ProjectsSection } from '@/components/organisms';

export const metadata = {
  title: 'Wilfried AGO'
} satisfies Metadata;

export default function HomePage() {
  return (
    <div className="lg:flex lg:justify-between lg:gap-4">
      <Header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24" />
      <main className="pt-24 lg:w-1/2 lg:py-24">
        <AboutSection />
        <ProjectsSection />
        <ContactSection />
        <Footer />
      </main>
    </div>
  );
}
