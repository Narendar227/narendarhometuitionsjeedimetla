import { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Areas } from '@/components/site/areas'

export const metadata: Metadata = {
  title: 'Service Zones in Jeedimetla',
  alternates: { canonical: '/services-zones' },
  description:
    'Home tuition in Jeedimetla, Telangana. Families in nearby localities can enquire; tutor availability is confirmed before matching.',
  keywords: [
    'service zones',
    'coverage areas',
    'home tutors near me in Jeedimetla',
    'home tuition areas',
    'Narendar Home Tuitions',
  ],
}

export default function ServiceZonesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Service Zones"
        title="Home tuition coverage across Jeedimetla"
        description="Jeedimetla is our primary service area. Families in nearby localities can enquire, and tutor availability is confirmed for each address before arranging a match."
        breadcrumbItems={[
          { label: 'Services', href: '/services' },
          { label: 'Service Zones' },
        ]}
      />
      <Areas isHomepage={false} />
    </PageShell>
  )
}
