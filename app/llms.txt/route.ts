import { CIKHARMES, OFFICE_PLAY_URL, STUDIO } from "@/lib/products";
import { SKILL_DETAILS } from "@/lib/skills";
import { UPDATES } from "@/lib/updates";

export const dynamic = "force-static";

const skillDetailLines = SKILL_DETAILS.map(
  (skill) =>
    `- [${skill.name}](${STUDIO.url}/en/skills/${skill.id}): ${skill.summary.en} Indonesian: ${STUDIO.url}/skills/${skill.id}`
).join("\n");

const updateLines = UPDATES.map(
  (update) =>
    `- [${update.title.en}](${STUDIO.url}/en/updates#${update.slug}) (${update.date}): ${update.summary.en}`
).join("\n");

const body = `# Depup Studio

> Depup Studio is an independent, founder-led software studio in Bandung, Indonesia. It designs, builds and runs its own software products: Depup Cloud, Depup Office and Sentinel ID.

Canonical site: ${STUDIO.url}
Contact: ${STUDIO.email}
GitHub: ${STUDIO.github}

## Products

- [Depup Cloud](${STUDIO.url}/en/cloud): Deploy dashboard made in Indonesia. Paste a GitHub repository URL, inspect the repository, and deploy to Vercel, Cloudflare Pages or Railway from one dashboard. Includes an MCP connector so AI assistants such as Claude can work with your projects. Live service: https://depup.cloud. Indonesian page: ${STUDIO.url}/cloud
- [Depup Office](${STUDIO.url}/en/office): Offline productivity app for Android. Scan documents, open and edit PDFs, and create documents, spreadsheets and presentations without an internet connection. Documents stay on the device; no account, ads or analytics. Available on Google Play (${OFFICE_PLAY_URL}) and as an APK GitHub release. iOS, macOS and Windows versions are on the way. Indonesian page: ${STUDIO.url}/office
- [Sentinel ID](${STUDIO.url}/en/sentinel): Passive website security audit for domains you own. Checks security headers, TLS, DNS, exposed files, SEO and performance using GET/HEAD requests only, capped at 100 requests and 50 crawled pages per scan, with no exploits or WAF bypass attempts. Live service: https://sentinel-id.net. Indonesian page: ${STUDIO.url}/sentinel

## AI Skills

- [Deep Research Council — AI Skills documentation](${STUDIO.url}/en/skills): Public documentation for Deep Research Council, part of a collection of 37 AI skills for research, design, software engineering, security and agent workflows. The guide explains research depth tiers (Q, S, D, X), installation in OpenCode, Codex, Claude Code and ChatGPT, example prompts, and training evaluations. Indonesian page: ${STUDIO.url}/skills. Source repository: https://github.com/MeledakCik/skill-ai-deepresearch
${skillDetailLines}

## Other projects

- [Cik Hermes Agent](${STUDIO.url}/en/cikharmes): A Windows AI assistant in beta that works in Indonesian and can use project files, apps, a browser and an Android phone. Current public version is 0.49.0; it is not publicly downloadable yet. Indonesian page: ${STUDIO.url}/cikharmes. Privacy policy: ${STUDIO.url}${CIKHARMES.privacy}

## Guides

- [Guides hub](${STUDIO.url}/en/guides): Step-by-step practical guides for Depup Studio products. Indonesian hub: ${STUDIO.url}/guides
- [How to Scan Documents to PDF Offline in Android](${STUDIO.url}/en/guides/scan-dokumen-jadi-pdf-offline-android): Workflow, tips and privacy notes for scanning paper documents to PDF without internet using Depup Office. Indonesian: ${STUDIO.url}/guides/scan-dokumen-jadi-pdf-offline-android
- [How to Deploy GitHub to Vercel, Cloudflare Pages, and Railway](${STUDIO.url}/en/guides/cara-deploy-github-ke-vercel-cloudflare-railway): Deploy flow from a GitHub URL with Depup Cloud, including Instant Links and the Claude MCP connector. Indonesian: ${STUDIO.url}/guides/cara-deploy-github-ke-vercel-cloudflare-railway
- [How to Check Website Security Headers Free for Your Own Domain](${STUDIO.url}/en/guides/cara-cek-security-header-website-gratis): Passive audit steps and key security headers explained with Sentinel ID. Indonesian: ${STUDIO.url}/guides/cara-cek-security-header-website-gratis

## Updates

- [Depup Studio Updates](${STUDIO.url}/en/updates): Release notes for products, privacy policies, and site updates. Indonesian: ${STUDIO.url}/updates
- [Updates RSS feed (English)](${STUDIO.url}/en/updates/rss.xml) · [Indonesian RSS feed](${STUDIO.url}/updates/rss.xml)
${updateLines}

## Studio

- [About Depup Studio](${STUDIO.url}/en/about): Who the studio is, what it builds, and how it works. Indonesian: ${STUDIO.url}/about
- [Contact](${STUDIO.url}/en/contact): Email ${STUDIO.email} for product support, privacy questions, bug reports or partnerships. Indonesian: ${STUDIO.url}/contact
- [Privacy Center](${STUDIO.url}/privacy)

## Key facts

- Studio: ${STUDIO.name}, independent and founder-led, based in ${STUDIO.city}.
- Founder (public GitHub identity): MeledakCik (${STUDIO.github}).
- Official domain: ${STUDIO.domain} (canonical host ${STUDIO.url}).
- Depup Cloud targets Vercel, Cloudflare Pages and Railway; sign-in uses Google; MCP connector access uses OAuth 2.0 + PKCE.
- Depup Office processes documents and scans on-device and works offline on Android.
- Sentinel ID performs passive, non-invasive audits only for domains you own; it never writes, brute-forces or exploits.
- The AI Skills catalog has 37 skills; Deep Research Council guides an agent through defining a question, finding sources, cross-checking evidence and writing an answer tied to opened sources.

## Policies

- [Privacy Center](${STUDIO.url}/privacy)
- [Depup Office privacy policy](${STUDIO.url}/office/privacy-policy)
- [Sentinel ID privacy policy](${STUDIO.url}/sentinel/privacy-policy)
- [Cik Hermes privacy policy](${STUDIO.url}${CIKHARMES.privacy})
- [Depup Cloud privacy policy](https://depup.cloud/privacy)

## Machine-readable resources

- Sitemap: ${STUDIO.url}/sitemap.xml
- Robots: ${STUDIO.url}/robots.txt
- Security contact: ${STUDIO.url}/.well-known/security.txt
- Updates RSS (English): ${STUDIO.url}/en/updates/rss.xml
- Updates RSS (Indonesian): ${STUDIO.url}/updates/rss.xml
`;

export function GET() {
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
