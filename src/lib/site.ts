// One place for the facts every page repeats.
export const person = {
  name: "Abdulrahman Aruna",
  shortName: "Ray",
  role: "Data analyst, lending and payments",
  location: "Lagos, Nigeria",
  email: "arunaabdulrahman01@gmail.com",
  linkedin: "https://www.linkedin.com/in/abdulrahman-aruna-4b564b327/",
  github: "https://github.com/raymanwaytt",
};

export const siteDescription =
  "Abdulrahman Aruna is a data analyst in Lagos working on lending and payments data: reconciliation, loan and repayment analytics, credit risk and data quality.";

/** Prefix an internal path with the deploy base (/analytical_eng_portfolio/). */
export function url(path = ""): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const clean = path.replace(/^\//, "");
  return clean ? `${base}/${clean}` : `${base}/`;
}
