// Builds SCREEN-INVENTORY.md and screens/index.html from screens.json and the pictures on disk.
// Run: node screens/build.mjs
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const { groups, screens } = JSON.parse(
  readFileSync(join(here, "screens.json"), "utf8"),
);
const variants = (dir) =>
  existsSync(join(here, dir))
    ? new Map(
        readdirSync(join(here, dir))
          .filter((name) => name.endsWith(".webp"))
          .map((name) => [
            name.match(/^[A-Z]+-\d+(?:-[A-Z](?=-))?/)[0],
            `${dir}/${name}`,
          ]),
      )
    : new Map();
const mobile = variants("mobile");
const dark = variants("dark");

const missing = screens.filter((s) => !existsSync(join(here, `${s.file}.webp`)));
if (missing.length) {
  console.error(`No picture for: ${missing.map((s) => s.id).join(", ")}`);
  process.exitCode = 1;
}

const kindLabel = { dialog: "Dialog", state: "State" };
const pages = screens.filter((s) => !s.kind).length;
const link = (path, label) => `[${label}](./screens/${path})`;
const cell = (text) => (text ?? "").replaceAll("|", "\\|");

let md = `# RoleCue screens

Every screen of the current app in the pastel blue design: **${pages} pages** and **${screens.length - pages} dialogs and states**. Open [\`screens/index.html\`](./screens/index.html) in a browser to look through them, or follow the links below.

This file is generated from [\`screens/screens.json\`](./screens/screens.json). Edit that file, then run \`node screens/build.mjs\`.

- Desktop pictures are 1440 px wide at 2x. Mobile pictures are 390 px wide. Very long pages are cut at the bottom.
- The data is the app's demo seed. Every avatar uses one stand-in model.
- The interview room pictures come from a scripted test session. In the CV pictures the file is drawn in place of the browser's PDF viewer.
- An ID with a letter at the end (\`CAN-12-A\`) is a dialog or a state of the page before it.
- These IDs follow the current app. They do not match the IDs of the September 2026 contract, which is kept in [\`archive/2026-09-contract/\`](./archive/2026-09-contract/).
`;
for (const group of groups) {
  const list = screens.filter((s) => s.file.startsWith(`${group.dir}/`));
  md += `\n## ${group.title}\n\n**Who:** ${group.role}. ${group.note}\n\n`;
  md += "| ID | Screen | Route | What it is for | Main action | Also |\n|---|---|---|---|---|---|\n";
  for (const s of list) {
    const also = [
      s.kind && kindLabel[s.kind],
      mobile.has(s.id) && link(mobile.get(s.id), "mobile"),
      dark.has(s.id) && link(dark.get(s.id), "dark"),
    ].filter(Boolean);
    md += `| \`${s.id}\` | ${link(`${s.file}.webp`, cell(s.name))} | ${s.route.startsWith("/") ? `\`${s.route}\`` : cell(s.route)} | ${cell(s.purpose)} | ${cell(s.action)} | ${also.join(", ")} |\n`;
  }
  const notes = list.filter((s) => s.design);
  if (notes.length) {
    md += "\nDesign notes:\n\n";
    for (const s of notes) md += `- **${s.name}** (\`${s.id}\`): ${s.design}\n`;
  }
}
writeFileSync(join(here, "..", "SCREEN-INVENTORY.md"), md);

const esc = (text) =>
  String(text ?? "").replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const figure = (s) => `
      <figure id="${s.id}">
        <a href="./${s.file}.webp"><img src="./${s.file}.webp" alt="${esc(s.name)}" loading="lazy"></a>
        <figcaption>
          <h3>${esc(s.name)}</h3>
          <p>${esc(s.purpose)}</p>
          <p class="meta"><span>${s.id}</span><span>${esc(s.route)}</span>${mobile.has(s.id) ? `<a href="./${mobile.get(s.id)}">Mobile</a>` : ""}${dark.has(s.id) ? `<a href="./${dark.get(s.id)}">Dark</a>` : ""}</p>
        </figcaption>
      </figure>`;
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>RoleCue screens</title>
<link rel="stylesheet" href="../design-system/tokens.css">
<style>
  *{box-sizing:border-box}
  body{margin:0;background:var(--background);color:var(--foreground);font:400 16px/1.6 "Albert Sans",system-ui,sans-serif}
  h1,h2,h3{font-family:"Baloo 2",system-ui,sans-serif;line-height:1.2;margin:0;text-wrap:balance}
  h1{font-size:40px;font-weight:800}
  h2{font-size:28px;font-weight:700}
  h3{font-size:18px;font-weight:700}
  p{margin:0}
  a{color:var(--brand-deep)}
  header,main{max-width:1360px;margin:0 auto;padding:48px 32px 0}
  header p{max-width:68ch;margin-top:8px;color:var(--muted-foreground)}
  nav{display:flex;flex-wrap:wrap;gap:8px;margin-top:24px}
  nav a{padding:10px 18px;border-radius:999px;background:var(--card);box-shadow:var(--card-shadow);color:var(--foreground);font-weight:600;font-size:14px;text-decoration:none}
  nav a:hover{background:var(--accent)}
  a:focus-visible{outline:3px solid var(--ring);outline-offset:3px;border-radius:8px}
  section{padding-bottom:64px}
  section>p{max-width:68ch;margin:6px 0 24px;color:var(--muted-foreground)}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,400px),1fr));gap:24px}
  figure{margin:0;overflow:hidden;border-radius:20px;background:var(--card);box-shadow:var(--card-shadow)}
  figure img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top;background:var(--muted)}
  figcaption{padding:16px 20px 20px}
  figcaption p{font-size:14px;color:var(--muted-foreground)}
  .meta{display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:8px}
  .meta span:first-child{font-weight:600;color:var(--foreground)}
</style>
</head>
<body>
  <header>
    <h1>RoleCue screens</h1>
    <p>${pages} pages and ${screens.length - pages} dialogs and states in the pastel blue design. Select a picture to open it full size.</p>
    <nav aria-label="Groups">${groups.map((g) => `<a href="#${g.dir}">${esc(g.title)}</a>`).join("")}</nav>
  </header>
  <main>${groups
    .map(
      (g) => `
    <section id="${g.dir}">
      <h2>${esc(g.title)}</h2>
      <p>${esc(g.note.replaceAll("`", ""))}</p>
      <div class="grid">${screens
        .filter((s) => s.file.startsWith(`${g.dir}/`))
        .map(figure)
        .join("")}
      </div>
    </section>`,
    )
    .join("")}
  </main>
</body>
</html>
`;
writeFileSync(join(here, "index.html"), html);
console.log(`${screens.length} screens, ${mobile.size} mobile, ${dark.size} dark`);
