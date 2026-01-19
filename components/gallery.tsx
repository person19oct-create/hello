'use client'

import Image from 'next/image'

const galleryImages = [
  {
    id: 1,
    src: '/shop-interior-1.jpg',
    alt: 'Shop interior with grain displays',
  },
  {
    id: 2,
    src: '/shop-interior-2.jpg',
    alt: 'Our grain collection',
  },
]

export function Gallery() {
  return (
    <section className="bg-background px-6 py-20 md:py-28 border-b border-border">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">
          Gallery
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className="relative aspect-video overflow-hidden rounded-md border border-border shadow-sm"
            >
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
