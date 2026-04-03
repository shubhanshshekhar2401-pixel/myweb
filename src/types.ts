export interface CaseStudy {
  id: string;
  name: string;
  location: string;
  areaMetric: number;
  totalEmissions: number;
  baselineScore: number;
  energyMultiplier: number;
  assetMultiplier: number;
  statusMultiplier: number;
  finalScore: number;
  description: string;
  sectorInsights: string;
  category: 'Education' | 'Industrial' | 'Commercial' | 'Residential' | 'Energy' | 'Technology' | 'FMCG';
  drivers: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'infosys-global',
    name: 'Infosys',
    location: 'Global',
    areaMetric: 29700000,
    totalEmissions: 226701.00,
    baselineScore: 131.01,
    energyMultiplier: 1.777,
    assetMultiplier: 1.2,
    statusMultiplier: 1.5,
    finalScore: 419.10,
    description: 'Global sustainability leader with 6 consecutive years of carbon neutrality and massive green-certified infrastructure.',
    sectorInsights: 'IT Services: Dominates through the "Status Multiplier" (1.5x) for neutrality and aggressive renewable adoption (77.7% in India).',
    category: 'Technology',
    drivers: ['6 Years Carbon Neutrality', 'LEED Platinum Campus (Pune)', '77.7% Renewable Energy'],
  },
  {
    id: 'iocl-avg-site',
    name: 'IOCL',
    location: 'India',
    areaMetric: 150000000,
    totalEmissions: 432196.53,
    baselineScore: 347.06,
    energyMultiplier: 1.0007,
    assetMultiplier: 1.0,
    statusMultiplier: 1.0,
    finalScore: 347.30,
    description: 'Heavy industry giant with massive spatial footprint, achieving high baseline productivity through sheer scale.',
    sectorInsights: 'Energy: High baseline score due to vast operational areas, but lacks the strategic multipliers of technology leaders.',
    category: 'Energy',
    drivers: ['Scale-based spatial productivity', 'Industrial process optimization'],
  },
  {
    id: 'tcs-uk',
    name: 'TCS UK',
    location: 'United Kingdom',
    areaMetric: 1000000,
    totalEmissions: 8413.70,
    baselineScore: 118.85,
    energyMultiplier: 2.0,
    assetMultiplier: 1.0,
    statusMultiplier: 1.0,
    finalScore: 237.70,
    description: 'Achieved 100% renewable energy in specific regions, doubling its productivity score through the Energy Multiplier.',
    sectorInsights: 'IT Services: Demonstrates the power of the 2.0x Energy Multiplier by sourcing 100% renewable electricity.',
    category: 'Technology',
    drivers: ['100% Renewable Energy (UK)', 'Zero Scope 2 Emissions'],
  },
  {
    id: 'intellect-avg-site',
    name: 'Intellect',
    location: 'India',
    areaMetric: 30000,
    totalEmissions: 470.86,
    baselineScore: 63.71,
    energyMultiplier: 1.286,
    assetMultiplier: 1.1,
    statusMultiplier: 1.0,
    finalScore: 90.13,
    description: 'Focuses on specialized campuses and natural gas retrofits to boost operational efficiency.',
    sectorInsights: 'IT Services: Utilizes a mix of renewable energy and asset targets to improve its sustainability rank.',
    category: 'Technology',
    drivers: ['Natural Gas Retrofits', 'LEED-Selected Facilities'],
  },
  {
    id: 'birlasoft-pune-site',
    name: 'Birlasoft',
    location: 'Pune, India',
    areaMetric: 392040,
    totalEmissions: 8426.00,
    baselineScore: 46.53,
    energyMultiplier: 1.05,
    assetMultiplier: 1.0,
    statusMultiplier: 1.0,
    finalScore: 48.86,
    description: 'Optimizing localized footprints through specialized campuses and renewable energy estimates.',
    sectorInsights: 'IT Services: Steady progress in spatial efficiency through localized footprint optimization.',
    category: 'Technology',
    drivers: ['Localized Footprint Optimization', 'Renewable Energy Adoption'],
  },
  {
    id: 'britannia-avg-unit',
    name: 'Britannia',
    location: 'India',
    areaMetric: 1250000,
    totalEmissions: 133846.03,
    baselineScore: 9.34,
    energyMultiplier: 1.10,
    assetMultiplier: 1.0,
    statusMultiplier: 1.0,
    finalScore: 10.27,
    description: 'Energy-intensive manufacturing faces a "Carbon Penalty" due to massive Scope 3 emissions.',
    sectorInsights: 'FMCG: Lowest rank due to high energy density and significant value chain footprint relative to area.',
    category: 'FMCG',
    drivers: ['Supply Chain Decarbonization', 'Process Optimization'],
  },
];
