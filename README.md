<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/header-dark.svg" />
  <img src="./assets/header.svg" alt="Gerssivaldo Santos: full-stack engineer, AI engineering, TypeScript end-to-end" width="100%" />
</picture>

<div align="center">

<a href="https://linkedin.com/in/gerssivaldo-santos-a75921130"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
<a href="https://stackoverflow.com/users/12881961/gerssivaldo-santos"><img src="https://img.shields.io/badge/Stack%20Overflow-F58025?style=for-the-badge&logo=stackoverflow&logoColor=white" alt="Stack Overflow" /></a>
<a href="https://medium.com/@gerssivaldo.dev"><img src="https://img.shields.io/badge/Medium-12100E?style=for-the-badge&logo=medium&logoColor=white" alt="Medium" /></a>
<a href="https://gerssivaldosantos.github.io"><img src="https://img.shields.io/badge/Portfolio-8B5CF6?style=for-the-badge&logo=githubpages&logoColor=white" alt="Portfolio" /></a>
<a href="mailto:gerssivaldo.dev@gmail.com"><img src="https://img.shields.io/badge/Email-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>

<img src="https://komarev.com/ghpvc/?username=gerssivaldosantos&style=flat-square&color=8B5CF6&label=Profile+views" alt="Profile views" />
<img src="https://img.shields.io/github/followers/gerssivaldosantos?style=flat-square&color=8B5CF6&label=Followers&logo=github" alt="Followers" />

</div>

<br/>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/terminal-dark.svg" />
  <img src="./assets/terminal.svg" alt="Terminal: whoami, focus, daily stack, AI stack and location" width="100%" />
</picture>

<br/>

<img src="./gerssi%20hashira.gif" align="right" width="170" alt="Animated avatar" />

### Hey, I'm Gerssivaldo 👋

I own features end to end, from the database migration to the last pixel, and lately most of them have an LLM inside. I care about making AI **boring in production**: structured output validated with Zod, prompts versioned like code, every call traced with its tokens and cost, and long jobs on durable workflows instead of request handlers.

Outside the editor you'll find me tuning my Arch setup (btw) and writing on [Medium](https://medium.com/@gerssivaldo.dev).

