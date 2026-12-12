/* The Data Co — shared interactions */
(function(){
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const page=document.body.dataset.page||'';
const EMAIL='admin@thedataco.co.za';

const LOGO=`<svg width="34" height="34" viewBox="0 0 64 64" aria-hidden="true"><path d="M12 9 H31 A23 23 0 0 1 31 55 H12 Z" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><rect x="20" y="37" width="6" height="11" rx="1.5" fill="#1B90FF"/><rect x="29" y="29" width="6" height="19" rx="1.5" fill="#00C2C7"/><rect x="38" y="21" width="6" height="27" rx="1.5" fill="#F0AB00"/></svg>`;
const ARROW=`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
const I={
 chart:`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 6-7"/></svg>`,
 code:`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>`,
 shield:`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/><path d="M9 12l2 2 4-4"/></svg>`,
 box:`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-5-9 5 9 5z"/><path d="M3 8v8l9 5 9-5V8M12 13v8"/></svg>`,
 cart:`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h13v10H3zM16 10h4l1 3v4h-5"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>`,
 globe:`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/></svg>`
};
window.TDC_ICONS=I;

/* ---------- inject chrome ---------- */
const nav=document.createElement('header');
nav.innerHTML=`<div class="progress"></div>
<nav class="nav" aria-label="Main">
 <a class="logo" href="index.html" aria-label="The Data Co home">${LOGO}<span>The Data <b>Co</b></span></a>
 <div class="links">
  <a href="index.html" class="${page==='home'?'active':''}">Home</a>
  <div class="dd ${['analytics','abap','grc','mm','sd'].includes(page)?'active':''}">
   <button aria-haspopup="true">Services <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M6 9l6 6 6-6"/></svg></button>
   <div class="dd-menu">
    <a href="analytics.html"><div class="ico" style="background:rgba(0,112,242,.2);color:#1B90FF">${I.chart}</div><div><strong>Data &amp; Analytics</strong><span>BW/4HANA, Datasphere, SAC, HANA Cloud</span></div></a>
    <a href="abap-fiori.html"><div class="ico" style="background:rgba(0,194,199,.18);color:#00C2C7">${I.code}</div><div><strong>ABAP &amp; Fiori</strong><span>S/4HANA development, RAP, UI5 apps</span></div></a>
    <a href="grc.html"><div class="ico" style="background:rgba(240,171,0,.18);color:#F0AB00">${I.shield}</div><div><strong>SAP GRC</strong><span>Access Control &amp; Process Control</span></div></a>
    <a href="mm.html"><div class="ico" style="background:rgba(255,138,76,.18);color:#FF8A4C">${I.box}</div><div><strong>SAP MM</strong><span>Procurement, inventory &amp; invoice verification</span></div></a>
    <a href="sd.html"><div class="ico" style="background:rgba(43,217,159,.16);color:#2BD99F">${I.cart}</div><div><strong>SAP SD</strong><span>Sales, pricing, shipping &amp; billing</span></div></a>
    <a href="about.html#delivery"><div class="ico" style="background:rgba(123,97,255,.2);color:#A08CFF">${I.globe}</div><div><strong>Managed Services</strong><span>Proactive support &amp; continuous improvement</span></div></a>
   </div>
  </div>
  <a href="about.html" class="${page==='about'?'active':''}">About</a>
 </div>
 <a class="btn btn-gold magnetic" href="contact.html">Let's talk ${ARROW}</a>
 <button class="burger" aria-label="Open menu" aria-expanded="false"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
</nav>
<div class="drawer" id="drawer">
 <a href="index.html">Home</a>
 <a href="analytics.html">Data &amp; Analytics<small>BW/4HANA · Datasphere · SAC · HANA</small></a>
 <a href="abap-fiori.html">ABAP &amp; Fiori<small>S/4HANA development &amp; UI5</small></a>
 <a href="grc.html">SAP GRC<small>Access Control · Process Control</small></a>
 <a href="mm.html">SAP MM<small>Procurement · Inventory · Invoices</small></a>
 <a href="sd.html">SAP SD<small>Sales · Pricing · Billing</small></a>
 <a href="about.html">About</a>
 <a href="contact.html" style="color:#F0AB00">Contact us</a>
</div>
<div class="cursor-glow" aria-hidden="true"></div>`;
document.body.prepend(nav);

const foot=document.createElement('footer');
foot.innerHTML=`<div class="wrap">
 <div class="f-grid">
  <div><a class="logo" href="index.html">${LOGO}<span>The Data <b>Co</b></span></a>
   <p class="about-f">Specialist SAP partner for data &amp; analytics, application development, logistics (MM &amp; SD) and governance. Senior expertise, delivered with care, from strategy to steady state.</p></div>
  <div><h4>Services</h4><ul><li><a href="analytics.html">Data &amp; Analytics</a></li><li><a href="abap-fiori.html">ABAP &amp; Fiori</a></li><li><a href="grc.html">SAP GRC</a></li><li><a href="mm.html">SAP MM</a></li><li><a href="sd.html">SAP SD</a></li><li><a href="about.html#delivery">Managed Services</a></li></ul></div>
  <div><h4>Company</h4><ul><li><a href="about.html">About us</a></li><li><a href="about.html#delivery">Delivery model</a></li><li><a href="contact.html">Contact</a></li></ul></div>
  <div><h4>Get in touch</h4><ul><li><a href="mailto:${EMAIL}">${EMAIL}</a></li><li><a href="tel:+27733503260">073 350 3260</a></li><li><a href="https://maps.app.goo.gl/kPXE2cd2zoovrrmh9" target="_blank" rel="noopener">1st Floor, The Colosseum,<br>Century Way, Century City,<br>Cape Town, 7441</a></li></ul></div>
 </div>
 <div class="giant" aria-hidden="true">The Data Co</div>
 <div class="legal"><span>© ${new Date().getFullYear()} The Data Co (Pty) Ltd · Reg. no 2024/386316/07</span><span>SAP and SAP product names are trademarks of SAP SE.</span></div>
</div>`;
document.body.append(foot);

/* ---------- nav behaviour ---------- */
const navEl=$('.nav'),bar=$('.progress'),drawer=$('#drawer'),burger=$('.burger');
burger.addEventListener('click',()=>{const o=drawer.classList.toggle('open');burger.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';});
$$('#drawer a').forEach((a,i)=>{a.style.transitionDelay=(i*0.05)+'s';a.addEventListener('click',()=>{drawer.classList.remove('open');document.body.style.overflow='';});});
addEventListener('scroll',()=>{const h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';navEl.classList.toggle('scrolled',scrollY>30);},{passive:true});

/* services dropdown: hover with grace delay, click/tap toggle, keyboard + outside-click close */
$$('.dd').forEach(dd=>{
 const btn=$('button',dd);let t,openedAt=0;
 const open=()=>{clearTimeout(t);if(!dd.classList.contains('open'))openedAt=Date.now();dd.classList.add('open');btn.setAttribute('aria-expanded','true');};
 const close=()=>{dd.classList.remove('open');btn.setAttribute('aria-expanded','false');};
 const later=()=>{clearTimeout(t);t=setTimeout(close,300);};
 btn.setAttribute('aria-expanded','false');
 btn.addEventListener('click',e=>{e.stopPropagation();(dd.classList.contains('open')&&Date.now()-openedAt>600)?close():open();});
 if(matchMedia('(hover:hover)').matches){dd.addEventListener('mouseenter',open);dd.addEventListener('mouseleave',later);}
 dd.addEventListener('focusin',open);
 dd.addEventListener('focusout',e=>{if(!dd.contains(e.relatedTarget))later();});
 document.addEventListener('click',e=>{if(!dd.contains(e.target))close();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();btn.focus();}});
});

/* cursor glow */
const glow=$('.cursor-glow');
if(matchMedia('(pointer:fine)').matches&&!reduce){addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';},{passive:true});}else glow.remove();

/* magnetic buttons */
if(matchMedia('(pointer:fine)').matches&&!reduce){
 $$('.magnetic').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`;});b.addEventListener('pointerleave',()=>b.style.transform='');});
}

/* spotlight cards */
$$('.spot').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',(e.clientX-r.left)+'px');c.style.setProperty('--y',(e.clientY-r.top)+'px');}));

/* split headline words */
$$('.split').forEach(el=>{
 const walk=n=>{[...n.childNodes].forEach(ch=>{if(ch.nodeType===3){const f=document.createDocumentFragment();ch.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(w);return;}const o=document.createElement('span');o.className='w';const i=document.createElement('span');i.textContent=w;o.append(i);f.append(o);});ch.replaceWith(f);}else if(ch.nodeType===1&&!ch.classList.contains('rotator'))walk(ch);});};
 walk(el);$$('.w>span',el).forEach((s,i)=>s.style.transitionDelay=(i*0.06)+'s');
});

/* reveal on scroll */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.15,rootMargin:'0px 0px -40px 0px'});
$$('.rv,.split').forEach(el=>io.observe(el));

/* counters */
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,to=+el.dataset.count,suf=el.dataset.suffix||'';let t0;const step=t=>{t0??=t;const p=Math.min((t-t0)/1600,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(step);};reduce?el.textContent=to+suf:requestAnimationFrame(step);co.unobserve(el);}),{threshold:.5});
$$('[data-count]').forEach(el=>co.observe(el));

/* rotating typed words */
$$('.rotator').forEach(r=>{
 const words=JSON.parse(r.dataset.words);const t=r.querySelector('.txt');let wi=0,ci=words[0].length,del=true;
 if(reduce)return;
 const tick=()=>{const w=words[wi];if(del){ci--;t.textContent=w.slice(0,ci);if(ci===0){del=false;wi=(wi+1)%words.length;}setTimeout(tick,45);}else{ci++;t.textContent=words[wi].slice(0,ci);if(ci===words[wi].length){del=true;setTimeout(tick,2200);}else setTimeout(tick,85);}};
 setTimeout(tick,2600);
});

/* 3D tilt */
if(matchMedia('(pointer:fine)').matches&&!reduce){
 $$('[data-tilt]').forEach(el=>{const p=el.parentElement;p.addEventListener('pointermove',e=>{const r=p.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`rotateY(${x*12}deg) rotateX(${-y*12}deg)`;});p.addEventListener('pointerleave',()=>el.style.transform='');});
}

/* hero particle network */
$$('canvas[data-network]').forEach(cv=>{
 const ctx=cv.getContext('2d');let W,H,pts=[],mouse={x:-999,y:-999};const DPR=Math.min(devicePixelRatio||1,2);
 const cols=['#1B90FF','#00C2C7','#F0AB00'];
 const size=()=>{W=cv.clientWidth;H=cv.clientHeight;cv.width=W*DPR;cv.height=H*DPR;ctx.setTransform(DPR,0,0,DPR,0,0);const n=Math.min(110,Math.floor(W*H/14000));pts=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.8+.6,c:cols[Math.random()<.7?0:Math.random()<.6?1:2]}));};
 size();addEventListener('resize',size);
 cv.parentElement.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;});
 cv.parentElement.addEventListener('pointerleave',()=>{mouse.x=mouse.y=-999;});
 let vis=true;new IntersectionObserver(([e])=>vis=e.isIntersecting).observe(cv);
 const loop=()=>{requestAnimationFrame(loop);if(!vis)return;ctx.clearRect(0,0,W,H);
  for(const p of pts){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;const dx=p.x-mouse.x,dy=p.y-mouse.y,d=Math.hypot(dx,dy);if(d<140){p.x+=dx/d*1.2;p.y+=dy/d*1.2;}}
  for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const a=pts[i],b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<130){ctx.strokeStyle=`rgba(80,150,255,${(1-d/130)*.28})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}}
  for(const p of pts){const d=Math.hypot(p.x-mouse.x,p.y-mouse.y);if(d<180){ctx.strokeStyle=`rgba(240,171,0,${(1-d/180)*.5})`;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(mouse.x,mouse.y);ctx.stroke();}ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill();}
 };
 reduce?(()=>{})():loop();
});

/* generic tabs: [data-tabs] with buttons[data-k] and panes [data-pane] */
$$('[data-tabs]').forEach(tb=>{
 const btns=$$('button',tb),ind=$('.ind',tb),scope=document.getElementById(tb.dataset.tabs);
 const set=b=>{btns.forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b);});if(ind){ind.style.left=b.offsetLeft+'px';ind.style.width=b.offsetWidth+'px';}
  $$('[data-pane]',scope).forEach(p=>{const on=p.dataset.pane===b.dataset.k;p.hidden=!on;if(on){p.classList.remove('fade-swap');void p.offsetWidth;p.classList.add('fade-swap');}});};
 btns.forEach(b=>b.addEventListener('click',()=>set(b)));
 requestAnimationFrame(()=>set(btns.find(b=>b.classList.contains('on'))||btns[0]));
 addEventListener('resize',()=>set(btns.find(b=>b.classList.contains('on'))));
});

