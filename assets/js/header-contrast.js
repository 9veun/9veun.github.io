(() => {
  const header = document.querySelector(".site-header");
  const nav = header?.querySelector(".site-nav");
  const pageTopLogo = document.querySelector(".site-brand--page-top .site-brand__logo");
  const artwork = [...document.querySelectorAll(".project-art, .about__slideshow, .project-detail__slide, .project-detail__video, .project-detail__continuation, .project-detail__page")];
  if (!header || !nav || !artwork.length) return;

  let frame = 0;
  const overlaps = (first, second) =>
    first.left < second.right && first.right > second.left &&
    first.top < second.bottom && first.bottom > second.top;

  const isOverArtwork = (element) => {
    if (!element) return false;
    const bounds = element.getBoundingClientRect();
    return artwork.some((item) => overlaps(bounds, item.getBoundingClientRect()));
  };

  const updateContrast = () => {
    frame = 0;
    header.classList.toggle("is-over-image", isOverArtwork(nav));
    pageTopLogo?.classList.toggle("is-over-image", isOverArtwork(pageTopLogo));
  };
  const requestUpdate = () => {
    if (!frame) frame = requestAnimationFrame(updateContrast);
  };

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate, { passive: true });
  window.addEventListener("load", requestUpdate, { once: true });
  requestUpdate();
})();
