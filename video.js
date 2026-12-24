// Plays game trailers in a dialog. Without JavaScript the links open YouTube.
const dialog = document.querySelector(".player");
const frame = dialog.querySelector(".player-frame");

document.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-video]");
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || !dialog.showModal) return;
  event.preventDefault();
  const video = document.createElement("iframe");
  video.src = `https://www.youtube-nocookie.com/embed/${link.dataset.video}?autoplay=1&rel=0`;
  video.title = link.getAttribute("aria-label");
  video.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
  video.referrerPolicy = "strict-origin-when-cross-origin";
  frame.replaceChildren(video);
  dialog.showModal();
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => frame.replaceChildren());
