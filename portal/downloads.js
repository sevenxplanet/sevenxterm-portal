const platformMenu = document.querySelector("#platform-menu");

platformMenu.addEventListener("focusout", (event) => {
  if (event.relatedTarget && !platformMenu.contains(event.relatedTarget))
    platformMenu.open = false;
});

document.addEventListener("click", (event) => {
  if (!platformMenu.open) return;
  if (!platformMenu.contains(event.target) || event.target.closest("a"))
    platformMenu.open = false;
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !platformMenu.open) return;
  platformMenu.open = false;
  platformMenu.querySelector("summary").focus();
});

function desktopPlatform() {
  const platform = navigator.userAgentData?.platform || navigator.platform;
  if (
    navigator.userAgentData?.mobile ||
    /Android|Mobile|iPhone|iPad|iPod|CrOS/i.test(navigator.userAgent) ||
    (/Mac/i.test(platform) && navigator.maxTouchPoints > 1)
  )
    return;
  if (/^Win/i.test(platform)) return "windows";
  if (/^Mac/i.test(platform)) return "macos";
  if (
    /^Linux/i.test(platform) &&
    !/arm|aarch64|i[3-6]86/i.test(navigator.platform)
  )
    return "linux";
}

function packageLink(entry, manifest) {
  if (
    typeof entry?.label !== "string" || !entry.label.trim() ||
    typeof entry.url !== "string" || !entry.url.trim()
  )
    return;
  let destination;
  try {
    destination = new URL(entry.url, manifest);
  } catch {
    return;
  }
  const local = destination.origin === manifest.origin;
  if (
    destination.protocol !== "https:" &&
    !(local && destination.protocol === "http:")
  )
    return;
  const link = document.createElement("a");
  link.href = destination.href;
  if (local) link.download = "";
  link.textContent = entry.label;
  return link;
}

function setQuickDownload(icon, label, href, download = false) {
  const button = document.querySelector("#quick-download");
  if (!button) return;
  button.querySelector("use").setAttribute("href", "#icon-" + icon);
  button.querySelector("span").textContent = label;
  button.href = href;
  button.toggleAttribute("download", download);
}

function recommendPackage(platform, links) {
  if (platform === "macos" && links.length > 1) {
    setQuickDownload(platform, "选择 macOS 版本", "#macos");
    return;
  }
  let preferred = links[0];
  let name = preferred.textContent.split(" · ")[0];
  if (platform === "windows") {
    const installer = links.find((link) =>
      /安装程序|installer\.exe/i.test(link.textContent + link.pathname),
    );
    preferred = installer || preferred;
    name = preferred.textContent.includes("免安装") ? "Windows 免安装版" : "Windows 版";
  }
  setQuickDownload(
    platform,
    "下载 " + name,
    preferred.href,
    preferred.hasAttribute("download"),
  );
}

async function showDownloads() {
  const manifest = new URL("downloads.json", document.baseURI);
  let packages;
  try {
    const response = await fetch(manifest, { cache: "no-cache" });
    if (!response.ok) return;
    packages = await response.json();
  } catch {
    return;
  }

  const current = desktopPlatform();
  for (const group of document.querySelectorAll("[data-downloads]")) {
    const platform = group.dataset.downloads;
    const entries = packages?.[platform];
    if (!Array.isArray(entries)) continue;
    const links = entries
      .map((entry) => packageLink(entry, manifest))
      .filter(Boolean);
    if (!links.length) continue;
    group.replaceChildren(...links);
    if (platform === current) recommendPackage(platform, links);
  }
}

void showDownloads();
