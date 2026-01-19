'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

const MapComponent = dynamic(
  () => import('./contact-map').then(mod => mod.ContactMap),
  {
    ssr: false,
    loading: () => <div className="w-full h-96 bg-gray-100 rounded flex items-center justify-center">Loading map...</div>
  }
)

export function Contact() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <section className="bg-background px-6 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">
          Contact & Location
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                Shop Name
              </h3>
              <p className="text-lg text-foreground font-semibold">
                RAJ ANAJ BHANDAR
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                Contact
              </h3>
              <a href="tel:7020153178" className="text-lg text-primary hover:text-accent transition-colors font-semibold">
                7020153178
              </a>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                Address
              </h3>
              <p className="text-base text-foreground leading-relaxed">
                Gondpipri, Front of New Bus Stand,<br />
                Chandrapur District,<br />
                Maharashtra, India
              </p>
              <a 
                href="https://maps.app.goo.gl/3NtfCz81jtyrgPUB7" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:text-accent transition-colors font-semibold text-sm mt-3 inline-block"
              >
                View on Maps →
              </a>
            </div>
          </div>

          <div className="bg-secondary border border-border rounded-md p-8 h-full">
            <MapComponent />
          </div>
        </div>
      </div>
    </section>
  )
}
