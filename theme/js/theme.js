(() => {
  // sidebar sticky
  const aside = document.getElementById("sidebar");
  const footer = document.getElementById("footer");
  const fit = () => {
    const footerHeight = footer.offsetHeight;
    document.documentElement.style.setProperty("--footer-height", footerHeight + "px");
    aside.style.top = Math.min(0, innerHeight - footerHeight - aside.offsetHeight) + "px";
  };
  const observer = new ResizeObserver(fit);
  observer.observe(aside);
  observer.observe(footer);
  addEventListener("resize", fit);

  // sidebar open section persistence
  const sidebar = document.currentScript.parentElement;
  const key = "sidebar-open";
  const maxAge = 7 * 24 * 60 * 60 * 1000; // 7 days
  let saved = {};
  try {
    const stored = JSON.parse(localStorage.getItem(key));
    if (stored && Date.now() - stored.savedAt <= maxAge) saved = stored.sections || {};
  } catch {}  // No storage, or a bad value: use the template's default.
  for (const details of sidebar.querySelectorAll("details[data-section]")) {
    if (saved[details.dataset.section]) details.open = true;
  }
  sidebar.addEventListener("click", (event) => {
    const summary = event.target.closest("summary");
    if (!summary) return;
    const details = summary.parentElement;
    saved[details.dataset.section] = !details.open;
    try {
      localStorage.setItem(key, JSON.stringify({ savedAt: Date.now(), sections: saved }));
    } catch {}
  });

  // wrap tables in <div class="table-responsive">
  for (const table of document.querySelectorAll("main table:not([class])")) {
    const wrapper = document.createElement("div");
    wrapper.className = "table-responsive";
    table.before(wrapper);       // put the empty wrapper where the table is,
    wrapper.append(table);       // then move the table into it.
  }

  // copyright year
  const span = document.getElementById("year");
  if (span) {
    const since = parseInt(span.textContent, 10);
    const now = new Date().getFullYear();
    if (now > since) span.textContent = since + "–" + now;
  }
})();
