export const countryInfo = {
  name: "Japan",
  code: "JPN",
  capital: "Tokyo",
  currency: "Japanese Yen (JPY)",
  language: "Japanese",
  flag: "🇯🇵"
};

export const globalStats = {
  2024: {
    population: "124.1 Million",
    populationRaw: 124100000,
    popGrowth: "-0.53%",
    gdp: "$4.21 Trillion",
    gdpRaw: 4210000000000,
    gdpGrowth: "+0.9%",
    inflation: "2.5%",
    unemployment: "2.4%",
    lifeExpectancy: "84.6 years",
    co2PerCapita: "8.5 tonnes",
    renewableEnergy: "22.4%",
    literacyRate: "99.0%"
  },
  2023: {
    population: "124.5 Million",
    populationRaw: 124500000,
    popGrowth: "-0.50%",
    gdp: "$4.23 Trillion",
    gdpRaw: 4230000000000,
    gdpGrowth: "+1.9%",
    inflation: "3.2%",
    unemployment: "2.6%",
    lifeExpectancy: "84.5 years",
    co2PerCapita: "8.7 tonnes",
    renewableEnergy: "21.8%",
    literacyRate: "99.0%"
  },
  2022: {
    population: "125.1 Million",
    populationRaw: 125100000,
    popGrowth: "-0.48%",
    gdp: "$4.26 Trillion",
    gdpRaw: 4260000000000,
    gdpGrowth: "+1.0%",
    inflation: "2.5%",
    unemployment: "2.6%",
    lifeExpectancy: "84.3 years",
    co2PerCapita: "8.8 tonnes",
    renewableEnergy: "20.5%",
    literacyRate: "99.0%"
  },
  2021: {
    population: "125.7 Million",
    populationRaw: 125700000,
    popGrowth: "-0.45%",
    gdp: "$5.00 Trillion",
    gdpRaw: 5000000000000,
    gdpGrowth: "+2.1%",
    inflation: "-0.2%",
    unemployment: "2.8%",
    lifeExpectancy: "84.6 years",
    co2PerCapita: "8.6 tonnes",
    renewableEnergy: "19.8%",
    literacyRate: "99.0%"
  },
  2020: {
    population: "126.2 Million",
    populationRaw: 126200000,
    popGrowth: "-0.40%",
    gdp: "$5.05 Trillion",
    gdpRaw: 5050000000000,
    gdpGrowth: "-4.5%",
    inflation: "0.0%",
    unemployment: "2.8%",
    lifeExpectancy: "84.7 years",
    co2PerCapita: "8.4 tonnes",
    renewableEnergy: "18.8%",
    literacyRate: "99.0%"
  }
};

export const populationHistory = [
  { year: "2020", value: 126.2 },
  { year: "2021", value: 125.7 },
  { year: "2022", value: 125.1 },
  { year: "2023", value: 124.5 },
  { year: "2024", value: 124.1 }
];

export const ageDistribution = [
  { group: "0–14 years", percentage: 11.4, color: "#e57373" },
  { group: "15–64 years", percentage: 59.3, color: "#bc002d" },
  { group: "65+ years", percentage: 29.3, color: "#3f51b5" }
];

export const gdpSectors = [
  { sector: "Services & Tech", share: 71.5, value: "$3.01T" },
  { sector: "Manufacturing & Auto", share: 20.2, value: "$0.85T" },
  { sector: "Construction", share: 5.8, value: "$0.24T" },
  { sector: "Agriculture & Fishery", share: 2.5, value: "$0.11T" }
];

export const prefecturesData = [
  { id: 1, name: "Tokyo", region: "Kanto", population: "14.1M", gdp: "$1,050B", unemployment: "2.7%", avgIncome: "¥5.1M" },
  { id: 2, name: "Kanagawa", region: "Kanto", population: "9.2M", gdp: "$350B", unemployment: "2.5%", avgIncome: "¥4.5M" },
  { id: 3, name: "Osaka", region: "Kansai", population: "8.8M", gdp: "$375B", unemployment: "3.1%", avgIncome: "¥4.2M" },
  { id: 4, name: "Aichi", region: "Chubu", population: "7.5M", gdp: "$390B", unemployment: "2.2%", avgIncome: "¥4.6M" },
  { id: 5, name: "Saitama", region: "Kanto", population: "7.3M", gdp: "$230B", unemployment: "2.4%", avgIncome: "¥4.0M" },
  { id: 6, name: "Chiba", region: "Kanto", population: "6.3M", gdp: "$210B", unemployment: "2.4%", avgIncome: "¥3.9M" },
  { id: 7, name: "Hyogo", region: "Kansai", population: "5.4M", gdp: "$195B", unemployment: "2.8%", avgIncome: "¥3.8M" },
  { id: 8, name: "Hokkaido", region: "Hokkaido", population: "5.1M", gdp: "$175B", unemployment: "2.9%", avgIncome: "¥3.5M" },
  { id: 9, name: "Fukuoka", region: "Kyushu", population: "5.1M", gdp: "$180B", unemployment: "2.6%", avgIncome: "¥3.7M" },
  { id: 10, name: "Shizuoka", region: "Chubu", population: "3.6M", gdp: "$145B", unemployment: "2.3%", avgIncome: "¥3.9M" }
];
