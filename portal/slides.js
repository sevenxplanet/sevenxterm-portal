const header = document.querySelector(".site-header");
const menuToggle = header.querySelector(".menu-toggle");
menuToggle.hidden = false;
function toggleMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  if (open) header.querySelector(".main-nav a").focus({ preventScroll: true });
}
menuToggle.addEventListener("click", () => {
  toggleMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});
document.addEventListener("click", (event) => {
  if (!menuToggle.contains(event.target) && menuToggle.getAttribute("aria-expanded") === "true")
    toggleMenu(false);
});
header.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    toggleMenu(false);
    menuToggle.focus();
  }
});
header.addEventListener("focusout", (event) => {
  if (!header.contains(event.relatedTarget)) toggleMenu(false);
});
function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 1);
}
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

function keyboardIndex(key, index, length) {
  if (key === "Home") return 0;
  if (key === "End") return length - 1;
  if (key === "ArrowLeft") return (index + length - 1) % length;
  if (key === "ArrowRight") return (index + 1) % length;
}

// The five shortcuts open the main demos. Paging includes the shell and Bash examples.
const showcase = document.querySelector(".showcase");
const demos = [...showcase.querySelectorAll(".demo")];
const shortcuts = [...showcase.querySelectorAll(".showcase-tabs button")];
const pager = showcase.querySelector(".page-controls");
let current = 0;

function showDemo(index) {
  current = (index + demos.length) % demos.length;
  demos.forEach((demo, i) => { demo.hidden = i !== current; });
  for (const shortcut of shortcuts) {
    shortcut.setAttribute("aria-pressed", String(shortcut.getAttribute("aria-controls") === demos[current].id));
  }
  const status = pager.querySelector("span");
  status.textContent = (current + 1) + " / " + demos.length;
  status.setAttribute("aria-label", status.textContent + " " + demos[current].querySelector(".text-link").textContent);
}

shortcuts.forEach((button, i) => button.addEventListener("click", () => showDemo(i)));
pager.querySelector("[data-prev]").addEventListener("click", () => showDemo(current - 1));
pager.querySelector("[data-next]").addEventListener("click", () => showDemo(current + 1));
showcase.addEventListener("keydown", (event) => {
  const shortcut = event.target.closest(".showcase-tabs button");
  const next = shortcut
    ? keyboardIndex(event.key, shortcuts.indexOf(shortcut), shortcuts.length)
    : keyboardIndex(event.key, current, demos.length);
  if (next === undefined) return;
  event.preventDefault();
  showDemo(next);
  if (shortcut) shortcuts[next].focus();
  else if (event.target.closest(".demo")) demos[next].querySelector("a").focus();
});
showDemo(0);
showcase.querySelector(".showcase-tabs").hidden = false;
pager.hidden = false;

const features = document.querySelector("#features");
const topics = [...features.querySelectorAll(".topic")];
const links = [...features.querySelectorAll(".topics a")];

function selectFeature(item) {
  const topic = item.closest(".topic");
  topics.forEach((section, i) => {
    section.hidden = section !== topic;
    if (section === topic) links[i].setAttribute("aria-current", "true");
    else links[i].removeAttribute("aria-current");
  });
  for (const feature of topic.querySelectorAll(".feature")) {
    const active = feature === item;
    const button = feature.querySelector("button");
    button.setAttribute("aria-expanded", String(active));
    button.setAttribute("aria-disabled", String(active));
    feature.querySelector(".detail").hidden = !active;
  }
}

// Enhance the static headings only when interactive switching is available.
for (const topic of topics) {
  const items = [...topic.querySelectorAll(".feature")];
  items.forEach((item, index) => {
    const heading = item.querySelector("h3");
    const button = document.createElement("button");
    button.textContent = heading.textContent;
    button.setAttribute("aria-controls", item.querySelector(".detail").id);
    heading.replaceChildren(button);
    button.addEventListener("click", () => {
      if (button.getAttribute("aria-expanded") === "true") return;
      selectFeature(item);
      try {
        history.replaceState(null, "", "#" + item.id);
      } catch {
        // Browsers may restrict history updates in local file previews.
      }
      if (button.getBoundingClientRect().top < header.offsetHeight) {
        button.scrollIntoView({ block: "start" });
      }
    });
    button.addEventListener("keydown", (event) => {
      const key = { ArrowUp: "ArrowLeft", ArrowDown: "ArrowRight" }[event.key] || event.key;
      const next = keyboardIndex(key, index, items.length);
      if (next === undefined) return;
      event.preventDefault();
      const target = items[next].querySelector("button");
      target.click();
      target.focus();
    });
  });
}
features.classList.add("interactive");
selectFeature(features.querySelector(".feature"));

function openTarget(target) {
  if (!target) return;
  const topic = target.closest(".topic");
  if (topic) {
    selectFeature(target.closest(".feature") || topic.querySelector(".feature"));
    features.scrollIntoView();
  } else if (demos.includes(target)) {
    showDemo(demos.indexOf(target));
    showcase.scrollIntoView();
  }
}

// A hidden anchor cannot scroll itself into view until its section is open.
function showLinkedContent() {
  openTarget(document.getElementById(location.hash.slice(1)));
}
window.addEventListener("hashchange", showLinkedContent);
// On a fresh load the browser scrolls to the fragment after deferred scripts.
window.addEventListener("load", () => requestAnimationFrame(showLinkedContent));
document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

  const target = document.getElementById(link.hash.slice(1));
  if (links.includes(link)) {
    // Switch in place. Only navigation from outside the tab bar should scroll.
    event.preventDefault();
    if (link.hasAttribute("aria-current")) return;
    selectFeature(target.querySelector(".feature"));
    try {
      history.pushState(null, "", link.hash);
    } catch {
      // The tab still works if local file history is restricted.
    }
  } else if (link.hash === location.hash) {
    event.preventDefault();
    if (target?.closest(".topic") || demos.includes(target)) openTarget(target);
    else target?.scrollIntoView();
  }
});
