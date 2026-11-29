import { Radar, BarChart3, Boxes, Factory, ScrollText } from 'lucide-react';
import type { RegionMarker, AlertItem, NotificationItem, MinistryNavKey } from './types';

export const REGION_MARKERS: RegionMarker[] = [
  {
    id: 'goygol',
    name: 'Goygol Region',
    lat: 40.573,
    lng: 46.3123,
    status: 'Critical',
    activeCases: 47,
    animalsAtRisk: 1240,
    envRisk: 'HIGH (VECTOR)',
    coordinates: '40.573°N 46.312°E',
  },
  {
    id: 'baku',
    name: 'Baku Sector',
    lat: 40.4093,
    lng: 49.8671,
    status: 'Warning',
    activeCases: 12,
    animalsAtRisk: 340,
    envRisk: 'MODERATE',
    coordinates: '40.409°N 49.867°E',
  },
  {
    id: 'ganja',
    name: 'Ganja District',
    lat: 40.6828,
    lng: 46.3606,
    status: 'Stable',
    activeCases: 0,
    animalsAtRisk: 0,
    envRisk: 'LOW',
    coordinates: '40.683°N 46.361°E',
  },
  {
    id: 'sumgayit',
    name: 'Sumgayit Zone',
    lat: 40.5892,
    lng: 49.6685,
    status: 'Warning',
    activeCases: 8,
    animalsAtRisk: 210,
    envRisk: 'MODERATE (AIRBORNE)',
    coordinates: '40.589°N 49.669°E',
  },
  {
    id: 'lankaran',
    name: 'Lankaran Belt',
    lat: 38.7529,
    lng: 48.8511,
    status: 'Critical',
    activeCases: 63,
    animalsAtRisk: 1890,
    envRisk: 'HIGH (WATERBORNE)',
    coordinates: '38.753°N 48.851°E',
  },
  {
    id: 'sheki',
    name: 'Sheki Region',
    lat: 41.1919,
    lng: 47.1706,
    status: 'Stable',
    activeCases: 2,
    animalsAtRisk: 95,
    envRisk: 'LOW',
    coordinates: '41.192°N 47.171°E',
  },
];

export const ALERT_FEED: AlertItem[] = [
  {
    id: 'a1',
    severity: 'critical',
    text: 'H5N1 outbreak confirmed in neighboring sector.',
    timestamp: '14:22 UTC',
  },
  {
    id: 'a2',
    severity: 'warning',
    text: 'Suspicious movement patterns detected at Border Check C.',
    timestamp: '13:47 UTC',
  },
  {
    id: 'a3',
    severity: 'warning',
    text: 'WOAH flags irregular livestock transit near northern corridor.',
    timestamp: '11:05 UTC',
  },
];

export const NOTIFICATIONS: NotificationItem[] = [
  { id: 'n1', text: 'New outbreak report submitted for review.', time: '2m ago' },
  { id: 'n2', text: 'Sync completed for Regional Analytics module.', time: '15m ago' },
  { id: 'n3', text: 'Security log flagged an unusual access pattern.', time: '1h ago' },
];

export const ECONOMIC_IMPACT = {
  projectedLoss: { label: 'PROJ. LOSS', value: '▲2.4M', pct: 68 },
  capitalSaved: { label: 'CAPITAL SAVED', value: '▲12.1M', pct: 84 },
};

export const MEAT_IMPORT_DEPENDENCY = {
  percent: '42.8%',
  description:
    'Nearly half of national meat supply relies on external import, leaving the sector exposed to cross-border supply shocks.',
};

export const NAV_ITEMS: { key: MinistryNavKey; label: string; icon: typeof Radar }[] = [
  { key: 'threat-matrix', label: 'Threat Matrix', icon: Radar },
  { key: 'regional-analytics', label: 'Regional Analytics', icon: BarChart3 },
  { key: 'resource-allocation', label: 'Resource Allocation', icon: Boxes },
  { key: 'infrastructure', label: 'Infrastructure', icon: Factory },
  { key: 'security-logs', label: 'Security Logs', icon: ScrollText },
];
