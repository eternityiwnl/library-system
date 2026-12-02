export const THEME_KEY = "theme";

/** Хуудас зурагдахаас өмнө ажиллах скрипт — бараан горимд цагаан анивчихгүй */
export const THEME_SCRIPT = `(function(){var m=matchMedia('(prefers-color-scheme: dark)');function a(){var t=null;try{t=localStorage.getItem('${THEME_KEY}')}catch(e){}var d=t==='dark'||(t!=='light'&&m.matches);document.documentElement.dataset.theme=d?'dark':'light'}a();m.addEventListener('change',a)})()`;
