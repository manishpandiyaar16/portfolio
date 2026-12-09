{
document.body.classList.remove("no-js");
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine=matchMedia("(pointer:fine)").matches&&!reduce;
const $=id=>document.getElementById(id);
const $$=(q,r=document)=>[...r.querySelectorAll(q)];
const sleep=t=>new Promise(r=>setTimeout(r,t));
const C=2*Math.PI*84;
const root=document.documentElement;

/* theme (restore early) */
try{const sv=localStorage.getItem("mk-theme");if(sv)root.dataset.theme=sv}catch(e){}

/* nav: active page + mobile menu */
const page=document.body.dataset.page;
$$(".menu a").forEach(a=>{if(a.dataset.p===page)a.classList.add("on")});
if($("burger")){const menu=$("menu");$("burger").addEventListener("click",()=>{const o=menu.classList.toggle("open");$("burger").setAttribute("aria-expanded",o)})}

/* page transitions (curtain) */
const cur2=$("curtain");
if(cur2){
  const names={"index.html":"Home","about.html":"About","work.html":"Work","contact.html":"Contact","case-shopping.html":"Case 01 · Shopping","case-banking.html":"Case 02 · Banking"};
  const here=(location.pathname.split("/").pop()||"index.html");
  $("cvto").textContent="→ "+(names[here]||"Home");
  const hold=$("loader")||reduce?0:380;
  setTimeout(()=>cur2.classList.add("gone"),hold);
  document.addEventListener("click",e=>{
    const a=e.target.closest&&e.target.closest("a[href]");if(!a)return;
    const h=a.getAttribute("href");
    if(!h||h.startsWith("#")||/^(https?:|mailto:|tel:)/.test(h)||a.target==="_blank"||e.metaKey||e.ctrlKey||e.shiftKey)return;
    e.preventDefault();if(reduce){location.href=h;return}
    $("cvto").textContent="→ "+(names[h.split("#")[0]]||a.dataset.label||"");
    cur2.classList.remove("gone");cur2.classList.add("prep");
    requestAnimationFrame(()=>requestAnimationFrame(()=>{cur2.classList.remove("prep");cur2.classList.add("in");
      $$(".cv-name span b",cur2).forEach((l,i)=>l.style.transitionDelay=(0.22+i*0.03)+"s")}));
    setTimeout(()=>location.href=h,1050);
  });
  addEventListener("pageshow",e=>{if(e.persisted){cur2.classList.remove("in");cur2.classList.add("gone")}});
  $$(".cv-name span b",cur2).forEach((l,i)=>l.style.transitionDelay=(i*0.025)+"s");
}

/* smooth scroll */
let lenis=null;
if(window.Lenis&&!reduce){try{lenis=new Lenis({lerp:.09,wheelMultiplier:1});const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf);
  document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute("href");if(id.length<2)return;const el=document.querySelector(id);if(el){e.preventDefault();lenis.scrollTo(el,{offset:-90})}})}catch(e){lenis=null}}

/* page-hero parallax */
const ph=document.querySelector(".phero .kin");
if(ph&&!reduce)addEventListener("scroll",()=>{const y=scrollY;if(y<900){ph.style.transform=`translateY(${y*.22}px)`;ph.style.opacity=Math.max(.15,1-y/700)}},{passive:true});

/* case-study TOC */
const tocL=$$(".cs-toc a");
if(tocL.length){const secs=tocL.map(a=>document.querySelector(a.getAttribute("href")));
  const to=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=secs.indexOf(e.target);tocL.forEach((a,j)=>a.classList.toggle("on",j===i))}}),{rootMargin:"-40% 0px -55% 0px"});
  secs.forEach(s=>s&&to.observe(s));
  const body=document.querySelector(".cs-body"),tp=$("tpb");
  addEventListener("scroll",()=>{const r=body.getBoundingClientRect();const k=Math.min(1,Math.max(0,(innerHeight*.5-r.top)/r.height));tp.style.width=k*100+"%"},{passive:true});
}

/* story step numbers */
$$(".step").forEach((s,i)=>s.dataset.n=String(i+1).padStart(2,"0"));

