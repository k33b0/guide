// Fake live counter for the "keyboard guides on the internet" joke on the home page.
(() => {
  const el = document.getElementById("fake-count");
  if (!el) return;

  // The count was BASE on START and grows by PER_DAY, spread evenly over each day.
  // Date.UTC counts months from 0, so 1 is February.
  const START = Date.UTC(2026, 1, 1);
  const BASE = 2000;
  const PER_DAY = 9;

  // The live ticks below run much faster than PER_DAY. Keep the highest number this tab showed,
  // so a reload does not jump back down. A new visit starts again from the date-based number.
  const KEY = "fake-count";
  let saved = 0;
  try {
    saved = Number(sessionStorage.getItem(KEY)) || 0;
  } catch {}

  const days = Math.max(0, Date.now() - START) / 86400000;
  let count = Math.max(BASE + Math.floor(days * PER_DAY), saved);

  const rand = (min, max) => min + Math.floor(Math.random() * (max - min + 1));

  const show = () => {
    el.textContent = count.toLocaleString("en-US");
    try {
      sessionStorage.setItem(KEY, count);
    } catch {}
  };

  // Every 10 to 60 seconds, add 1 to 3 more.
  const tick = () => {
    count += rand(1, 3);
    show();
    setTimeout(tick, rand(10, 60) * 1000);
  };

  show();
  setTimeout(tick, rand(10, 60) * 1000);
})();
