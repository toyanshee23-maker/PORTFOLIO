import { About } from '@/components/sections/about'
import { Beyond } from '@/components/sections/beyond'
import { Contact } from '@/components/sections/contact'
import { Hero } from '@/components/sections/hero'
import { Inspivia } from '@/components/sections/inspivia'
import { Lab } from '@/components/sections/lab'
import { Museum } from '@/components/sections/museum'
import { NowTerminal } from '@/components/sections/now-terminal'
import { Timeline } from '@/components/sections/timeline'
import { Vision } from '@/components/sections/vision'
import { Writing } from '@/components/sections/writing'
import { Footer } from '@/components/site/footer'
import { Nav } from '@/components/site/nav'

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Museum />
        <Lab />
        <Timeline />
        <Beyond />
        <Writing />
        <Inspivia />
        <NowTerminal />
        <Vision />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