/* data-journey flow */
const flow=$('#flow');
if(flow){
 const data=JSON.parse($('#flow-data').textContent);const nodes=$$('.node',flow),panel=$('#flow-panel'),dots=$$('#flow-steps button');let cur=0,timer;
 const show=i=>{cur=i;nodes.forEach((n,k)=>n.classList.toggle('on',k===i));dots.forEach((d,k)=>d.classList.toggle('on',k<=i));$$('.pulse',flow).forEach((p,k)=>p.style.opacity=k<i?1:.15);
  const d=data[i];panel.innerHTML=`<div class="fade-swap"><div class="step-k">STEP 0${i+1} / 0${data.length}</div><h3>${d.t}</h3><p>${d.d}</p><div class="chips">${d.c.map(x=>`<span class="pill">${x}</span>`).join('')}</div></div>`;};
 const auto=()=>{clearInterval(timer);if(!reduce)timer=setInterval(()=>show((cur+1)%data.length),4200);};
 nodes.forEach((n,i)=>{n.setAttribute('tabindex','0');n.setAttribute('role','button');n.addEventListener('click',()=>{show(i);auto();});n.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show(i);auto();}});});
 dots.forEach((d,i)=>d.addEventListener('click',()=>{show(i);auto();}));
 show(0);auto();
}

/* timeline fill */
$$('.timeline').forEach(tl=>{const fill=$('.fill',tl),items=$$('.tl',tl);
 const upd=()=>{const r=tl.getBoundingClientRect(),mid=innerHeight*.6;const h=Math.max(0,Math.min(r.height,mid-r.top));fill.style.height=h+'px';items.forEach(it=>it.classList.toggle('on',it.getBoundingClientRect().top<mid));};
 addEventListener('scroll',upd,{passive:true});upd();});

/* before/after */
$$('.compare').forEach(c=>{const inp=$('input',c);const set=v=>c.style.setProperty('--pos',v+'%');inp.addEventListener('input',()=>set(inp.value));set(inp.value);
 if(!reduce){let t=0;const demo=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;demo.disconnect();const s=performance.now();const an=n=>{const p=(n-s)/1800;if(p>1||t)return;const v=50+Math.sin(p*Math.PI*2)*28;inp.value=v;set(v);requestAnimationFrame(an);};requestAnimationFrame(an);},{threshold:.6});demo.observe(c);inp.addEventListener('pointerdown',()=>t=1);}
});

