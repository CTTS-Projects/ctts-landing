export const THEME_KEY = "ctts-theme";

/**
 * Runs in <head> before the first paint, so the page never flashes the wrong theme.
 * Dark is the brand's default; the visitor's choice is remembered on this device.
 */
export const THEME_SCRIPT = `(function(){try{var p=localStorage.getItem("${THEME_KEY}")||"dark";var t=p==="system"?(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"):p;var r=document.documentElement;r.dataset.theme=t==="light"?"light":"dark";r.dataset.themePref=p;}catch(e){}})();`;
