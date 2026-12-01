/* Language selection only: no geolocation, tracking or cookies. */
(()=>{'use strict';const locale=document.documentElement.lang==='en'?'en':'fr';
const explicit=new URL(location.href).searchParams.get('lang');let saved=null;
try{saved=localStorage.getItem('nimodd-language');if(explicit==='fr'||explicit==='en'){saved=explicit;localStorage.setItem('nimodd-language',explicit);}}catch{}
const preferred=saved==='fr'||saved==='en'?saved:((navigator.languages?.[0]||navigator.language||'en').toLowerCase().startsWith('fr')?'fr':'en');
// An explicit language URL always wins. English URLs remain shareable without JS.
if(locale==='fr'&&!explicit&&preferred==='en'){const target=new URL(location.href);target.pathname='/en'+target.pathname;location.replace(target.href);}
document.addEventListener('DOMContentLoaded',()=>{document.querySelectorAll('[data-language]').forEach(link=>link.addEventListener('click',()=>{try{localStorage.setItem('nimodd-language',link.dataset.language);}catch{}}));});
})();
