// Builds the profile's hand-made SVGs (header, terminal, stack bento, footer) in a
// dark and a light variant. Run: `cd scripts && npm ci && node build-assets.mjs`.
// Icons come from simple-icons; everything is plain SVG + CSS/SMIL animation, so it
// renders inside GitHub's <img> sandbox with no external requests.
import { mkdirSync, writeFileSync } from "node:fs";
import * as si from "simple-icons";

const OUT = new URL("../assets/", import.meta.url);
mkdirSync(OUT, { recursive: true });

const W = 1280;
const SANS = `'Inter','Segoe UI',system-ui,-apple-system,'Helvetica Neue',Arial,sans-serif`;
const MONO = `'JetBrains Mono','Fira Code','SFMono-Regular',ui-monospace,Menlo,Consolas,'Liberation Mono',monospace`;

const THEMES = {
  dark: {
    bg: "#09090F", card: "#11111A", card2: "#161622", border: "#26263A", text: "#EDEDF7",
    muted: "#9494B0", faint: "#3A3A55", a1: "#8B5CF6", a2: "#3B82F6", a3: "#22D3EE", a4: "#F472B6",
    chip: "#1A1A28", chipBorder: "#2C2C44", grid: "#FFFFFF", gridOpacity: 0.06, blob: 0.55,
  },
  light: {
    bg: "#FFFFFF", card: "#FAFAFD", card2: "#F3F2FA", border: "#E4E2F0", text: "#15131F",
    muted: "#5B5873", faint: "#C9C6DA", a1: "#7C3AED", a2: "#2563EB", a3: "#0891B2", a4: "#DB2777",
    chip: "#FFFFFF", chipBorder: "#E2DFEE", grid: "#1E1B4B", gridOpacity: 0.07, blob: 0.28,
  },
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function icon(slug) {
  const key = `si${slug.charAt(0).toUpperCase()}${slug.slice(1)}`;
  return si[key] ?? null;
}

// Relative luminance, to keep near-black brand icons visible on the dark theme.
function lum(hex) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function iconColor(hex, t, theme) {
  const L = lum(hex);
  if (theme === "dark" && L < 0.06) return t.text;
  if (theme === "light" && L > 0.75) return t.text;
  return `#${hex}`;
}

// Approximate text width for layout (sans, given size).
function textW(s, size) {
  let w = 0;
  for (const ch of s) w += /[MWmw@]/.test(ch) ? 0.82 : /[A-Z0-9]/.test(ch) ? 0.64 : /[ il.,:;|!'’]/.test(ch) ? 0.3 : 0.53;
  return w * size;
}

const defsCommon = (t, id) => `
  <linearGradient id="${id}-grad" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="${t.a1}"/><stop offset="0.5" stop-color="${t.a2}"/><stop offset="1" stop-color="${t.a3}"/>
  </linearGradient>
  <pattern id="${id}-dots" width="26" height="26" patternUnits="userSpaceOnUse">
    <circle cx="1.5" cy="1.5" r="1.3" fill="${t.grid}" fill-opacity="${t.gridOpacity}"/>
  </pattern>`;

/* ------------------------------------------------------------------ header */
function header(theme) {
  const t = THEMES[theme];
  const H = 360;
  const orbit = ["typescript", "react", "nextdotjs", "nodedotjs", "go", "python", "claude", "postgresql"];
  const cx = 1040, cy = 180, R = 118;
  const orbitItems = orbit
    .map((slug, i) => {
      const ic = icon(slug);
      const a = (i / orbit.length) * Math.PI * 2;
      const x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
      return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="upright">
        <circle r="25" fill="${t.card2}" stroke="${t.chipBorder}"/>
        <g transform="translate(-12 -12)"><path d="${ic.path}" fill="${iconColor(ic.hex, t, theme)}"/></g>
      </g></g>`;
    })
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Gerssivaldo Santos, full-stack engineer and AI engineering">
<title>Gerssivaldo Santos</title>
<defs>${defsCommon(t, "h")}
  <filter id="h-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="60"/></filter>
  <radialGradient id="h-fade" cx="0.35" cy="0.5" r="0.75"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <mask id="h-mask"><rect width="${W}" height="${H}" fill="url(#h-fade)"/></mask>
  <clipPath id="h-clip"><rect width="${W}" height="${H}" rx="22"/></clipPath>
  <linearGradient id="h-name" x1="0" y1="0" x2="1" y2="0" gradientUnits="objectBoundingBox">
    <stop offset="0" stop-color="${t.text}"/><stop offset="0.45" stop-color="${t.text}"/>
    <stop offset="0.55" stop-color="${t.a1}"/><stop offset="0.65" stop-color="${t.a3}"/><stop offset="0.75" stop-color="${t.text}"/><stop offset="1" stop-color="${t.text}"/>
    <animate attributeName="x1" values="-1;1" dur="6s" repeatCount="indefinite"/>
    <animate attributeName="x2" values="0;2" dur="6s" repeatCount="indefinite"/>
  </linearGradient>
</defs>
<style>
  .blob{animation:drift 18s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}
  .b2{animation-duration:23s;animation-direction:alternate-reverse}
  .b3{animation-duration:15s}
  @keyframes drift{0%{transform:translate(0,0) scale(1)}50%{transform:translate(60px,-30px) scale(1.15)}100%{transform:translate(-50px,25px) scale(.9)}}
  .orbit{animation:spin 40s linear infinite;transform-origin:${cx}px ${cy}px}
  .upright{animation:spin 40s linear infinite reverse}
  @keyframes spin{to{transform:rotate(360deg)}}
  .ring{animation:spin 60s linear infinite reverse;transform-origin:${cx}px ${cy}px}
  .pulse{animation:pulse 2s ease-out infinite;transform-box:fill-box;transform-origin:center}
  @keyframes pulse{0%{transform:scale(1);opacity:.7}100%{transform:scale(3.2);opacity:0}}
  .rise{opacity:0;animation:rise .9s cubic-bezier(.2,.8,.2,1) forwards}
  .d1{animation-delay:.1s}.d2{animation-delay:.35s}.d3{animation-delay:.6s}.d4{animation-delay:.85s}
  @keyframes rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
  text{font-family:${SANS}}
</style>
<g clip-path="url(#h-clip)">
  <rect width="${W}" height="${H}" fill="${t.bg}"/>
  <g filter="url(#h-blur)" opacity="${t.blob}">
    <circle class="blob" cx="260" cy="90" r="170" fill="${t.a1}"/>
    <circle class="blob b2" cx="760" cy="300" r="150" fill="${t.a2}"/>
    <circle class="blob b3" cx="1100" cy="60" r="130" fill="${t.a4}" opacity=".7"/>
  </g>
  <rect width="${W}" height="${H}" fill="url(#h-dots)" mask="url(#h-mask)"/>
  <circle class="ring" cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${t.faint}" stroke-dasharray="3 9" stroke-width="1.5"/>
  <circle cx="${cx}" cy="${cy}" r="${R - 52}" fill="none" stroke="${t.faint}" stroke-opacity=".6"/>
  <g transform="translate(${cx} ${cy})">
    <circle r="40" fill="url(#h-grad)" opacity=".18"/>
    <circle r="28" fill="${t.card}" stroke="url(#h-grad)" stroke-width="2"/>
    <text y="9" text-anchor="middle" font-size="24" font-weight="800" fill="${t.text}" style="font-family:${MONO}">&lt;/&gt;</text>
  </g>
  <g class="orbit">${orbitItems}</g>

  <g transform="translate(72 0)">
    <g class="rise d1"><rect x="0" y="48" width="${Math.ceil(textW("Open to AI engineering talks", 19) + 72)}" height="42" rx="21" fill="${t.card2}" stroke="${t.chipBorder}"/>
      <circle class="pulse" cx="25" cy="69" r="6" fill="#22C55E"/><circle cx="25" cy="69" r="6" fill="#22C55E"/>
      <text x="44" y="75.5" font-size="19" font-weight="600" fill="${t.muted}">Open to AI engineering talks</text></g>
    <text class="rise d2" x="-3" y="170" font-size="76" font-weight="800" letter-spacing="-2.5" fill="url(#h-name)">Gerssivaldo Santos</text>
    <text class="rise d3" x="0" y="222" font-size="28" font-weight="500" fill="${t.muted}">Full-stack engineer <tspan fill="${t.a1}">·</tspan> AI engineering <tspan fill="${t.a1}">·</tspan> TypeScript end-to-end</text>
    <g class="rise d4" font-size="19" font-weight="600">
      ${[["React 19 + Next.js 16", t.a2], ["LLMs in production", t.a1], ["Typed, traced, tested", t.a3]]
        .reduce((acc, [label, color]) => {
          const w = textW(label, 19) + 44;
          acc.out += `<g transform="translate(${acc.x} 256)"><rect width="${w.toFixed(0)}" height="46" rx="12" fill="${t.card}" stroke="${t.chipBorder}"/><rect x="15" y="18" width="10" height="10" rx="3" fill="${color}"/><text x="33" y="30" fill="${t.text}">${esc(label)}</text></g>`;
          acc.x += w + 12;
          return acc;
        }, { x: 0, out: "" }).out}
    </g>
  </g>
  <rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="21.5" fill="none" stroke="${t.border}" stroke-width="1.5"/>
</g>
</svg>`;
}

/* ---------------------------------------------------------------- terminal */
function terminal(theme) {
  const t = THEMES[theme];
  const CH = 13.3; // monospace advance at 22px
  const lines = [
    ["cmd", "whoami"],
    ["out", "gerssivaldo · full-stack engineer who ships AI features"],
    ["cmd", "cat focus.txt"],
    ["out", "LLM features that are typed, observable and cheap to run"],
    ["cmd", "stack --daily"],
    ["out", "TypeScript  React 19  Next.js 16  Node.js  PostgreSQL"],
    ["cmd", "stack --ai"],
    ["out", "Claude  Gemini  AI SDK  MCP  RAG/pgvector  Langfuse  OTel"],
    ["cmd", "echo $LOCATION"],
    ["out", "Bahia, Brazil  (UTC-3, pt-BR / en)"],
  ];
  const top = 96, lh = 38;
  let delay = 0.4;
  const rows = lines.map(([kind, s], i) => {
    const y = top + i * lh;
    if (kind === "cmd") {
      const n = s.length, dur = n * 0.055;
      const row = `<g class="fade" style="animation-delay:${delay}s">
        <text x="48" y="${y}" class="mono" fill="${t.a3}">~</text><text x="68" y="${y}" class="mono" fill="${t.a1}">❯</text></g>
        <clipPath id="t-c${i}"><rect x="96" y="${y - 26}" height="32" width="${(n * CH * 1.12 + 14).toFixed(1)}" class="type" style="animation:type${i} ${dur.toFixed(2)}s steps(${n}) ${delay}s both"/></clipPath>
        <style>@keyframes type${i}{from{width:0}to{width:${(n * CH * 1.12 + 14).toFixed(1)}px}}</style>
        <text x="96" y="${y}" class="mono" fill="${t.text}" clip-path="url(#t-c${i})">${esc(s)}</text>`;
      delay += dur + 0.25;
      return row;
    }
    const row = `<text x="48" y="${y}" class="mono fade" fill="${t.muted}" style="animation-delay:${delay}s">${esc(s)}</text>`;
    delay += 0.45;
    return row;
  });
  const H = top + lines.length * lh + 36;
  const cy = top + lines.length * lh;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Terminal: whoami, focus and stack">
<title>whoami</title>
<defs>${defsCommon(t, "t")}<clipPath id="t-clip"><rect width="${W}" height="${H}" rx="18"/></clipPath></defs>
<style>
  .mono{font-family:${MONO};font-size:22px;white-space:pre}
  .fade{opacity:0;animation:fade .35s ease forwards}
  @keyframes fade{to{opacity:1}}
  .cursor{opacity:0;animation:fade .01s ${delay.toFixed(2)}s forwards, blink 1s steps(1) ${delay.toFixed(2)}s infinite}
  @keyframes blink{50%{opacity:0}}
  text{font-family:${SANS}}
</style>
<g clip-path="url(#t-clip)">
  <rect width="${W}" height="${H}" fill="${t.card}"/>
  <rect width="${W}" height="48" fill="${t.card2}"/>
  <rect y="47" width="${W}" height="1" fill="${t.border}"/>
  <rect y="0" width="${W}" height="2" fill="url(#t-grad)"/>
  <circle cx="30" cy="24" r="7" fill="#FF5F57"/><circle cx="54" cy="24" r="7" fill="#FEBC2E"/><circle cx="78" cy="24" r="7" fill="#28C840"/>
  <text x="${W / 2}" y="29.5" text-anchor="middle" font-size="14" font-weight="600" fill="${t.muted}" style="font-family:${MONO}">gerssivaldo@arch: ~ — zsh</text>
  ${rows.join("\n  ")}
  <g class="fade" style="animation-delay:${delay.toFixed(2)}s"><text x="48" y="${cy}" class="mono" fill="${t.a3}">~</text><text x="68" y="${cy}" class="mono" fill="${t.a1}">❯</text></g>
  <rect class="cursor" x="96" y="${cy - 20}" width="12" height="25" fill="${t.a1}"/>
  <rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="17.5" fill="none" stroke="${t.border}" stroke-width="1.5"/>
</g>
</svg>`;
}

/* ------------------------------------------------------------------- stack */
const STACK = [
  { title: "Languages", accent: "a2", span: 1, items: [["TypeScript", "typescript"], ["JavaScript", "javascript"], ["Go", "go"], ["Python", "python"], ["SQL", "postgresql"], ["Bash", "gnubash"]] },
  { title: "AI engineering & LLMOps", accent: "a1", span: 2, items: [["Claude", "claude"], ["Anthropic SDK", "anthropic"], ["Gemini", "googlegemini"], ["Vercel AI SDK", "vercel"], ["MCP servers", "modelcontextprotocol"], ["LangChain", "langchain"], ["Langfuse", null], ["OpenTelemetry", "opentelemetry"], ["Voyage AI", null], ["pgvector RAG", "postgresql"], ["Structured output", "zod"], ["Prompt caching", null]] },
  { title: "Frontend", accent: "a3", span: 1, items: [["React 19", "react"], ["Next.js 16", "nextdotjs"], ["Tailwind v4", "tailwindcss"], ["shadcn/ui", "shadcnui"], ["Radix UI", "radixui"], ["TanStack Query", "reactquery"], ["Three.js", "threedotjs"], ["Recharts", null], ["next-intl", null], ["Vue", "vuedotjs"]] },
  { title: "Backend & workflows", accent: "a2", span: 1, items: [["Node.js", "nodedotjs"], ["NestJS", "nestjs"], ["Express", "express"], ["FastAPI", "fastapi"], ["GraphQL", "graphql"], ["Zod", "zod"], ["Inngest", null], ["Vercel Workflow", "vercel"], ["Webhooks", "webhooks"], ["SSE", null]] },
  { title: "Data", accent: "a4", span: 1, items: [["PostgreSQL", "postgresql"], ["Neon", "neon"], ["Drizzle", "drizzle"], ["Prisma", "prisma"], ["Supabase", "supabase"], ["Redis", "redis"], ["Neo4j", "neo4j"], ["MongoDB", "mongodb"], ["SQLite", "sqlite"], ["PGlite", null]] },
  { title: "Auth, billing & messaging", accent: "a1", span: 1, items: [["Clerk", "clerk"], ["Better Auth", "betterauth"], ["Asaas · Pix", null], ["Resend", "resend"], ["React Email", "react"], ["Twilio", null], ["WhatsApp API", "whatsapp"]] },
  { title: "Scraping, files & media", accent: "a3", span: 1, items: [["Apify", null], ["Readability", "mozilla"], ["linkedom", null], ["unpdf", null], ["SheetJS", null], ["sharp", "sharp"], ["S3 storage", null]] },
  { title: "Cloud, quality & tooling", accent: "a2", span: 1, items: [["Vercel", "vercel"], ["Docker", "docker"], ["GitHub Actions", "githubactions"], ["Sentry", "sentry"], ["Vitest", "vitest"], ["fast-check", null], ["Playwright", null], ["Biome", "biome"], ["ESLint", "eslint"], ["pnpm", "pnpm"], ["Arch Linux", "archlinux"]] },
];

function stack(theme) {
  const t = THEMES[theme];
  const pad = 0, gap = 18, cols = 3;
  const colW = (W - pad * 2 - gap * (cols - 1)) / cols;
  const chipH = 46, chipGap = 10, inner = 26, titleH = 76, FS = 20;

  // Flow chips inside a card of width w; returns [svg, height].
  function cardBody(items, w, t) {
    let x = inner, y = titleH, out = "";
    for (const [label, slug] of items) {
      const ic = slug ? icon(slug) : null;
      const cw = Math.ceil(textW(label, FS) * 1.1 + (ic ? 62 : 54));
      if (x + cw > w - inner) { x = inner; y += chipH + chipGap; }
      const mark = ic
        ? `<g transform="translate(14 11)"><path d="${ic.path}" fill="${iconColor(ic.hex, t, theme)}"/></g>`
        : `<rect x="14" y="13" width="20" height="20" rx="5" fill="none" stroke="${t.muted}" stroke-width="2"/><text x="24" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="${t.muted}">${esc(label[0])}</text>`;
      out += `<g transform="translate(${x} ${y})"><rect width="${cw}" height="${chipH}" rx="9" fill="${t.chip}" stroke="${t.chipBorder}"/>${mark}<text x="${ic ? 48 : 44}" y="30" font-size="${FS}" font-weight="500" fill="${t.text}">${esc(label)}</text></g>`;
      x += cw + chipGap;
    }
    return [out, y + chipH + inner];
  }

  const rows = [[0, 1], [2, 3, 4], [5, 6, 7]];
  let y = 0, out = "", n = 0;
  for (const row of rows) {
    const built = row.map((idx) => {
      const c = STACK[idx];
      const w = colW * c.span + gap * (c.span - 1);
      const [body, h] = cardBody(c.items, w, t);
      return { c, w, body, h };
    });
    const rowH = Math.max(...built.map((b) => b.h));
    let x = pad;
    for (const { c, w, body } of built) {
      const color = t[c.accent];
      const id = `s${n}`;
      out += `<g transform="translate(${x} ${y})"><g>
        <defs><linearGradient id="${id}-edge" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${color}" stop-opacity="0"/><stop offset="0.5" stop-color="${color}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/>
          <animate attributeName="x1" values="-1;1" dur="${(5 + (n % 3)).toFixed(0)}s" begin="${(n * 0.7).toFixed(1)}s" repeatCount="indefinite"/><animate attributeName="x2" values="0;2" dur="${(5 + (n % 3)).toFixed(0)}s" begin="${(n * 0.7).toFixed(1)}s" repeatCount="indefinite"/></linearGradient>
          <radialGradient id="${id}-glow" cx="0" cy="0" r="1"><stop offset="0" stop-color="${color}" stop-opacity="${theme === "dark" ? 0.16 : 0.09}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient></defs>
        <rect width="${w.toFixed(1)}" height="${rowH}" rx="16" fill="${t.card}" stroke="${t.border}" stroke-width="1.2"/>
        <rect width="${w.toFixed(1)}" height="${rowH}" rx="16" fill="url(#${id}-glow)"/>
        <rect x="16" y="0" width="${(w - 32).toFixed(1)}" height="2" fill="url(#${id}-edge)"/>
        <rect x="${inner}" y="28" width="14" height="14" rx="4" fill="${color}"/>
        <text x="${inner + 26}" y="42" font-size="23" font-weight="700" fill="${t.text}">${esc(c.title)}</text>
        <text x="${(w - inner).toFixed(1)}" y="42" text-anchor="end" font-size="18" font-weight="600" fill="${t.muted}" style="font-family:${MONO}">${String(c.items.length).padStart(2, "0")}</text>
        ${body}
      </g></g>`;
      x += w + gap;
      n++;
    }
    y += rowH + gap;
  }
  const H = y - gap;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Tech stack">
<title>Tech stack</title>
<style>
  text{font-family:${SANS}}
</style>
${out}
</svg>`;
}

/* ------------------------------------------------------------------ footer */
function footer(theme) {
  const t = THEMES[theme];
  const H = 120;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Thanks for stopping by">
<defs>${defsCommon(t, "f")}
  <linearGradient id="f-line" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${t.a1}" stop-opacity="0"/><stop offset=".5" stop-color="${t.a1}"/><stop offset="1" stop-color="${t.a3}" stop-opacity="0"/>
    <animate attributeName="x1" values="-1;1" dur="4s" repeatCount="indefinite"/><animate attributeName="x2" values="0;2" dur="4s" repeatCount="indefinite"/></linearGradient>
</defs>
<style>text{font-family:${SANS}}</style>
<rect x="0" y="20" width="${W}" height="1.5" fill="${t.border}"/>
<rect x="0" y="20" width="${W}" height="1.5" fill="url(#f-line)"/>
<text x="${W / 2}" y="72" text-anchor="middle" font-size="22" font-weight="700" fill="${t.text}">Let's build something <tspan fill="url(#f-grad)">typed, observable and useful</tspan>.</text>
<text x="${W / 2}" y="100" text-anchor="middle" font-size="14" fill="${t.muted}" style="font-family:${MONO}">// thanks for stopping by</text>
</svg>`;
}

for (const theme of ["dark", "light"]) {
  const suffix = theme === "dark" ? "-dark" : "";
  for (const [name, fn] of [["header", header], ["terminal", terminal], ["stack", stack], ["footer", footer]]) {
    writeFileSync(new URL(`${name}${suffix}.svg`, OUT), fn(theme));
  }
}
console.log("assets written");
