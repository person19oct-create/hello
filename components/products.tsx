'use client'

import Image from 'next/image'

const products = [
  {
    id: 1,
    name: 'sonamasuri-rice',
    image: '/sonamasuri-rice.jpg',
  },
  {
    id: 2,
    name: 'White Rice',
    image: '/white-rice.jpg',
  },
  {
    id: 3,
    name: 'daawat-rice',
    image: '/daawat-rice.jpg',
  },
  {
    id: 4,
    name: 'jsr-rice',
    image: '/jsr-rice.jpg',
  },
  {
    id: 5,
    name: 'Wheat',
    image: '/wheat.jpg',
  },
]

export function Products() {
  return (
    <section className="bg-background px-6 py-20 md:py-28 border-b border-border">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Our Products
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
          {products.map((product) => (
            <div key={product.id} className="flex flex-col">
              <div className="w-full aspect-square relative mb-5 border border-border rounded-md overflow-hidden bg-secondary shadow-sm hover:shadow-md transition-shadow">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
                />
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2">
                {product.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                Available in Retail & Wholesale
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
