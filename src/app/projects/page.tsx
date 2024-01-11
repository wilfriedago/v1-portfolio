import { type Metadata } from 'next';

import ProjectsPageContent from './page.content';

export const metadata = {
  title: 'Projects'
} satisfies Metadata;

export default function ProjectsPage() {
  return <ProjectsPageContent />;
}
