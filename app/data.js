// NusaData — every figure on this site, with its source and year.
// Figures verified against BPS, World Bank, IMF and UNDP publications,
// November 2026. Values are shown exactly as published; see the Sources page.

export const COUNTRY = {
  name: "Indonesia",
  tagline: "Statistik nasional Indonesia — angka yang bisa dicek, sumber yang jelas.",
  capital: "Jakarta",
  language: "Bahasa Indonesia",
  currency: "Rupiah (IDR)",
  provinces: 38,
  provincesYear: 2024,
  provincesSource: "BPS / UN WPP",
  areaKm2: 1892555,
  areaYear: 2024,
  areaSource: "World Bank",
};

export const OVERVIEW = [
  { key: "population", label: "Penduduk", value: "285,7 jt", note: "peringkat 4 dunia", year: 2025, source: "World Bank" },
  { key: "gdp", label: "PDB nominal", value: "US$ 1,45 T", note: "peringkat 17 dunia", year: 2025, source: "World Bank" },
  { key: "gdpCapita", label: "PDB per kapita", value: "US$ 5.060", note: "nominal", year: 2025, source: "World Bank" },
  { key: "growth", label: "Pertumbuhan ekonomi", value: "5,1%", note: "riil, tahunan", year: 2025, source: "BPS / IMF" },
  { key: "life", label: "Harapan hidup", value: "71,3 thn", note: "saat lahir", year: 2024, source: "World Bank" },
  { key: "hdi", label: "Indeks Pembangunan Manusia", value: "0,728", note: "peringkat 113 dari 193", year: 2023, source: "UNDP" },
];

export const POPULATION_SERIES = [
  { year: 2010, value: 237.6, label: "Sensus 2010" },
  { year: 2020, value: 270.2, label: "Sensus 2020" },
  { year: 2024, value: 283.5, label: "World Bank" },
  { year: 2025, value: 285.7, label: "World Bank" },
];

export const ECONOMY = {
  gdpNominal: [
    { year: 2024, value: 1.4, unit: "US$ triliun" },
    { year: 2025, value: 1.45, unit: "US$ triliun" },
  ],
  gdpPpp: [
    { year: 2024, value: 4.66, unit: "US$ triliun" },
    { year: 2025, value: 5.05, unit: "US$ triliun" },
  ],
  gdpPerCapitaNominal: [
    { year: 2024, value: 4925, unit: "US$" },
    { year: 2025, value: 5060, unit: "US$" },
  ],
  gdpPerCapitaPpp: [
    { year: 2024, value: 16558, unit: "US$" },
    { year: 2025, value: 17660, unit: "US$" },
  ],
  growth: [
    { year: 2022, value: 5.3 },
    { year: 2023, value: 5.0 },
    { year: 2024, value: 5.0 },
    { year: 2025, value: 5.1 },
  ],
  inflation: [
    { year: 2024, value: 2.3 },
    { year: 2025, value: 1.9 },
  ],
  unemployment: { value: 4.9, year: 2024, source: "BPS / IMF" },
  govDebt: { value: 37.7, year: 2024, source: "IMF", unit: "% dari PDB" },
  poverty: [
    { year: "Mar 2023", value: 9.36 },
    { year: "Mar 2024", value: 9.03 },
    { year: "Sep 2024", value: 8.57 },
    { year: "Mar 2025", value: 8.47 },
  ],
  povertyNote: {
    poorPeople: "24,06 jt jiwa (Sep 2024)",
    urban: "6,66% perkotaan",
    rural: "11,34% perdesaan",
    line: "Rp 595.242/kapita/bulan",
    source: "BPS",
  },
  gini: { value: 0.379, year: 2024, source: "BPS" },
};

export const PEOPLE = {
  lifeExpectancy: { total: 71.3, women: 73.4, men: 69.2, year: 2024, source: "World Bank" },
  medianAge: { value: 29.8, year: 2023, source: "UN WPP" },
  fertility: { value: 2.12, year: 2024, source: "World Bank", unit: "anak per perempuan" },
  density: { value: 149, year: 2023, source: "World Bank", unit: "jiwa/km²" },
  urbanShare: { value: 59.4, year: 2025, source: "World Bank", unit: "% penduduk" },
  hdi: { value: 0.728, rank: "113 dari 193", year: 2023, source: "UNDP" },
  digital: [
    { label: "Pengguna internet", value: 72.8, unit: "% penduduk", year: 2024, source: "World Bank" },
    { label: "Akses listrik", value: 99.9, unit: "% penduduk", year: 2024, source: "World Bank" },
    { label: "Langganan seluler", value: 123, unit: "per 100 penduduk", year: 2024, source: "World Bank" },
    { label: "Broadband tetap", value: 4.9, unit: "per 100 penduduk", year: 2024, source: "World Bank" },
  ],
};

export const PROVINCES = [
  { name: "Jawa Barat", capital: "Bandung", population: 50.3, share: 17.6 },
  { name: "Jawa Timur", capital: "Surabaya", population: 41.8, share: 14.6 },
  { name: "Jawa Tengah", capital: "Semarang", population: 37.9, share: 13.3 },
  { name: "Sumatera Utara", capital: "Medan", population: 15.6, share: 5.5 },
  { name: "Banten", capital: "Serang", population: 11.8, share: 4.1 },
  { name: "DKI Jakarta", capital: "Jakarta", population: 11.1, share: 3.9 },
];

export const REGIONS_NOTE = {
  text: "Enam provinsi di Pulau Jawa menampung sekitar 157 juta jiwa — lebih dari separuh penduduk Indonesia.",
  year: 2024,
  source: "BPS",
};

export const SOURCES = [
  { name: "BPS — Statistics Indonesia", what: "Kemiskinan, pengangguran, pertumbuhan PDB, provinsi", url: "bps.go.id" },
  { name: "World Bank — World Development Indicators", what: "Penduduk, PDB, harapan hidup, internet, listrik", url: "data.worldbank.org" },
  { name: "IMF — World Economic Outlook", what: "PDB PPP, inflasi, utang pemerintah", url: "imf.org" },
  { name: "UNDP — Human Development Report 2025", what: "Indeks Pembangunan Manusia 2023", url: "hdr.undp.org" },
  { name: "UN World Population Prospects 2024", what: "Usia median, proyeksi penduduk", url: "population.un.org" },
  { name: "OECD Economic Surveys: Indonesia 2024", what: "Pertumbuhan, inflasi, pasar kerja", url: "oecd.org" },
];
