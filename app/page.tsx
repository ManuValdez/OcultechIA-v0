import { DossierArchive } from '@/components/dossier-archive'
import { FeaturedTransmission } from '@/components/featured-transmission'
import { Hero } from '@/components/hero'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { SubscribeSection } from '@/components/subscribe-section'
import { SystemLog } from '@/components/system-log'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <FeaturedTransmission />
        <DossierArchive />
        <SystemLog />
        <SubscribeSection />
      </main>
      <SiteFooter />
    </>
  )
}
