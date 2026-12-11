// The stack strip. Icons come from the old portfolio (simple-icons and friends), cleaned up and
// given their brand colour; the page shows them in greyscale until you hover.
import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "src/assets/stack");

function icon(file: string, colour?: string): string {
  let svg = fs.readFileSync(path.join(dir, file), "utf8");
  svg = svg.replace(/<!DOCTYPE[^>]*>/g, "").replace(/<!--[\s\S]*?-->/g, "").replace(/<title>[\s\S]*?<\/title>/g, "");
  svg = svg.replace(/<g id="SVGRepo_(bgCarrier|tracerCarrier)"[^>]*\/>/g, "");
  svg = svg.replace(/\s(width|height)="[^"]*"/, "").replace(/\s(width|height)="[^"]*"/, "");
  svg = svg.replace(/\sstroke="#[0-9a-fA-F]+"/, "");
  if (colour) svg = svg.replace("<svg", `<svg fill="${colour}"`).replace(/fill="#ff9d4d"/, `fill="${colour}"`);
  return svg.replace("<svg", '<svg aria-hidden="true" focusable="false"').trim();
}

export const stack = [
  { name: "Python", svg: icon("python.svg", "#3776AB") },
  { name: "PostgreSQL", svg: icon("postgresql.svg", "#4169E1") },
  { name: "dbt Core", svg: icon("dbt.svg", "#FF694B") },
  { name: "PySpark", svg: icon("pyspark.svg", "#E25A1C") },
  { name: "BigQuery", svg: icon("bigquery.svg", "#4386FA") },
  { name: "Airflow", svg: icon("airflow.svg", "#017CEE") },
  { name: "Docker", svg: icon("docker.svg", "#2496ED") },
  { name: "Tableau", svg: icon("tableau.svg") },
  { name: "Looker Studio", svg: icon("looker.svg", "#4285F4") },
];

/** Tools that appear in the work but have no icon in the old set: shown as type-only tiles. */
export const stackText = ["SQL", "pandas", "DuckDB", "pytest", "GitHub Actions"];
