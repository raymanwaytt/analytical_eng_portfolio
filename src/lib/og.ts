// Builds the 1200×630 link-preview images at build time: typographic, same palette as the site.
import fs from "node:fs";
import path from "node:path";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";

const font = (pkg: string, file: string) =>
  fs.readFileSync(path.join(process.cwd(), "node_modules/@fontsource", pkg, "files", file));

const fonts = [
  { name: "Source Serif 4", data: font("source-serif-4", "source-serif-4-latin-400-normal.woff"), weight: 400 as const, style: "normal" as const },
  { name: "IBM Plex Sans", data: font("ibm-plex-sans", "ibm-plex-sans-latin-500-normal.woff"), weight: 500 as const, style: "normal" as const },
];

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
});

export async function ogImage({ kicker, title, foot }: { kicker: string; title: string; foot: string }) {
  const size = title.length > 60 ? 62 : title.length > 36 ? 72 : 88;
  const tree = h(
    "div",
    {
      width: 1200, height: 630, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between",
      background: "#FAF7F2", color: "#1A1A1A", padding: "64px 80px",
    },
    [
      h("div", { display: "flex", flexDirection: "column" }, [
        h("div", { display: "flex", height: 2, background: "#1A1A1A", width: 1040 }),
        h("div", { display: "flex", marginTop: 18, fontFamily: "IBM Plex Sans", fontSize: 24, letterSpacing: 3, textTransform: "uppercase", color: "#7A1F2B" }, kicker),
      ]),
      h("div", { display: "flex", fontFamily: "Source Serif 4", fontSize: size, lineHeight: 1.12, letterSpacing: -1, maxWidth: 1000 }, title),
      h("div", { display: "flex", width: 1040, justifyContent: "space-between", fontFamily: "IBM Plex Sans", fontSize: 24, color: "#6B665F", borderTop: "1px solid #D9D2C7", paddingTop: 18 }, [
        h("div", { display: "flex" }, "Abdulrahman Aruna"),
        h("div", { display: "flex" }, foot),
      ]),
    ],
  );
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts });
  return new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
}
