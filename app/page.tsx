import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { Products } from '@/components/products'
import { About } from '@/components/about'
import { Gallery } from '@/components/gallery'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <>
      <Header />
      <main className="bg-background text-foreground">
        <Hero />
        <Products />
        <About />
        <Gallery />
        <Contact />
        <Footer />
      </main>
    </>
  )
}
