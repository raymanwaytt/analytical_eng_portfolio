// Builds the 1200×630 link-preview images at build time, in the same dark palette as the site.
import fs from "node:fs";
import path from "node:path";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";

const font = (pkg: string, file: string) =>
  fs.readFileSync(path.join(process.cwd(), "node_modules/@fontsource", pkg, "files", file));

const fonts = [
  { name: "Geist", data: font("geist", "geist-latin-600-normal.woff"), weight: 600 as const, style: "normal" as const },
  { name: "Geist", data: font("geist", "geist-latin-400-normal.woff"), weight: 400 as const, style: "normal" as const },
  { name: "Mono", data: font("jetbrains-mono", "jetbrains-mono-latin-400-normal.woff"), weight: 400 as const, style: "normal" as const },
];

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
});

// `accent` is accepted for compatibility; the identity uses one accent everywhere.
export async function ogImage({ kicker, title, foot }: { kicker: string; title: string; foot: string; accent?: string }) {
  const size = title.length > 60 ? 60 : title.length > 36 ? 70 : 84;
  const line = "rgba(255,255,255,0.09)";
  const tree = h(
    "div",
    {
      width: 1200, height: 630, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between",
      padding: "64px 72px", background: "#0A0B0E", color: "#F3F4F6", position: "relative",
      backgroundImage: "radial-gradient(900px 500px at 85% -10%, rgba(16,185,129,0.20), rgba(10,11,14,0) 70%)",
    },
    [
      h("div", { display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }, [
        h("div", { display: "flex", alignItems: "center", gap: 16 }, [
          h("div", { display: "flex", width: 10, height: 10, borderRadius: 999, background: "#34D399" }),
          h("div", { display: "flex", fontFamily: "Mono", fontSize: 22, letterSpacing: 3, color: "#9CA3AF", textTransform: "uppercase" }, kicker),
        ]),
        h("div", { display: "flex", alignItems: "center", justifyContent: "center", width: 60, height: 60, borderRadius: 14, border: `1px solid rgba(255,255,255,0.16)`, background: "#161920", fontFamily: "Mono", fontSize: 20, color: "#F3F4F6" }, "AA"),
      ]),
      h("div", { display: "flex", fontFamily: "Geist", fontWeight: 600, fontSize: size, lineHeight: 1.04, letterSpacing: -2.5, maxWidth: 1000 }, title),
      h("div", { display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", paddingTop: 28, borderTop: `1px solid ${line}` }, [
        h("div", { display: "flex", fontFamily: "Geist", fontWeight: 400, fontSize: 28, color: "#F3F4F6" }, "Abdulrahman Aruna"),
        h("div", { display: "flex", fontFamily: "Mono", fontSize: 20, color: "#9CA3AF" }, foot),
      ]),
    ],
  );
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts });
  return new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
}
