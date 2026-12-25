// Builds SCREEN-INVENTORY.md and screens/index.html (from the gallery.html template) from screens.json and the
// pictures on disk. thumbs/ holds an 800 px wide crop of each desktop picture.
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

const missing = screens.filter(
  (s) =>
    !existsSync(join(here, `${s.file}.webp`)) ||
    !existsSync(join(here, `thumbs/${s.file.split("/")[1]}.webp`)),
);
if (missing.length) {
  console.error(`No picture for: ${missing.map((s) => s.id).join(", ")}`);
  process.exitCode = 1;
}

const kindLabel = { dialog: "Dialog", state: "State" };
const pages = screens.filter((s) => !s.kind).length;
const link = (path, label) => `[${label}](./screens/${path})`;
const cell = (text) => (text ?? "").replaceAll("|", "\\|");

let md = `# RoleCue screens

Every screen of the current app in the pastel blue design, with the pastel sidebar and Cue the whale: **${pages} pages** and **${screens.length - pages} dialogs and states**. Open [\`screens/index.html\`](./screens/index.html) in a browser to look through them, or follow the links below.

This file is generated from [\`screens/screens.json\`](./screens/screens.json). Edit that file, then run \`node screens/build.mjs\`.

- Desktop pictures are 1440 px wide at 2x. Mobile pictures are 390 px wide. Very long pages are cut at the bottom.
- The data is the app's demo seed. Every avatar uses one stand-in model.
- The pictures come from the app's branch \`feature/pastel-ui-cue-mascot\`, which is not merged yet. [\`handoff/\`](./handoff/README.md) says where things live in its code.
- The interview room pictures come from a scripted test session. In the CV pictures the file is drawn in place of the browser's PDF viewer.
- An ID with a letter at the end (\`CAN-12-A\`) is a dialog or a state of the page before it.
- These IDs follow the current app. They do not match the IDs of the September 2026 contract, which is kept in [\`archive/2026-09-contract/\`](./archive/2026-09-contract/).
`;
for (const group of groups) {
  const list = screens.filter((s) => s.file.startsWith(`${group.dir}/`));
  md += `\n## ${group.title}\n\n**Who:** ${group.role}. ${group.note}\n\n`;
  md +=
    "| ID | Screen | Route | What it is for | Main action | Also |\n|---|---|---|---|---|---|\n";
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

// The gallery opens on the workspaces; the inventory keeps the order in which a person meets the screens.
const order = [
  "candidate",
  "recruiter",
  "admin",
  "avatars",
  "account",
  "auth",
  "public",
];
const rank = (dir) => order.indexOf(dir);
const data = {
  groups: groups
    .map((g) => ({ dir: g.dir, ...g.vi }))
    .sort((a, b) => rank(a.dir) - rank(b.dir)),
  screens: screens
    .toSorted((a, b) => rank(a.file.split("/")[0]) - rank(b.file.split("/")[0]))
    .map((s) => ({
      id: s.id,
      group: s.file.split("/")[0],
      kind: s.kind,
      ...s.vi,
      en: s.name,
      route: s.route,
      thumb: `thumbs/${s.file.split("/")[1]}.webp`,
      desktop: `${s.file}.webp`,
      mobile: mobile.get(s.id),
      dark: dark.get(s.id),
    })),
};
const html = readFileSync(join(here, "gallery.html"), "utf8").replace(
  "/*DATA*/",
  () => JSON.stringify(data).replaceAll("<", "\\u003c"),
);
writeFileSync(join(here, "index.html"), html);
console.log(
  `${screens.length} screens, ${mobile.size} mobile, ${dark.size} dark`,
);
