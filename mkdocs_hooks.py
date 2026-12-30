# MkDocs hooks: Python functions that MkDocs calls at fixed points in a build.
# This file is listed under "hooks:" in mkdocs.yml.
#
# Why this exists: Sass writes the compiled CSS to _build/ (see "css" in
# package.json), so that generated files stay out of theme/ and out of git.
# MkDocs does not know about _build/, so after each build we copy it into the
# site output. _build/css/theme.css ends up at css/theme.css in the site,
# which is the path theme/main.html loads.

import os
import re
import shutil
from html import escape


def dual_image(filename, class1, class2, class3, text):
    filename = escape(filename)
    extra = f'  <span class="{escape(class3)}">{text}</span>\n' if text else ""
    return f'''<picture class="{escape(class1)}">
  <source srcset="{filename}-b.jpg" media="(prefers-color-scheme: dark)">
  <img src="{filename}-w.jpg" class="{escape(class2)}">
{extra}</picture>'''


def on_page_markdown(markdown, page, config, files):
    # {% dualImage "../../assets/img/2/2/ss04" "d-block mx-auto" "w640" "caption" "xyz" %}
    optional_arg = r'(?:[ \t]+"([^"\n]*)")?'
    return re.sub(
        r'{%[ \t]*dualImage[ \t]+"([^"\n]+)"' + optional_arg * 4 + r'[ \t]*%}',
        lambda match: dual_image(*match.groups(default="")),
        markdown,
    )


def on_post_build(config):
    # _build/ is next to mkdocs.yml. Find it from there, so the build works
    # no matter which folder you run mkdocs from.
    src = os.path.join(os.path.dirname(config.config_file_path), "_build")

    # site_dir is _site for "mkdocs build", and a temporary folder for
    # "mkdocs serve". dirs_exist_ok lets us copy into a folder that exists.
    # If _build/ is missing (you forgot "npm run build"), this fails loudly
    # instead of publishing a site without its CSS.
    shutil.copytree(src, config["site_dir"], dirs_exist_ok=True)


def on_nav(nav, config, files):
    # Sidebar titles for docs/ folders, from "extra: sections:" in mkdocs.yml:
    #
    #   sections:
    #     1_pcb: PCB                    <- folder path in docs/: title to show
    #     1_pcb/1_intro: PCB basics     <- a sub-folder: give its full path
    #
    # Keys are full folder paths from docs/, with "/" between folders.
    # The number prefix on each folder sets the order, because MkDocs sorts
    # folders alphabetically. This hook only replaces the title MkDocs makes
    # from the folder name ("1_pcb" would show as "1 pcb").
    # A folder that is not in the table keeps that automatic title.
    titles = config.extra.get("sections", {})

    def rename(items, depth):
        for item in items:
            if not item.is_section:
                continue
            # A section knows only its title, not its folder. So find its first
            # page and read the folder from that page's path, for example
            # "1_pcb/1_intro/page.md". "depth" is how deep this section is
            # (0 = top level), so the folder path is the first depth + 1 parts:
            # "1_pcb" at depth 0, "1_pcb/1_intro" at depth 1.
            page = item.children[0]
            while page.is_section:
                page = page.children[0]
            if page.is_page:
                parts = page.file.src_uri.split("/")
                path = "/".join(parts[: depth + 1])
                item.title = titles.get(path, item.title)
                # Keep the folder path too: the sidebar uses it as a name for
                # the section that does not change between pages (theme/main.html).
                item.path = path
            rename(item.children, depth + 1)

    rename(nav.items, 0)
    return nav


# The heading at the very start of a page, at any level: <h1> to <h6>.
# ([1-6]) remembers the level, and </h\1> matches the closing tag of that
# same level. re.S lets ".*?" match across lines (a heading can contain a
# line break). Spaces before and after the heading are removed too.
FIRST_HEADING = re.compile(r"^\s*<h([1-6])[^>]*>.*?</h\1>\s*", re.S)


def on_page_content(html, page, config, files):
    # Find a page's title heading and keep it in page.meta["heading"]. The
    # template (theme/main.html) shows it in its own <header>, apart from the
    # content. html is the page's Markdown, already converted to HTML.
    #
    # The front matter "title:" does not change this heading. MkDocs uses
    # "title:" as page.title, the name in the menu and the browser tab.
    #
    # If the page starts with a heading, we take it out of the
    # content and keep it whole (level, id and text). We also take it out of
    # the table of contents: its sub-sections move up one level. A page that
    # does not start with a heading is left unchanged, and page.meta["heading"]
    # stays unset.
    match = FIRST_HEADING.match(html)
    if not match:
        return html
    page.meta["heading"] = match.group(0).strip()
    toc = page.toc.items
    if toc:
        page.toc.items = toc[0].children + toc[1:]
    return html[match.end():]
