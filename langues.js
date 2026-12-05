(() => {
  const links = document.querySelectorAll(".langues a[hreflang]");

  function keepSection() {
    for (const link of links) link.hash = window.location.hash;
  }

  keepSection();
  window.addEventListener("hashchange", keepSection);
})();
