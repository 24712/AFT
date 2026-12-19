(() => {
 const root=document.documentElement,button=document.getElementById("themeToggle"),media=matchMedia("(prefers-color-scheme: dark)");
 const read=()=>{try{const v=localStorage.getItem("aft-theme");return v==="light"||v==="dark"?v:"system"}catch{return "system"}};
 const save=v=>{try{if(v==="system")localStorage.removeItem("aft-theme");else localStorage.setItem("aft-theme",v)}catch{}};
 const NEXT={system:"light",light:"dark",dark:"system"},KEY={system:"theme_to_light",light:"theme_to_dark",dark:"theme_to_auto"};
 function status(){const el=document.getElementById("deviceThemeStatus");if(!el)return;const lang=root.lang||"en",t=root.dataset.theme||"light",names={ar:["فاتح","داكن"],en:["Light","Dark"],fr:["Clair","Sombre"],es:["Claro","Oscuro"],it:["Chiaro","Scuro"],ru:["Светлая","Тёмная"],zh:["浅色","深色"],ja:["ライト","ダーク"]}[lang]||["Light","Dark"];el.textContent=(lang==="ar"?"مظهر الجهاز: ":"Device appearance: ")+names[t==="dark"?1:0]+(read()==="system"?" · "+(lang==="ar"?"تلقائي":"System"):"");}
 function apply(pref){const t=pref==="system"?(media.matches?"dark":"light"):pref;root.dataset.theme=t;root.dataset.themePref=pref;root.style.colorScheme=t;if(button){button.dataset.i18nTitle=KEY[pref];button.dataset.i18nAriaLabel=KEY[pref];window.aftTranslateAttrs?.();}status();}
 apply(read());
 button?.addEventListener("click",()=>{const next=NEXT[read()]||"system";save(next);apply(next);});
 media.addEventListener?.("change",()=>{if(read()==="system")apply("system");});
 document.addEventListener("aft:languagechange",()=>apply(read()));
 window.aftRefreshThemeStatus=status;
})();
