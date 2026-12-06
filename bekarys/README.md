# Bekarys Personal Site

Personal portfolio website for Abdulkarim Bekarys (KBTU, Information Systems), in three languages: Қазақша (kk), Русский (ru) and English (en).

Live site: https://bekaryspersonal.lovestoblog.com/en/index.html

## Scope

- Static website: 6 pages per language (Home, Education, Projects, About, Plans, Contact), a trilingual 404 page and a root language chooser.
- Light/dark theme, responsive layout (390 px, 768 px, 1366 px), mobile menu.
- No cookies, analytics, third-party scripts, forms, login or database.
- Personal data is limited on purpose: no phone number, home address, ID numbers, grades or documents are published.

## Structure

```
index.html              language chooser (redirects returning visitors)
404.html                trilingual error page
kk/ ru/ en/             the same 6 pages in each language
assets/css/styles.css   design tokens, light/dark theme, layout
assets/js/app.js        progressive enhancement: theme, mobile menu, language memory, e-mail assembly
assets/fonts/           self-hosted woff2 fonts (Onest, Source Serif 4, SIL OFL 1.1)
assets/img/             photos (each <= 500 KB) and decorative SVG
assets/favicon.svg
.htaccess               UTF-8, security headers, caching; HTTPS redirect is commented out (see Known limitations)
docs/diagrams/          Mermaid sources of the sequence and component diagrams
tests/run_tests.py      automated checks (25)
README.md, AGENTS.md
```

Each language folder has the same file names, so a page's address differs only by the language folder.

## Running locally

No build step and no package manager. Serve the folder with any static server, for example:

```
python -m http.server 8000
```

then open http://localhost:8000/. Note that the local server ignores `.htaccess`.

## Tests

`tests/run_tests.py` runs headless Chromium through Playwright and static checks through BeautifulSoup against a local static server. It covers file and link integrity, `lang` and UTF-8 declarations, translation structure parity, language switcher, alt text, security scan, external links, accessibility basics, responsiveness, console errors, mobile menu, theme persistence, contrast, operation without JavaScript, keyboard skip link, and Kazakh font rendering.

Requirements: Python 3, `playwright`, `beautifulsoup4`, `lxml`, and Chromium installed through Playwright (`playwright install chromium`).

Not covered by the script: the hosted site, Firefox, WebKit, and `.htaccess` behaviour on the live server.

## Privacy and licences

- Fonts: Onest and Source Serif 4, SIL Open Font License 1.1.
- Test tooling (not shipped to visitors): Playwright (Apache-2.0), BeautifulSoup (MIT), lxml (BSD), Mermaid CLI (MIT).
- No runtime libraries or frameworks.

## Known limitations

- HTTP to HTTPS automatic redirect is not enabled (decision D-04: the free host may loop; the HTTPS URL works).
- Language and theme preferences are stored in the browser only (localStorage).
- Translations were produced with AI assistance and reviewed by the author.
- The free hosting plan gives no server control beyond `.htaccess`, and may show a bot-protection page to automated requests.

## Documentation

Requirements, design, test results and review decisions are in the TSIS #01 report (01_Report.pdf).
