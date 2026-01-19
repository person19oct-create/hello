'use client'

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix for default marker icon
const defaultIcon = L.icon({
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

export function StoreLocatorMap() {
  const stores = [
    {
      id: 1,
      title: 'Raj Anaj Bhandar',
      address: '102/1 main Bus Stand Gondpipri Ashti Road, Aheri, Vyankatpur, Maharashtra 442702, India',
      lat: 19.719193935547576,
      lng: 79.68944939875928,
      phone: '+91-7020153178',
    },
  ]

  return (
    <div className="w-full h-full">
      <MapContainer center={[19.719193935547576, 79.68944939875928]} zoom={12} className="w-full h-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {stores.map((store) => (
          <Marker key={store.id} position={[store.lat, store.lng]} icon={defaultIcon}>
            <Popup>
              <div className="p-2">
                <h3 className="font-bold text-sm">{store.title}</h3>
                <p className="text-xs text-gray-600">{store.address}</p>
                <p className="text-xs mt-1">{store.phone}</p>
                <a 
                  href="https://maps.app.goo.gl/3NtfCz81jtyrgPUB7" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 text-xs mt-2 block"
                >
                  View on Google Maps
                </a>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