/* preloader (home, once per visit) */
const ld=$("loader");
if(ld){let seen=false;try{seen=sessionStorage.getItem("mk-seen")==="1";sessionStorage.setItem("mk-seen","1")}catch(e){}
  if(reduce||seen){ld.remove()}else{
    const msgs=["loading dataset…","cleaning rows…","running query…","building dashboard…"];let v=0;const lpc=$("lpc"),lb=$("lbar"),lm=$("lmsg");
    const done=()=>{if(!document.body.contains(ld))return;ld.classList.add("out");setTimeout(()=>ld.remove(),1100)};
    const iv=setInterval(()=>{v=Math.min(100,v+Math.ceil(Math.random()*9));lpc.textContent=v;lb.style.width=v+"%";lm.textContent=msgs[Math.min(3,v/26|0)];if(v>=100){clearInterval(iv);setTimeout(done,250)}},28);
    setTimeout(done,2500);
  }}

/* headline stagger */
$$(".kin .w span").forEach((s,i)=>{s.style.animationDelay=(0.08*i+0.15)+"s"});

/* marquee */
if($("mq")){const tools=["SQL","Python","Power BI","DAX","Excel","Pandas","Power Query","Shopify analytics","Segmentation","Dashboards","Window functions","Data cleaning"];
  $("mq").innerHTML=[...tools,...tools].map(t=>`<span>${t}</span>`).join("")}

/* process */
if($("pipe")){const steps=[
 ["Ask","Agree the business question and what a good answer looks like.","M12 18v.01M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"],
 ["Collect","Pull the data with SQL from the source tables or exports.","M4 6c0-2 16-2 16 0v12c0 2-16 2-16 0zM4 6c0 2 16 2 16 0M4 12c0 2 16 2 16 0"],
 ["Clean","Fix duplicates, gaps and types in Python before any analysis.","M4 20l7-7M14 4l6 6-8 8-6-6zM3 21h6"],
 ["Analyse","Segment, compare and test what actually moves the numbers.","M4 20V10M10 20V4M16 20v-8M22 20H2"],
 ["Decide","Present one clear finding in a dashboard people can act on.","M5 12l5 5L20 7"]];
 $("pipe").insertAdjacentHTML("beforeend",steps.map(s=>`<div class="stp reveal"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="color:var(--blue)"><path d="${s[2]}"/></svg></div><div><h3>${s[0]}</h3><p>${s[1]}</p></div></div>`).join(""))}

/* heat grid */
if($("heat")){let sd=11;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;$("heat").innerHTML=Array.from({length:48},()=>`<i style="opacity:${(0.12+rnd()*0.88).toFixed(2)}"></i>`).join("")}

/* learning */
if($("lgrid")){const certs=[["HackerRank","SQL (Advanced)","HR","#15803d"],["HackerRank","Python (Basic)","HR","#15803d"],["Microsoft Learn","Create & Use Analytics Reports with Power BI","MS","#1240e0"],["Microsoft Learn","Get Started with Power BI","MS","#1240e0"],["Great Learning","Data Analysis using Excel","GL","#7c3aed"],["Kaggle","Intro to SQL, Pandas & Data Visualization","K","#0e7490"]];
 $("lgrid").innerHTML=certs.map(c=>`<div class="tile cert reveal"><span class="lg" style="background:${c[3]}">${c[2]}</span><span><small>${c[0]}</small><b>${c[1]}</b></span></div>`).join("")+
 `<h3 class="ttl reveal">Education</h3><div class="tile edu reveal"><div><h3>Master of Computer Applications</h3><p>Maharaja Agrasen University</p></div><span class="yr">2023 – 2025</span></div><div class="tile edu reveal"><div><h3>Bachelor of Computer Applications</h3><p>Himachal Pradesh University</p></div><span class="yr">2020 – 2023</span></div>`}

/* work filter */
if($("wfilter")){const rows=$$(".wrow");$$("#wfilter button").forEach(b=>b.addEventListener("click",()=>{$$("#wfilter button").forEach(x=>x.setAttribute("aria-pressed",x===b));const f=b.dataset.f;rows.forEach(r=>{const show=f==="all"||r.dataset.t.includes(f);r.classList.toggle("hide",!show)})}))}

/* work hover preview */
if($("wprev")&&fine){const pv=$("wprev");let x=0,y=0,tx=0,ty=0,on=false;
 $$(".wrow").forEach(r=>{r.addEventListener("pointerenter",()=>{pv.className="wprev on "+r.dataset.v;on=true});r.addEventListener("pointerleave",()=>{pv.classList.remove("on");on=false})});
 addEventListener("pointermove",e=>{tx=e.clientX;ty=e.clientY});
 const t=()=>{x+=(tx-x)*.14;y+=(ty-y)*.14;pv.style.transform=`translate(${x+24}px,${y-90}px) rotate(${(tx-x)*.05}deg)`;requestAnimationFrame(t)};t()}

