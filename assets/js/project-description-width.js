(() => {
  const descriptions = [...document.querySelectorAll(".project-card__description")];
  if (!descriptions.length) return;

  const updateWidths = () => {
    descriptions.forEach((description) => {
      description.classList.remove("is-image-width");
      if (window.matchMedia("(max-width: 760px)").matches) return;

      const styles = window.getComputedStyle(description);
      const lineHeight = Number.parseFloat(styles.lineHeight);
      if (!lineHeight) return;

      const lineCount = Math.round(description.getBoundingClientRect().height / lineHeight);
      if (lineCount > 2) description.classList.add("is-image-width");
    });
  };

  updateWidths();
  window.addEventListener("resize", updateWidths, { passive: true });
  if (document.fonts?.ready) document.fonts.ready.then(updateWidths);
})();
