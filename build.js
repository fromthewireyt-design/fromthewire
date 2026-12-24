// From the Wire — tiny static site builder.
// Reads Markdown from posts/ and pages/, writes a ready-to-serve site to dist/.
import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

const SITE = {
  title: "From the Wire",
  tagline: "Grab popcorn. We're talking tech.",
  url: "https://fromthewire.dev",
  github: "https://github.com/fromthewireyt-design/fromthewire",
};

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.join(ROOT, "dist");

// ---------- helpers ----------
const esc = (s = "") =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { data: {}, body: raw };
  const data = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i === -1) continue;
    const key = line.slice(0, i).trim();
    let val = line.slice(i + 1).trim();
    if (/^\[.*\]$/.test(val)) {
      val = val
        .slice(1, -1)
        .split(",")
        .map((t) => t.trim().replace(/^["']|["']$/g, ""))
        .filter(Boolean);
    } else {
      val = val.replace(/^["']|["']$/g, "");
    }
    data[key] = val;
  }
  return { data, body: m[2] };
}

const readingTime = (text) =>
  Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 220));

function write(rel, content) {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    entry.isDirectory() ? copyDir(s, d) : fs.copyFileSync(s, d);
  }
}

// ---------- layout ----------
function layout({ title, description, body, canonical }) {
  const pageTitle = title ? `${title} · ${SITE.title}` : `${SITE.title} — ${SITE.tagline}`;
  const desc = description || SITE.tagline;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(pageTitle)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(SITE.url + canonical)}">
<meta property="og:title" content="${esc(title || SITE.title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(SITE.url + canonical)}">
<meta property="og:type" content="${canonical.startsWith("/posts/") ? "article" : "website"}">
<meta property="og:site_name" content="${esc(SITE.title)}">
<meta property="og:image" content="${esc(SITE.url)}/og-default.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(SITE.title)}: ${esc(SITE.tagline)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title || SITE.title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${esc(SITE.url)}/og-default.png">
<meta name="theme-color" content="#0b0f0c">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="alternate" type="application/rss+xml" title="${esc(SITE.title)}" href="/rss.xml">
<link rel="stylesheet" href="/style.css">
<script src="/share.js" defer></script>
</head>
<body>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="logo" href="/" aria-label="${esc(SITE.title)} home"><span class="prompt">&gt;_</span> from the wire<span class="cursor" aria-hidden="true"></span></a>
    <nav>
      <a href="/">posts</a>
      <a href="/about/">about</a>
    </nav>
  </div>
</header>
<main class="wrap">
${body}
</main>
<footer class="site-footer">
  <div class="wrap">
    <p><span class="prompt">$</span> echo "${esc(SITE.tagline)}"</p>
    <p class="muted">© ${esc(SITE.title)} · <a href="/rss.xml">rss</a></p>
  </div>
</footer>
</body>
</html>
`;
}

const FEEDBACK_ARTICLE_FIELD = "2077877942"; // "Which article is this about?"
const FEEDBACK_URL = "https://docs.google.com/forms/d/e/1FAIpQLSc9o1MpkBBHNgBEZC28cC9UwlwZpNppIqlChUWt-GNtJJGUJw/viewform";

// ---------- share links ----------
function shareBar(p) {
  const url = `${SITE.url}/posts/${p.slug}/`;
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(p.title);
  const links = [
    ["whatsapp", `https://wa.me/?text=${encodeURIComponent(p.title + " " + url)}`],
    ["linkedin", `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
    ["x", `https://twitter.com/intent/tweet?url=${u}&text=${t}`],
    ["reddit", `https://www.reddit.com/submit?url=${u}&title=${t}`],
  ]
    .map(([name, href]) => `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${name}</a>`)
    .join(' <span class="sep">·</span> ');
  return `<div class="share" aria-label="Share this post">
    <span class="prompt">&gt;</span> share:
    <button type="button" class="share-btn" data-copy="${esc(url)}" hidden>copy link</button>
    <button type="button" class="share-btn" data-native="${esc(url)}" data-title="${esc(p.title)}" hidden>share…</button>
    ${links}
  </div>`;
}

// ---------- load content ----------
function loadDir(dir) {
  const full = path.join(ROOT, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const raw = fs.readFileSync(path.join(full, f), "utf8");
      const { data, body } = parseFrontmatter(raw);
      const slug = data.slug || f.replace(/\.md$/, "").replace(/^\d{4}-\d{2}-\d{2}-/, "");
      return { ...data, slug, body, html: marked.parse(body), file: f };
    });
}