/* reveal + triggered visuals */
const fire=el=>{
  el.classList.add("in");
  el.querySelectorAll(".fg").forEach(c=>c.style.strokeDasharray=`${C*c.dataset.v/100} ${C}`);
  el.querySelectorAll("[data-h]").forEach(b=>b.style.height=b.dataset.h+"%");
  el.querySelectorAll("[data-w]").forEach(b=>b.style.width=b.dataset.w+"%");
  el.querySelectorAll(".n[data-c]").forEach(n=>{
    if(reduce||n.dataset.done)return;n.dataset.done=1;const end=+n.dataset.c,d=+(n.dataset.d||0),suf=n.querySelector("small")?n.querySelector("small").outerHTML:"",t0=performance.now();
    const step=now=>{const k=Math.min(1,(now-t0)/1400),e=1-Math.pow(1-k,3),v=end*e;n.innerHTML=(d?v.toFixed(d):Math.round(v).toLocaleString("en-IN"))+suf;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)});
};
const els=$$(".reveal");
if(reduce||!("IntersectionObserver" in window)){els.forEach(fire)}else{
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){fire(e.target);io.unobserve(e.target)}}),{threshold:.12});
  els.forEach((el,i)=>{el.style.transitionDelay=((i%4)*70)+"ms";io.observe(el)});
  setTimeout(()=>els.forEach(fire),6000);
}

/* SQL console */
if($("code")){
 const q=[["SELECT","k"],[" segment,\n  ",""],["ROUND","f"],["(100*",""],["SUM","f"],["(amount)/\n    ",""],["SUM","f"],["(",""],["SUM","f"],["(amount)) ",""],["OVER","k"],["(),1)\n  ",""],["AS","k"],[" share_pct\n",""],["FROM","k"],[" orders\n",""],["GROUP BY","k"],[" segment\n",""],["ORDER BY","k"],[" share_pct ",""],["DESC","k"],[";",""]];
 const rows=[["Non-subscribers",73.1],["Subscribers",26.9]];
 const code=$("code"),res=$("res"),st=$("st"),ms=$("ms");
 (async()=>{for(;;){
  res.innerHTML="";ms.textContent="";st.textContent="● connected · mysql";let html="";
  for(const [txt,cls] of q){for(const ch of txt){html+=ch;code.innerHTML=html+'<span class="caret"></span>';if(!reduce)await sleep(16)}
    if(cls){html=html.slice(0,html.length-txt.length)+`<span class="${cls}">${txt}</span>`}}
  code.innerHTML=html;st.textContent="● running…";await sleep(reduce?0:600);
  res.innerHTML=rows.map(r=>`<div class="rrow"><div class="tr"><b></b><em>${r[0]}</em></div><span class="v">${r[1]}%</span></div>`).join("")+`<div class="rrow"><div class="tr"><b style="background:#2b336b"></b><em>Total</em></div><span class="v">100%</span></div>`;
  const rr=$$(".rrow",res);
  for(let i=0;i<rr.length;i++){await sleep(reduce?0:180);rr[i].classList.add("on");rr[i].querySelector("b").style.width=(i<2?rows[i][1]:100)+"%"}
  st.textContent="● 3 rows";ms.textContent="0.042 s";if(reduce)return;await sleep(5200)}})();
}

/* scroll progress */
const prog=$("progress");
addEventListener("scroll",()=>{const h=root;if(prog)prog.style.transform=`scaleX(${h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight)})`},{passive:true});

