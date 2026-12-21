const root = document.documentElement;
const byId = id => document.getElementById(id);
const token = name => getComputedStyle(root).getPropertyValue(`--${name}`).trim();

async function copy(value) {
  try {
    await navigator.clipboard.writeText(value);
    byId("notice").textContent = `Copied ${value}`;
  }
  catch {
    byId("notice").textContent = `Copy manually — ${value}`;
  }
}

function palette() {
  byId("palette").replaceChildren();
  for (const name of ["leaf", "root", "shine", "shade", "bg", "card", "ink", "text", "line", "accent", "success", "error", "focus"]) {
    const hex = token(name);
    const button = document.createElement("button");
    const chip = document.createElement("i");
    chip.style.background = hex;
    button.append(chip, `${name} ${hex}`);
    button.onclick = () => copy(hex);
    byId("palette").append(button);
  }
}
byId("theme").onclick = () => {
  const light = root.dataset.theme !== "light";
  root.dataset.theme = light ? "light" : "dark";
  byId("theme").textContent = light ? "Dark mode" : "Light mode";
  byId("notice").textContent = "";
  palette();
};
byId("url").oninput = ({ target }) => {
  const valid = target.validity.valid && target.value.startsWith("https://");
  target.setAttribute("aria-invalid", String(!valid));
  byId("hint").textContent = valid ? "Valid URL" : "Include https:// in the URL.";
};
for (const step of [1, 2, 3, 4, 6, 8, 12, 16]) {
  const item = document.createElement("code");
  item.style.width = token(`space-${step}`);
  item.textContent = Number.parseInt(item.style.width, 10);
  byId("spacing").append(item);
}
palette();