/* architecture stack */
$$('.stack').forEach(st=>{const ls=$$('.layer',st),det=document.getElementById(st.dataset.detail);
 const set=l=>{ls.forEach(x=>x.classList.toggle('on',x===l));det.innerHTML=`<span class="fade-swap" style="display:block">${l.dataset.info}</span>`;};
 ls.forEach(l=>{l.tabIndex=0;l.addEventListener('mouseenter',()=>set(l));l.addEventListener('click',()=>set(l));l.addEventListener('focus',()=>set(l));});set(ls[0]);});

/* code window with typing */
const codeWin=$('[data-code]');
if(codeWin){
 const src={};$$('script[data-code-src]').forEach(s=>src[s.dataset.codeSrc]=s.textContent.replace(/^\n/,''));
 const pre=$('pre',codeWin),btns=$$('.code-tabs button',codeWin);let tok=0;
 const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 const KW='define|view|entity|as|select|from|association|to|on|key|managed|implementation|in|class|unique|strict|persistent|table|lock|master|authorization|instance|create|update|delete|function|return|const|then|method|endmethod|data|loop|at|into|endloop|if|endif|read|entities|of|with|fields|result|value|local|mode|entity|append|validation|determination|action|field|readonly|save|modify|behavior|alias|corresponding';
 const RE=new RegExp(`(\\/\\/.*$)|('(?:[^'\\n])*'?|"(?:[^"\\n])*"?)|(@[\\w.]+)|\\b(${KW})\\b|([A-Za-z_][\\w]*(?=\\s*\\())`,'gmi');
 const hl=s=>{let out='',last=0,m;RE.lastIndex=0;while((m=RE.exec(s))){out+=esc(s.slice(last,m.index));const v=esc(m[0]);out+=m[1]?`<span class="c">${v}</span>`:m[2]?`<span class="s">${v}</span>`:m[3]?`<span class="t">${v}</span>`:m[4]?`<span class="k">${v}</span>`:`<span class="f">${v}</span>`;last=RE.lastIndex;if(m[0]==='')RE.lastIndex++;}return out+esc(s.slice(last));};
 const run=k=>{const my=++tok;const full=src[k];btns.forEach(b=>b.classList.toggle('on',b.dataset.k===k));
  if(reduce){pre.innerHTML=hl(full);return;}let i=0;const step=()=>{if(my!==tok)return;i=Math.min(full.length,i+3);pre.innerHTML=hl(full.slice(0,i))+'<span class="type-caret"></span>';if(i<full.length)setTimeout(step,12);};step();};
 btns.forEach(b=>b.addEventListener('click',()=>run(b.dataset.k)));
 new IntersectionObserver(([e],o)=>{if(e.isIntersecting){run(btns[0].dataset.k);o.disconnect();}},{threshold:.3}).observe(codeWin);
}

/* SoD matrix */
const mx=$('#matrix');
if(mx){
 const fns=JSON.parse(mx.dataset.fns),risk=JSON.parse(mx.dataset.risk),card=$('#risk-card');
 const lv=[['No conflict','rgba(255,255,255,.1)','#CFDBEA'],['Low','rgba(0,194,199,.25)','#5EF2F5'],['Medium','rgba(240,171,0,.25)','#FFC845'],['High / critical','rgba(255,90,90,.3)','#FF9A9A']];
 let html='<div></div>'+fns.map(f=>`<div class="h">${f}</div>`).join('');
 fns.forEach((r,i)=>{html+=`<div class="rh">${r}</div>`;fns.forEach((c,j)=>{const k=i<j?i+'-'+j:j+'-'+i;const x=i===j?null:risk[k];const l=x?x[0]:0;html+=`<button class="cell l${l}" data-i="${i}" data-j="${j}" aria-label="${r} versus ${c}">${i===j?'—':''}</button>`;});});
 mx.innerHTML=html;
 const show=(i,j)=>{$$('.cell',mx).forEach(c=>c.classList.toggle('on',+c.dataset.i===i&&+c.dataset.j===j));const k=i<j?i+'-'+j:j+'-'+i;const x=i===j?null:risk[k];const l=x?x[0]:0;
  card.innerHTML=`<div class="fade-swap"><span class="lvl" style="background:${lv[l][1]};color:${lv[l][2]}">${lv[l][0].toUpperCase()} RISK</span><h3>${fns[i]} + ${fns[j]}</h3><p>${i===j?'Same function: select two different functions to see the segregation-of-duties conflict.':(x?x[1]:'These functions can generally be combined without a significant segregation-of-duties conflict.')}</p></div>`;};
 $$('.cell',mx).forEach(c=>{c.addEventListener('mouseenter',()=>show(+c.dataset.i,+c.dataset.j));c.addEventListener('click',()=>show(+c.dataset.i,+c.dataset.j));c.addEventListener('focus',()=>show(+c.dataset.i,+c.dataset.j));});
 show(0,1);
}

/* contact wizard */
const wz=$('#wizard');
if(wz){
 const panes=$$('.w-pane',wz),bars=$$('.w-steps span',wz);let s=0;
 const go=n=>{s=n;panes.forEach((p,i)=>p.classList.toggle('on',i===s));bars.forEach((b,i)=>b.classList.toggle('on',i<=s));};
 const q=new URLSearchParams(location.search).get('service');if(q){const r=wz.querySelector(`input[name=practice][value="${q}"]`);if(r)r.checked=true;}
 $$('[data-next]',wz).forEach(b=>b.addEventListener('click',()=>{const p=panes[s];const req=$$('input[required],textarea[required]',p);for(const f of req){if(!f.reportValidity())return;}if(p.querySelector('input[type=radio]')&&!p.querySelector('input:checked')){p.querySelector('.choice label').animate([{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'none'}],{duration:300});return;}go(s+1);}));
 $$('[data-prev]',wz).forEach(b=>b.addEventListener('click',()=>go(s-1)));
 wz.addEventListener('submit',e=>{e.preventDefault();for(const f of $$('[required]',panes[s]))if(!f.reportValidity())return;const fd=new FormData(wz);
  const body=`Practice: ${fd.get('practice')}\nEngagement: ${fd.get('engage')}\n\nName: ${fd.get('name')}\nCompany: ${fd.get('company')}\nEmail: ${fd.get('email')}\nPhone: ${fd.get('phone')}\n\n${fd.get('msg')}`;
  location.href=`mailto:${EMAIL}?subject=${encodeURIComponent('Website enquiry – '+fd.get('practice'))}&body=${encodeURIComponent(body)}`;go(panes.length-1);});
 go(0);
}

