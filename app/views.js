// NusaData — one renderer per page. Each page is built from data.js only;
// every figure is shown with its source and year.

import { COUNTRY, OVERVIEW, POPULATION_SERIES, ECONOMY, PEOPLE, PROVINCES, REGIONS_NOTE, SOURCES } from "./data.js";
import { barChart, hbarChart, gauge } from "./charts.js";

function cite(source, year) {
  return '<p class="cite">Sumber: ' + source + " · " + year + "</p>";
}

// Indonesian decimal format: comma, not dot.
function fmt(n, d) {
  return n.toFixed(d === undefined ? 1 : d).replace(".", ",");
}

function statCard(item) {
  return '<article class="card"><p class="card-label">' + item.label + "</p>" +
    '<p class="card-value">' + item.value + "</p>" +
    '<p class="card-note">' + item.note + "</p>" +
    cite(item.source, item.year) + "</article>";
}

export function viewOverview() {
  const cards = OVERVIEW.map(statCard).join("");
  const pop = POPULATION_SERIES.map((p) => ({ label: String(p.year), value: p.value, note: p.label }));
  return '<section class="hero">' +
    "<h1>Indonesia, dalam angka.</h1>" +
    "<p>Statistik nasional Indonesia yang bisa dicek: penduduk, ekonomi, kesehatan, dan daerah — " +
    "setiap angka disertai sumber dan tahunnya.</p>" +
    '<p class="hero-meta">' + COUNTRY.provinces + " provinsi · Ibu kota " + COUNTRY.capital +
    " · Bahasa " + COUNTRY.language + " · " + COUNTRY.currency + "</p></section>" +
    '<section class="grid">' + cards + "</section>" +
    '<section class="panel"><h2>Pertumbuhan penduduk</h2>' +
    "<p>Dari sensus ke sensus, penduduk Indonesia naik dari 237,6 juta (2010) menjadi 285,7 juta (2025).</p>" +
    barChart(pop, { unit: "", decimals: 1 }) +
    cite("Sensus BPS 2010 &amp; 2020; World Bank 2024–2025", "2010–2025") + "</section>" +
    '<section class="panel"><h2>Mulai dari mana?</h2><ul class="links">' +
    '<li><a href="#/economy">Ekonomi — PDB, pertumbuhan, kemiskinan</a></li>' +
    '<li><a href="#/people">Penduduk — harapan hidup, pendidikan, digital</a></li>' +
    '<li><a href="#/regions">Daerah — provinsi terpadat di Indonesia</a></li>' +
    '<li><a href="#/sources">Sumber — dari mana semua angka ini berasal</a></li>' +
    "</ul></section>";
}

let economyMode = "nominal";

