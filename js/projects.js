(function () {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projects = document.querySelectorAll(".project-card");
  const emptyState = document.getElementById("empty-filter");
  const status = document.getElementById("filter-status");

  function applyFilter(tech) {
    let visible = 0;
    projects.forEach((card) => {
      const tags = (card.getAttribute("data-tech") || "")
        .split(",")
        .map((t) => t.trim());
      const show = tech === "all" || tags.includes(tech);
      card.classList.toggle("is-hidden", !show);
      if (show) visible += 1;
    });
    if (emptyState) emptyState.classList.toggle("hidden", visible > 0);
    if (status) {
      status.textContent =
        tech === "all"
          ? `Showing all ${visible} projects`
          : `Showing ${visible} project${visible === 1 ? "" : "s"} tagged ${tech}`;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tech = btn.getAttribute("data-filter") || "all";
      filterButtons.forEach((b) => b.setAttribute("aria-pressed", "false"));
      btn.setAttribute("aria-pressed", "true");
      applyFilter(tech);
    });
  });
})();
