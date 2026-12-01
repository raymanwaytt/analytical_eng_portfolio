// Builds the 1200×630 link-preview images at build time: typographic, same palette as the site.
import fs from "node:fs";
import path from "node:path";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";

const font = (pkg: string, file: string) =>
  fs.readFileSync(path.join(process.cwd(), "node_modules/@fontsource", pkg, "files", file));

const fonts = [
  { name: "Bricolage", data: font("bricolage-grotesque", "bricolage-grotesque-latin-800-normal.woff"), weight: 800 as const, style: "normal" as const },
  { name: "Mono", data: font("jetbrains-mono", "jetbrains-mono-latin-600-normal.woff"), weight: 600 as const, style: "normal" as const },
];

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
});

const accents: Record<string, string> = { cobalt: "#2A43F5", tangerine: "#FF7A1F", emerald: "#0D9A61", vermilion: "#E2402B", butter: "#FFD23F" };

export async function ogImage({ kicker, title, foot, accent = "cobalt" }: { kicker: string; title: string; foot: string; accent?: string }) {
  const size = title.length > 60 ? 64 : title.length > 36 ? 76 : 92;
  const a = accents[accent] ?? accents.cobalt;
  const tree = h(
    "div",
    { width: 1200, height: 630, boxSizing: "border-box", display: "flex", padding: 36, background: "#F4EFE4" },
    [
      h("div", {
        display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%",
        background: "#FFFCF6", border: "4px solid #151313", borderRadius: 32, padding: "44px 52px",
        boxShadow: "12px 12px 0 #151313", position: "relative",
      }, [
        h("div", { display: "flex", alignItems: "center", gap: 16 }, [
          h("div", { display: "flex", padding: "8px 20px", border: "3px solid #151313", borderRadius: 999, background: a, color: accent === "tangerine" || accent === "butter" ? "#151313" : "#FFFFFF", fontFamily: "Mono", fontSize: 24, textTransform: "uppercase", letterSpacing: 1 }, kicker),
        ]),
        h("div", { display: "flex", fontFamily: "Bricolage", fontSize: size, lineHeight: 0.98, letterSpacing: -3, color: "#151313", maxWidth: 980 }, title),
        h("div", { display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }, [
          h("div", { display: "flex", alignItems: "center", gap: 18 }, [
            h("div", { display: "flex", alignItems: "center", justifyContent: "center", width: 64, height: 64, borderRadius: 999, border: "3px solid #151313", background: "#FFD23F", fontFamily: "Bricolage", fontSize: 26, letterSpacing: -1, color: "#151313" }, "AA"),
            h("div", { display: "flex", fontFamily: "Bricolage", fontSize: 30, color: "#151313" }, "Abdulrahman Aruna"),
          ]),
          h("div", { display: "flex", fontFamily: "Mono", fontSize: 22, color: "#3A3531" }, foot),
        ]),
        h("div", { display: "flex", position: "absolute", right: 56, top: 40, width: 120, height: 120, borderRadius: 999, border: "4px solid #151313", background: a }),
        h("div", { display: "flex", position: "absolute", right: 120, top: 104, width: 70, height: 70, borderRadius: 16, border: "4px solid #151313", background: "#FFD23F", transform: "rotate(14deg)" }),
      ]),
    ],
  );
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts });
  return new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
}