/* exploded data stack */
const xvs=$('#xv-stack');
if(xvs){
 const data=JSON.parse($('#xv-data').textContent),sec=$('#stack'),track=$('.xv-track',sec),scene=$('.xv-scene',sec),stage=$('.xv-stage',sec),panel=$('#xv-panel'),dotsEl=$('#xv-dots'),hint=$('.xv-hint',sec);
 const ART={
  ops:`<svg viewBox="0 0 100 70"><g font-family="JetBrains Mono" text-anchor="middle"><text x="4" y="9" text-anchor="start" font-size="6" fill="#FF8A4C" font-weight="700">MM</text>${['PO','GR','INV'].map((t,i)=>`<rect x="${4+i*33}" y="12" width="26" height="16" rx="3" fill="rgba(255,138,76,.18)" stroke="#FF8A4C" stroke-width="1"/><text x="${17+i*33}" y="23" font-size="6" fill="#FFD2B8">${t}</text>`).join('')}<path d="M31 20h5M64 20h5" stroke="#FF8A4C" stroke-width="1.4"/><text x="4" y="42" text-anchor="start" font-size="6" fill="#2BD99F" font-weight="700">SD</text>${['ORD','DLV','BIL'].map((t,i)=>`<rect x="${4+i*33}" y="45" width="26" height="16" rx="3" fill="rgba(43,217,159,.16)" stroke="#2BD99F" stroke-width="1"/><text x="${17+i*33}" y="56" font-size="6" fill="#BFF5E2">${t}</text>`).join('')}<path d="M31 53h5M64 53h5" stroke="#2BD99F" stroke-width="1.4"/></g></svg>`,
  dev:`<svg viewBox="0 0 100 70"><text x="4" y="22" font-family="JetBrains Mono" font-size="16" font-weight="700" fill="#00C2C7">{ }</text>${[0,1,2].map(i=>`<rect x="34" y="${8+i*9}" width="${30+i*8}" height="4" rx="2" fill="rgba(0,194,199,${.7-i*.15})"/>`).join('')}${[0,1,2,3].map(i=>`<rect x="${4+i*24}" y="40" width="20" height="24" rx="3" fill="rgba(0,194,199,.14)" stroke="#00C2C7" stroke-width="1"/><rect x="${8+i*24}" y="45" width="12" height="3" rx="1.5" fill="#5EF2F5"/>`).join('')}</svg>`,
  int:`<svg viewBox="0 0 100 70">${[10,26,42,58].map((y,i)=>`<path d="M4 ${y}H96" stroke="rgba(123,97,255,.3)" stroke-width="2"/><path d="M4 ${y}H96" stroke="#A08CFF" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 14"><animate attributeName="stroke-dashoffset" from="${40+i*5}" to="0" dur="${1+i*.25}s" repeatCount="indefinite"/></path>`).join('')}</svg>`,
  mdl:`<svg viewBox="0 0 100 70"><g>${Array.from({length:30},(_,i)=>{const x=(i%6)*16+3,y=Math.floor(i/6)*13+2,on=[1,8,9,14,20,27,22].includes(i);return `<rect x="${x}" y="${y}" width="13" height="10" rx="2" fill="${on?'#1B90FF':'rgba(27,144,255,.16)'}"/>`;}).join('')}</g></svg>`,
  gov:`<svg viewBox="0 0 100 70"><path d="M50 4l20 8v14c0 14-9 22-20 26-11-4-20-12-20-26V12z" fill="rgba(240,171,0,.15)" stroke="#F0AB00" stroke-width="2.2"/><path d="M41 28l6 6 12-12" fill="none" stroke="#FFC845" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><g font-family="JetBrains Mono" font-size="6" fill="#CFDBEA" text-anchor="middle"><text x="50" y="66">SoD: 0 CRITICAL</text></g></svg>`,
  sac:`<svg viewBox="0 0 100 70"><rect x="2" y="2" width="44" height="22" rx="3" fill="rgba(94,242,245,.12)"/><text x="7" y="11" font-family="JetBrains Mono" font-size="5" fill="#9BB0C9">REVENUE</text><text x="7" y="20" font-family="Sora" font-weight="800" font-size="8" fill="#fff">R48.2m</text><rect x="54" y="2" width="44" height="22" rx="3" fill="rgba(94,242,245,.12)"/><text x="59" y="11" font-family="JetBrains Mono" font-size="5" fill="#9BB0C9">MARGIN</text><text x="59" y="20" font-family="Sora" font-weight="800" font-size="8" fill="#fff">31.4%</text>${[18,26,22,34,30,40].map((h,i)=>`<rect x="${6+i*15}" y="${68-h}" width="9" height="${h}" rx="1.5" fill="${i===5?'#F0AB00':'#1B90FF'}"/>`).join('')}<path d="M10 46L25 40L40 43L55 33L70 36L85 26" fill="none" stroke="#5EF2F5" stroke-width="1.6"/></svg>`
 };
 const layers=data.map((d,i)=>{const l=document.createElement('div');l.className='xv-layer';l.style.setProperty('--lc',d.c);l.innerHTML=`<div class="xv-edge t"></div><div class="xv-edge b"></div><div class="xv-edge l"></div><div class="xv-edge r"></div><div class="xv-top"><span class="xv-lbl">0${i+1} · ${d.t}</span><div class="xv-art">${ART[d.k]}</div></div>`;xvs.append(l);return l;});
 const pks=reduce?[]:Array.from({length:14},()=>{const p=document.createElement('i');p.className='xv-pk';xvs.append(p);return{el:p,ph:Math.random(),sp:.25+Math.random()*.3,k:0,x:0,y:0};});
 const reseed=p=>{p.k=Math.floor(Math.random()*(data.length-1));p.x=.2+Math.random()*.6;p.y=.2+Math.random()*.6;p.el.style.setProperty('--pc',data[p.k+1].c);};pks.forEach(reseed);
 dotsEl.innerHTML=data.map((d,i)=>`<button style="--dc:${d.c}" aria-label="Show layer ${i+1}: ${d.t.replace('&amp;','and')}">0${i+1}</button>`).join('');
 const dots=$$('button',dotsEl);
 const intro={t:'Six layers. One partner.',d:'Scroll to take your SAP landscape apart and see what we do at each layer, from MM and SD processes to the dashboards your teams use every day.',chips:['MM &amp; SD','ABAP &amp; Fiori','Analytics','GRC']};
 const EXP=.18;let step=-2,e=0,ps=300,th=10,G=108,zs=[];
 const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
 const measure=()=>{const cs=getComputedStyle(scene);ps=parseFloat(cs.getPropertyValue('--ps'))||300;th=parseFloat(cs.getPropertyValue('--th'))||10;G=ps*.36;
  const r=stage.getBoundingClientRect();const need=ps*.95+G*(data.length-1)*.88+30;const s=Math.min(1,r.height/need,r.width/(ps*1.45));scene.style.transform=`scale(${s})`;};
 const setPanel=i=>{if(i===step)return;step=i;const d=i<0?intro:data[i];
  panel.innerHTML=`<div class="fade-swap"><div class="step-k" style="color:${i<0?'var(--teal)':d.c}">${i<0?'EXPLODED VIEW':'LAYER 0'+(i+1)+' / 0'+data.length}</div><h3>${d.t}</h3><p>${d.d}</p><div class="chips">${d.chips.map(x=>`<span class="pill">${x}</span>`).join('')}</div></div>`;
  layers.forEach((l,k)=>{l.classList.toggle('on',k===i);l.classList.toggle('dim',i>=0&&k!==i);});dots.forEach((b,k)=>b.classList.toggle('on',k===i));};
 const place=()=>{const gap=(th+2)+(G-(th+2))*e,mid=gap*(data.length-1)/2;
  zs=layers.map((l,k)=>{const z=k*gap-mid+(k===step?ps*.08*e:0);l.style.transform=`translateZ(${z}px)`;return z;});
  xvs.style.setProperty('--rx',(58-e*6)+'deg');hint.style.opacity=e>.6?0:1;};
 const onScroll=()=>{if(reduce)return;const r=track.getBoundingClientRect(),p=clamp(-r.top/(r.height-innerHeight));e=ease(clamp(p/EXP));
  setPanel(p<EXP?-1:Math.min(data.length-1,Math.floor((p-EXP)/(1-EXP)*data.length)));place();};
 const goTo=i=>{if(reduce){setPanel(i);place();return;}const top=track.getBoundingClientRect().top+scrollY,p=EXP+(i+.5)/data.length*(1-EXP);const tgt=top+p*(track.offsetHeight-innerHeight);window.TDC_LENIS?TDC_LENIS.scrollTo(tgt):scrollTo({top:tgt,behavior:'smooth'});};
 layers.forEach((l,i)=>l.addEventListener('click',()=>goTo(i)));dots.forEach((b,i)=>b.addEventListener('click',()=>goTo(i)));
 if(matchMedia('(pointer:fine)').matches&&!reduce){stage.addEventListener('pointermove',ev=>{const r=stage.getBoundingClientRect();xvs.style.setProperty('--rz',(-40+((ev.clientX-r.left)/r.width-.5)*16)+'deg');});stage.addEventListener('pointerleave',()=>xvs.style.setProperty('--rz','-40deg'));}
 measure();
 if(reduce){e=1;setPanel(0);place();}else{onScroll();addEventListener('scroll',onScroll,{passive:true});}
 addEventListener('resize',()=>{measure();reduce?place():onScroll();});
 if(pks.length){let vis=false,last=0;new IntersectionObserver(([en])=>vis=en.isIntersecting).observe(sec);
  const loop=t=>{requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!vis)return;
   for(const p of pks){p.ph+=dt*p.sp;if(p.ph>=1){p.ph=0;reseed(p);}const z0=zs[p.k],z1=zs[p.k+1];
    p.el.style.transform=`translate3d(${p.x*ps}px,${p.y*ps}px,${z0+(z1-z0)*p.ph}px)`;p.el.style.opacity=e>.5?Math.sin(p.ph*Math.PI)*(e-.5)*2:0;}};
  requestAnimationFrame(loop);}
}

