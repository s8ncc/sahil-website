import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { access, readdir, readFile } from "node:fs/promises";
import test from "node:test";

const ABOUT_COPY_SHA256 = "4839e74d69c2243df2bab4e56b5d2a9375005ff0022996ddaae34bcfced90549";

function normalizeBio(value) {
  return value
    .replace(/\u00a0/g, " ")
    .replace(/\r\n/g, "\n")
    .replace(/\s+/gu, " ")
    .trim();
}

function stripMarkup(value) {
  return value
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function includesStandalonePhrase(value, phrase) {
  const index = value.indexOf(phrase);
  return index >= 0 && !/[A-Za-z]/.test(value[index + phrase.length] ?? "");
}

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server renders the home page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  const text = stripMarkup(html);

  assert.match(html, /<title>Sahil Singh<\/title>/i);
  assert.match(html, /rel="icon"[^>]*href="\/favicon\.ico"/i);
  assert.match(html, /rel="icon"[^>]*href="\/icon\.svg"/i);
  assert.match(html, /<h1>Sahil Singh<\/h1>/);
  assert.match(text, /2nd place worldwide, Cambridge Battlecode/);
  // In the intro and in the award itself.
  const visible = stripMarkup(html.replace(/<script[\s\S]*?<\/script>/g, ""));
  assert.equal((visible.match(/1,300\+ teams and 3,800\+ participants/g) ?? []).length, 2);
  assert.match(html, /href="https:\/\/www\.linkedin\.com\/posts\/aisolutionsinc_[^"]*"[^>]*>FreeFlyer Educational Webinar 2026<\/a>/);
  assert.match(text, /First author on three NeurIPS 2026 workshop papers and a SmallSat 2026 paper/);
  for (const phrase of [
    "Research Assistant, Linwei Wang Lab",
    "Sept 2026 – present",
    "July 2026 – present",
    "Neural Operators for Cardiac Field Reconstruction from Simulated Magnetic Sensors",
    "MineOcclude: Separating Visual Evidence, History, and Motion Predictability",
    "One Operator, Larger Graphs: Learning to Compare Symbolic Expressions",
    "First author, NeurIPS 2026 VeriCodeGen",
    "First author, NeurIPS 2026 PhysWorldAI. Also accepted to ESR",
    "Power Simulation Framework for KORUCUSAT-2 Using FreeFlyer",
    "First author, Small Satellite Conference 2026 (poster session)",
    "59 of 120+ PhysWorldAI submissions accepted",
    "500 heart tissue simulations",
    "108,870 predictions reproduced",
    "250,000 math expressions measured",
    "90+ downloads since August 2026",
    "CTO of Cly Robotics, backed by 1517 Medici, Bagel Fund and Starseed Fund",
    "Claude credits and seats worth up to an estimated $360,000 in API usage",
    "Expected May 2029",
    "Top 15% contributor to Hermes official plugins",
  ]) {
    assert.ok(text.includes(phrase), `missing from home: ${phrase}`);
  }
  // Every section starts closed, with its content still in the page.
  assert.equal((html.match(/<details class="fold"/g) ?? []).length, 6);
  assert.doesNotMatch(html, /<details[^>]*\sopen/);
  const marks = [...html.matchAll(/<mark>([\s\S]*?)<\/mark>/g)].map((match) => stripMarkup(match[1]));
  for (const highlight of [
    "Georgia Tech",
    "MIT STAR Lab",
    "RIT",
    "first author on three papers",
    "2nd worldwide",
    "CTO of Cly Robotics",
  ]) {
    assert.ok(marks.includes(highlight), `not highlighted: ${highlight}`);
  }
  assert.match(html, /mailto:gensahilsingh@gmail\.com[^>]*>gensahilsingh@gmail\.com/);
  assert.doesNotMatch(html, /tel:|\b\d{3}-\d{3}-\d{4}\b/, "phone number on the home page");

  for (const href of [
    "/projects",
    "/about",
    "/read/resume",
    "https://github.com/s8ncc",
    "https://www.linkedin.com/in/gensahilsingh",
    "https://github.com/saidlaboratory/GEML",
    "https://github.com/atharv-santosh/MineOcclude",
    "https://github.com/s8ncc/cardiac-neural-operators",
    "https://digitalcommons.usu.edu/smallsat/2026/all2026/118/",
    "https://stemschools.org/2026-student-research-conference/",
    "https://www.societyforscience.org/jic/2023-top-300-junior-innovators/",
  ]) {
    assert.ok(html.includes(`href="${href}"`), `missing link: ${href}`);
  }
  // The card shown when the site is shared needs a full image URL.
  assert.match(html, /property="og:image" content="https:\/\/gensahilsingh\.vercel\.app\/og\.png"/);
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
  // This account no longer exists.
  assert.doesNotMatch(html, /sahilsinghthefirst/);
});

