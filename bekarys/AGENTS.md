# AGENTS.md — instructions for AI coding agents

This file tells AI agents how to work in this repository. Read it and README.md before changing anything.

## Project goal

A static, trilingual (kk, ru, en) personal website. It must stay simple, light and privacy-friendly so that it can run on free InfinityFree hosting.

## Hard rules

1. **No frameworks, no bundlers, no build step, no package.json.** Runtime is plain HTML, one CSS file, one JS file and self-hosted fonts.
2. **No third-party requests or scripts.** No CDNs, analytics, trackers, cookies or external fonts.
3. **No personal data beyond what is already published.** Never add a phone number, home address, ID number, grades, documents or private photos. Do not add a contact form that stores data.
4. **No secrets in the repository.** No keys, tokens, passwords or credentials.
5. **Keep the three language versions structurally identical.** Each of `kk/`, `ru/`, `en/` has the same six pages with the same file names, the same sections and the same navigation order. A change to one language must be mirrored in the other two.
6. **Use only what is needed.** Remove unused CSS selectors, unused JS functions, placeholder text and developer-only hints visible to visitors.
7. **Do not add `eval`, `document.write` or `innerHTML` with dynamic content** in JavaScript.

## Conventions

- Semantic HTML: one `h1` per page, logical heading order, `lang` on `<html>` matching the folder, `<meta charset="UTF-8">` at the top of `<head>`.
- Every image has a non-empty, descriptive `alt` in all three languages. Decorative images use empty `alt` only when they carry no information.
- External links use `target="_blank"` only together with `rel="noopener noreferrer"`.
- Design values (colours, spacing, fonts) are CSS custom properties in `assets/css/styles.css`. Do not hard-code colours in other places.
- Light and dark themes must both keep text contrast of at least 4.5:1.
- Keep focus styles visible (`:focus-visible`) and respect `prefers-reduced-motion`.
- Photos: at most 500 KB each, with EXIF metadata removed.
- JavaScript only enhances the pages. Navigation and content must work with JavaScript disabled.
- Missing optional photos must be hidden, not shown as broken images.

## Acceptance criteria to keep passing

- No horizontal scrolling at 390 px, 768 px and 1366 px.
- Language switcher on every main page leads to the same page in the other two languages.
- Mobile menu opens and closes (aria-expanded), closes with Esc, and navigates.
- Theme choice persists after reload.
- Contact e-mail is shown as a `mailto` link with JavaScript and as obfuscated text without it.
- No console errors and no failed requests.
- The 404 page links back to each language home.

## Commands

```
python -m http.server 8000     # serve the site locally
python tests/run_tests.py      # run the automated checks (see README.md for requirements)
```

Run the tests after every change. Do not claim a check passed unless it was actually run and its output was read.

## When making changes

- Make the smallest change that solves the problem.
- Change all three languages together, then run the tests.
- Update README.md if the structure, commands or scope change.
- Do not remove or weaken a test to make it pass. If a test is wrong, explain why in the commit message.
- Do not add dependencies or files outside the structure above without a clear reason.

## Out of scope

Login or authentication, databases, CMS, comments, analytics, cookies, paid hosting or domains, private photos, grades and documents.