/* practice image accordion */
const acc=$('#acc');
if(acc){const ps=$$('.acc-p',acc);const set=p=>ps.forEach(x=>x.classList.toggle('on',x===p));
 const hover=matchMedia('(hover:hover) and (pointer:fine)').matches;
 ps.forEach(p=>{if(hover)p.addEventListener('mouseenter',()=>set(p));p.addEventListener('focus',()=>{if(p.matches(':focus-visible'))set(p);});
  p.addEventListener('click',e=>{if(!p.classList.contains('on')){e.preventDefault();set(p);}});});}

/* hero data globe */
$$('canvas[data-globe]').forEach(cv=>{
 const ctx=cv.getContext('2d'),tip=cv.parentElement.querySelector('.globe-tip');const DPR=Math.min(devicePixelRatio||1,2);let W,H,R;
 const N=innerWidth<700?650:1100,pts=[];for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),t=i*2.39996;pts.push([Math.cos(t)*r,y,Math.sin(t)*r]);}
 const ll=(la,lo)=>{la*=Math.PI/180;lo*=Math.PI/180;return[Math.cos(la)*Math.sin(lo),Math.sin(la),Math.cos(la)*Math.cos(lo)];};
 const hubs=[['S/4HANA',-34,18,'#7B61FF'],['BW/4HANA',-26,28,'#1B90FF'],['Datasphere',8,-12,'#00C2C7'],['HANA Cloud',48,8,'#1B90FF'],['SAP Analytics Cloud',38,-78,'#5EF2F5'],['GRC',18,52,'#F0AB00'],['ABAP & Fiori',-12,110,'#00C2C7'],['SAP MM',-30,-50,'#FF8A4C'],['SAP SD',22,-140,'#2BD99F']].map(([n,la,lo,c])=>({n,c,p:ll(la,lo)}));
 const links=[[0,1],[0,2],[1,4],[2,4],[2,3],[3,4],[0,5],[5,1],[6,0],[6,3],[1,6],[7,0],[7,1],[8,0],[8,4],[7,8]];
 const slerp=(a,b,t,h)=>{const d=Math.acos(Math.max(-1,Math.min(1,a[0]*b[0]+a[1]*b[1]+a[2]*b[2]))),s=Math.sin(d)||1,k1=Math.sin((1-t)*d)/s,k2=Math.sin(t*d)/s,lift=1+h*Math.sin(t*Math.PI);return[(a[0]*k1+b[0]*k2)*lift,(a[1]*k1+b[1]*k2)*lift,(a[2]*k1+b[2]*k2)*lift];};
 const packs=links.flatMap((l,i)=>[{l:i,t:Math.random()},{l:i,t:Math.random()}]);
 let ry=0.6,rx=-0.35,vy=0.0025,drag=null,hover=-1,mx=-1,my=-1;
 const size=()=>{const r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*DPR;cv.height=H*DPR;ctx.setTransform(DPR,0,0,DPR,0,0);R=Math.min(W,H)*.36;};size();addEventListener('resize',size);
 const proj=p=>{let [x,y,z]=p;const cy=Math.cos(ry),sy=Math.sin(ry);[x,z]=[x*cy-z*sy,x*sy+z*cy];const cx=Math.cos(rx),sx=Math.sin(rx);[y,z]=[y*cx-z*sx,y*sx+z*cx];const f=1/(1-z*.18);return[W/2+x*R*f,H/2-y*R*f,z];};
 cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,ry,rx};cv.setPointerCapture(e.pointerId);});
 cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;vy=dx*.0004;ry=drag.ry+dx*.008;rx=Math.max(-1.1,Math.min(.6,drag.rx+dy*.006));}});
 const end=()=>{drag=null;};cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);cv.addEventListener('pointerleave',()=>{mx=my=-1;});
 let vis=true;new IntersectionObserver(([e])=>vis=e.isIntersecting).observe(cv);
 const draw=t=>{
  if(!drag){ry+=vy;vy+=(0.0025-vy)*.02;}
  ctx.clearRect(0,0,W,H);
  const g=ctx.createRadialGradient(W/2,H/2,R*.2,W/2,H/2,R*1.35);g.addColorStop(0,'rgba(0,112,242,.16)');g.addColorStop(.75,'rgba(0,112,242,.05)');g.addColorStop(1,'rgba(0,112,242,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.strokeStyle='rgba(27,144,255,.35)';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(W/2,H/2,R*1.005,0,7);ctx.stroke();
  for(const p of pts){const [x,y,z]=proj(p);if(z<-.15)continue;const a=z>0?.25+z*.6:.06;ctx.fillStyle=`rgba(120,170,255,${a})`;ctx.fillRect(x-.9,y-.9,1.8,1.8);}
  links.forEach(([i,j],k)=>{const A=hubs[i].p,B=hubs[j].p;ctx.beginPath();let vis2=0;for(let s=0;s<=32;s++){const q=proj(slerp(A,B,s/32,.28));if(q[2]>-.1)vis2++;s?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);}
   const hot=hover===i||hover===j;ctx.strokeStyle=hot?'rgba(240,171,0,.85)':`rgba(0,194,199,${vis2>20?.45:.12})`;ctx.lineWidth=hot?2:1.3;ctx.stroke();});
  for(const p of packs){p.t+=reduce?0:.006;if(p.t>1)p.t=0;const [i,j]=links[p.l],q=proj(slerp(hubs[i].p,hubs[j].p,p.t,.28));if(q[2]<-.1)continue;ctx.fillStyle=hubs[j].c;ctx.shadowColor=hubs[j].c;ctx.shadowBlur=10;ctx.beginPath();ctx.arc(q[0],q[1],2.4,0,7);ctx.fill();ctx.shadowBlur=0;}
  let nh=-1;hubs.forEach((h,k)=>{const [x,y,z]=proj(h.p);h.s=[x,y,z];if(z<0)return;const pulse=(t/1000+k*.4)%1.6/1.6;ctx.strokeStyle=h.c;ctx.globalAlpha=1-pulse;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,4+pulse*16,0,7);ctx.stroke();ctx.globalAlpha=1;ctx.fillStyle=h.c;ctx.beginPath();ctx.arc(x,y,4.5,0,7);ctx.fill();
   if(mx>=0&&Math.hypot(mx-x,my-y)<22)nh=k;
   if(z>.35){ctx.font='600 11px "JetBrains Mono",monospace';ctx.fillStyle=`rgba(234,241,251,${Math.min(1,(z-.35)*3)})`;const tw=ctx.measureText(h.n).width;ctx.fillText(h.n,x+10+tw>W-4?x-10-tw:x+10,y-8);}});
  hover=nh;if(tip){if(nh>=0){const h=hubs[nh];tip.style.opacity=1;tip.style.left=(h.s[0]/W*112-6)+'%';tip.style.top=(h.s[1]/H*112-6)+'%';tip.textContent=h.n+' · '+links.filter(l=>l.includes(nh)).length+' data flows';}else tip.style.opacity=0;}
 };
 const loop=t=>{requestAnimationFrame(loop);if(vis)draw(t);};reduce?draw(0):requestAnimationFrame(loop);
});

