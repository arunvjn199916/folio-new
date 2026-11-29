// localStorage keys shared by the head script (server-rendered) and the client stores.
export const THEME_KEY_SERVER = "theme";
export const A11Y_KEY_SERVER = "a11y";
/** Set once the home intro has played; the head script hides the intro before paint when present. */
export const INTRO_KEY_SERVER = "intro-seen";
/** `data-intro` value on <html> that hides the intro overlay before first paint. */
export const INTRO_OFF = "off";
