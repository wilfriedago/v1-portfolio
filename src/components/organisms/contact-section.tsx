'use client';

import { allPages } from 'contentlayer/generated';
import { useInView } from 'framer-motion';
import { useEffect, useRef } from 'react';

import { Mdx } from '@/components';
import { useActiveSection } from '@/providers';

export const ContactSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref);
  const { setActiveSection } = useActiveSection();

  useEffect(() => {
    if (isInView) setActiveSection(`#contact`);
  }, [isInView, setActiveSection]);

  const ContactContent = allPages.find((page) => page.slug === 'contact');

  return (
    <section ref={ref} id="contact" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:p-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">Contact</h2>
      </div>
      <Mdx code={ContactContent?.body.code} />
    </section>
  );
};
