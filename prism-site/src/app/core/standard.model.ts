export type RiskLevel = 'HIGH' | 'MEDIUM' | 'LOW';
export type Status = 'ACTIVE' | 'PENDING_UPDATE';
export type BodyCode = 'ICC' | 'NYC' | 'ACI' | 'ASTM';
export type Discipline =
  | 'CONCRETE'
  | 'STEEL'
  | 'ENERGY'
  | 'FIRE'
  | 'STRUCTURAL'
  | 'INSPECTIONS';

export interface Standard {
  id: string;
  body: BodyCode;
  bodyLabel: string;
  code: string;
  title: string;
  subtitle: string;
  scope: string;
  scopeCode: string;
  discipline: Discipline;
  classification: string;
  risk: RiskLevel;
  status: Status;
  edition: string;
  lastUpdated: string;
  upcodesUrl: string;
  authority: string;
  access: string[];
  features: string[];
  tags: string[];
}

export const BODY_OPTIONS: { value: 'ALL' | BodyCode; label: string }[] = [
  { value: 'ALL', label: 'All bodies' },
  { value: 'ICC', label: 'ICC' },
  { value: 'NYC', label: 'NYC DOB' },
  { value: 'ACI', label: 'ACI' },
  { value: 'ASTM', label: 'ASTM' },
];
