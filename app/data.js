// Indonesia national statistics, retrieved 28 November 2026 from the
// World Bank World Development Indicators (WDI) API. Series run
// 2014-2024; headline figures use the latest year available.

export const SOURCE = 'World Bank, World Development Indicators (retrieved 28 Nov 2026)';

export const YEARS = [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

export const SERIES = {
  population: {
    label: 'Population, total', unit: 'people', code: 'SP.POP.TOTL',
    values: [258877399, 261799249, 264627418, 267346658, 269951846, 272489381, 274814866, 276758053, 278830529, 281190067, 283487931],
    format: (v) => (v / 1e6).toFixed(1) + ' M',
  },
  gdp: {
    label: 'GDP (current US$)', unit: 'US$', code: 'NY.GDP.MKTP.CD',
    values: [890.8, 860.9, 931.9, 1015.6, 1042.3, 1119.1, 1059.1, 1186.5, 1319.1, 1371.2, 1396.3],
    format: (v) => '$' + v.toFixed(0) + ' bn',
  },
  lifeExpectancy: {
    label: 'Life expectancy at birth', unit: 'years', code: 'SP.DYN.LE00.IN',
    values: [69.29, 69.52, 69.73, 69.95, 70.08, 70.35, 68.82, 67.45, 70.93, 71.15, 71.29],
    format: (v) => v.toFixed(1) + ' yrs',
  },
  internet: {
    label: 'Individuals using the Internet', unit: '% of population', code: 'IT.NET.USER.ZS',
    values: [17.1, 22.1, 25.4, 32.3, 39.9, 47.7, 53.7, 62.1, 66.5, 69.2, 72.8],
    format: (v) => v.toFixed(1) + '%',
  },
  inflation: {
    label: 'Inflation, consumer prices', unit: 'annual %', code: 'FP.CPI.TOTL.ZG',
    values: [6.39, 6.36, 3.53, 3.81, 3.20, 3.03, 1.92, 1.56, 4.21, 3.67, 2.18],
    format: (v) => v.toFixed(1) + '%',
  },
};

export const HEADLINES = [
  { label: 'Population (2024)', value: '283.5 million', note: '4th most populous country', section: 'population' },
  { label: 'GDP (2024)', value: '$1.40 trillion', note: 'Largest economy in Southeast Asia', section: 'economy' },
  { label: 'GDP per capita (2024)', value: '$4,925', note: 'Upper-middle income', section: 'economy' },
  { label: 'Life expectancy (2024)', value: '71.3 years', note: 'Recovered past pre-COVID levels', section: 'health' },
  { label: 'Internet users (2024)', value: '72.8%', note: 'Up from 17.1% a decade ago', section: 'connectivity' },
  { label: 'Inflation (2024)', value: '2.2%', note: 'Inside Bank Indonesia’s target band', section: 'economy' },
  { label: 'Unemployment (2024)', value: '3.3%', note: 'ILO modelled estimate', section: 'economy' },
  { label: 'Urban population (2024)', value: '58.8%', note: 'Jakarta metro ≈ 10.6 M', section: 'population' },
];

export const SECTIONS = [
  {
    id: 'population', title: 'Population',
    intro: 'Indonesia is the world’s fourth most populous country. Growth has slowed to under 1% a year as fertility settles near replacement level, while cities keep absorbing a rising share of the nation.',
    charts: ['population'],
    facts: [
      { label: 'Population 2024', value: '283,487,931', code: 'SP.POP.TOTL' },
      { label: 'Urban share 2024', value: '58.8%', code: 'SP.URB.TOTL.IN.ZS' },
      { label: 'Fertility rate 2024', value: '2.12 births per woman', code: 'SP.DYN.TFRT.IN' },
      { label: 'Population 2014', value: '258,877,399', code: 'SP.POP.TOTL' },
    ],
  },
  {
    id: 'economy', title: 'Economy',
    intro: 'A $1.4 trillion economy built on commodities, manufacturing and a vast domestic market. The COVID dip of 2020 is visible in the GDP line; inflation spiked in 2022 and has since cooled back into target.',
    charts: ['gdp', 'inflation'],
    facts: [
      { label: 'GDP 2024', value: '$1,396.3 billion', code: 'NY.GDP.MKTP.CD' },
      { label: 'GDP per capita 2024', value: '$4,925', code: 'NY.GDP.PCAP.CD' },
      { label: 'Unemployment 2024', value: '3.30% of labour force', code: 'SL.UEM.TOTL.ZS' },
      { label: 'Exports 2024', value: '22.3% of GDP', code: 'NE.EXP.GNFS.ZS' },
      { label: 'Gini index 2024', value: '34.9', code: 'SI.POV.GINI' },
    ],
  },
  {
    id: 'health', title: 'Health & Education',
    intro: 'Life expectancy fell sharply in 2021 as COVID-19 swept the archipelago, then recovered to a record 71.3 years. Adult literacy stands at 96%, and near-universal electricity access underpins both.',
    charts: ['lifeExpectancy'],
    facts: [
      { label: 'Life expectancy 2024', value: '71.3 years', code: 'SP.DYN.LE00.IN' },
      { label: 'Life expectancy 2021 (COVID low)', value: '67.5 years', code: 'SP.DYN.LE00.IN' },
      { label: 'Adult literacy 2020', value: '96.0%', code: 'SE.ADT.LITR.ZS' },
      { label: 'Access to electricity 2024', value: '99.9%', code: 'EG.ELC.ACCS.ZS' },
    ],
  },
  {
    id: 'environment', title: 'Environment',
    intro: 'Half of Indonesia’s land is still forest — the world’s third-largest rainforest — while per-capita CO₂ emissions remain modest by global standards at under 3 tonnes.',
    charts: [],
    facts: [
      { label: 'Forest area 2024', value: '50.7% of land area', code: 'AG.LND.FRST.ZS' },
      { label: 'CO₂ per capita 2024', value: '2.87 t CO₂e', code: 'EN.GHG.CO2.PC.CE.AR5' },
      { label: 'CO₂ per capita 2020', value: '2.17 t CO₂e', code: 'EN.GHG.CO2.PC.CE.AR5' },
      { label: 'Forest area 2018', value: '50.8% of land area', code: 'AG.LND.FRST.ZS' },
    ],
  },
  {
    id: 'connectivity', title: 'Connectivity',
    intro: 'The archipelago went online in a decade: internet use quadrupled from 17% to 73% of the population, and there are now more mobile subscriptions than people.',
    charts: ['internet'],
    facts: [
      { label: 'Internet users 2024', value: '72.8% of population', code: 'IT.NET.USER.ZS' },
      { label: 'Internet users 2014', value: '17.1% of population', code: 'IT.NET.USER.ZS' },
      { label: 'Mobile subscriptions 2024', value: '122.5 per 100 people', code: 'IT.CEL.SETS.P2' },
      { label: 'Access to electricity 2024', value: '99.9%', code: 'EG.ELC.ACCS.ZS' },
    ],
  },
];
