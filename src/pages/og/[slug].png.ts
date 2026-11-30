import type { APIRoute, GetStaticPaths } from "astro";
import { ogImage } from "../../lib/og";
import { getWork } from "../../lib/work";

const fixed = [
  { slug: "home", kicker: "Lagos, Nigeria", title: "Data analyst, lending and payments.", foot: "Selected work" },
  { slug: "work", kicker: "Work", title: "Things I've built, and what they found.", foot: "Case studies" },
  { slug: "about", kicker: "About", title: "I check the numbers before the numbers get used.", foot: "About" },
  { slug: "cv", kicker: "Curriculum vitae", title: "Abdulrahman Aruna", foot: "Data analyst · Lagos" },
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
      },
    })),
  ];
};

export const GET: APIRoute = async ({ props }) => {
  const png = await ogImage(props as { kicker: string; title: string; foot: string });
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
