/** Inline script run before first paint: light unless the visitor explicitly chose dark. The OS setting is ignored. */
export const THEME_KEY = 'pm-theme'
export const themeInitScript = `try{if(localStorage.getItem('${THEME_KEY}')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}`
