'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

const MapComponent = dynamic(
  () => import('./store-locator-map').then(mod => mod.StoreLocatorMap),
  { 
    ssr: false,
    loading: () => <div className="w-full h-screen bg-gray-100 flex items-center justify-center">Loading map...</div>
  }
)

export function StoreLocator() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return <MapComponent />
}