/* cursor, magnetic, tilt */
const curEl=$("cur");
if(fine&&curEl){let cx=0,cy=0,tx=0,ty=0;
  addEventListener("pointermove",e=>{tx=e.clientX;ty=e.clientY;curEl.style.opacity=1});
  const tick=()=>{cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;curEl.style.transform=`translate(${cx}px,${cy}px) translate(-50%,-50%)`;requestAnimationFrame(tick)};tick();
  $$("a,button,.chip").forEach(el=>{el.addEventListener("pointerenter",()=>curEl.classList.add("big"));el.addEventListener("pointerleave",()=>curEl.classList.remove("big"))});
  $$(".mag").forEach(b=>{b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.25}px)`});b.addEventListener("pointerleave",()=>b.style.transform="")});
  $$(".tilt").forEach(t=>{t.addEventListener("pointermove",e=>{const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.transform=`perspective(900px) rotateX(${-y*4}deg) rotateY(${x*5}deg)`});t.addEventListener("pointerleave",()=>t.style.transform="")});
  const ct=$("curt");
  $$("[data-cur]").forEach(el=>{el.addEventListener("pointerenter",()=>{ct.textContent=el.dataset.cur;curEl.classList.add("lbl")});el.addEventListener("pointerleave",()=>curEl.classList.remove("lbl"))});
}

/* portrait parallax */
$$(".pt").forEach(pt=>{if(!fine)return;pt.addEventListener("pointermove",e=>{const r=pt.getBoundingClientRect();pt.style.setProperty("--mx",((e.clientX-r.left)/r.width-.5)*2);pt.style.setProperty("--my",((e.clientY-r.top)/r.height-.5)*2)});pt.addEventListener("pointerleave",()=>{pt.style.setProperty("--mx",0);pt.style.setProperty("--my",0)})});


/* hero data wave */
const wv=$("wave");
if(wv){const g=wv.getContext("2d");let W,H,mx=.5,vis=true;
  const sz=()=>{const r=wv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;wv.width=W*d;wv.height=H*d;g.setTransform(d,0,0,d,0,0)};
  sz();addEventListener("resize",sz);
  addEventListener("pointermove",e=>{mx=e.clientX/innerWidth},{passive:true});
  new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(wv);
  const L=34;
  const fr=t=>{if(vis){g.clearRect(0,0,W,H);
    for(let i=0;i<L;i++){const k=i/(L-1),y0=H*(.18+k*.8),amp=(10+k*46)*(1+(mx-.5)*.6),ph=t/2600+i*.22,f=.0026+k*.0012;
      g.beginPath();for(let x=0;x<=W;x+=12){const y=y0+Math.sin(x*f+ph)*amp+Math.sin(x*f*2.3-ph*1.4)*amp*.35;x?g.lineTo(x,y):g.moveTo(x,y)}
      const a=.05+k*.22;g.strokeStyle=`rgba(${107-k*60|0},${140-k*40|0},255,${a})`;g.lineWidth=k>.92?1.6:1;g.stroke()}
    }if(!reduce)requestAnimationFrame(fr)};requestAnimationFrame(fr)}
const hxr=$("hxr");
if(hxr&&fine){hxr.addEventListener("pointermove",e=>{const r=hxr.getBoundingClientRect();hxr.style.setProperty("--mx",((e.clientX-r.left)/r.width-.5)*2);hxr.style.setProperty("--my",((e.clientY-r.top)/r.height-.5)*2)});hxr.addEventListener("pointerleave",()=>{hxr.style.setProperty("--mx",0);hxr.style.setProperty("--my",0)})}

/* hero dot field */
const cv=$("bgc");
if(cv){const g2=cv.getContext("2d"),host=cv.parentElement;let W,H,pts=[],mx=-999,my=-999,vis=true;
  const size=()=>{const r=cv.getBoundingClientRect(),d=devicePixelRatio||1;W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;g2.setTransform(d,0,0,d,0,0);pts=[];const g=34;for(let y=g/2;y<H;y+=g)for(let x=g/2;x<W;x+=g)pts.push({x,y,p:Math.random()*6.28})};
  size();addEventListener("resize",size);
  host.addEventListener("pointermove",e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
  host.addEventListener("pointerleave",()=>{mx=my=-999});
  new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(host);
  const draw=t=>{if(vis){const blue=getComputedStyle(root).getPropertyValue("--blue").trim()||"#1240e0";g2.clearRect(0,0,W,H);for(const q of pts){const dx=q.x-mx,dy=q.y-my,d=Math.hypot(dx,dy)||1,near=Math.max(0,1-d/180);const w=reduce?0:Math.sin(t/900+q.p+q.x/140)*.5+.5;g2.globalAlpha=.10+w*.10+near*.7;g2.fillStyle=near>.05?blue:"#8a93b8";const s=1.3+near*2.6;g2.fillRect(q.x-s/2-dx/d*near*8,q.y-s/2-dy/d*near*8,s,s)}}if(!reduce)requestAnimationFrame(draw)};requestAnimationFrame(draw)}

/* tile spotlight */
document.addEventListener("pointermove",e=>{const t=e.target.closest&&e.target.closest(".tile");if(!t)return;const r=t.getBoundingClientRect();t.style.setProperty("--sx",e.clientX-r.left+"px");t.style.setProperty("--sy",e.clientY-r.top+"px")},{passive:true});

/* heading scramble */
const glyph="▖▘▝▗▚▞█01#%$";
const scramble=el=>{if(reduce||el.dataset.s)return;el.dataset.s=1;const fin=el.textContent;let f=0;const tot=fin.length+14;const tick=()=>{el.textContent=fin.split("").map((c,i)=>c===" "?" ":i<f-12?c:(i<f?glyph[Math.random()*glyph.length|0]:c)).join("");if(++f<tot+12)requestAnimationFrame(tick);else el.textContent=fin};tick()};
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){scramble(e.target);so.unobserve(e.target)}}),{threshold:.6});
$$(".scr").forEach(h=>so.observe(h));

/* scroll-scrub statement */
const sp=$("scrub");
if(sp){sp.innerHTML=[...sp.childNodes].map(n=>{const hl=n.nodeType!==3;return n.textContent.split(/(\s+)/).map(w=>w.trim()?`<span class="wd${hl?" hl":""}">${w}</span>`:w).join("")}).join("");
  const wds=$$(".wd",sp);
  const upd=()=>{const r=sp.getBoundingClientRect(),k=Math.min(1,Math.max(0,(innerHeight*.85-r.top)/(r.height+innerHeight*.35)));const n=reduce?wds.length:Math.round(k*wds.length);wds.forEach((w,i)=>w.classList.toggle("lit",i<n))};
  addEventListener("scroll",upd,{passive:true});upd()}

/* giant footer */
const gi=$("giant");
if(gi)addEventListener("scroll",()=>{const r=gi.getBoundingClientRect();const k=Math.min(1,Math.max(0,(innerHeight-r.top)/r.height));gi.style.setProperty("--gy",(40-40*k)+"%")},{passive:true});

/* playground */
if($("chart")){
 const months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
 const base=[42,38,51,47,58,55,61,66,63,72,96,88];
 const prof={all:{m:1,aov:1840,shape:Array(12).fill(1)},new:{m:.46,aov:1520,shape:[1.2,1.1,1,1.05,.95,1,.9,.95,1,1.1,1.45,1.3]},ret:{m:.54,aov:2110,shape:[.85,.9,1,.97,1.04,1,1.08,1.05,1,.92,.62,.75]},vip:{m:.21,aov:4380,shape:[.9,.95,1.05,1,1.1,1.05,1.1,1.15,1.1,1.2,1.05,1.1]}};
 const ch=$("chart");ch.insertAdjacentHTML("beforeend",months.map((m,i)=>`<div class="c" data-i="${i}"><b></b><span>${m}</span></div>`).join(""));
 const bars=$$(".c b",ch),trend=$("trend"),tip=$("tip");let cur="all",data=[];
 const anim=(el,to,fmt)=>{const from=+(el.dataset.v||0),t0=performance.now();el.dataset.v=to;const st=n=>{const k=Math.min(1,(n-t0)/700),e=1-Math.pow(1-k,3);el.textContent=fmt(from+(to-from)*e);if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)};
 const setSeg=s=>{cur=s;const p=prof[s];data=base.map((v,i)=>v*p.m*p.shape[i]);const mxv=Math.max(...base)*1.05;
  bars.forEach((b,i)=>b.style.height=(data[i]/mxv*100)+"%");
  const avg=data.map((v,i)=>(data[Math.max(0,i-1)]+v+data[Math.min(11,i+1)])/3);
  trend.setAttribute("d",avg.map((v,i)=>`${i?"L":"M"}${(i+.5)*100} ${300-v/mxv*300}`).join(" "));
  const rev=data.reduce((a,b)=>a+b,0),ord=Math.round(rev*1e5/p.aov),h1=data.slice(0,6).reduce((a,b)=>a+b,0),h2=data.slice(6).reduce((a,b)=>a+b,0);
  anim($("k1"),rev,v=>v.toFixed(1));anim($("k2"),ord,v=>Math.round(v).toLocaleString("en-IN"));anim($("k3"),p.aov,v=>Math.round(v).toLocaleString("en-IN"));
  const g=(h2/h1-1)*100;$("k1d").textContent=(g>=0?"+":"")+g.toFixed(1)+"% H2 vs H1";$("k1d").className="d "+(g>=0?"up":"dn");
  $("k2d").textContent=(g>=0?"+":"")+(g*.9).toFixed(1)+"% H2 vs H1";$("k2d").className="d "+(g>=0?"up":"dn");
  const ag={all:0,new:-17.4,ret:14.7,vip:138}[s];$("k3d").textContent=s==="all"?"store average":(ag>0?"+":"")+ag+"% vs avg";$("k3d").className="d "+(ag>=0?"up":"dn");
  tip.textContent="› segment: "+s+" · peak month "+months[data.indexOf(Math.max(...data))];
 };
 $$("#seg button").forEach(b=>b.addEventListener("click",()=>{$$("#seg button").forEach(x=>x.setAttribute("aria-pressed",x===b));setSeg(b.dataset.s)}));
 $$(".c",ch).forEach(c=>{const show=()=>{const i=+c.dataset.i;tip.textContent=`› ${months[i]} · ₹${data[i].toFixed(1)} lakh · ${Math.round(data[i]*1e5/prof[cur].aov).toLocaleString("en-IN")} orders`};c.addEventListener("pointerenter",show);c.addEventListener("click",show)});
 let pgOn=false;const pgo=new IntersectionObserver(e=>{if(e[0].isIntersecting&&!pgOn){pgOn=true;setSeg("all");pgo.disconnect()}},{threshold:.25});pgo.observe(ch);
}

/* data story */
if($("dots")){const cv3=$("dots"),c=cv3.getContext("2d");let W=0,H=0,step=0;const N=390;
 let sd=7;const rn=()=>(sd=sd*16807%2147483647)/2147483647;
 const D=Array.from({length:N},(_,i)=>({bad:i%9===4,sub:false,amt:.4+rn()*1.2,rx:rn(),ry:rn(),x:0,y:0,tx:0,ty:0,a:1,ta:1,tc:"#7d9bff"}));
 D.filter(d=>!d.bad).forEach((d,i)=>{d.sub=Math.floor((i+1)*.269)>Math.floor(i*.269)});
 const layout=()=>{const pad=40,top=60,bot=step===3?150:50,w=W-pad*2,h=H-top-bot;
  if(step===0)D.forEach(d=>{d.tx=pad+d.rx*w;d.ty=top+d.ry*h;d.ta=1;d.tc=d.bad?"#ff6b6b":"#7d9bff"});
  if(step===1){const g=D.filter(d=>!d.bad),cols=Math.ceil(Math.sqrt(g.length*w/h)),cs=w/cols;g.forEach((d,i)=>{d.tx=pad+(i%cols+.5)*cs;d.ty=top+(Math.floor(i/cols)+.5)*cs;d.ta=1;d.tc="#7d9bff"});D.filter(d=>d.bad).forEach(d=>{d.tx=d.x;d.ty=H+40;d.ta=0})}
  if(step>=2){const A=D.filter(d=>!d.bad&&!d.sub),B=D.filter(d=>!d.bad&&d.sub);
   if(step===2){const place=(arr,x0,ww,col)=>{const cols=Math.ceil(Math.sqrt(arr.length*ww/h)),cs=ww/cols;arr.forEach((d,i)=>{d.tx=x0+(i%cols+.5)*cs;d.ty=top+h-(Math.floor(i/cols)+.5)*cs;d.ta=1;d.tc=col})};place(A,pad,w*.6,"#7d9bff");place(B,pad+w*.66,w*.34,"#ffd479")}
   else{const cols=24,rows=Math.ceil((A.length+B.length)/cols),cs=Math.min(w/cols,h/rows);const x0=pad+(w-cs*cols)/2;[...A,...B].forEach((d,i)=>{d.tx=x0+(i%cols+.5)*cs;d.ty=top+(Math.floor(i/cols)+.5)*cs;d.ta=1;d.tc=d.sub?"#ffd479":"#7d9bff"})}
   D.filter(d=>d.bad).forEach(d=>{d.ta=0;d.ty=H+40})}
 };
 const R=()=>{const r=cv3.getBoundingClientRect(),d=devicePixelRatio||1;W=r.width;H=r.height;cv3.width=W*d;cv3.height=H*d;c.setTransform(d,0,0,d,0,0);layout()};
 const draw=()=>{c.clearRect(0,0,W,H);for(const d of D){d.x+=(d.tx-d.x)*.08;d.y+=(d.ty-d.y)*.08;d.a+=(d.ta-d.a)*.1;if(d.a<.02)continue;c.globalAlpha=d.a;c.fillStyle=d.tc;const r=step>=2?3.4+d.amt*(step===2?1.6:.6):3.2;c.beginPath();c.arc(d.x,d.y,r,0,6.283);c.fill()}if(!reduce)requestAnimationFrame(draw)};
 const huds=["orders.csv · 3,900 rows","cleaned · duplicates & gaps fixed","GROUP BY subscription_status","SUM(amount) share"];
 const go=s=>{step=s;layout();$("hudl").textContent=huds[s];$("hudr").textContent=`step ${s+1}/4`;$("stbig").classList.toggle("on",s===3);$("stleg").classList.toggle("on",s>=2);if(reduce){D.forEach(d=>{d.x=d.tx;d.y=d.ty;d.a=d.ta});draw()}};
 R();D.forEach(d=>{d.x=d.tx;d.y=d.ty});addEventListener("resize",R);requestAnimationFrame(draw);
 const stEls=$$(".step");
 const so2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){stEls.forEach(x=>x.classList.toggle("act",x===e.target));go(+e.target.dataset.s)}}),{rootMargin:"-45% 0px -45% 0px"});
 stEls.forEach(x=>so2.observe(x));stEls[0].classList.add("act");
}

/* copy buttons */
$$("[data-copy]").forEach(b=>b.addEventListener("click",async()=>{const src=b.dataset.copy.startsWith("#")?document.querySelector(b.dataset.copy).innerText:b.dataset.copy;const old=b.textContent;try{await navigator.clipboard.writeText(src);b.textContent="Copied ✓"}catch(e){b.textContent="Select & copy"}setTimeout(()=>b.textContent=old,1800)}));

/* contact composer */
if($("cform")){const f=$("cform"),out=$("cout"),pre=$("cpre");
 const build=()=>{const n=f.cname.value.trim(),co=f.ccomp.value.trim(),k=f.ckind.value,m=f.cmsg.value.trim();
  return `Hi Manish,\n\n${m||"(your message)"}\n\nRegarding: ${k}\n— ${n||"(your name)"}${co?", "+co:""}`};
 f.addEventListener("input",()=>{pre.textContent=build()});pre.textContent=build();
 f.addEventListener("submit",e=>{e.preventDefault();const body=build();pre.textContent=body;out.classList.add("on");
  $("cmail").href="mailto:manishpandiyaar16@gmail.com?subject="+encodeURIComponent(f.ckind.value+" — from "+(f.cname.value||"portfolio"))+"&body="+encodeURIComponent(body);
  out.scrollIntoView({behavior:reduce?"auto":"smooth",block:"nearest"})});
 try{const dr=JSON.parse(localStorage.getItem("mk-draft")||"null");if(dr){for(const k in dr)if(f[k])f[k].value=dr[k];pre.textContent=build()}}catch(e){}
 f.addEventListener("input",()=>{try{localStorage.setItem("mk-draft",JSON.stringify({cname:f.cname.value,ccomp:f.ccomp.value,ckind:f.ckind.value,cmsg:f.cmsg.value}))}catch(e){}});
}

/* theme toggle with circular reveal */
if($("tgl"))$("tgl").addEventListener("click",e=>{
  const dark=root.dataset.theme?root.dataset.theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches;
  const next=dark?"light":"dark";
  const apply=()=>{root.dataset.theme=next;try{localStorage.setItem("mk-theme",next)}catch(e){}};
  if(!document.startViewTransition||reduce){apply();return}
  const x=e.clientX,y=e.clientY,r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  document.startViewTransition(apply).ready.then(()=>root.animate({clipPath:[`circle(0 at ${x}px ${y}px)`,`circle(${r}px at ${x}px ${y}px)`]},{duration:700,easing:"cubic-bezier(.7,0,.2,1)",pseudoElement:"::view-transition-new(root)"})).catch(()=>{});
});

/* live clock */
const clk=$("clk");if(clk){const tc=()=>{try{clk.textContent="Baddi · "+new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit"})+" IST"}catch(e){}};tc();setInterval(tc,20000)}
}