/* ===== sample retail cube (fictional) ===== */
const CUBE=(()=>{let a=20261211;const rnd=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
 const Y=[2023,2024,2025,2026],R=[['Gauteng',.36,1.10],['Western Cape',.25,1.08],['KwaZulu-Natal',.19,1.05],['Eastern Cape',.12,1.03],['Free State',.08,1.01]],C=[['Fresh',.34,.24,38],['Grocery',.38,.19,26],['Liquor',.14,.27,95],['Home',.14,.33,140]],CH=[['Store',.84],['Online',.16]];
 const SEA=[.92,.86,.95,.97,.98,.94,.97,.99,.96,1.0,1.06,1.40],f=[];
 Y.forEach((y,yi)=>R.forEach(([r,rw,rg])=>C.forEach(([c,cw,mg,pr])=>CH.forEach(([ch,chw],hi)=>SEA.forEach((se,m)=>{const on=hi?1+yi*.22:1-yi*.035;const rev=40*rw*cw*chw*on*se*Math.pow(rg,yi)*(.9+rnd()*.2);const g=rev*(mg+(rnd()-.5)*.03);f.push({y,r,c,ch,m,q:'Q'+(Math.floor(m/3)+1),rev,gp:g,qty:rev*1e3/pr});})))));
 return{f,years:Y.slice(1),regions:R.map(x=>x[0]),cats:C.map(x=>x[0]),chans:CH.map(x=>x[0])};})();
const fmtR=v=>'R'+(v>=1000?(v/1000).toFixed(2)+'bn':v.toFixed(1)+'m'),fmtP=v=>v.toFixed(1)+'%',esc2=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tween=(el,to,fmt)=>{const from=+el.dataset.v||0;el.dataset.v=to;if(reduce){el.textContent=fmt(to);return;}const s=performance.now();const st=n=>{const p=Math.min(1,(n-s)/700),e=1-Math.pow(1-p,3);el.textContent=fmt(from+(to-from)*e);if(p<1)requestAnimationFrame(st);};requestAnimationFrame(st);};

/* SAC playground */
const pg=$('#pg');
if(pg){
 const S={y:2026,ms:'rev',r:null,c:null};
 const sum=fl=>{let rev=0,gp=0;for(const x of CUBE.f)if(fl(x)){rev+=x.rev;gp+=x.gp;}return{rev,gp,m:rev?gp/rev*100:0};};
 const base=(x,y)=>x.y===y&&(!S.r||x.r===S.r)&&(!S.c||x.c===S.c);
 const val=o=>S.ms==='rev'?o.rev:o.m,fv=v=>S.ms==='rev'?fmtR(v):fmtP(v);
 const yE=$('#pg-year'),mE=$('#pg-meas');
 yE.innerHTML=CUBE.years.map(y=>`<button data-y="${y}">${y}</button>`).join('');mE.innerHTML='<button data-m="rev">Revenue</button><button data-m="mgn">Margin %</button>';
 yE.addEventListener('click',e=>{const b=e.target.closest('button');if(b){S.y=+b.dataset.y;render();}});
 mE.addEventListener('click',e=>{const b=e.target.closest('button');if(b){S.ms=b.dataset.m;render();}});
 $('#pg-kpis').innerHTML=['Revenue','Gross margin','Growth vs prior year','Target attainment'].map((t,i)=>`<div class="pg-kpi"><small>${t}</small><strong id="pk${i}">0</strong><em id="pe${i}"></em></div>`).join('');
 const crumb=$('#pg-crumb');crumb.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.l==='0'){S.r=null;S.c=null;}else S.c=null;render();});
 const bars=$('#pg-bars');bars.addEventListener('click',e=>{const b=e.target.closest('.pg-row');if(!b||b.classList.contains('leaf'))return;if(!S.r)S.r=b.dataset.k;else S.c=b.dataset.k;render();});
 const svg=$('#pg-line');let last=null;
 const drawLine=()=>{const W=svg.clientWidth,H=svg.clientHeight;if(!W)return;const ser=y=>Array.from({length:12},(_,m)=>val(sum(x=>base(x,y)&&x.m===m)));const a=ser(S.y),b=ser(S.y-1),all=a.concat(b);
  let lo=Math.min(...all),hi=Math.max(...all);const pad=(hi-lo)*.15||1;lo-=pad;hi+=pad;const L=46,Rr=10,T=12,B=26,X=i=>L+i*(W-L-Rr)/11,Yv=v=>T+(1-(v-lo)/(hi-lo))*(H-T-B);
  const path=d=>d.map((v,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Yv(v).toFixed(1)).join('');const M='JFMAMJJASOND';const narrow=W<420;
  let g='';for(let k=0;k<=3;k++){const v=lo+(hi-lo)*k/3,yy=Yv(v);g+=`<line x1="${L}" x2="${W-Rr}" y1="${yy}" y2="${yy}" stroke="rgba(255,255,255,.07)"/><text x="${L-8}" y="${yy+4}" text-anchor="end" fill="#6F86A3" font-size="11" font-family="JetBrains Mono">${S.ms==='rev'?v.toFixed(narrow?0:1):v.toFixed(0)+'%'}</text>`;}
  for(let i=0;i<12;i++)if(!narrow||i%2===0)g+=`<text x="${X(i)}" y="${H-6}" text-anchor="middle" fill="#6F86A3" font-size="11" font-family="JetBrains Mono">${M[i]}</text>`;
  const area=path(a)+`L${X(11)} ${H-B}L${X(0)} ${H-B}Z`;
  svg.innerHTML=`<defs><linearGradient id="pga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B90FF" stop-opacity=".35"/><stop offset="1" stop-color="#1B90FF" stop-opacity="0"/></linearGradient></defs>${g}<path d="${area}" fill="url(#pga)"/><path d="${path(b)}" fill="none" stroke="#6F86A3" stroke-width="2" stroke-dasharray="5 5"/><path class="ln" d="${path(a)}" fill="none" stroke="#1B90FF" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${a.map((v,i)=>`<circle cx="${X(i)}" cy="${Yv(v)}" r="${i===11?5:3}" fill="${i===11?'#F0AB00':'#1B90FF'}"><title>${M[i]}: ${fv(v)}</title></circle>`).join('')}`;
  const ln=$('.ln',svg);if(ln){const len=ln.getTotalLength();ln.style.setProperty('--len',len);const key=S.y+S.ms+S.r+S.c;if(key===last)ln.style.animation='none';last=key;}};
 new ResizeObserver(drawLine).observe(svg);
 const render=()=>{
  $$('button',yE).forEach(b=>b.classList.toggle('on',+b.dataset.y===S.y));$$('button',mE).forEach(b=>b.classList.toggle('on',b.dataset.m===S.ms));
  crumb.innerHTML=!S.r?'<b>All regions</b>':`<button data-l="0">All regions</button>›${S.c?`<button data-l="1">${S.r}</button>›<b>${S.c}</b>`:`<b>${S.r}</b>`}`;
  const cur=sum(x=>base(x,S.y)),pri=sum(x=>base(x,S.y-1)),gr=(cur.rev/pri.rev-1)*100,att=cur.rev/(pri.rev*1.07)*100;
  tween($('#pk0'),cur.rev,fmtR);tween($('#pk1'),cur.m,fmtP);tween($('#pk2'),gr,v=>(v>=0?'+':'')+v.toFixed(1)+'%');tween($('#pk3'),att,v=>v.toFixed(0)+'%');
  $('#pe0').innerHTML=`<span class="${gr>=0?'up':'dn'}">${gr>=0?'▲':'▼'} vs ${fmtR(pri.rev)}</span>`;const md=cur.m-pri.m;$('#pe1').innerHTML=`<span class="${md>=0?'up':'dn'}">${md>=0?'▲':'▼'} ${Math.abs(md).toFixed(1)}pt</span>`;
  $('#pe2').innerHTML=`<span class="${gr>=0?'up':'dn'}">${S.y} vs ${S.y-1}</span>`;$('#pe3').innerHTML=`<span class="${att>=100?'up':'dn'}">Target: prior year +7%</span>`;
  const dim=!S.r?'r':!S.c?'c':'ch',mem=dim==='r'?CUBE.regions:dim==='c'?CUBE.cats:CUBE.chans,nm={r:'region',c:'category',ch:'channel'}[dim];
  $('#pg-bt').textContent=(S.ms==='rev'?'Revenue':'Margin %')+' by '+nm;
  const rows=mem.map(k=>{const o=sum(x=>base(x,S.y)&&x[dim]===k),p=sum(x=>base(x,S.y-1)&&x[dim]===k);return{k,v:val(o),g:(o.rev/p.rev-1)*100};}).sort((a,b)=>b.v-a.v);
  const mx=Math.max(...rows.map(r=>r.v));
  bars.innerHTML=rows.map(r=>`<button class="pg-row${dim==='ch'?' leaf':''}" data-k="${r.k}" aria-label="${r.k}: ${fv(r.v)}"><span>${r.k}</span><span class="tr"><span class="fl" style="display:block" data-w="${(r.v/mx*100).toFixed(1)}"></span></span><b>${fv(r.v)}</b></button>`).join('');
  requestAnimationFrame(()=>$$('.fl',bars).forEach(f=>f.style.width=f.dataset.w+'%'));
  $('.pg-help',pg).textContent=dim==='ch'?'Lowest level reached. Use the breadcrumb to go back up.':'Click a bar to drill down';
  const t=rows[0],w=rows[rows.length-1];
  $('#pg-insight').innerHTML=`<b>${t.k}</b> leads ${S.r?`within ${S.c?S.c+' in ':''}${S.r}`:'all regions'} at ${fv(t.v)}, ${t.g>=0?'up':'down'} ${Math.abs(t.g).toFixed(1)}% on ${S.y-1}. ${w.k} is lowest at ${fv(w.v)}.`;
  drawLine();};
 render();
}

