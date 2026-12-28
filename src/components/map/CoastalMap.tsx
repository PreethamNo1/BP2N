'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Destination } from '@/types';

const DISTRICT_COLORS: Record<string, string> = {
  Udupi: '#ffb627',
  'Dakshina Kannada': '#2f6bff',
  'Uttara Kannada': '#10b981'
};

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

interface CoastalMapProps {
  destinations: Destination[];
}

export default function CoastalMap({ destinations }: CoastalMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [13.7, 74.7],
      zoom: 8,
      scrollWheelZoom: false
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer noopener">OpenStreetMap</a> contributors',
      maxZoom: 18
    }).addTo(map);

    layerGroupRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();

    const bounds: L.LatLngTuple[] = [];

    for (const dest of destinations) {
      if (typeof dest.lat !== 'number' || typeof dest.lng !== 'number') continue;
      const color = DISTRICT_COLORS[dest.district] ?? '#ffb627';
      const coords: L.LatLngTuple = [dest.lat, dest.lng];
      bounds.push(coords);

      const marker = L.circleMarker(coords, {
        radius: dest.isHiddenGem ? 7 : 8,
        color: '#07090d',
        weight: 2,
        fillColor: color,
        fillOpacity: 0.92
      });

      const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
        `${dest.lat},${dest.lng}`
      )}`;
      const safeName = escapeHtml(dest.name);
      const safeKannada = dest.kannadaName
        ? `<div style="font-size:12px;color:#ffb627;margin-top:2px;">${escapeHtml(dest.kannadaName)}</div>`
        : '';
      const safeDistrict = escapeHtml(dest.district);
      const safeBestTime = escapeHtml(dest.bestTime);
      const safeCategory = escapeHtml(dest.category.replace('-', ' '));
      const thumbHtml = dest.image
        ? `<img src="${escapeHtml(dest.image)}" alt="${safeName}" style="width:100%;height:110px;object-fit:cover;border-radius:10px;margin-bottom:8px;display:block;" onerror="this.style.display='none'" />`
        : '';

      const popupHtml = `
        <div style="width:220px;font-family:var(--font-body),system-ui,sans-serif;">
          ${thumbHtml}
          <div style="font-size:14px;font-weight:600;color:#ffffff;line-height:1.25;">${safeName}</div>
          ${safeKannada}
          <div style="font-size:11px;color:#a1aab8;margin-top:4px;text-transform:capitalize;">
            ${safeDistrict} · ${safeCategory}
          </div>
          <div style="font-size:11px;color:#cbd5e1;margin-top:3px;">Best time: ${safeBestTime}</div>
          <div style="display:flex;gap:10px;margin-top:10px;align-items:center;">
            <a href="/destination/${encodeURIComponent(dest.id)}" style="background:#ffb627;color:#07090d;padding:5px 10px;border-radius:8px;font-size:11px;font-weight:600;text-decoration:none;">
              Details →
            </a>
            <a href="${directionsUrl}" target="_blank" rel="noreferrer noopener" style="color:#7fb0ff;font-size:11px;font-weight:500;text-decoration:none;">
              Directions ↗
            </a>
          </div>
        </div>
      `;

      marker.bindPopup(popupHtml, { maxWidth: 260 });
      marker.addTo(group);
    }

    if (bounds.length === 1) {
      map.setView(bounds[0], 12);
    } else if (bounds.length > 1) {
      map.fitBounds(bounds, { padding: [36, 36], maxZoom: 12 });
    }
  }, [destinations]);

  return (
    <div
      ref={containerRef}
      className="kadalu-map h-[460px] w-full rounded-3xl border border-white/10 sm:h-[520px]"
      aria-label="Interactive coastal Karnataka map"
    />
  );
}
