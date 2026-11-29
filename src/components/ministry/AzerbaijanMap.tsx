import { useEffect, useRef } from 'react';
import type { MutableRefObject } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Tooltip, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './territoryMap.css';
import RegionPopup from './RegionPopup';
import type { RegionMarker } from '../../pages/ministry/types';

const AZERBAIJAN_CENTER: [number, number] = [40.1, 47.5];
const DEFAULT_ZOOM = 7;

const STATUS_COLOR: Record<RegionMarker['status'], string> = {
  Critical: '#ef4444',
  Warning: '#f59e0b',
  Stable: '#38bdf8',
};

function createMarkerIcon(status: RegionMarker['status'], quarantined: boolean) {
  const color = STATUS_COLOR[status];
  const ring = quarantined
    ? '<span style="position:absolute;inset:-9px;border-radius:9999px;border:2px dashed rgba(255,255,255,.65);"></span>'
    : '';

  const glyph =
    status === 'Warning'
      ? `<svg width="18" height="18" viewBox="0 0 24 24" style="position:relative;filter:drop-shadow(0 0 6px ${color});">
           <path d="M12 2 L22 20 L2 20 Z" fill="${color}" stroke="#0b0e13" stroke-width="1.5" stroke-linejoin="round" />
         </svg>`
      : `<span style="position:relative;width:14px;height:14px;border-radius:9999px;background:${color};border:2px solid #0b0e13;box-shadow:0 0 10px ${color};display:block;"></span>`;

  const html = `
    <div style="position:relative;width:24px;height:24px;display:flex;align-items:center;justify-content:center;">
      <span style="position:absolute;width:20px;height:20px;border-radius:9999px;background:${color};opacity:.4;animation:threatMarkerPing 1.8s cubic-bezier(0,0,0.2,1) infinite;"></span>
      ${glyph}
      ${ring}
    </div>
  `;

  return L.divIcon({
    html,
    className: 'threat-marker-icon',
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12],
  });
}

/** Leaflet only measures its container on mount; re-measure whenever the panel is resized. */
function MapResizeHandler({ triggerKey }: { triggerKey: unknown }) {
  const map = useMap();
  useEffect(() => {
    const id = setTimeout(() => map.invalidateSize(), 260);
    return () => clearTimeout(id);
  }, [map, triggerKey]);
  return null;
}

/** Imperatively re-centers the map on a focus region (react-leaflet ignores prop changes to center/zoom after mount). */
function FocusRegionHandler({ marker, zoom }: { marker: RegionMarker | null; zoom: number }) {
  const map = useMap();
  useEffect(() => {
    if (marker) map.setView([marker.lat, marker.lng], zoom);
  }, [map, marker, zoom]);
  return null;
}

interface AzerbaijanMapProps {
  markers: RegionMarker[];
  quarantined: Set<string>;
  selectedMarkerId: string | null;
  onSelectMarker: (id: string) => void;
  onCloseMarker: () => void;
  onIsolate: (regionId: string, regionName: string) => void;
  onDetails: (regionId: string) => void;
  showLabels: boolean;
  heatView: boolean;
  expanded: boolean;
  /** Optional: when set, the map centers/zooms on this region and draws a dashed selection ring around it. */
  focusRegionId?: string;
  focusZoom?: number;
}

export default function AzerbaijanMap({
  markers,
  quarantined,
  onSelectMarker,
  onCloseMarker,
  onIsolate,
  onDetails,
  showLabels,
  heatView,
  expanded,
  focusRegionId,
  focusZoom = 9,
}: AzerbaijanMapProps) {
  const markerRefs = useRef<Record<string, L.Marker | null>>({}) as MutableRefObject<
    Record<string, L.Marker | null>
  >;

  const focusMarker = focusRegionId ? (markers.find((m) => m.id === focusRegionId) ?? null) : null;
  const initialCenter: [number, number] = focusMarker
    ? [focusMarker.lat, focusMarker.lng]
    : AZERBAIJAN_CENTER;
  const initialZoom = focusMarker ? focusZoom : DEFAULT_ZOOM;

  return (
    <div
      className={`relative w-full ${expanded ? 'aspect-[16/7]' : 'aspect-[5/3]'} rounded-2xl overflow-hidden border border-[#1c2530] shadow-[0_0_24px_rgba(34,211,238,0.08)]`}
    >
      <MapContainer
        center={initialCenter}
        zoom={initialZoom}
        minZoom={5}
        maxZoom={13}
        scrollWheelZoom
        className="w-full h-full"
      >
        <MapResizeHandler triggerKey={expanded} />
        {focusMarker && <FocusRegionHandler marker={focusMarker} zoom={focusZoom} />}

        {focusMarker && (
          <Circle
            center={[focusMarker.lat, focusMarker.lng]}
            radius={14000}
            pathOptions={{
              color: '#FFD400',
              weight: 2,
              dashArray: '6 6',
              fillColor: '#FFD400',
              fillOpacity: 0.06,
            }}
          />
        )}

        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          subdomains="abc"
        />

        {heatView &&
          markers
            .filter((m) => m.status === 'Critical' || m.status === 'Warning')
            .map((m) => (
              <Circle
                key={`heat-${m.id}`}
                center={[m.lat, m.lng]}
                radius={22000}
                pathOptions={{
                  color: STATUS_COLOR[m.status],
                  weight: 0,
                  fillColor: STATUS_COLOR[m.status],
                  fillOpacity: 0.18,
                }}
              />
            ))}

        {markers.map((marker) => {
          const isQuarantined = quarantined.has(marker.id);
          return (
            <Marker
              key={marker.id}
              position={[marker.lat, marker.lng]}
              icon={createMarkerIcon(marker.status, isQuarantined)}
              ref={(instance) => {
                markerRefs.current[marker.id] = instance;
              }}
              eventHandlers={{
                click: () => onSelectMarker(marker.id),
                popupclose: () => onCloseMarker(),
              }}
            >
              {(showLabels || marker.id === focusRegionId) && (
                <Tooltip
                  permanent
                  direction="top"
                  offset={[0, -12]}
                  className="threat-marker-tooltip"
                >
                  {marker.name}
                </Tooltip>
              )}

              <Popup className="threat-region-popup" minWidth={256} maxWidth={280}>
                <RegionPopup
                  region={marker}
                  isQuarantined={isQuarantined}
                  onClose={() => markerRefs.current[marker.id]?.closePopup()}
                  onIsolate={() => onIsolate(marker.id, marker.name)}
                  onDetails={() => onDetails(marker.id)}
                />
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
