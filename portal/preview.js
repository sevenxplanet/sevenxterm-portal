const preview = document.querySelector("#image-preview");
const previewImage = preview.querySelector("img");
const original = preview.querySelector("a");
const viewport = preview.querySelector(".preview-viewport");
const zoom = viewport.querySelector("button");
const title = preview.querySelector("h2");
const close = preview.querySelector("button");
let trigger;

for (const link of document.querySelectorAll("[data-capture]")) {
  link.addEventListener("click", (event) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !preview.showModal
    )
      return;
    event.preventDefault();
    trigger = link;
    const image = link.querySelector("img");
    title.textContent = image.alt;
    previewImage.alt = image.alt;
    original.href = link.href;
    previewImage.src = link.href;
    preview.showModal();
  });
}

// Keep the point being inspected in view when switching to native pixels.
zoom.addEventListener("click", (event) => {
  const rect = previewImage.getBoundingClientRect();
  const x = event.detail ? (event.clientX - rect.left) / rect.width : 0.5;
  const y = event.detail ? (event.clientY - rect.top) / rect.height : 0.5;
  const magnify = zoom.getAttribute("aria-pressed") !== "true";
  zoom.setAttribute("aria-pressed", String(magnify));
  if (magnify) {
    viewport.scrollLeft = x * previewImage.width - viewport.clientWidth / 2;
    viewport.scrollTop = y * previewImage.height - viewport.clientHeight / 2;
  }
});
close.addEventListener("click", () => preview.close());
preview.addEventListener("click", (event) => {
  if (event.target === preview) {
    const { left, top, right, bottom } = preview.getBoundingClientRect();
    if (
      event.clientX < left ||
      event.clientX > right ||
      event.clientY < top ||
      event.clientY > bottom
    )
      preview.close();
  }
});
preview.addEventListener("close", () => {
  zoom.setAttribute("aria-pressed", "false");
  previewImage.removeAttribute("src");
  original.removeAttribute("href");
  trigger?.focus({ preventScroll: true });
});
