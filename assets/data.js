// Shared data loader (no libraries). Reads data/resorts.csv and converts types.
// Used by the SVG and Canvas visualizations; the D3 visualization uses d3.csv instead.

const NUMERIC = ["acres", "acres_na", "base_ft", "top_ft", "vertical_ft", "trails", "snowfall_in",
  "snow_days", "days_2122", "days_2223", "days_2324", "avg_season_days"];
const DATES = ["open_2122", "close_2122", "open_2223", "close_2223", "open_2324", "close_2324"];

function parseCSV(text) {
  const rows = [];
  let row = [], field = "", inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (ch === '"') inQuotes = false;
      else field += ch;
    } else if (ch === '"') inQuotes = true;
    else if (ch === ",") { row.push(field); field = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.length > 1 || row[0] !== "") rows.push(row);
      row = [];
    } else field += ch;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  return rows;
}

// Dates are parsed as UTC midnight so day arithmetic never shifts with time zones.
function parseDate(s) {
  if (!s) return null;
  const [y, m, d] = s.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export async function loadResorts(path = "../data/resorts.csv") {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`Could not load ${path} (${res.status})`);
  const [header, ...lines] = parseCSV(await res.text());
  return lines.map(cells => {
    const r = {};
    header.forEach((h, i) => { r[h] = cells[i] ?? ""; });
    NUMERIC.forEach(k => { r[k] = r[k] === "" ? null : Number(r[k]); });
    DATES.forEach(k => { r[k] = parseDate(r[k]); });
    return r;
  });
}

export const PASS_COLORS = { Epic: "#e8833a", Ikon: "#2b4f8a" };  // Epic orange, Ikon navy
export const fmt = (v, digits = 0) =>
  v == null || Number.isNaN(v) ? "–" : v.toLocaleString("en-US", { maximumFractionDigits: digits, minimumFractionDigits: digits });
