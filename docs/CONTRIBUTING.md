# Contributing

Thanks for wanting to help with **Making Custom Keyboards for Mere Mortals**. Fixes, clearer explanations, better diagrams and corrections from people who've been bitten by a mistake are all welcome.

This page explains how the guide is put together and the few rules that keep it consistent. Please read it before opening a pull request.

## Ways to help

- **Spotted a typo or a broken link?** Use the *Edit this page* link at the bottom of any page. GitHub will walk you through a small pull request.
- **Something is wrong, unclear or out of date?** [Open an issue](https://github.com/k33b0/guide/issues). Say which page, what you expected, and (if it's a tool) which version you're on.
- **Want to write or redraw something?** Open an issue first so we can agree on the scope before you spend an evening on it.

## Ground rules

### Open-source tools only

Everything the guide uses or shows must be free and open source, run on Windows, macOS and Linux (all three), and work without an online account. That includes the tools you use to make *contributions*, such as diagrams and screenshots.

| Job | Use |
| --- | --- |
| Case and plate design | [FreeCAD](https://www.freecad.org/) |
| Schematic and PCB | [KiCad](https://www.kicad.org/) |
| Firmware | [QMK](https://qmk.fm) and/or [ZMK](https://zmk.dev) |
| Code editing | [VSCode](https://code.visualstudio.com) or [VSCodium](https://vscodium.com) |
| Image compression | See [Compress every image](#compress-every-image) |

Please don't add steps that need commercial software, "lite" or hobby editions with size or layer limits, trials or subscriptions. If a non-free tool is the only way to do something, say so in the text and explain the limit. The tools and versions the guide was written against are listed in `docs/0-intro/03-tools.md`; if your change relies on a newer version, update that table in the same pull request.

### No brand or manufacturer names

The guide teaches principles, so it stays commercial vendor neutral. Describe parts by what they are (an "RP2040 microcontroller", a "hot-swap socket", a "5-pin MX-style switch"), not by who sells them. Don't link to shops, and don't add affiliate links. Chip families and open standards (RP2040, STM32, nRF52840, USB-C, I²C) are fine, because they describe the part, not a seller.

### Hardware links

Design and downloadable files live in the `docs/download/` folder.

### Licence

By contributing, you agree that your work is released under the same licence as the rest of the guide (see [LICENSE.md](LICENSE.md)):

- Text, illustrations, photographs and annotations: [CC BY-SA 4.0](LICENSE-CC-BY-SA-4.md).
- Hardware design material: [CERN-OHL-P-2.0](LICENSE-CERN-OHL-P-2.md).
- Firmware files, such as keymaps, keyboard definitions and configuration for QMK or ZMK: [MIT](LICENSE-MIT.md).

!!! Note "QMK and the GPL"
    ZMK is itself MIT licensed, so nothing extra applies there. QMK is licensed under [GPL-2.0-or-later](https://spdx.org/licenses/GPL-2.0-or-later.html). Your MIT files stay MIT, but a QMK firmware built from them is covered by GPL-2.0-or-later as a whole, so anyone who distributes that firmware must follow the GPL's terms. Anything you contribute upstream to QMK itself must be GPL-compatible.

Only submit material you made yourself or have the right to freely donate. Don't copy text or images from other guides, datasheets or forums. Link to them instead, and credit any source you used.

### Use of AI

AI tools are not banned per-se. You can use them to help you write text, draw diagrams or write code. But if you use them, **you own the result**:

- You must know every line you submit, whether it's prose or code, and understand it well enough to explain it and defend it in a review. "The AI wrote it" or "I vibe coded it" is not an answer to a review question.
- Check every fact, value, pin number and command against the real source (a datasheet, the tool's documentation, or your own test). AI tools are confidently wrong about part numbers, footprints and firmware options, and a wrong value here can damage hardware.
- Edit the result until it reads like the rest of the guide and follows this page. Keep prose simple. Plain words and short sentences help every reader, and long words don't make a guide sound smarter.
- **AI-generated images are discouraged.** They are usually wrong in the details: pins that don't exist, traces that go nowhere, switches with the wrong number of legs, text that isn't text. Every image in the guide must be correct in every aspect, down to each label, part, connection and dimension. If you can't check and vouch for every part of an image, don't submit it. Draw diagrams in an open-source tool and take real screenshots and photos instead.
- Everything else here still applies: open-source tools for the files you deliver, no brand names, and the licence rules. Don't submit output you don't have the right to license under permissive licences.

### Be kind

Readers and contributors range from first-timers to professional engineers. Keep issues, reviews and comments friendly, patient and on topic.

## Running the guide locally

You'll need [Node.js](https://nodejs.org/) (LTS), Python 3 and Git.

```sh
git clone https://github.com/k33b0/guide.git
cd guide
npm install
npm run setup
npm run dev
```

`npm run dev` creates a Python virtual environment in `.venv/`, installs MkDocs and its extensions from `requirements.txt`, compiles the Sass, and serves the site at <http://127.0.0.1:4000> with live reload for the docs, the theme and the styles.

Other scripts:

| Command | What it does |
| --- | --- |
| `npm run setup` | Create `.venv/` and install the Python packages |
| `npm run update` | Upgrade the Python packages |
| `npm run build` | Compile `scss/` into `_build/css/` |
| `.venv/bin/mkdocs build` | Build the full site into `_site/`, the same way GitHub Pages does |

Before you open a pull request, run a full build and check it finishes without new warnings. Pushes to `main` are published to GitHub Pages by `.github/workflows/pages.yml`.

## How the repository is laid out

| Path | What's there |
| --- | --- |
| `docs/` | The guide itself, in Markdown |
| `docs/0-intro/`, `docs/1-pcb/`, `docs/2-firmware/`, `docs/3-case/` | One folder per part. Section titles come from `extra.sections` in `mkdocs.yml` |
| `docs/assets/img/` | Images |
| `docs/download/` | Files readers download (DXF, SVG, JSON). Not shown in the navigation |
| `theme/` | The custom MkDocs theme (templates and search script) |
| `scss/` | Theme styles, compiled to `_build/css/` by Sass |
| `mkdocs_hooks.py` | Build hooks: copies the compiled CSS, titles the section folders, tidies page headings |

### File and folder names

- Use lowercase, hyphen-separated names: `02-switch-matrix.md`, `plate-cutouts-w.png`.
- A number prefix sets the order in the navigation: `1-pcb/` for part folders, `01-`, `02-`… for pages. Leave existing numbers alone; renumbering breaks links people have bookmarked. To slot a page in between, discuss it in an issue first.
- A new part folder needs a matching entry under `extra.sections` in `mkdocs.yml`.

## Writing

### Markdown

All content is Markdown. Use raw HTML only when Markdown can't do the job (for example the `<picture>` element below, or a Bootstrap layout).

Each page starts with front matter and has exactly one `#` heading:

```markdown
---
title: Switch matrix
description: One sentence on what the page covers. Used by search engines and link previews.
---

# Switch matrix

The rest of the content.
```

Enabled extensions you can use: admonitions (`!!! Info "Title"`), collapsible details (`??? Note`), footnotes (`[^1]`), task lists, `~~strikethrough~~`, `==highlight==`, `^superscript^`, attribute lists (`{: .class }`), and fenced code blocks with syntax highlighting. Always give a code block its language (` ```c `, ` ```sh `, ` ```yaml `).

Formatting follows `.editorconfig`: UTF-8, LF line endings, 2-space indentation, and a newline at the end of the file.

### Style

- Write for a capable beginner. Explain *why*, not just *which button*.
- Keep the numpad as the worked example, but say how the idea applies to bigger boards.
- Use British/Commonwealth spelling, to match the rest of the guide (*colour*, *aluminium*, *licence*).
- Use metric units, in millimetres for dimensions **and** imperial units in braces "()", in mills. Keyboard units (*u*, 19.05mm [750 mil]) are fine once explained.
- Define an abbreviation the first time a page uses it with an &lt;abbr&gt; tag: `<abbr title="Printed Circuit Board">PCB</abbr>`.
- Link between pages with relative links to the `.md` file (`[matrix](../1-pcb/02-switch-matrix.md)`), so MkDocs can check them.
- Put warnings about anything that can hurt a person or damage hardware in a `!!! Danger` or `!!! Warning` admonition.

## Images

### Compress every image

Every image must be optimised before it's committed. Readers are often on phones, and Git keeps every version of a binary forever.

- **Size it for the page.** The content column is about 800 px wide, so export at no more than 1600 px wide (2× for high-density screens). Crop away everything that isn't the point of the picture.
    - Screenshots should only contain the item in question, not the OS UI elements like menus, wallpaper, etc.
- **Pick the right format.**
    - Diagrams and drawings: **SVG**.
    - All other images: **JPEG** (quality around 75–85).
    - **PNG** are permitted if transparency is required (compress to 256 color).
- **Run it through an open-source optimiser** of your choosing.
- **Aim small.** Most diagrams and screenshots should be well under 100 KB, and photos under 200 KB. If an image is bigger, say why in the pull request.

### Make every image work in light and dark mode

The site follows the reader's system setting (`prefers-color-scheme`), so every image has to be readable on both a light and a dark page. Use one of these three approaches.

#### <i class="fas">1.</i> SVG that restyles itself (preferred for diagrams)

Put the colours in a `<style>` block inside the SVG and override them in a `prefers-color-scheme: dark` media query. One file serves both modes.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 340" role="img" aria-labelledby="t">
  <title id="t">Top mount</title>
  <style>
    .ink   { fill: #222; }
    .line  { stroke: #5f6670; }
    .part  { fill: #c3c8cf; }
    @media (prefers-color-scheme: dark) {
      .ink  { fill: #e6e6e6; }
      .line { stroke: #a9b0b9; }
      .part { fill: #4a5058; }
    }
  </style>
  <!-- shapes use class="ink", "line" and "part" instead of fixed colours -->
</svg>
```

Don't give the SVG a solid background. Any text halo or outline colour (such as a white `stroke` behind labels) has to switch in the dark block too.

#### <i class="fas">2.</i> Two images in a `<picture>` element

Export a light and a dark version and let the browser pick. Name them with the `-w` (light page) and `-b` (dark page) suffixes, as the card images on the home page do.

```html
<picture>
  <source srcset="../../assets/img/plate-cutouts-b.png" media="(prefers-color-scheme: dark)">
  <img src="../../assets/img/plate-cutouts-w.png" alt="Plate with MX switch cutouts">
</picture>
```

Paths in raw HTML are **not** rewritten by MkDocs, so they are relative to the page's *published* URL, not to the `.md` file. A page at `docs/1-pcb/02-switch-matrix.md` is published at `/1-pcb/02-switch-matrix/`, so it needs `../../assets/img/…`. On `docs/index.md` it's just `assets/img/…`. Check the image in `npm run dev` before you commit.

For application screenshots capture one with the application in its light theme and one in its dark theme.

#### <i class="fas">3.</i> Transparent PNG that works on both

A single PNG with a transparent background, using only colours that have enough contrast on both white and near-black, such as mid-tone blues, oranges and greys. Avoid pure black or pure white lines and text, and thin hairlines. Check it on both page colours before you commit.

#### Not for new images: `.invert` and `.darken`

The theme has `{: .invert}` and `{: .darken}` classes that filter a raster image in dark mode. They exist for older images and will be phased out. They also **don't apply to SVG files at all** (`scss/theme.scss` skips `*.svg`). Use one of the three methods above for anything new.

### Every image needs alt text

Describe what the image shows in a sentence, in `![alt text](path)` or the `alt` attribute. If the picture carries information that isn't in the text, such as a dimension or a wiring order, say it in the text as well.

### Screenshots

- Crop to the part of the window that matters, and hide unrelated panels and toolbars.
- Use the tool versions listed in `docs/0-intro/03-tools.md`.
- Make sure nothing personal is visible: file paths with your name, account details, notifications.

## Commits and pull requests

1. Fork the repository and create a branch from `main` with a short descriptive name (`fix-matrix-typo`, `add-gasket-diagram`).
2. Keep each pull request to one topic. A typo fix and a new chapter are two pull requests.
3. Write commit messages in the imperative, describing the change: "Add dark-mode variant of plate diagram", not "updates".
4. Don't commit generated or local files: `_site/`, `_build/`, `node_modules/`, `.venv/` and `__*`, or the `.gitignore` file.
5. In the pull request, say why, and link the issue it fixes if relative.

### Pull request checklist

- [ ] The site builds locally without new warnings.
- [ ] Only open-source tools are used or shown.
- [ ] No brand, manufacturer or shop names, and no shop or affiliate links.
- [ ] New images are compressed and have alt text.
- [ ] New images are readable in both light and dark mode.
- [ ] New images are only as large as they need to be (text is legible).
- [ ] The tools table is updated if a tool version changed.
- [ ] If I used AI tools, I have checked and understand every line of what I submit.
- [ ] Content PRs are not mixed with tooling (MkDocs) changes.
- [ ] I have the right to relinquish license for this work.

## Questions

Not sure about something? Open an issue and ask. A question is always better than an evening of work on the wrong thing.