/* BW query builder */
const qb=$('#qb');
if(qb){
 const D={Region:'r',Category:'c',Channel:'ch',Year:'y',Quarter:'q'},K={'Revenue':['rev','R m'],'Gross profit':['gp','R m'],'Margin %':['m','%'],'Quantity':['qty','k units']};
 const S={rows:['Region'],cols:['Year'],kfs:['Revenue']};
 const dE=$('#qb-dims'),kE=$('#qb-kfs');dE.innerHTML=Object.keys(D).map(n=>`<span class="qf" data-f="${n}">${n}</span>`).join('');kE.innerHTML=Object.keys(K).map(n=>`<span class="qf kf" data-f="${n}">${n}</span>`).join('');
 const P=[['Revenue by region and year',{rows:['Region'],cols:['Year'],kfs:['Revenue']}],['Margin by category',{rows:['Category'],cols:[],kfs:['Revenue','Margin %']}],['Online vs store by quarter',{rows:['Quarter'],cols:['Channel'],kfs:['Revenue']}]];
 $('#qb-presets').innerHTML=P.map((p,i)=>`<button data-p="${i}">${p[0]}</button>`).join('');
 $('#qb-presets').addEventListener('click',e=>{const b=e.target.closest('button');if(b){Object.assign(S,JSON.parse(JSON.stringify(P[b.dataset.p][1])));run();}});
 const isK=n=>n in K;
 const add=(n,z)=>{['rows','cols','kfs'].forEach(k=>S[k]=S[k].filter(x=>x!==n));if(isK(n))z='kfs';else if(z==='kfs'||!z)z=S.rows.length>S.cols.length&&S.cols.length<1?'cols':'rows';S[z].push(n);if(S.cols.length>2)S.cols.shift();if(S.rows.length>3)S.rows.shift();run();};
 const zones=$$('.qb-zone',qb);
 zones.forEach(z=>$('.qb-drop',z).addEventListener('click',e=>{const f=e.target.closest('.qf');if(!f)return;const k=z.dataset.zone;S[k]=S[k].filter(x=>x!==f.dataset.f);run();}));
 let dr=null;
 $$('.qb-side .qf',qb).forEach(f=>{
  f.addEventListener('pointerdown',e=>{if(e.button)return;dr={f,x:e.clientX,y:e.clientY,g:null,z:null};f.setPointerCapture(e.pointerId);});
  f.addEventListener('pointermove',e=>{if(!dr||dr.f!==f)return;if(!dr.g&&Math.hypot(e.clientX-dr.x,e.clientY-dr.y)>6){dr.g=f.cloneNode(true);dr.g.classList.add('ghost');document.body.append(dr.g);}
   if(dr.g){dr.g.style.left=(e.clientX-20)+'px';dr.g.style.top=(e.clientY-18)+'px';const el=document.elementFromPoint(e.clientX,e.clientY),z=el&&el.closest('.qb-zone');zones.forEach(x=>x.classList.toggle('over',x===z));dr.z=z;}});
  const up=()=>{if(!dr||dr.f!==f)return;if(dr.g){dr.g.remove();zones.forEach(x=>x.classList.remove('over'));if(dr.z)add(f.dataset.f,dr.z.dataset.zone);}else add(f.dataset.f);dr=null;};
  f.addEventListener('pointerup',up);f.addEventListener('pointercancel',()=>{if(dr&&dr.g)dr.g.remove();zones.forEach(x=>x.classList.remove('over'));dr=null;});
  f.tabIndex=0;f.setAttribute('role','button');f.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();add(f.dataset.f);}});});
 const fmtK=(k,v)=>k==='Margin %'?v.toFixed(1):k==='Quantity'?(v/1000).toFixed(1):v.toFixed(1);
 const run=()=>{
  zones.forEach(z=>{$('.qb-drop',z).innerHTML=S[z.dataset.zone].map(n=>`<span class="qf${isK(n)?' kf':''}" data-f="${n}" title="Remove">${n}</span>`).join('');});
  const used=[...S.rows,...S.cols,...S.kfs];$$('.qb-side .qf',qb).forEach(f=>f.classList.toggle('used',used.includes(f.dataset.f)));
  const tbl=$('#qb-table'),ch=$('#qb-chart');
  if(!S.kfs.length){tbl.innerHTML='<div class="qb-empty">Add at least one key figure to run the query.</div>';ch.innerHTML='';$('#qb-status').textContent='';return;}
  const t0=performance.now(),key=(x,ds)=>ds.map(d=>x[D[d]]).join(' · '),agg=new Map(),rk=new Set(),ck=new Set();
  for(const x of CUBE.f){if(x.y<2024)continue;const r=key(x,S.rows)||'Overall result',c=key(x,S.cols)||'';rk.add(r);ck.add(c);for(const kk of [r+'|'+c,r+'|*','*|'+c,'*|*']){let a=agg.get(kk);if(!a){a={rev:0,gp:0,qty:0};agg.set(kk,a);}a.rev+=x.rev;a.gp+=x.gp;a.qty+=x.qty;}}
  const get=(r,c,k)=>{const a=agg.get(r+'|'+c);if(!a)return null;const f=K[k][0];return f==='m'?a.gp/a.rev*100:a[f];};
  const ord=a=>[...a].sort((x,y)=>String(x).localeCompare(String(y),undefined,{numeric:true}));
  const RK=S.rows.length?(S.rows.length===1&&['Region','Category'].includes(S.rows[0])?[...rk].sort((a,b)=>get(b,'*',S.kfs[0])-get(a,'*',S.kfs[0])):ord(rk)):['Overall result'],CK=ord(ck);
  const ms=(performance.now()-t0).toFixed(1);
  const head=`<tr><th class="d">${S.rows.join(' / ')||'&nbsp;'}</th>${CK.map(c=>S.kfs.map(k=>`<th>${c?c+'<br>':''}${k} <span style="opacity:.6">(${K[k][1]})</span></th>`).join('')).join('')}${S.cols.length?S.kfs.map(k=>`<th>Total<br>${k}</th>`).join(''):''}</tr>`;
  const row=(r,lab,cls)=>`<tr class="${cls||''}"${cls?'':` style="animation-delay:${Math.min(20,RK.indexOf(r))*25}ms"`}><td class="d">${esc2(lab)}</td>${CK.map(c=>S.kfs.map(k=>{const v=get(r,c,k);return`<td>${v==null?'–':fmtK(k,v)}</td>`;}).join('')).join('')}${S.cols.length?S.kfs.map(k=>`<td>${fmtK(k,get(r,'*',k))}</td>`).join(''):''}</tr>`;
  tbl.innerHTML=`<table><thead>${head}</thead><tbody>${RK.map(r=>row(r,r)).join('')}${S.rows.length?row('*','Overall result','tot').replace(/\|\*/g,''):''}</tbody></table>`;
  if(S.rows.length){const fixTot=$('tr.tot',tbl);if(fixTot){fixTot.innerHTML=`<td class="d">Overall result</td>`+CK.map(c=>S.kfs.map(k=>{const a=agg.get('*|'+c),f=K[k][0];const v=f==='m'?a.gp/a.rev*100:a[f];return`<td>${fmtK(k,v)}</td>`;}).join('')).join('')+(S.cols.length?S.kfs.map(k=>{const a=agg.get('*|*'),f=K[k][0];return`<td>${fmtK(k,f==='m'?a.gp/a.rev*100:a[f])}</td>`;}).join(''):'');}}
  const k0=S.kfs[0],top=RK.slice(0,8).map(r=>({r,v:get(r,'*',k0)})),mx=Math.max(...top.map(t=>t.v));
  ch.innerHTML=`<div class="pg-ct">${k0} by ${S.rows[0]||'result'}</div>`+top.map(t=>`<div class="pg-row"><span>${esc2(t.r)}</span><span class="tr"><span class="fl" style="display:block" data-w="${(t.v/mx*100).toFixed(1)}"></span></span><b>${fmtK(k0,t.v)}</b></div>`).join('');
  requestAnimationFrame(()=>$$('.fl',ch).forEach(f=>f.style.width=f.dataset.w+'%'));
  $('#qb-status').textContent=`✓ Query executed in ${ms} ms · ${CUBE.f.filter(x=>x.y>=2024).length.toLocaleString('en-ZA')} records read · ${(RK.length*CK.length*S.kfs.length).toLocaleString('en-ZA')} cells`;
 };
 run();
}

