"use client";
import React from 'react';
import dynamic from 'next/dynamic';

// Cast dynamic components to any to avoid SSR/type mismatch issues in Next App Router
const MapContainer = dynamic(async () => (await import('react-leaflet')).MapContainer as any, { ssr: false }) as any;
const TileLayer = dynamic(async () => (await import('react-leaflet')).TileLayer as any, { ssr: false }) as any;
const Marker = dynamic(async () => (await import('react-leaflet')).Marker as any, { ssr: false }) as any;
const Popup = dynamic(async () => (await import('react-leaflet')).Popup as any, { ssr: false }) as any;

interface Props {
  center: { lat: number; lng: number };
  name: string;
  status: string;
  fillLevel: number;
}

export default function MapView({ center, name, status, fillLevel }: Props) {
  return (
    <div className="w-full" aria-label="Map showing bin location">
      <div className="h-64 md:h-80 rounded-xl overflow-hidden ring-1 ring-gray-200 dark:ring-gray-700">
        <MapContainer center={[center.lat, center.lng]} zoom={16} scrollWheelZoom={true} className="h-full w-full">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={[center.lat, center.lng]}>
            <Popup>
              <div className="text-sm">
                <div className="font-medium">{name}</div>
                <div>{status} — {fillLevel}%</div>
              </div>
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
}