> [!TIP]
> Want to talk **AI engineering**, **LLMOps**, **Next.js architecture** or **full-stack SaaS**? [LinkedIn](https://linkedin.com/in/gerssivaldo-santos-a75921130) or [email](mailto:gerssivaldo.dev@gmail.com) is the fastest way.

<br clear="right"/>

## ⚡ Stack

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/stack-dark.svg" />
  <img src="./assets/stack.svg" alt="Tech stack: languages, AI engineering and LLMOps, frontend, backend and workflows, data, auth payments and messaging, scraping and files, cloud quality and tooling" width="100%" />
</picture>

<details>
<summary><b>Full toolbox</b>: every library I've shipped with lately (click to expand)</summary>
<br/>

| Area | Libraries |
|---|---|
| **Framework** | Next.js 16 (App Router, Server Components, Turbopack), React 19, TypeScript strict, Node.js 22 |
| **AI** | `@anthropic-ai/sdk` (structured output, prompt caching, adaptive thinking), `ai` (Vercel AI SDK 7), `@ai-sdk/anthropic`, `@ai-sdk/google`, `voyage-ai-provider`, `@modelcontextprotocol/server`, `mcp-handler`, `@langfuse/otel`, `@langfuse/vercel-ai-sdk`, `@opentelemetry/sdk-node` |
| **Data** | `drizzle-orm`, `drizzle-kit`, `pg`, `@neondatabase/serverless`, `@electric-sql/pglite`, pgvector, `tsvector` full-text search, `zod` 4 |
| **Jobs &amp; workflows** | `inngest`, `@inngest/test`, `workflow` (Vercel Workflow), `p-queue`, `@vercel/functions` |
| **UI** | `radix-ui`, shadcn/ui, `tailwindcss` 4, `tw-animate-css`, `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-react`, `sonner`, `recharts`, `three`, `country-flag-icons`, `@tanstack/react-query` |
| **i18n** | `next-intl`, `@formatjs/icu-messageformat-parser`, `@clerk/localizations` |
| **Auth &amp; billing** | `@clerk/nextjs`, `better-auth` (magic link), Asaas (Pix, boleto, card) |
| **Messaging** | `resend`, `@react-email/components`, `@react-email/render`, `twilio` (WhatsApp) |
| **Scraping &amp; files** | `apify-client`, `@mozilla/readability`, `linkedom`, `unpdf`, `robots-parser`, `undici`, `ipaddr.js` (SSRF guard), `re2js`, `@e965/xlsx`, `sharp`, `html-to-image`, `uqr` |
| **Cloud** | Vercel, `@vercel/blob`, `@vercel/analytics`, `@aws-sdk/client-s3`, `@aws-sdk/s3-request-presigner` |
| **Observability** | `@sentry/nextjs`, `pino`, `pino-pretty`, OpenTelemetry, Langfuse |
| **Testing** | `vitest`, `@vitest/coverage-v8`, `fast-check`, `@playwright/test`, `@clerk/testing`, `jsdom` |
| **Tooling** | `@biomejs/biome`, `eslint`, `tsx`, `pnpm` 10, GitHub Actions |

</details>

<details>
<summary><b>How I build AI features</b> (click to expand)</summary>
<br/>

```mermaid
flowchart LR
    A[Collected data] -->|"inside a data block,<br/>never in the system prompt"| B[Versioned prompt]
    B --> C{LLM call}
    C -->|structured output| D[Zod validation]
    D -->|valid| E[(Postgres + pgvector)]
    D -->|invalid| F[Failed row recorded,<br/>never thrown away]
    C -. tokens, cost, latency .-> G[Langfuse / OpenTelemetry]
    E --> H[Draft for a person<br/>to approve]
    subgraph Durable workflow
        B
        C
        D
    end
```

- **Typed at every boundary:** env, API inputs, webhooks, vendor responses and model output all go through Zod.
- **Prompts are files, not strings:** versioned (`v1.md`, `v2.md`), and every stored output keeps the version that made it.
- **Observability first:** every call records model, prompt version, input hash, tokens, cost and latency.
- **Durable by default:** long jobs run as event-driven, retryable workflow steps, never inside a request handler.
- **Property-based tests** with Vitest and fast-check for the logic that must never break.

</details>

## 📊 GitHub

<table>
<tr>
<td width="55%">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/gerssivaldosantos/gerssivaldosantos/output/stats-dark.svg" />
  <img width="100%" alt="GitHub stats" src="https://raw.githubusercontent.com/gerssivaldosantos/gerssivaldosantos/output/stats.svg" />
</picture>

</td>
<td width="45%">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/gerssivaldosantos/gerssivaldosantos/output/top-langs-dark.svg" />
  <img width="100%" alt="Top languages" src="https://raw.githubusercontent.com/gerssivaldosantos/gerssivaldosantos/output/top-langs.svg" />
</picture>

</td>
</tr>
</table>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://streak-stats.demolab.com?user=gerssivaldosantos&hide_border=true&background=0D1117&ring=8B5CF6&fire=A78BFA&currStreakLabel=A78BFA&sideLabels=C9D1D9&currStreakNum=FFFFFF&sideNums=FFFFFF&dates=8B949E&stroke=30363D" />
  <img width="100%" alt="GitHub streak" src="https://streak-stats.demolab.com?user=gerssivaldosantos&hide_border=true&background=FFFFFF&ring=8B5CF6&fire=6D28D9&currStreakLabel=6D28D9&sideLabels=24292F&currStreakNum=24292F&sideNums=24292F&dates=57606A&stroke=D0D7DE" />
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/gerssivaldosantos/gerssivaldosantos/output/github-snake-dark.svg" />
  <img width="100%" alt="Snake eating my contribution graph" src="https://raw.githubusercontent.com/gerssivaldosantos/gerssivaldosantos/output/github-snake.svg" />
</picture>

## ✍️ Writing

<!-- BLOG-POST-LIST:START -->
- [Como instalar o Google Chrome em distros baseadas em Arch](https://medium.com/@gerssivaldo.dev/como-instalar-o-google-chrome-em-distros-baseadas-em-arch-53f8f87a1ea6?source=rss-263769d64d99------2)
- [How to debug Node with Typescript in Visual Studio Code&lpar; ts-node-dev&rpar;](https://medium.com/@gerssivaldo.dev/how-to-debug-node-with-typescript-in-visual-studio-code-ts-node-dev-d8329cb266c2?source=rss-263769d64d99------2)
- [How to create conditional validations in class-validator](https://medium.com/@gerssivaldo.dev/how-to-create-conditional-validations-in-class-validator-9aaad72d70f6?source=rss-263769d64d99------2)
<!-- BLOG-POST-LIST:END -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/footer-dark.svg" />
  <img src="./assets/footer.svg" alt="Let's build something typed, observable and useful" width="100%" />
</picture>

