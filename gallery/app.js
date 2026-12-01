const query = document.querySelector("#query");
const grid = document.querySelector("#grid");
const detail = document.querySelector("#detail");
const componentCode = document.querySelector("#snippet");
const feedback = document.querySelector("#feedback");

function displayName(slug) {
  const words = slug.replaceAll("-", " ");
  return words[0].toUpperCase() + words.slice(1);
}

function showIcon(name) {
  const icon = icons.find(item => item.name === name);
  const file = "icons/" + icon.name + ".svg";
  document.querySelector("#detail-title").textContent = displayName(name);
  document.querySelector("#large").src = file;
  const download = document.querySelector("#download");
  // A blob also downloads when the gallery is opened directly from disk.
  download.href = URL.createObjectURL(new Blob([icon.svg], { type: "image/svg+xml" }));
  download.download = icon.name + ".svg";
  componentCode.textContent = 'import { ' + icon.component + ' } from "knick-icons";\n\n<' + icon.component + ' size={24} />';
  feedback.textContent = "";
  detail.showModal();
}

function renderCollection() {
  const terms = query.value.toLowerCase().trim().split(/\s+/);
  const matches = icons.filter(icon => {
    const text = [icon.name, icon.name.replaceAll("-", " "), icon.keywords].join(" ");
    return terms.every(term => text.includes(term));
  });
  grid.replaceChildren();
  for (const icon of matches) {
    const tile = document.createElement("button");
    const glyph = document.createElement("span");
    const img = document.createElement("img");
    tile.className = "tile";
    glyph.className = "glyph";
    img.src = "icons/" + icon.name + ".svg";
    img.alt = "";
    glyph.append(img);
    tile.append(glyph, displayName(icon.name));
    tile.onclick = () => showIcon(icon.name);
    grid.append(tile);
  }
  document.querySelector("#empty").hidden = matches.length > 0;
  document.querySelector("#count").textContent = matches.length + (matches.length === 1 ? " icon" : " icons");
}

for (const button of document.querySelectorAll(".specimens button")) {
  button.onclick = () => showIcon(button.dataset.name);
}
for (const button of document.querySelectorAll("#sizes button")) {
  button.onclick = () => {
    document.documentElement.style.setProperty("--size", button.textContent + "px");
    for (const item of button.parentElement.children) {
      item.setAttribute("aria-pressed", String(item === button));
    }
  };
}
detail.addEventListener("close", () => {
  const download = document.querySelector("#download");
  URL.revokeObjectURL(download.href);
  download.removeAttribute("href");
});
document.querySelector(".close").onclick = () => detail.close();
document.querySelector("#copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(componentCode.textContent);
    feedback.textContent = "Copied.";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(componentCode);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    feedback.textContent = "Example selected. Use Copy.";
  }
};
query.oninput = renderCollection;
renderCollection();
