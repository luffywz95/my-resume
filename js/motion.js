(function () {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const revealEls = document.querySelectorAll(".reveal");
  const skillFills = document.querySelectorAll(".skill-fill");

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));

    const skillIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            skillIo.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    skillFills.forEach((el) => skillIo.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    skillFills.forEach((el) => el.classList.add("is-visible"));
  }
})();