const posts = loadDir("posts")
  .filter((p) => String(p.draft).toLowerCase() !== "true")
  // Newest first. Posts from the same day use "order" (higher = newer).
  .sort((a, b) =>
    a.date === b.date
      ? Number(b.order || 0) - Number(a.order || 0)
      : a.date < b.date ? 1 : -1
  );
const pages = loadDir("pages");

// ---------- build ----------
fs.rmSync(OUT, { recursive: true, force: true });
copyDir(path.join(ROOT, "public"), OUT);

// Post pages
for (const p of posts) {
  const tags = (Array.isArray(p.tags) ? p.tags : [])
    .map((t) => `<span class="tag">#${esc(t)}</span>`)
    .join(" ");
  const body = `<article class="post">
  <p class="meta">${readingTime(p.body)} min read</p>
  <h1>${esc(p.title)}</h1>
  ${p.subtitle ? `<p class="subtitle">${esc(p.subtitle)}</p>` : ""}
  ${tags ? `<p class="tags">${tags}</p>` : ""}
  <div class="content">
${p.html}
  </div>
  ${shareBar(p)}
  <div class="feedback">
    <span class="prompt">&gt;</span> got feedback? a thought, a correction, or a topic idea?
    <a href="${esc(`${FEEDBACK_URL}?usp=pp_url&entry.${FEEDBACK_ARTICLE_FIELD}=${encodeURIComponent(p.title)}`)}" target="_blank" rel="noopener noreferrer">tell me here</a>
    <span class="hint">(private, only I can see it)</span>
  </div>
  <p class="back"><a href="/">← cd ..</a></p>
</article>`;
  write(
    `posts/${p.slug}/index.html`,
    layout({ title: p.title, description: p.description, body, canonical: `/posts/${p.slug}/` })
  );
}

// Static pages (pages/about.md -> /about/)
for (const pg of pages) {
  const body = `<article class="post">
  <h1>${esc(pg.title || pg.slug)}</h1>
  <div class="content">
${pg.html}
  </div>
</article>`;
  write(
    `${pg.slug}/index.html`,
    layout({ title: pg.title, description: pg.description, body, canonical: `/${pg.slug}/` })
  );
}

// Home page
const list = posts.length
  ? posts
      .map(
        (p) => `  <li class="post-item">
    <a href="/posts/${p.slug}/">
      <h2>${esc(p.title)}</h2>
      ${p.description ? `<p>${esc(p.description)}</p>` : ""}
    </a>
  </li>`
      )
      .join("\n")
  : `  <li class="muted">No posts yet. Stay tuned.</li>`;

write(
  "index.html",
  layout({
    title: "",
    canonical: "/",
    body: `<section class="hero">
  <p class="prompt-line"><span class="prompt">$</span> whoami</p>
  <h1>From the Wire</h1>
  <p class="lead">${esc(SITE.tagline)} Networking, security and the stuff in between, explained like a story.</p>
</section>
<section>
  <p class="prompt-line"><span class="prompt">$</span> ls -t posts/</p>
  <ul class="post-list">
${list}
  </ul>
</section>`,
  })
);

// 404
write(
  "404.html",
  layout({
    title: "404",
    canonical: "/404.html",
    body: `<section class="hero">
  <p class="prompt-line"><span class="prompt">$</span> cat this-page</p>
  <h1>404: packet dropped</h1>
  <p class="lead">That page never made it across the wire. <a href="/">Head back home</a>.</p>
</section>`,
  })
);

// RSS
const rssItems = posts
  .map(
    (p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${SITE.url}/posts/${p.slug}/</link>
      <guid>${SITE.url}/posts/${p.slug}/</guid>
      <description>${esc(p.description || "")}</description>
    </item>`
  )
  .join("\n");
write(
  "rss.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${esc(SITE.title)}</title>
    <link>${SITE.url}</link>
    <description>${esc(SITE.tagline)}</description>
${rssItems}
  </channel>
</rss>
`
);

// Sitemap
const urls = ["/", ...pages.map((p) => `/${p.slug}/`), ...posts.map((p) => `/posts/${p.slug}/`)];
write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE.url}${u}</loc></url>`).join("\n")}
</urlset>
`
);
write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`);

console.log(`Built ${posts.length} post(s) and ${pages.length} page(s) into dist/`);