test("server renders the biography and projects in full", async () => {
  // About page preserves exact verified biography copy
  const aboutResponse = await render("/about");
  assert.equal(aboutResponse.status, 200);
  const aboutHtml = await aboutResponse.text();
  assert.match(aboutHtml, /<title>About Sahil<\/title>/i);
  assert.match(aboutHtml, /<h1 class="page-title" id="about-title">Hi, I’m Sahil\.<\/h1>/);
  assert.match(stripMarkup(aboutHtml), /I’m currently a 10th grader at Fulton Science Academy, in Alpharetta, Georgia\./);
  assert.doesNotMatch(aboutHtml, /<details[^>]*\sopen/);
  assert.match(aboutHtml, /href="https:\/\/plume\.hackmit\.org\/project\/lwjjl-xrsqe-ucvue-rsqap"[^>]*>CASCADE<\/a>/);
  const aboutArticle = aboutHtml.match(/<article aria-label="About Sahil biography"[^>]*>([\s\S]*?)<\/article>/)?.[1] ?? "";
  const renderedArticleBio = [...aboutArticle.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)]
    .map((match) => stripMarkup(match[1]))
    .join("\n\n");
  for (const phrase of [
    "a naturally tendency",
    "I am research and learning about ML",
    "I had recently got at internship",
    "directed acrylic graphs (DAG)",
    "mechanistic interpretibility",
    "experimentatio",
    "I am apart of FTC Team",
  ]) {
    assert.equal(includesStandalonePhrase(renderedArticleBio, phrase), false, `old phrase remains: ${phrase}`);
  }
  const heroHeading = aboutHtml.match(/<h1[^>]*id="about-title"[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? "";
  const heroSublead = aboutHtml.match(/<p class="page-lead">([\s\S]*?)<\/p>/)?.[1] ?? "";
  const renderedBio = [stripMarkup(heroHeading), stripMarkup(heroSublead), renderedArticleBio].join("\n\n");
  assert.equal(createHash("sha256").update(normalizeBio(renderedBio)).digest("hex"), ABOUT_COPY_SHA256);

  // Projects page preserves all 8 major projects, 6 additional projects, Battlecode 3,800+ recognition, skills, and resources
  const projectsResponse = await render("/projects");
  assert.equal(projectsResponse.status, 200);
  const projectsHtml = await projectsResponse.text();
  assert.match(projectsHtml, /<title>Project Portfolio — Sahil Singh<\/title>/i);
  assert.equal((projectsHtml.match(/<details class="project"/g) ?? []).length, 8);
  const projectsText = stripMarkup(projectsHtml);
  for (const project of [
    "Magnetoionography Framework for Cardiac Inverse Feature Extraction",
    "SkyScraper Satellite-Imagery Event Validation",
    "RIT openCARP S1–S2 Scar-Substrate Study",
    "Distributed Gas-Leak Source Localization System",
    "Epidemic Forecasting Simulator - MIT Blueprint Hackathon",
    "Passive Energy Generator for Edge IoT Devices",
    "Autonomous Agriculture Drone",
    "CubeSAT Power Subsystem",
  ]) {
    assert.ok(projectsText.includes(project), `missing major project: ${project}`);
  }
  assert.ok(projectsText.includes("Cambridge Battlecode"));
  assert.ok(projectsText.includes("3,800+ participants"));
  for (const resource of [
    "https://drive.google.com/drive/folders/1VuAYSX86NH_fakkvUtGWqohpPG2DmO-a?usp=sharing",
    "https://view.genially.com/657b7b48e9579d00142e34ac/presentation-cops-cybersecurity-offline-protection-system",
    "https://view.genially.com/65a5aa05b1978a00148b8fa1/presentation-2024-gastc-robotic-project-by-sahil-singh-iris",
    "https://view.genially.com/63d329835a1b7a0019a60771/presentation-smart-system-by-sahil-singh",
    "https://view.genially.com/63c308cd77385300175a2d7a/presentation-gastc-robotic-project-by-sahil",
    "https://view.genially.com/67c10c9a987e743fe72eb508/presentation-gsef-2025-energy-harvester",
  ]) {
    assert.ok(projectsHtml.includes(`href="${resource}"`), `resource URL missing: ${resource}`);
  }
});

test("keeps static export, assets, fonts, and configuration clean", async () => {
  const [layout, packageJson, css, nextConfig, vercelConfig] = await Promise.all([
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../next.config.ts", import.meta.url), "utf8"),
    readFile(new URL("../vercel.json", import.meta.url), "utf8"),
  ]);

  assert.match(layout, /THEME_SCRIPT/);
  assert.match(css, /:root \{[^}]*color-scheme: light;/);
  assert.match(css, /--crimson: #c84c55/);
  assert.match(css, /prefers-reduced-motion: reduce/);
  assert.match(packageJson, /"build":\s*"vite build && node scripts\/static-export\.mjs"/);
  assert.match(nextConfig, /output:\s*["']export["']/);
  const vercel = JSON.parse(vercelConfig);
  assert.equal(vercel.outputDirectory, "dist/client");
  assert.equal(vercel.cleanUrls, true);

  for (const rel of [
    "../public/fonts/source-serif-4.woff2",
    "../public/fonts/source-sans-3.woff2",
    "../public/sahil-singh-resume.pdf",
    "../public/papers/geml-paper.pdf",
    "../public/papers/bpc-fno-paper.pdf",
    "../public/papers/mineocclude-paper.pdf",
    "../public/papers/mig-pino-paper.pdf",
    "../dist/client/favicon.ico",
    "../dist/client/icon.svg",
    "../dist/client/og.png",
    "../dist/client/index.html",
    "../dist/client/about.html",
    "../dist/client/projects.html",
    "../dist/client/owner-analytics.html",
  ]) {
    await access(new URL(rel, import.meta.url));
  }
});

test("keeps client-side links working in the production bundle", async () => {
  // See keepNavigationChunk in vite.config.ts.
  const chunks = new URL("../dist/client/_next/static/chunks/", import.meta.url);
  const linkChunk = (await readdir(chunks)).find((name) => /^link-.*\.js$/.test(name));
  assert.ok(linkChunk, "missing link chunk");
  const code = await readFile(new URL(linkChunk, chunks), "utf8");
  assert.match(code, /import\(`\.\/navigation-[^`]+\.js`\)/);
  assert.doesNotMatch(code, /import\(`\.\/index-[^`]+\.js`\)/);
});

test("exports a separate viewer for each portfolio document", async () => {
  const homeHtml = await readFile(new URL("../dist/client/index.html", import.meta.url), "utf8");
  assert.ok(homeHtml.includes('href="/read/resume"'));

  const documents = {
    resume: ["Sahil Singh — Résumé", "/sahil-singh-resume.pdf"],
    geml: ["GEML", "/papers/geml-paper.pdf"],
    "bpc-fno": ["BPC-FNO", "/papers/bpc-fno-paper.pdf"],
    mineocclude: ["MineOcclude", "/papers/mineocclude-paper.pdf"],
    "mig-pino": ["MIG-PINO", "/papers/mig-pino-paper.pdf"],
  };

  for (const [slug, [title, pdf]] of Object.entries(documents)) {
    // BPC-FNO keeps its viewer for old links but isn't one of the three on the home page.
    if (slug !== "bpc-fno") {
      assert.ok(homeHtml.includes(`href="/read/${slug}"`), `missing /read/${slug} link on home`);
    }
    const html = await readFile(new URL(`../dist/client/read/${slug}.html`, import.meta.url), "utf8");
    assert.ok(html.includes(`<h1 id="document-title">${title}</h1>`));
    assert.ok(html.includes(`href="${pdf}">Open PDF directly</a>`));
    assert.ok(html.includes(`<iframe class="document-viewer-frame" src="${pdf}" title="${title} PDF"`));
    await access(new URL(`../dist/client${pdf}`, import.meta.url));
  }

  const unknown = await render("/read/missing-document");
  assert.equal(unknown.status, 404);
});

test("keeps the NeurIPS page on the current links and colors", async () => {
  const html = await readFile(new URL("../dist/client/neurips.html", import.meta.url), "utf8");
  assert.ok(html.includes('href="https://github.com/s8ncc"'));
  assert.ok(html.includes('href="https://www.linkedin.com/in/gensahilsingh"'));
  assert.doesNotMatch(html, /sahil-singh-17a641239/);
  assert.match(html, /--paper: #ffffff;/);
  assert.match(html, /--accent: #c84c55;/);
});

test("gates Vercel analytics and protects the private owner preferences route", async () => {
  const [analytics, layout, ownerPage, ownerPanel, staticExport, css] = await Promise.all([
    readFile(new URL("../app/analytics.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/owner-analytics/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/owner-analytics/owner-analytics-panel.tsx", import.meta.url), "utf8"),
    readFile(new URL("../scripts/static-export.mjs", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.match(layout, /<VercelAnalytics\s*\/>/);
  assert.match(analytics, /OWNER_ANALYTICS_OPT_OUT_KEY\s*=\s*"sahil-owner-analytics-opt-out-v1"/);
  // Checking the host during render breaks hydration on vercel.app only.
  assert.match(analytics, /useSyncExternalStore\([\s\S]*\(\) => false,/);
  assert.match(ownerPage, /title:\s*"Not found — Sahil Singh"/);
  assert.match(ownerPage, /robots:\s*\{[\s\S]*index:\s*false[\s\S]*follow:\s*false/);
  assert.match(ownerPanel, /28dfe1cc3a47bbcb742af2d3e099972f91d773faa4b7df8e831a23aed44304ff/);
  assert.match(staticExport, /owner-analytics\.html[\s\S]*owner-analytics\.rsc/);
  assert.match(css, /\.owner-analytics-reset\s*\{[\s\S]*appearance:\s*none/);

  const ownerResponse = await render("/owner-analytics");
  assert.equal(ownerResponse.status, 200);
  const ownerHtml = await ownerResponse.text();
  assert.match(ownerHtml, /<title>Not found — Sahil Singh<\/title>/);
  assert.match(ownerHtml, /<meta name="robots" content="noindex, nofollow"\/>/);
  assert.match(ownerHtml, /<h1 id="owner-analytics-title">Not found<\/h1>/);

  const homeResponse = await render();
  const homeHtml = await homeResponse.text();
  assert.doesNotMatch(homeHtml, /href="\/owner-analytics"/);
  assert.match(homeHtml, /href="https:\/\/vercel\.com\/docs\/analytics\/privacy-policy"/);
});