/* ===== page-wide polish ===== */
/* page transition curtain */
const pt=document.createElement('div');pt.className='pt';pt.setAttribute('aria-hidden','true');pt.innerHTML=LOGO.replace('width="34" height="34"','width="64" height="64"');document.body.append(pt);
const reveal=()=>{pt.classList.remove('cover','enter');requestAnimationFrame(()=>pt.classList.add('gone'));};
reduce?pt.classList.add('gone'):(document.readyState==='complete'?setTimeout(reveal,80):addEventListener('load',()=>setTimeout(reveal,80)));
setTimeout(reveal,1500);
addEventListener('pageshow',e=>{if(e.persisted){pt.classList.remove('cover');pt.classList.add('gone');}});
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||reduce||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.target==='_blank')return;
 const u=new URL(a.href,location.href);if(u.origin!==location.origin||!/\.html$|\/$/.test(u.pathname)||(u.pathname===location.pathname&&u.hash))return;
 e.preventDefault();pt.classList.remove('gone');pt.classList.add('enter');requestAnimationFrame(()=>requestAnimationFrame(()=>{pt.classList.remove('enter');pt.classList.add('cover');}));setTimeout(()=>location.href=a.href,460);});

/* smooth scrolling (desktop only; touch keeps native scrolling) */
if(!reduce&&matchMedia('(pointer:fine)').matches){const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/lenis@1.3.27/dist/lenis.min.js';sc.onload=()=>{if(!window.Lenis)return;document.documentElement.style.scrollBehavior='auto';const L=new Lenis({lerp:.1,anchors:{offset:-90}});window.TDC_LENIS=L;const raf=t=>{L.raf(t);requestAnimationFrame(raf);};requestAnimationFrame(raf);};document.head.append(sc);}

/* custom cursor */
if(matchMedia('(pointer:fine)').matches&&!reduce){
 const d=document.createElement('div'),r=document.createElement('div');d.className='cur';r.className='cur-r';document.body.append(d,r);document.body.classList.add('has-cur');
 let x=-100,y=-100,rx=-100,ry=-100;addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;d.style.transform=`translate(${x}px,${y}px)`;},{passive:true});
 const lab=el=>el.closest('[data-globe]')?'SPIN':el.closest('.qb-side .qf')?'DRAG':el.closest('.acc-p:not(.on)')?'OPEN':el.closest('.pg-row:not(.leaf)')&&el.closest('#pg')?'DRILL':el.closest('.compare')?'DRAG':'';
 document.addEventListener('pointerover',e=>{const t=lab(e.target);r.textContent=t;r.classList.toggle('big',!!t);r.classList.toggle('hov',!t&&!!e.target.closest('a,button,[role=button],summary,input,.xv-layer'));});
 document.addEventListener('pointerleave',()=>{x=y=-100;});
 const loop=()=>{rx+=(x-rx)*.18;ry+=(y-ry)*.18;r.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(loop);};loop();}

/* scramble section tags as they appear */
if(!reduce){const CH='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·';const so=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;so.unobserve(en.target);const el=en.target,fin=el.textContent;let f=0;el.classList.add('scr');const st=()=>{f++;el.textContent=[...fin].map((c,i)=>c===' '||i<f/2?c:CH[Math.random()*CH.length|0]).join('');if(f/2<fin.length)requestAnimationFrame(st);else el.textContent=fin;};st();}),{threshold:.6});
 $$('.tag').forEach(t=>{if(!t.children.length)so.observe(t);});}
})();
