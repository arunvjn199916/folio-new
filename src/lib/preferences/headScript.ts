import { applyA11y } from "@/lib/a11y/model";
import { THEME_KEY_SERVER, A11Y_KEY_SERVER, INTRO_KEY_SERVER, INTRO_OFF } from "./keys";

/*
  Runs synchronously in <head>, before first paint (Next.js "preventing flash before
  hydration" pattern): resolves the theme, re-applies saved accessibility settings and
  hides the intro overlay on deep links and repeat visits, so the first frame is already
  correct. It contains no user data — only constant code — and
  reuses the exact `applyA11y` used at runtime, so the two can never disagree.
*/
export const headScript = `(function(){try{
var d=document.documentElement;
var t=localStorage.getItem(${JSON.stringify(THEME_KEY_SERVER)});
var dark=t==="system"?window.matchMedia("(prefers-color-scheme: dark)").matches:t!=="light";
d.setAttribute("data-theme",dark?"dark":"light");
var seg=location.pathname.split("/").filter(Boolean);
if(seg.length!==1||localStorage.getItem(${JSON.stringify(INTRO_KEY_SERVER)})==="1"){d.setAttribute("data-intro",${JSON.stringify(INTRO_OFF)});}
var raw=localStorage.getItem(${JSON.stringify(A11Y_KEY_SERVER)});
if(raw){(${applyA11y.toString()})(JSON.parse(raw),d);}
}catch(e){}})();`;
