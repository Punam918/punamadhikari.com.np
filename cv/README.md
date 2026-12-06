# Localized CVs

Edit `translations.json` and run the generator from the project root with Node.js and Google Chrome installed.

```bash
node cv/generate.cjs
```

The generator writes the two files used by the portfolio's language selector in `public/assets/`.

- English — `Punam_Adhikari_CV_2026.pdf`
- German — `Punam_Adhikari_2026_Resume_Deutsch.pdf`

Set `CHROME_PATH` when Chrome is installed outside the default macOS location or is unavailable as `google-chrome` on your PATH. Pass `en` or `de` to regenerate one edition. Pass `fr` to generate the optional French PDF, `Punam_cv_fr.pdf`.
