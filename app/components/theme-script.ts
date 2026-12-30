export const THEME_KEY = "sahil-theme-v1";

/** Runs before first paint so a saved choice never flashes. Light is the default. */
export const THEME_SCRIPT = `try{if(localStorage.getItem("${THEME_KEY}")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;
