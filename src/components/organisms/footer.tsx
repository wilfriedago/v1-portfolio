import { allPages } from 'contentlayer/generated';

import { Mdx } from '@/components/mdx';

export const Footer = () => {
  const footer = allPages.find((page) => page.slug === 'footer');

  return (
    <footer className="text-sm">
      <Mdx code={footer?.body.code} />
    </footer>
  );
};
