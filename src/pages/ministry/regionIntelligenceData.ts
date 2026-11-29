export type RiskLevel = 'HIGH' | 'MODERATE' | 'LOW';
export type DiseaseSeverity = 'High' | 'Moderate' | 'Low';
export type VerificationStatus = 'VERIFIED' | 'PENDING VERIFICATION' | 'CLEARED';
export type EnvRiskLevel = 'HIGH' | 'MODERATE' | 'LOW';

export interface DiseaseEntry {
  name: string;
  severity: DiseaseSeverity;
  verification: VerificationStatus;
}

export interface RegionIntelligence {
  riskLevel: RiskLevel;
  biosecurityReadiness: number;
  registeredFarms: number;
  vetUnitsActive: number;
  diseases: DiseaseEntry[];
  vetStats: {
    busy: number;
    available: number;
    avgResponseMins: number;
  };
  environmental: {
    tempAnomalyC: number;
    droughtProbPct: number;
    standingWaterRisk: EnvRiskLevel;
  };
  /** relative disease-risk index over the next 14 days, index 0 = today */
  forecast14Day: number[];
}

/** Short place name used in this page's heading, e.g. "Goygol Regional Intelligence". */
export const REGION_SHORT_NAMES: Record<string, string> = {
  goygol: 'Goygol',
  baku: 'Baku',
  ganja: 'Ganja',
  sumgayit: 'Sumgayit',
  lankaran: 'Lankaran',
  sheki: 'Sheki',
};

export const REGION_INTELLIGENCE: Record<string, RegionIntelligence> = {
  goygol: {
    riskLevel: 'HIGH',
    biosecurityReadiness: 58,
    registeredFarms: 312,
    vetUnitsActive: 8,
    diseases: [
      { name: 'FMD (Foot-and-Mouth Disease)', severity: 'High', verification: 'VERIFIED' },
      { name: 'Brucellosis', severity: 'Moderate', verification: 'PENDING VERIFICATION' },
    ],
    vetStats: { busy: 6, available: 2, avgResponseMins: 45 },
    environmental: { tempAnomalyC: 2.4, droughtProbPct: 65, standingWaterRisk: 'HIGH' },
    forecast14Day: [42, 45, 47, 50, 55, 58, 60, 64, 68, 70, 74, 77, 80, 84],
  },
  baku: {
    riskLevel: 'MODERATE',
    biosecurityReadiness: 74,
    registeredFarms: 96,
    vetUnitsActive: 5,
    diseases: [
      { name: 'Avian Influenza (LPAI)', severity: 'Moderate', verification: 'PENDING VERIFICATION' },
      { name: 'Newcastle Disease', severity: 'Low', verification: 'CLEARED' },
    ],
    vetStats: { busy: 3, available: 2, avgResponseMins: 28 },
    environmental: { tempAnomalyC: 1.1, droughtProbPct: 22, standingWaterRisk: 'LOW' },
    forecast14Day: [18, 19, 20, 19, 21, 22, 24, 23, 25, 26, 27, 26, 28, 29],
  },
  ganja: {
    riskLevel: 'LOW',
    biosecurityReadiness: 88,
    registeredFarms: 204,
    vetUnitsActive: 4,
    diseases: [{ name: 'Lumpy Skin Disease', severity: 'Low', verification: 'CLEARED' }],
    vetStats: { busy: 1, available: 4, avgResponseMins: 19 },
    environmental: { tempAnomalyC: 0.6, droughtProbPct: 15, standingWaterRisk: 'LOW' },
    forecast14Day: [8, 8, 7, 9, 8, 7, 6, 7, 6, 5, 6, 5, 4, 5],
  },
  sumgayit: {
    riskLevel: 'MODERATE',
    biosecurityReadiness: 69,
    registeredFarms: 58,
    vetUnitsActive: 3,
    diseases: [{ name: 'Avian Influenza (H5N1)', severity: 'Moderate', verification: 'PENDING VERIFICATION' }],
    vetStats: { busy: 2, available: 1, avgResponseMins: 33 },
    environmental: { tempAnomalyC: 1.8, droughtProbPct: 30, standingWaterRisk: 'MODERATE' },
    forecast14Day: [22, 24, 25, 27, 26, 29, 31, 30, 33, 35, 34, 37, 39, 41],
  },
  lankaran: {
    riskLevel: 'HIGH',
    biosecurityReadiness: 51,
    registeredFarms: 401,
    vetUnitsActive: 10,
    diseases: [
      { name: 'Avian Influenza (H5N1)', severity: 'High', verification: 'VERIFIED' },
      { name: 'Waterborne Parasitic Outbreak', severity: 'High', verification: 'VERIFIED' },
    ],
    vetStats: { busy: 8, available: 2, avgResponseMins: 52 },
    environmental: { tempAnomalyC: 2.9, droughtProbPct: 12, standingWaterRisk: 'HIGH' },
    forecast14Day: [55, 58, 60, 63, 66, 70, 73, 76, 80, 83, 85, 88, 90, 93],
  },
  sheki: {
    riskLevel: 'LOW',
    biosecurityReadiness: 91,
    registeredFarms: 143,
    vetUnitsActive: 3,
    diseases: [{ name: 'Anthrax (suspected)', severity: 'Low', verification: 'PENDING VERIFICATION' }],
    vetStats: { busy: 1, available: 3, avgResponseMins: 21 },
    environmental: { tempAnomalyC: 0.4, droughtProbPct: 10, standingWaterRisk: 'LOW' },
    forecast14Day: [4, 5, 4, 5, 6, 5, 4, 5, 6, 5, 4, 3, 4, 3],
  },
};
