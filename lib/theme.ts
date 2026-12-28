export const THEME_KEY = 'rotabee-theme';

// Runs in <head> before first paint: the saved choice if there is one, otherwise the system theme
export const themeScript = `(function(){var t;try{t=localStorage.getItem(${JSON.stringify(THEME_KEY)})}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t})()`;
