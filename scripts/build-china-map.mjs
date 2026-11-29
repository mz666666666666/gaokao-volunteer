import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const geoPath = path.join(__dirname, "china-geo.json");
const outPath = path.join(__dirname, "../src/data/chinaMapPaths.ts");

const geo = JSON.parse(fs.readFileSync(geoPath, "utf8"));

/** 统一成考试院数据里的短名 */
function shortName(raw) {
  return String(raw || "")
    .replace(/壮族|回族|维吾尔|特别行政区/g, "")
    .replace(/自治区|省|市$/g, "")
    .replace(/古$/, "古") // keep 内蒙古 via below
    .trim();
}

function normalizeName(raw) {
  const n = String(raw || "");
  if (n.includes("内蒙古")) return "内蒙古";
  if (n.includes("黑龙江")) return "黑龙江";
  if (n.includes("广西")) return "广西";
  if (n.includes("西藏")) return "西藏";
  if (n.includes("宁夏")) return "宁夏";
  if (n.includes("新疆")) return "新疆";
  if (n.includes("香港")) return "香港";
  if (n.includes("澳门")) return "澳门";
  if (n.includes("台湾")) return "台湾";
  return shortName(n);
}

// Mercator-ish project for China bbox
const LON_MIN = 73;
const LON_MAX = 135;
const LAT_MIN = 18;
const LAT_MAX = 54;
const WIDTH = 1000;
const HEIGHT = 760;
const PAD = 20;

function project(lon, lat) {
  const x = PAD + ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * (WIDTH - PAD * 2);
  const y = PAD + ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * (HEIGHT - PAD * 2);
  return [x, y];
}

function ringToPath(ring) {
  if (!ring?.length) return "";
  return ring
    .map((coord, i) => {
      const [lon, lat] = coord;
      const [x, y] = project(lon, lat);
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ") + " Z";
}

function geometryToPath(geometry) {
  if (!geometry) return "";
  if (geometry.type === "Polygon") {
    return geometry.coordinates.map(ringToPath).join(" ");
  }
  if (geometry.type === "MultiPolygon") {
    return geometry.coordinates
      .flatMap((polygon) => polygon.map(ringToPath))
      .join(" ");
  }
  return "";
}

const features = geo.features || [];
const provinces = [];

for (const feature of features) {
  const name = normalizeName(feature.properties?.name || feature.properties?.NAME);
  if (!name || name === "香港" || name === "澳门") continue;
  // skip nine-dash line / boundaries that aren't provinces
  if (name.includes("界") || name.includes("十段")) continue;

  const d = geometryToPath(feature.geometry);
  if (!d || d.length < 20) continue;

  // merge duplicate names (keep longest path / append)
  const existing = provinces.find((p) => p.name === name);
  if (existing) {
    existing.d = `${existing.d} ${d}`;
  } else {
    provinces.push({ name, d });
  }
}

// Prefer shorter file: round already done
const ts = `/** Auto-generated from DataV China GeoJSON. Do not edit by hand. */
export type ChinaMapProvincePath = { name: string; d: string };

export const chinaMapViewBox = "0 0 ${WIDTH} ${HEIGHT}";

export const chinaMapPaths: ChinaMapProvincePath[] = ${JSON.stringify(provinces, null, 0)};
`;

fs.writeFileSync(outPath, ts);
console.log(`wrote ${provinces.length} provinces -> ${outPath}`);
console.log(provinces.map((p) => p.name).join(", "));