export function viewEconomy() {
  const gdp = economyMode === "nominal" ? ECONOMY.gdpNominal : ECONOMY.gdpPpp;
  const perCapita = economyMode === "nominal" ? ECONOMY.gdpPerCapitaNominal : ECONOMY.gdpPerCapitaPpp;
  const rows = gdp.map((g) => {
    const pc = perCapita.find((p) => p.year === g.year);
    return "<tr><td>" + g.year + "</td><td>US$ " + g.value.toFixed(2) + " T</td><td>US$ " +
      pc.value.toLocaleString("en-US") + "</td></tr>";
  }).join("");
  const growth = ECONOMY.growth.map((g) => ({ label: String(g.year), value: g.value, note: "" }));
  const poverty = ECONOMY.poverty.map((p) => ({ label: p.year, value: p.value, note: "" }));
  return '<section class="hero"><h1>Ekonomi</h1>' +
    "<p>Ukuran ekonomi Indonesia, seberapa cepat ia tumbuh, dan siapa yang tertinggal.</p></section>" +
    '<section class="panel"><div class="panel-head"><h2>Produk Domestik Bruto</h2>' +
    '<div class="toggle" role="group" aria-label="Jenis PDB">' +
    '<button type="button" data-mode="nominal" class="' + (economyMode === "nominal" ? "on" : "") + '">Nominal</button>' +
    '<button type="button" data-mode="ppp" class="' + (economyMode === "ppp" ? "on" : "") + '">PPP</button>' +
    "</div></div>" +
    '<table class="table"><thead><tr><th>Tahun</th><th>PDB ' +
    (economyMode === "nominal" ? "nominal" : "PPP") + '</th><th>Per kapita</th></tr></thead><tbody>' + rows + "</tbody></table>" +
    cite(economyMode === "nominal" ? "World Bank" : "IMF / World Bank", "2024–2025") + "</section>" +
    '<section class="panel"><h2>Pertumbuhan ekonomi riil</h2>' +
    "<p>Empat tahun terakhir, ekonomi tumbuh sekitar 5% setiap tahun.</p>" +
    barChart(growth, { unit: "%", decimals: 1 }) +
    cite("BPS / OECD / IMF", "2022–2025") + "</section>" +
    '<section class="panel"><h2>Kemiskinan terus turun</h2>' +
    "<p>September 2024 mencatat angka kemiskinan terendah sepanjang sejarah pencatatan BPS: 8,57%.</p>" +
    barChart(poverty, { unit: "%", decimals: 2 }) +
    "<p>" + ECONOMY.povertyNote.poorPeople + " · " + ECONOMY.povertyNote.urban + " · " +
    ECONOMY.povertyNote.rural + " · Garis kemiskinan " + ECONOMY.povertyNote.line + ".</p>" +
    cite("BPS", "Mar 2023 – Mar 2025") + "</section>" +
    '<section class="grid">' +
    '<article class="card"><p class="card-label">Inflasi</p><p class="card-value">2,3% (2024) · 1,9% (2025)</p><p class="card-note">Indeks harga konsumen</p>' + cite("IMF", "2024–2025") + "</article>" +
    '<article class="card"><p class="card-label">Pengangguran terbuka</p><p class="card-value">' + ECONOMY.unemployment.value + '%</p><p class="card-note">Tingkat pengangguran terbuka</p>' + cite(ECONOMY.unemployment.source, ECONOMY.unemployment.year) + "</article>" +
    '<article class="card"><p class="card-label">Utang pemerintah</p><p class="card-value">' + ECONOMY.govDebt.value + '%</p><p class="card-note">' + ECONOMY.govDebt.unit + "</p>" + cite(ECONOMY.govDebt.source, ECONOMY.govDebt.year) + "</article>" +
    '<article class="card"><p class="card-label">Ketimpangan (Gini)</p><p class="card-value">' + fmt(ECONOMY.gini.value, 3) + '</p><p class="card-note">0 = merata sempurna</p>' + cite(ECONOMY.gini.source, ECONOMY.gini.year) + "</article>" +
    "</section>";
}

export function setEconomyMode(mode) {
  economyMode = mode === "ppp" ? "ppp" : "nominal";
}

export function viewPeople() {
  const le = PEOPLE.lifeExpectancy;
  const digital = PEOPLE.digital.map((d) => ({
    label: d.label, value: d.value, display: fmt(d.value, d.value % 1 === 0 ? 0 : 1) + d.unit.replace("per 100 penduduk", "/100").replace("% penduduk", "%"),
  }));
  return '<section class="hero"><h1>Penduduk</h1>' +
    "<p>Siapa orang Indonesia: berapa lama mereka hidup, berapa usia mereka, dan seberapa terhubung mereka.</p></section>" +
    '<section class="panel"><h2>Harapan hidup saat lahir</h2>' +
    hbarChart([
      { label: "Perempuan", value: le.women, display: fmt(le.women, 1) + " thn" },
      { label: "Laki-laki", value: le.men, display: fmt(le.men, 1) + " thn" },
      { label: "Total", value: le.total, display: fmt(le.total, 1) + " thn" },
    ], { maxValue: 80 }) +
    cite(le.source, le.year) + "</section>" +
    '<section class="grid">' +
    '<article class="card"><p class="card-label">Usia median</p><p class="card-value">' + PEOPLE.medianAge.value + ' thn</p><p class="card-note">Setengah penduduk lebih muda dari ini</p>' + cite(PEOPLE.medianAge.source, PEOPLE.medianAge.year) + "</article>" +
    '<article class="card"><p class="card-label">Angka kelahiran</p><p class="card-value">' + PEOPLE.fertility.value + '</p><p class="card-note">' + PEOPLE.fertility.unit + "</p>" + cite(PEOPLE.fertility.source, PEOPLE.fertility.year) + "</article>" +
    '<article class="card"><p class="card-label">Kepadatan penduduk</p><p class="card-value">' + PEOPLE.density.value + '</p><p class="card-note">' + PEOPLE.density.unit + "</p>" + cite(PEOPLE.density.source, PEOPLE.density.year) + "</article>" +
    '<article class="card"><p class="card-label">Penduduk perkotaan</p><p class="card-value">' + PEOPLE.urbanShare.value + '%</p><p class="card-note">' + PEOPLE.urbanShare.unit + "</p>" + cite(PEOPLE.urbanShare.source, PEOPLE.urbanShare.year) + "</article>" +
    "</section>" +
    '<section class="panel"><h2>Indeks Pembangunan Manusia</h2>' +
    '<p class="big">' + fmt(PEOPLE.hdi.value, 3) + ' <span>— ' + PEOPLE.hdi.rank + "</span></p>" +
    gauge(PEOPLE.hdi.value, 1) +
    "<p>Kategori pembangunan manusia “tinggi” menurut UNDP — naik dari 0,531 pada 1990.</p>" +
    cite(PEOPLE.hdi.source, PEOPLE.hdi.year) + "</section>" +
    '<section class="panel"><h2>Indonesia yang terhubung</h2>' +
    hbarChart(digital, { maxValue: 130 }) +
    cite("World Bank", "2024") + "</section>";
}

