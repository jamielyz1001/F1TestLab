export type F1ComponentKey = 'monocoque' | 'seat' | 'aerodynamics' | 'fuel' | 'biometric';

export interface CommercialExtension {
  title: string;
  category: string;
  description: string;
  marketPotential: 'High' | 'Medium' | 'Emerging';
  techReadiness: number; // 1-9 (TRL level)
  icon: string;
}

export interface F1ComponentDetail {
  id: F1ComponentKey;
  name: string;
  chineseName: string;
  tagline: string;
  description: string;
  techSpec: { [key: string]: string };
  f1Application: string;
  commercialExtensions: CommercialExtension[];
}

export interface SeatingSensorData {
  heartRate: number;
  breathingRate: number;
  stressLevel: number; // 0-100
  gForceImpact: number; // Gs
  pressureCoverage: number; // % optimal contact
}

export interface FuelRatioState {
  bioBiomass: number; // 0-100
  eMethanol: number; // 0-100
  cellulosicHydrocarbon: number; // 0-100
}

export interface FuelMetrics {
  octane: number;
  energyDensity: number; // MJ/kg
  co2Reduction: number; // %
  engineTempTolerance: number; // °C
}

export interface WindTunnelState {
  windSpeed: number; // km/h
  wingAngle: number; // degrees
  profileFlexibility: number; // 0-100%
  narrowBodyMode: boolean;
}

export interface WindTunnelMetrics {
  dragCoefficient: number;
  liftCoefficient: number;
  downforce: number; // Newtons
  efficiencyScore: number; // 0-100
}

export interface AIAnalysisRequest {
  componentType: string;
  formulationName: string;
  customIngredients: string;
  engineeringIntent: string;
}

export interface AIAnalysisResponse {
  score: number;
  feasibility: string;
  technicalStrengths: string[];
  civilChallenges: string[];
  recommendedMarkets: string[];
  chemStructureNotes: string;
  reportMarkdown: string;
}
