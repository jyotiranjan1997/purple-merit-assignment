// Theme options the creator can pick on "Here's your website".
export const themeColors = [
  { name: "Charcoal", value: "#111111" }, // default
  { name: "Purple", value: "#5b3df5" },
  { name: "Orange", value: "#f26b2a" },
  { name: "Red", value: "#e5484d" },
];

export const themeFonts = ["Inter", "Geist", "Figtree", "DM Sans", "Urbanist"];

export const defaultTheme = { color: "#111111", font: "Inter" };

// Puts the theme into CSS variables, so every button, tab, badge and the
// font across the whole app update at once (see --accent / --font in index.css).
export function applyTheme(theme = defaultTheme) {
  document.documentElement.style.setProperty("--accent", theme.color);
  document.documentElement.style.setProperty("--font", `"${theme.font}", system-ui, sans-serif`);
}
