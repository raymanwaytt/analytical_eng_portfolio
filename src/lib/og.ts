// Builds the 1200×630 link-preview images at build time, in the site's grey, white and teal.
import fs from "node:fs";
import path from "node:path";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";

const font = (file: string) =>
  fs.readFileSync(path.join(process.cwd(), "node_modules/@fontsource/inter-tight/files", file));

const fonts = [
  { name: "Inter Tight", data: font("inter-tight-latin-500-normal.woff"), weight: 500 as const, style: "normal" as const },
  { name: "Inter Tight", data: font("inter-tight-latin-400-normal.woff"), weight: 400 as const, style: "normal" as const },
];

const mark = "data:image/svg+xml;base64," + Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="11" fill="#0f766e"/><g fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 27.5 14.75 12.5 20 27.5"/><path d="M11.9 22.6h5.7"/><path d="M23.5 27.5V13.4h4.2a3.9 3.9 0 0 1 0 7.8h-4.2l6.6 6.3"/></g></svg>`,
).toString("base64");

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown, extra: Record<string, unknown> = {}): Node => ({
  type,
  props: { style, children, ...extra },
});

// `accent` is accepted for compatibility; the identity uses one accent everywhere.
export async function ogImage({ kicker, title, foot }: { kicker: string; title: string; foot: string; accent?: string }) {
  const size = title.length > 60 ? 64 : title.length > 36 ? 76 : 92;
  const tree = h(
    "div",
    {
      width: 1200, height: 630, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between",
      padding: "60px 72px", background: "#999D9E", color: "#FFFFFF", fontFamily: "Inter Tight",
    },
    [
      h("div", { display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }, [
        h("div", { display: "flex", alignItems: "center", gap: 18 }, [
          h("img", { width: 56, height: 56 }, undefined, { src: mark, width: 56, height: 56 }),
          h("div", { display: "flex", fontSize: 26, fontWeight: 500 }, "© Abdulrahman Aruna"),
        ]),
        h("div", { display: "flex", alignItems: "center", gap: 12, padding: "14px 26px", borderRadius: 999, background: "#1C1D20", fontSize: 22 }, [
          h("div", { display: "flex", width: 10, height: 10, borderRadius: 999, background: "#14A394" }),
          h("div", { display: "flex" }, kicker),
        ]),
      ]),
      h("div", { display: "flex", fontWeight: 500, fontSize: size, lineHeight: 1.0, letterSpacing: -3, maxWidth: 1040 }, title),
      h("div", { display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", paddingTop: 26, borderTop: "1px solid rgba(255,255,255,0.35)" }, [
        h("div", { display: "flex", fontSize: 26 }, "Analytics engineer · Lagos, Nigeria"),
        h("div", { display: "flex", fontSize: 22, color: "rgba(255,255,255,0.8)" }, foot),
      ]),
    ],
  );
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts });
  return new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
}