let regionSort = "population";
let regionQuery = "";

export function setRegionSort(mode) {
  regionSort = mode === "name" ? "name" : "population";
}

export function setRegionQuery(q) {
  regionQuery = q.trim().toLowerCase();
}

export function viewRegions() {
  const q = regionQuery;
  let list = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q));
  if (regionSort === "name") list = list.slice().sort((a, b) => a.name.localeCompare(b.name, "id"));
  else list = list.slice().sort((a, b) => b.population - a.population);
  const bars = list.map((p) => ({ label: p.name, value: p.population, display: fmt(p.population, 1) + " jt" }));
  const rows = list.map((p) => "<tr><td>" + p.name + "</td><td>" + p.capital + "</td><td>" +
    fmt(p.population, 1) + " jt</td><td>" + fmt(p.share, 1) + "%</td></tr>").join("");
  return '<section class="hero"><h1>Daerah</h1>' +
    "<p>Di mana orang Indonesia tinggal: enam provinsi terpadat, semuanya kecuali satu berada di Pulau Jawa.</p></section>" +
    '<section class="panel"><h2>Provinsi terpadat</h2>' +
    '<div class="controls"><label>Cari provinsi <input type="search" id="region-search" placeholder="mis. Jawa" value="' + regionQuery + '"></label>' +
    '<label>Urutkan <select id="region-sort"><option value="population"' + (regionSort === "population" ? " selected" : "") + '>Terpadat dulu</option>' +
    '<option value="name"' + (regionSort === "name" ? " selected" : "") + '>Nama A–Z</option></select></label></div>' +
    (list.length ? hbarChart(bars, { maxValue: 55 }) : "<p>Tidak ada provinsi yang cocok dengan pencarianmu.</p>") +
    cite("BPS / Wikidata", "2024") + "</section>" +
    '<section class="panel"><h2>Tabel provinsi</h2>' +
    '<table class="table"><thead><tr><th>Provinsi</th><th>Ibu kota</th><th>Penduduk</th><th>Bagian</th></tr></thead><tbody>' + rows + "</tbody></table>" +
    "<p>" + REGIONS_NOTE.text + "</p>" +
    cite(REGIONS_NOTE.source, REGIONS_NOTE.year) + "</section>";
}

export function viewSources() {
  const items = SOURCES.map((s) => "<li><strong>" + s.name + "</strong> — " + s.what +
    ' <span class="src-url">' + s.url + "</span></li>").join("");
  return '<section class="hero"><h1>Sumber</h1>' +
    "<p>Setiap angka di situs ini berasal dari publikasi resmi. Angka ditampilkan apa adanya, " +
    "dengan tahun pengukurannya — bukan perkiraan kami.</p></section>" +
    '<section class="panel"><ul class="sources">' + items + "</ul>" +
    "<p>Catatan: angka dari sumber berbeda bisa sedikit berbeda karena metode pencatatan. " +
    "BPS menghitung penduduk lewat sensus dan proyeksi; World Bank memakai estimasi tengah tahun. " +
    "Di mana sumber berbeda, halaman ini memakai angka BPS untuk urusan dalam negeri.</p></section>";
}
