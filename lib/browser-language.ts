import { i18n } from "./i18n";

/** The language picked in a switcher, shared with the site on the same origin. */
export const LANGUAGE_KEY = "deplo-language";

/** Remembers a switcher pick, so an English URL stops following the browser. */
export function rememberLanguage(lang: string) {
  try {
    localStorage.setItem(LANGUAGE_KEY, lang);
  } catch {}
}

// An English URL opens in the visitor's language: the switcher's last pick, else the browser's.
// In the browser, not in proxy.ts: Cloudflare keeps one body per URL, and the site sets no cookie.
// The site carries the same script in i18n/browser-language.ts: fix one, fix both.
export const browserLanguage = (base = "") => `(function(){try{
var codes=${JSON.stringify(i18n.languages)},en=${JSON.stringify(i18n.defaultLanguage)};
var base=${JSON.stringify(base)},path=location.pathname.slice(base.length)||"/",first=path.split("/")[1].toLowerCase();
if(codes.indexOf(first)>-1)return;
var want=null;try{want=localStorage.getItem(${JSON.stringify(LANGUAGE_KEY)});}catch(_){}
if(codes.indexOf(want)<0){want=null;var tags=navigator.languages||[navigator.language];
for(var i=0;i<tags.length&&!want;i++){var tag=String(tags[i]).toLowerCase(),lang=tag.split("-")[0];
want=codes.indexOf(tag)>-1?tag:codes.filter(function(c){return c.split("-")[0]===lang;})[0]||null;}}
if(want&&want!==en)location.replace(base+"/"+want+(path==="/"?"":path)+location.search+location.hash);
}catch(_){}})()`;
