// Site search with Fuse.js, used by the search box (a Bootstrap modal that
// opens from the navbar search field) and by the search page (search.html).
//
// Nothing loads with the page. Fuse.js and search/search_index.json load the
// first time someone opens the search box (by clicking or tabbing into the
// navbar search field) or visits the search page.
//
// The URLs come from data attributes on <body> (see theme/main.html):
//   data-search-fuse  : the Fuse.js ES module ("extra: js: fuse" in mkdocs.yml)
//   data-search-index : search/search_index.json, written by the MkDocs search plugin
//   data-search-base  : the site root, relative to this page, for the result links
//   data-search-page  : the search page, where Enter in a search field goes

const siteSearch = (() => {
  const urls = document.body.dataset;
  let fuse = null;
  let loading = null;
  const pageTitles = {};  // page location -> page title, for "in <page>" under section results

  // Load Fuse.js and the index on the first call only. Later calls get the same
  // promise. If loading fails, the next call tries again.
  function load() {
    if (!loading) {
      loading = Promise.all([
        import(urls.searchFuse),  // checked against its hash by the import map in <head>
        fetch(urls.searchIndex).then((response) => response.json()),
      ]).then(([module, index]) => {
        // The index has one entry per page ("page1/") and one per section
        // ("page1/#status"). Remember the page titles for the section results.
        for (const doc of index.docs) {
          if (!doc.location.includes("#")) pageTitles[doc.location] = doc.title;
        }
        fuse = new module.default(index.docs, {
          keys: [{ name: "title", weight: 2 }, "text"],  // a match in a title counts double
          ignoreLocation: true,  // a match anywhere in the text counts, not only near the start
          threshold: 0.3,        // 0 = exact matches only, 1 = anything matches
        });
      });
      loading.catch(() => { loading = null; });
    }
    return loading;
  }

  // Append text to el, with each word that starts with a search word in a <mark>.
  function highlight(el, text, re) {
    text.split(re).forEach((part, i) => {
      if (i % 2) {
        const mark = document.createElement("mark");
        mark.textContent = part;
        el.append(mark);
      } else {
        el.append(part);
      }
    });
  }

  // About 160 characters of text, starting a little before the first match.
  function snippet(text, re) {
    const at = text.search(re);
    const start = at > 60 ? text.indexOf(" ", at - 60) + 1 : 0;
    const end = start + 160;
    return (start ? "..." : "") + text.slice(start, end) + (end < text.length ? "..." : "");
  }

  // One result: the title as a link, "in <page>" for a section, and a snippet.
  function resultItem(doc, re) {
    const link = document.createElement("a");
    link.href = new URL(doc.location, new URL(urls.searchBase + "/", location.href)).href;
    highlight(link, doc.title, re);

    const title = document.createElement("div");
    title.className = "fw-semibold";
    title.append(link);

    const li = document.createElement("li");
    li.className = "mb-3";
    li.append(title);

    const page = doc.location.split("#")[0];
    if (doc.location.includes("#") && pageTitles[page]) {
      const where = document.createElement("div");
      where.className = "small text-body-tertiary";
      where.textContent = "in " + pageTitles[page];
      li.append(where);
    }

    if (doc.text) {
      const text = document.createElement("p");
      text.className = "mb-0 small text-body-secondary";
      highlight(text, snippet(doc.text, re), re);
      li.append(text);
    }
    return li;
  }

  // Put the results for q in list. Returns the number of results, or null if
  // Fuse.js is not loaded yet.
  function show(q, list) {
    if (!fuse) return null;
    const words = q.split(/\s+/).map((w) => w.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&"));
    const re = new RegExp("\\b((?:" + words.join("|") + ")\\w*)", "gi");

    // A page's own entry holds the text of all its sections. If one of its
    // sections also matched, show only the section: it links closer to the match.
    const docs = fuse.search(q).map((hit) => hit.item);
    const pagesWithSections = new Set(
      docs.filter((d) => d.location.includes("#")).map((d) => d.location.split("#")[0])
    );
    const shown = docs.filter((d) => d.location.includes("#") || !pagesWithSections.has(d.location));

    list.replaceChildren(...shown.map((doc) => resultItem(doc, re)));
    return shown.length;
  }

  return { load, show };
})();

// Search box: a Bootstrap modal that opens when someone types in the navbar
// search field (#search_input). Clicking or tabbing into the field only starts
// loading Fuse.js and the index, so moving through the page with the keyboard
// never pops the box up. The modal is built the first time it opens, so pages
// carry no modal markup.
(() => {
  const trigger = document.getElementById("search_input");
  if (!trigger || !window.bootstrap) return;

  let modal = null;
  let input, status, results;

  function render() {
    const q = input.value.trim();
    status.hidden = false;
    if (!q) {
      results.replaceChildren();
      status.textContent = "Start typing to search...";
      return;
    }
    const n = siteSearch.show(q, results);
    if (n === null) { status.textContent = "Loading..."; return; }
    status.textContent = 'No results for "' + q + '"';
    status.hidden = n > 0;
  }

  function create() {
    const el = document.createElement("div");
    el.className = "modal fade";
    el.id = "search_modal";
    el.tabIndex = -1;
    el.setAttribute("aria-label", "Search");
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = `
      <div class="modal-dialog modal-lg modal-dialog-scrollable">
        <div class="modal-content">
          <div class="modal-header">
            <form class="flex-grow-1 me-3" role="search" method="get">
              <div class="position-relative">
                <i class="fa-solid fa-magnifying-glass position-absolute top-50 start-0 translate-middle-y ms-3 text-body-secondary pe-none" aria-hidden="true"></i>
                <input id="search_modal_input" class="form-control form-control-lg search-input-lg" type="search" name="q" required placeholder="Search..." aria-label="Search" autocomplete="off">
              </div>
            </form>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <p id="search_modal_status" class="text-center text-body-secondary my-4"></p>
            <ul id="search_modal_results" class="list-unstyled mb-0"></ul>
          </div>
        </div>
      </div>`;
    el.querySelector("form").action = document.body.dataset.searchPage;  // Enter goes to the search page
    document.body.append(el);

    input = el.querySelector("#search_modal_input");
    status = el.querySelector("#search_modal_status");
    results = el.querySelector("#search_modal_results");

    // Opening: show what we have, load Fuse.js and the index (first time only),
    // then show the results again.
    el.addEventListener("show.bs.modal", () => {
      render();
      siteSearch.load().then(render, (err) => {
        status.hidden = false;
        status.textContent = "Search is not available right now.";
        console.error(err);
      });
    });
    // Open: move the focus into the box, with the cursor after the typed text.
    el.addEventListener("shown.bs.modal", () => {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    });

    // Closed: copy the search back into the navbar field (Enter there goes to
    // the search page), and put the keyboard focus back on it, so Tab carries
    // on from where it was.
    el.addEventListener("hidden.bs.modal", () => {
      trigger.value = input.value;
      trigger.focus();
    });

    input.addEventListener("input", render);

    // A result on the current page only scrolls the page, so close the box.
    results.addEventListener("click", (e) => {
      if (e.target.closest("a")) modal.hide();
    });

    modal = new bootstrap.Modal(el);
  }

  // Focus (click or Tab): start loading Fuse.js and the index in the
  // background, so results are ready sooner. It does not open the box.
  // Any loading error is shown when the box opens, so it is ignored here.
  trigger.addEventListener("focus", () => {
    siteSearch.load().catch(() => {});
  });

  // Typing opens the box. The "input" event fires only when the text changes
  // (a typed letter, a paste, a phone keyboard), never for Tab, arrow keys,
  // Shift and other navigation keys. The typed text goes into the box. While
  // the box fades in, more letters can still land here: each one is copied
  // across again, and show() does nothing while the box is already opening.
  trigger.addEventListener("input", () => {
    if (!trigger.value) return;  // emptied (for example with the clear button): stay closed
    if (!modal) create();
    input.value = trigger.value;
    modal.show();
  });
})();
