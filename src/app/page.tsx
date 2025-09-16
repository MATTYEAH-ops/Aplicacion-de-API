'use client';

import dynamic from 'next/dynamic';
import React from 'react';
const MapComponent = dynamic(() => import('./components/MapComponent'), {
  ssr: false,
});

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-8">
      <h1 className="text-4xl font-bold mb-8">Globo Terráqueo Interactivo</h1>
      <div className="w-full max-w-6xl">
        <MapComponent />
      </div>
    </main>
  );
}
