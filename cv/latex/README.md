# LaTeX CVs

`cv_en.tex` (English) and `cv_de.tex` (German) are the sources of the CVs on the portfolio. The layout follows
`Punam_Adhikari_trivago_CV.pdf`: centered header, uppercase section headings with a rule, right-aligned dates,
bold key phrases, two A4 pages.

They use only standard packages (`lmodern`, `geometry`, `titlesec`, `enumitem`, `tabularx`, `needspace`,
`hyperref`, `babel`) and compile with plain pdfLaTeX.

## Build

**Overleaf:** upload the `.tex` file, keep the default compiler (pdfLaTeX), click Recompile, download the PDF.

**Local (TeX Live / MacTeX):**

```bash
cd cv/latex
pdflatex cv_en.tex
pdflatex cv_de.tex
```

**Local (Tectonic, no full TeX install):** `tectonic cv_en.tex` and `tectonic cv_de.tex`.

## Publish to the portfolio

The site serves these two files; copy the PDFs over them with exactly these names:

```bash
cp cv/latex/cv_en.pdf public/assets/Punam_Adhikari_CV_2026.pdf
cp cv/latex/cv_de.pdf public/assets/Punam_Adhikari_2026_Resume_Deutsch.pdf
```

Check that each CV is two pages. If a section spills onto a third page, shorten a project description or reduce
`top`/`bottom` in the `geometry` line.

## Editing

- Experience and education: the `\entry{title}{organisation}{dates}{place}` lines.
- Projects: the `\project{name}{tagline}{stack}{description}` blocks. Keep the order newest/most relevant first.
- Escape `&`, `%`, `#` and `_` with a backslash. Keep the English and German files in step.
- In German text write `ß` as `\ss{}` (a literal ß prints as "SS" with Tectonic/XeTeX in this font setup).
- A phone number is deliberately not included because the PDFs are public. To add one for an application, put it
  next to the e-mail address in the header.
