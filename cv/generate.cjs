const { execFile } = require("node:child_process");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { promisify } = require("node:util");

const run = promisify(execFile);
const chrome = process.env.CHROME_PATH || (process.platform === "darwin"
  ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
  : "google-chrome");
const filenames = {
  en: "Punam_Adhikari_CV_2026.pdf",
  de: "Punam_Adhikari_2026_Resume_Deutsch.pdf",
  fr: "Punam_cv_fr.pdf",
};
const email = "punama.0918@gmail.com";
const contacts = [
  ["punamadhikari.com.np", "https://punamadhikari.com.np"],
  ["GitHub / Punam918", "https://github.com/Punam918"],
  ["LinkedIn / Punam Adhikari", "https://www.linkedin.com/in/punam-adhikari-a29617231/"],
];

const css = `
@page { size: A4; margin: 13mm 16mm; }
* { box-sizing: border-box; }
body { margin: 0; color: #202727; font: 10.1pt/1.2 Arial, sans-serif; }
header { text-align: center; margin-bottom: 8pt; padding-bottom: 7pt; border-bottom: 1pt solid #456259; }
h1 { margin: 0 0 2pt; color: #294b41; font: 700 25pt/1.12 Georgia, serif; }
.title { margin-bottom: 5pt; font-size: 10.5pt; }
.contact { margin: 2pt 0 0; font-size: 9pt; }
a { color: #294b41; text-decoration: underline; text-underline-offset: 1.5pt; }
h2 { margin: 9pt 0 5pt; padding-bottom: 3pt; border-bottom: .6pt solid #b1c0b9; color: #294b41; font-size: 10.5pt; letter-spacing: .035em; text-transform: uppercase; break-after: avoid; }
h3 { margin: 0; font-size: 10.2pt; overflow-wrap: anywhere; }
p { margin: 0; }
article { margin-bottom: 5pt; break-inside: avoid; }
.entry-head { display: flex; justify-content: space-between; align-items: baseline; gap: 8pt; }
.entry-head h3 span { font-weight: normal; }
.entry-date { flex: none; color: #44524b; font-size: 9.2pt; white-space: nowrap; }
.entry-meta, .stack { margin: 1pt 0 2pt; color: #44524b; font-size: 9.1pt; }
ul { margin: 3pt 0 0; padding-left: 13pt; }
li { margin-bottom: 2pt; }
.details { margin: 0; }
.details div { display: grid; grid-template-columns: 113pt 1fr; gap: 8pt; margin-bottom: 2pt; }
dt { font-weight: bold; }
dd { margin: 0; }
.sheet + .sheet { break-before: page; }
.continuation { display: flex; justify-content: space-between; padding-bottom: 5pt; border-bottom: 1pt solid #456259; color: #294b41; font-size: 9.5pt; }
.project { margin-bottom: 6pt; }
.certifications { list-style: none; padding: 0; }
`;

function escape(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function link(label, url) {
  return `<a href="${escape(url)}">${escape(label)}</a>`;
}

function list(items, className = "") {
  return `<ul class="${className}">${items.map((item) => `<li>${escape(item)}</li>`).join("")}</ul>`;
}

function entry(item) {
  return `<article>
    <div class="entry-head">
      <h3>${escape(item.title)} <span>· ${escape(item.company)}</span></h3>
      <span class="entry-date">${escape(item.date)}</span>
    </div>
    <p class="entry-meta">${escape(item.location)}</p>
    ${item.bullets ? list(item.bullets) : ""}
  </article>`;
}

function render(lang, edition, projects, certifications) {
  const title = `Punam Adhikari | ${edition.role}`;
  const heading = (section) => `<h2>${escape(edition.headings[section])}</h2>`;
  return `<!doctype html>
<html lang="${lang}">
<head><meta charset="utf-8"><title>${escape(title)} · ${escape(edition.title)}</title><style>${css}</style></head>
<body>
  <section class="sheet">
    <header>
      <h1>Punam Adhikari</h1>
      <p class="title"><strong>${escape(edition.role)}</strong> · ${escape(edition.focus)}</p>
      <p class="contact">${link(email, `mailto:${email}`)} · ${escape(edition.location)}</p>
      <p class="contact">${contacts.map(([label, url]) => link(label, url)).join(" · ")}</p>
    </header>
    <p>${escape(edition.summary)}</p>
    ${heading("experience")}
    ${edition.jobs.map(entry).join("")}
    ${heading("education")}
    ${edition.education.map(entry).join("")}
    ${heading("skills")}
    <dl class="details">${edition.skills.map(([label, detail]) =>
      `<div><dt>${escape(label)}</dt><dd>${escape(detail)}</dd></div>`,
    ).join("")}</dl>
  </section>
  <section class="sheet">
    <p class="continuation"><strong>Punam Adhikari</strong><span>${escape(edition.role)}</span></p>
    ${heading("projects")}
    ${projects.map((project) => `<article class="project">
      <h3>${link(project.title, project.url)}</h3>
      <p class="stack">${escape(project.stack)}</p>
      <p>${escape(project.description[lang])}</p>
    </article>`).join("")}
    ${heading("training")}
    ${edition.training.map(([name, description]) =>
      `<article><h3>${escape(name)}</h3><p>${escape(description)}</p></article>`,
    ).join("")}
    ${heading("certifications")}
    ${list(certifications, "certifications")}
    ${heading("volunteering")}
    ${list(edition.volunteering)}
    ${heading("languages")}
    <p>${edition.languages.map(escape).join(" · ")}</p>
  </section>
</body>
</html>`;
}

async function generate() {
  const data = JSON.parse(await fs.readFile(path.join(__dirname, "translations.json"), "utf8"));
  const requested = process.argv.slice(2);
  const languages = requested.length ? [...new Set(requested)] : ["en", "de"];
  if (languages.some((lang) => !Object.hasOwn(filenames, lang))) {
    throw new Error("Choose one or more CV languages: en, de, fr.");
  }

  const temporary = await fs.mkdtemp(path.join(os.tmpdir(), "portfolio-cv-"));
  const assets = path.resolve(__dirname, "../public/assets");
  try {
    for (const lang of languages) {
      const input = path.join(temporary, `${lang}.html`);
      const output = path.join(temporary, filenames[lang]);
      await fs.writeFile(input, render(lang, data.editions[lang], data.projects, data.certifications));
      await run(chrome, [
        "--headless",
        "--no-first-run",
        "--no-default-browser-check",
        "--disable-background-networking",
        "--disable-gpu",
        `--user-data-dir=${path.join(temporary, "chrome")}`,
        "--no-pdf-header-footer",
        `--print-to-pdf=${output}`,
        pathToFileURL(input).href,
      ], { timeout: 30000 });
    }

    for (const lang of languages) {
      const destination = path.join(assets, filenames[lang]);
      await fs.copyFile(path.join(temporary, filenames[lang]), destination);
      console.log(destination);
    }
  } finally {
    await fs.rm(temporary, { recursive: true, force: true });
  }
}

generate().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
