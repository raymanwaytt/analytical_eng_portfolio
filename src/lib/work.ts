import { getCollection, type CollectionEntry } from "astro:content";

export type Work = CollectionEntry<"work">;

export async function getWork(): Promise<Work[]> {
  const all = await getCollection("work");
  return all.sort((a, b) => a.data.order - b.data.order);
}

export const dataLabel: Record<Work["data"]["data"], string> = {
  synthetic: "Synthetic data",
  public: "Public data",
  own: "",
};

/** Earlier, smaller projects. Listed on /work with a repo link, no case study. */
export const smaller = [
  {
    title: "Fraud detection on card-style transactions",
    synthetic: true,
    accent: "butter",
    roles: ["risk", "analyst"],
    text: "A random forest with SMOTE over 10,000 synthetic transactions modelled on a Nigerian fintech. With the threshold pulled down to 0.20 it caught 216 of the 252 frauds in the test set, at 39 per cent precision: the trade an ops team reviewing alerts by hand has to decide it can live with.",
    stack: "Python, scikit-learn, XGBoost, PostgreSQL, Tableau",
    repo: "https://github.com/raymanwaytt/PaySwift_Fraud_Detection",
  },
  {
    title: "Daily Bitcoin price pipeline",
    synthetic: false,
    accent: "emerald",
    roles: ["de", "analytics"],
    text: "Airflow in Docker pulls the CoinGecko price every day, loads it into BigQuery, and dbt builds the daily history with 7- and 30-day moving averages, percentage change and volatility, feeding a Looker Studio report that refreshes itself.",
    stack: "Python, Airflow, Docker, BigQuery, dbt, Looker Studio",
    repo: "https://github.com/raymanwaytt/bitcoin_daily_price",
  },
];
