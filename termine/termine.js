(() => {
  const form = document.querySelector(".dates-filters");
  const typeButtons = [...form.querySelectorAll("[data-type]")];
  const rows = [...document.querySelectorAll("[data-event-type]")];
  const count = document.querySelector(".dates-result");
  let selectedType = "alle";

  function applyFilters() {
    let visibleCount = 0;
    for (const row of rows) {
      const typeMatches = selectedType === "alle" || row.dataset.eventType === selectedType;
      row.hidden = !typeMatches;
      if (!row.hidden) visibleCount += 1;
    }
    count.textContent = visibleCount === 1 ? "1 Termin mit Datum" : visibleCount + " Termine mit Datum";
    document.querySelector(".dates-empty").hidden = visibleCount !== 0;
    for (const button of typeButtons) {
      button.setAttribute("aria-pressed", String(button.dataset.type === selectedType));
    }
  }

  for (const button of typeButtons) {
    button.addEventListener("click", () => {
      selectedType = button.dataset.type;
      applyFilters();
    });
  }
  form.addEventListener("submit", event => event.preventDefault());
  form.hidden = false;

  const header = document.querySelector(".site-header");
  function syncHeaderOffset() {
    const top = Number.parseFloat(getComputedStyle(header).top) || 0;
    document.querySelectorAll(".event-row, .dates-agenda").forEach(section => {
      section.style.scrollMarginTop = Math.ceil(header.getBoundingClientRect().height + top + 24) + "px";
    });
  }
  if ("ResizeObserver" in window) new ResizeObserver(syncHeaderOffset).observe(header);
  syncHeaderOffset();

  function openDirectEvent() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target?.classList.contains("event-row")) return;
    selectedType = "alle";
    applyFilters();
    target.querySelector("details").open = true;
    syncHeaderOffset();
    target.scrollIntoView({block: "start", behavior: "instant"});
  }
  addEventListener("hashchange", openDirectEvent);
  (document.fonts?.ready || Promise.resolve()).then(openDirectEvent);
})();
