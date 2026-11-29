(() => {
  const section = document.querySelector(".about");
  const layers = [...document.querySelectorAll(".about__slide")];

  if (!section || layers.length < 2) return;

  const loadSources = async () => {
    let sources = [...document.querySelectorAll("#work .project-art")];

    if (!sources.length) {
      try {
        const response = await fetch("index.html");
        if (!response.ok) return;
        const html = await response.text();
        const documentCopy = new DOMParser().parseFromString(html, "text/html");
        sources = [...documentCopy.querySelectorAll("#work .project-art")];
      } catch {
        return;
      }
    }

    if (sources.length < 2) return;

    const showArtwork = (layer, source) => {
      layer.replaceChildren(source.cloneNode(true));
    };

    let activeLayer = 0;
    let activeArtwork = 0;
    showArtwork(layers[activeLayer], sources[activeArtwork]);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    window.setInterval(() => {
      const nextLayer = (activeLayer + 1) % layers.length;
      const nextArtwork = (activeArtwork + 1) % sources.length;

      showArtwork(layers[nextLayer], sources[nextArtwork]);
      requestAnimationFrame(() => {
        layers[nextLayer].classList.add("is-active");
        layers[activeLayer].classList.remove("is-active");
        activeLayer = nextLayer;
        activeArtwork = nextArtwork;
      });
    }, 3500);
  };

  loadSources();
})();
