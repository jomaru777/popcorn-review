//Mapコンポーネント
"use client";
import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

export default function Map() {
  const mapRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const initMap = async () => {
      if (!mapRef.current) return
      const L = await import("leaflet");
      const map = L.map(mapRef.current, {
        center: [34.34429517867462, 132.46406965142128],
        zoom: 13
      });
      L.tileLayer("http://{s}.tile.osm.org/{z}/{x}/{y}.png", {
        attribution: '&copy; OpenStreetMap contributors',
        id: 'mapbox/streets-v12'
      }).addTo(map);

    }
    initMap();
  }, []);

  return (
    <>
      <main className="flex flex-col h-[calc(100dvh-var(--header-h))]">
        <div className="pageTtlWrap">
          <h1 className="pageTtl">Poppin<span>ポップコーンレビューアプリ</span></h1>
          <p className="pageDescription">ポップコーンのレビューをマップから探せるページです。</p>
        </div>
        <div ref={mapRef} id="map" className='w-full h-dvh'></div>
      </main>
    </>
  );
}
