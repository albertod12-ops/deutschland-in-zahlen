// Germany, 2019-2024. Sources are named in the site's Sources box.
export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

// People, end of year, millions (Destatis, 2022-census basis).
export const POP = [83.2, 83.2, 83.2, 83.2, 83.1, 83.5];

// Nominal GDP, EUR billion, current prices (Destatis, Aug 2026 vintage).
export const GDP_NOM = [3474, 3404, 3713, 4011, 4255, 4387];

// Real GDP growth, % on previous year (Destatis / World Bank WDI).
export const GDP_REAL = [1.1, -3.8, 3.2, 1.4, -0.3, -0.2];

// Consumer prices, % on previous year (Destatis CPI).
export const CPI = [1.4, 0.5, 3.1, 6.9, 5.9, 2.2];

// Registered unemployment rate, % (Federal Employment Agency).
export const UNEMP = [5.0, 5.9, 5.7, 5.3, 5.7, 6.0];

// GDP per head, EUR. Destatis / IMF (2024 published as 52,530).
export const GDP_PC = [41760, 40910, 44630, 48210, 51200, 52530];

// Age structure 2024, % of population. Destatis basic indicators.
export const AGE = [
  { label: 'Under 15', pct: 13.9, mil: 11.6 },
  { label: '15 to 64', pct: 62.9, mil: 52.5 },
  { label: '65 and over', pct: 23.2, mil: 19.4 },
];

// Ten largest Länder, 2024. Population in millions (Destatis,
// 2022-census basis), share of the 83.5m national total,
// density per km2 (population over Land area), capital city.
export const LANDER = [
  { name: 'North Rhine-Westphalia', pop: 18.0, share: 21.6, dens: 528, cap: 'Düsseldorf', grp: 'west' },
  { name: 'Bavaria', pop: 13.2, share: 15.8, dens: 187, cap: 'Munich', grp: 'west' },
  { name: 'Baden-Württemberg', pop: 11.2, share: 13.4, dens: 314, cap: 'Stuttgart', grp: 'west' },
  { name: 'Lower Saxony', pop: 8.0, share: 9.6, dens: 168, cap: 'Hanover', grp: 'west' },
  { name: 'Hesse', pop: 6.4, share: 7.7, dens: 303, cap: 'Wiesbaden', grp: 'west' },
  { name: 'Rhineland-Palatinate', pop: 4.1, share: 4.9, dens: 208, cap: 'Mainz', grp: 'west' },
  { name: 'Saxony', pop: 4.1, share: 4.9, dens: 222, cap: 'Dresden', grp: 'east' },
  { name: 'Berlin', pop: 3.7, share: 4.4, dens: 4103, cap: 'Berlin', grp: 'city' },
  { name: 'Schleswig-Holstein', pop: 3.0, share: 3.6, dens: 187, cap: 'Kiel', grp: 'west' },
  { name: 'Brandenburg', pop: 2.6, share: 3.1, dens: 87, cap: 'Potsdam', grp: 'east' },
];

// Goods exports by destination, 2024, US$ billion.
// UN Comtrade via World Trade Atlas.
export const EXPORT_TO = [
  { name: 'United States', val: 156.5 },
  { name: 'Netherlands', val: 102.0 },
  { name: 'France', val: 100.6 },
  { name: 'China', val: 92.5 },
  { name: 'Italy', val: 84.0 },
];

// Headline facts for 2024, each with its source.
export const FACTS_2024 = {
  pop: '83.5 million',
  gdp: '€4,387 billion',
  growth: '−0.2%',
  cpi: '2.2%',
  unemp: '6.0%',
  gdppc: '€52,530',
  exports: '€1,555.4 billion',
  imports: '€1,316.3 billion',
  surplus: '€239.1 billion',
  debt: '62.5% of GDP',
  deficit: '−2.8% of GDP',
  medianAge: '46.3 years',
  lifeExp: '80.8 years',
  fertility: '1.39',
  immigrants: '16.1%',
  renewables: '54.4%',
  employed: '46.1 million',
  empRate: '81%',
};
