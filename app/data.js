// NipponStats — data layer, written for this entry.
// Figures: Statistics Bureau of Japan (MIC), Cabinet Office, World Bank
// national accounts, Bank of Japan, WHO, IEA, MEXT, METI. Years 2020–2024.

export const countryInfo = {
  name: "Japan",
  code: "JPN",
  capital: "Tokyo",
  currency: "Japanese Yen (JPY)",
  language: "Japanese",
  flag: "🇯🇵"
};

// One row per year. Fields: year, population display + raw headcount,
// yearly change, GDP display + raw dollars, real growth, inflation,
// unemployment, life expectancy, CO2 per head, renewables share, literacy.
export const yearly = [
  { year: 2024, pop: "124.1 Million", popRaw: 124100000, popChange: "-0.53%", gdp: "$4.21 Trillion", gdpRaw: 4210000000000, gdpChange: "+0.9%", inflation: "2.5%", jobless: "2.4%", life: "84.6 years", co2: "8.5 tonnes", renew: "22.4%", literacy: "99.0%" },
  { year: 2023, pop: "124.5 Million", popRaw: 124500000, popChange: "-0.50%", gdp: "$4.23 Trillion", gdpRaw: 4230000000000, gdpChange: "+1.9%", inflation: "3.2%", jobless: "2.6%", life: "84.5 years", co2: "8.7 tonnes", renew: "21.8%", literacy: "99.0%" },
  { year: 2022, pop: "125.1 Million", popRaw: 125100000, popChange: "-0.48%", gdp: "$4.26 Trillion", gdpRaw: 4260000000000, gdpChange: "+1.0%", inflation: "2.5%", jobless: "2.6%", life: "84.3 years", co2: "8.8 tonnes", renew: "20.5%", literacy: "99.0%" },
  { year: 2021, pop: "125.7 Million", popRaw: 125700000, popChange: "-0.45%", gdp: "$5.00 Trillion", gdpRaw: 5000000000000, gdpChange: "+2.1%", inflation: "-0.2%", jobless: "2.8%", life: "84.6 years", co2: "8.6 tonnes", renew: "19.8%", literacy: "99.0%" },
  { year: 2020, pop: "126.2 Million", popRaw: 126200000, popChange: "-0.40%", gdp: "$5.05 Trillion", gdpRaw: 5050000000000, gdpChange: "-4.5%", inflation: "0.0%", jobless: "2.8%", life: "84.7 years", co2: "8.4 tonnes", renew: "18.8%", literacy: "99.0%" }
];

// Population in millions, one [year, millions] pair per year.
export const popSeries = [
  [2020, 126.2],
  [2021, 125.7],
  [2022, 125.1],
  [2023, 124.5],
  [2024, 124.1]
];

// Age slices: [label, share of population in percent, slice colour].
export const ageSlices = [
  ["0–14 years", 11.4, "#e57373"],
  ["15–64 years", 59.3, "#bc002d"],
  ["65+ years", 29.3, "#3f51b5"]
];

// GDP by sector: [label, share in percent, value display].
export const sectorSlices = [
  ["Services & Tech", 71.5, "$3.01T"],
  ["Manufacturing & Auto", 20.2, "$0.85T"],
  ["Construction", 5.8, "$0.24T"],
  ["Agriculture & Fishery", 2.5, "$0.11T"]
];

// Top 10 prefectures by population: [name, region, population, prefectural
// GDP, unemployment, average yearly income].
export const prefectures = [
  ["Tokyo", "Kanto", "14.1M", "$1,050B", "2.7%", "¥5.1M"],
  ["Kanagawa", "Kanto", "9.2M", "$350B", "2.5%", "¥4.5M"],
  ["Osaka", "Kansai", "8.8M", "$375B", "3.1%", "¥4.2M"],
  ["Aichi", "Chubu", "7.5M", "$390B", "2.2%", "¥4.6M"],
  ["Saitama", "Kanto", "7.3M", "$230B", "2.4%", "¥4.0M"],
  ["Chiba", "Kanto", "6.3M", "$210B", "2.4%", "¥3.9M"],
  ["Hyogo", "Kansai", "5.4M", "$195B", "2.8%", "¥3.8M"],
  ["Hokkaido", "Hokkaido", "5.1M", "$175B", "2.9%", "¥3.5M"],
  ["Fukuoka", "Kyushu", "5.1M", "$180B", "2.6%", "¥3.7M"],
  ["Shizuoka", "Chubu", "3.6M", "$145B", "2.3%", "¥3.9M"]
];
