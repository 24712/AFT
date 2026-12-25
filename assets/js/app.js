(() => {
 const root=document.documentElement,nav=document.getElementById("mainNav"),menu=document.getElementById("menuToggle"),progress=document.getElementById("scrollProgress"),year=document.getElementById("currentYear");
 const search=document.getElementById("serviceSearch"),cards=[...document.querySelectorAll(".service-grid .service-card")],filters=[...document.querySelectorAll(".filter-button")],noResults=document.getElementById("noResults"),count=document.getElementById("resultCount");let active="all";
 if(year)year.textContent=new Date().getFullYear();
 menu?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
 nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu?.setAttribute("aria-expanded","false");}));
 function progressUpdate(){const max=document.documentElement.scrollHeight-innerHeight;if(progress)progress.style.width=(max>0?scrollY/max*100:0)+"%";}
 addEventListener("scroll",progressUpdate,{passive:true});progressUpdate();
 function filter(){const q=(search?.value||"").trim().toLocaleLowerCase();let shown=0;cards.forEach(card=>{const ok=(active==="all"||card.dataset.category===active)&&(!q||(card.dataset.search+" "+card.textContent).toLocaleLowerCase().includes(q));card.hidden=!ok;if(ok)shown++;});if(noResults)noResults.hidden=shown!==0;if(count)count.textContent=root.lang==="ar"?"عدد المجالات الظاهرة: "+shown:shown+" categories shown";}
 search?.addEventListener("input",filter);filters.forEach(b=>b.addEventListener("click",()=>{active=b.dataset.filter;filters.forEach(x=>x.classList.toggle("active",x===b));filter();}));document.addEventListener("aft:languagechange",filter);
 const reveal=document.querySelectorAll(".reveal");if("IntersectionObserver"in window){const observer=new IntersectionObserver((entries,obs)=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("is-visible");obs.unobserve(e.target);}}),{threshold:.1});reveal.forEach(x=>observer.observe(x));}else reveal.forEach(x=>x.classList.add("is-visible"));filter();
})();

/* Reveal safety net: if the observer never fires, reveal anything that reaches the viewport. */
(()=>{const left=()=>document.querySelectorAll(".reveal:not(.is-visible)");let tick=false;
const sweep=()=>{tick=false;left().forEach(el=>{if(el.getBoundingClientRect().top<innerHeight*.95)el.classList.add("is-visible")});};
addEventListener("scroll",()=>{if(!tick){tick=true;requestAnimationFrame(sweep);}},{passive:true});
addEventListener("resize",sweep,{passive:true});
setTimeout(sweep,2000);})();

/* Back to top: one control, shown after the first screen. */
(()=>{const btn=document.getElementById("toTop");if(!btn)return;
const brand=document.querySelector(".site-header .brand");
const toggle=()=>btn.classList.toggle("is-visible",scrollY>innerHeight*.9);
addEventListener("scroll",toggle,{passive:true});addEventListener("resize",toggle,{passive:true});toggle();
btn.addEventListener("click",()=>{const rm=matchMedia("(prefers-reduced-motion: reduce)").matches;window.scrollTo({top:0,behavior:rm?"auto":"smooth"});if(brand)setTimeout(()=>brand.focus({preventScroll:true}),rm?0:420);});})();
