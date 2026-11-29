export type ThreatStatus = 'Critical' | 'Warning' | 'Stable';

export interface RegionMarker {
  id: string;
  name: string;
  /** real-world coordinates (WGS84) used to plot this region on the Leaflet map */
  lat: number;
  lng: number;
  status: ThreatStatus;
  activeCases: number;
  animalsAtRisk: number;
  envRisk: string;
  coordinates: string;
}

export interface AlertItem {
  id: string;
  severity: 'critical' | 'warning';
  text: string;
  timestamp: string;
}

export interface NotificationItem {
  id: string;
  text: string;
  time: string;
}

export type MinistryNavKey =
  | 'threat-matrix'
  | 'regional-analytics'
  | 'resource-allocation'
  | 'infrastructure'
  | 'security-logs';

export interface ToastMessage {
  id: string;
  text: string;
}
