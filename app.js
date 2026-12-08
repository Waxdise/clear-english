
// =====================================
// MORROW ENGLISH — MAIN APP
// =====================================

document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(
    'a[href^="#"]'
  );

  function setActiveLink(hash) {
    document.querySelectorAll(
      ".nav-item, .mobile-nav-item"
    ).forEach(link => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === hash
      );
    });
  }

  navLinks.forEach(link => {
    link.addEventListener("click", event => {
      const hash = link.getAttribute("href");
      const target = document.querySelector(hash);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

      history.replaceState(null, "", hash);
      setActiveLink(hash);
    });
  });

  if (window.location.hash) {
    setActiveLink(window.location.hash);
  }

  console.log("Morrow English initialized.");
});
