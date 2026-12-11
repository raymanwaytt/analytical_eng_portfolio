// One place for the facts every page repeats.
export const person = {
  name: "Abdulrahman Aruna",
  shortName: "Ray",
  role: "Analytics engineer",
  location: "Lagos, Nigeria",
  email: "arunaabdulrahman01@gmail.com",
  linkedin: "https://www.linkedin.com/in/abdulrahman-aruna-4b564b327/",
  github: "https://github.com/raymanwaytt",
};

export const siteDescription =
  "Abdulrahman Aruna is an analytics engineer in Lagos: data pipelines, dbt models, tested warehouses, data quality checks and the reporting built on them, in SQL, Python, dbt, Airflow and BigQuery.";

/** Prefix an internal path with the deploy base (/analytical_eng_portfolio/). */
export function url(path = ""): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const clean = path.replace(/^\//, "");
  return clean ? `${base}/${clean}` : `${base}/`;
}

/** The role lens: pills recruiters can click to filter projects and skills. */
export const roleLens = [
  { key: "all", label: "All" },
  { key: "analytics", label: "Analytics Engineer" },
  { key: "de", label: "Junior DE" },
  { key: "analyst", label: "Data Analyst" },
  { key: "risk", label: "Risk & Credit" },
] as const;

/** Tools and practices, tagged by the roles they matter most for. */
export const skillChips: { label: string; roles: string[] }[] = [
  { label: "SQL", roles: ["analyst", "analytics", "risk", "de"] },
  { label: "PostgreSQL", roles: ["analyst", "analytics", "risk", "de"] },
  { label: "Python", roles: ["analyst", "analytics", "risk", "de"] },
  { label: "pandas", roles: ["analyst", "risk", "de"] },
  { label: "PySpark", roles: ["de", "analytics"] },
  { label: "dbt Core", roles: ["analytics", "de", "risk"] },
  { label: "DuckDB", roles: ["analytics", "de"] },
  { label: "BigQuery", roles: ["analytics", "de"] },
  { label: "Airflow", roles: ["de"] },
  { label: "GitHub Actions", roles: ["de", "analytics"] },
  { label: "pytest", roles: ["de"] },
  { label: "Tableau", roles: ["analyst", "analytics"] },
  { label: "Looker Studio", roles: ["analyst", "analytics"] },
  { label: "Payment reconciliation", roles: ["analyst", "risk"] },
  { label: "PAR & vintage analysis", roles: ["risk", "analyst"] },
  { label: "Cohorts & retention", roles: ["analyst", "analytics", "risk"] },
  { label: "Data quality testing", roles: ["analyst", "analytics", "de", "risk"] },
  { label: "Dimensional modelling", roles: ["analytics", "de"] },
  { label: "A/B testing", roles: ["analyst"] },
  { label: "Fraud modelling", roles: ["risk"] },
];
