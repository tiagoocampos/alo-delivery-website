// Tema da landing: claro, escuro ou automático (segue o sistema), igual ao painel.
// A escolha fica só neste aparelho. O script THEME_INIT_SCRIPT (no <head> do
// layout.tsx) aplica a classe antes do React carregar, para não piscar branco:
// a chave e a regra precisam ser as mesmas dos dois lados.

export type Theme = "light" | "dark" | "system";

export const THEME_STORAGE_KEY = "landing-tema";
const DARK_QUERY = "(prefers-color-scheme: dark)";
const CHANGE_EVENT = "landing-tema-change";

export function readStoredTheme(): Theme {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === "light" || saved === "dark" ? saved : "system";
  } catch {
    return "system"; // storage bloqueado: segue o sistema
  }
}

export function saveTheme(theme: Theme) {
  try {
    if (theme === "system") localStorage.removeItem(THEME_STORAGE_KEY);
    else localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage bloqueado: a escolha vale só até recarregar.
  }
  applyTheme(theme);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function applyTheme(theme: Theme) {
  const dark = theme === "dark" || (theme === "system" && window.matchMedia(DARK_QUERY).matches);
  document.documentElement.classList.toggle("dark", dark);
}

// Para useSyncExternalStore: avisa quando o tema muda (nesta aba, em outra aba
// ou no sistema, quando está em automático).
export function subscribeTheme(onChange: () => void) {
  const media = window.matchMedia(DARK_QUERY);
  const onSystemChange = () => {
    applyTheme(readStoredTheme());
    onChange();
  };
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onSystemChange);
  media.addEventListener("change", onSystemChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onSystemChange);
    media.removeEventListener("change", onSystemChange);
  };
}

export const THEME_INIT_SCRIPT = `(function(){var t;try{t=localStorage.getItem("${THEME_STORAGE_KEY}")}catch(e){}var d=t==="dark"||(t!=="light"&&window.matchMedia("${DARK_QUERY}").matches);if(d)document.documentElement.classList.add("dark")})();`;
