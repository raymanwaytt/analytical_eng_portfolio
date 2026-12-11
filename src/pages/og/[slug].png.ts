import type { APIRoute, GetStaticPaths } from "astro";
import { ogImage } from "../../lib/og";
import { getWork } from "../../lib/work";

const fixed = [
  { slug: "home", kicker: "Open to roles", title: "Pipelines, modelled tables and the checks that keep them honest.", foot: "Selected work", accent: "cobalt" },
  { slug: "work", kicker: "Work", title: "Things I've built, and what they found.", foot: "Case studies", accent: "tangerine" },
  { slug: "about", kicker: "About", title: "I check the numbers before the numbers get used.", foot: "About", accent: "emerald" },
  { slug: "cv", kicker: "Curriculum vitae", title: "Abdulrahman Aruna", foot: "Experience, projects, skills", accent: "butter" },
];

export const getStaticPaths: GetStaticPaths = async () => {
  const work = await getWork();
  return [
    ...fixed.map((f) => ({ params: { slug: f.slug }, props: f })),
    ...work.map((w) => ({
      params: { slug: w.id },
      props: {
        kicker: w.data.kind,
        title: w.data.title,
        foot: w.data.data === "synthetic" ? "Case study · synthetic data" : "Case study · public data",
        accent: w.data.accent,
      },
    })),
  ];
};

export const GET: APIRoute = async ({ props }) => {
  const png = await ogImage(props as { kicker: string; title: string; foot: string; accent?: string });
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
