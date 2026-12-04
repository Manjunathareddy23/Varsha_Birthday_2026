const PHOTOS=["photos/01.jpg", "photos/02.jpg", "photos/03.jpg", "photos/04.jpg", "photos/05.jpg", "photos/06.jpg", "photos/07.jpg", "photos/08.jpg", "photos/09.jpg", "photos/10.jpg", "photos/11.jpg", "photos/12.jpg", "photos/13.jpg"];
/* ========== EDIT ME: captions, dates, music ========== */
const MUSIC_FILE = "";   // optional: put "song.mp3" (same folder) to use your own song
const TIMELINE = [        // [photo number, date or chapter label, caption]
  [4,  "Chapter 1 · Where it began",   "My partner in crime since day one."],
  [2,  "Chapter 2 · Safe place",       "You have always been my safest place."],
  [1,  "Chapter 3 · Up in the hills",  "Wherever you stand, it feels like home."],
  [9,  "Chapter 4 · Forever a kid",    "One smile from you can fix my worst day."],
  [3,  "Chapter 5 · Tradition & grace","The person who understands me without words."],
  [11, "Chapter 6 · Wings",            "You gave me courage. These wings suit you."]
];
const GALLERY = [         // [photo number, caption]
  [13,"Golden evening ✨"],[5,"Pretty in pink 🌸"],[7,"Purple bloom 💜"],[10,"Boss mode 😎"],[3,"Pure elegance 👑"],
  [9,"Pandhi & friends 🧸"],[6,"My angel 🪽"],[8,"Sunshine girl 🌼"],[12,"Royal vibes 🏛️"],[11,"Butterfly 🦋"],
  [4,"Timeless 💙"],[2,"Calm & lovely 🍃"],[1,"Hills & mist ⛰️"]
];
const REASONS = [
  ["🤝","You always support me.","Even when my ideas are wild, you stand right behind me."],
  ["😄","Your smile is contagious.","One grin from you and my bad mood quietly resigns."],
  ["🛡️","You fight for me.","Nobody troubles your little brother. Except you."],
  ["🧭","You guide me.","You walked the road first, so I would stumble less."],
  ["🫶","You care even when you pretend not to.","I see it, Pandhi. You're not that good an actress."],
  ["🏡","You never leave me alone.","Good days, bad days, boring days. You stay."],
  ["👯","You are my best friend.","Keeper of secrets, partner in every plan."],
  ["🌟","You inspire me.","Watching you makes me want to be better."],
  ["🌈","You make every day better.","Even our silly fights are a highlight."],
  ["💎","You are irreplaceable.","In every universe, I'd pick you as my sister."]
];
/* ===================================================== */

const $ = (s, c=document) => c.querySelector(s), $$ = (s, c=document) => [...c.querySelectorAll(s)];
const mobile = innerWidth < 760, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const rand = (a,b) => a + Math.random()*(b-a);
const src = n => PHOTOS[n-1];

/* build content */
$$("[data-photo]").forEach(i => i.src = src(+i.dataset.photo));
$("#stories").innerHTML = TIMELINE.map(([n,d,c]) => `<div class="story"><div class="card tilt"><div class="who"><i>🐷</i><div>pandhi.varsha<small>${d}</small></div></div><div class="pic"><img src="${src(n)}" loading="lazy" decoding="async" alt="${c}" style="object-position:50% 45%"></div><blockquote>“${c}”</blockquote><button class="like">❤️ Love this memory</button></div></div>`).join("");
$("#cards").innerHTML = REASONS.map(([e,t,b],i) => `<div class="flip" tabindex="0" role="button" aria-label="${t}"><div class="tl"><div class="in"><div class="face front"><b>${String(i+1).padStart(2,"0")}</b><span class="ico">${e}</span><h4>${t}</h4></div><div class="face back"><span class="ico">💗</span><h4>${t}</h4><small>${b}</small></div></div></div></div>`).join("");
$("#masonry").innerHTML = GALLERY.map(([n,c],i) => `<button class="tile" data-i="${i}"><img src="${src(n)}" loading="lazy" decoding="async" alt="${c}"><span>${c}</span></button>`).join("");
$(".marquee div").textContent = "Happy Birthday Varsha ❤️  ✦  My Pandhi 🐷  ✦  Best Sister Ever ✨  ✦  ".repeat(8);
$$("#dots").forEach(nav => nav.innerHTML = $$("main section").map(s => `<a href="#${s.id}" title="${s.dataset.name}" aria-label="${s.dataset.name}"></a>`).join(""));
$("#piggies").innerHTML = Array.from({length: mobile?10:22}, () => `<span style="left:${rand(0,95)}%;font-size:${rand(18,44)}px;animation-duration:${rand(9,20)}s;animation-delay:-${rand(0,20)}s;opacity:.55">${["🐷","🐽","💗","🐷","🎀"][rand(0,5)|0]}</span>`).join("");

/* ---------- audio: original music-box tune made with Web Audio ---------- */
let ac, master, musicOn=false, timer, step=0, userAudio;
function audio(){ if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)(); master=ac.createGain(); master.gain.value=.9; master.connect(ac.destination);
  const d=ac.createDelay(), f=ac.createGain(); d.delayTime.value=.36; f.gain.value=.32; master.connect(d); d.connect(f); f.connect(d); f.connect(ac.destination);} if(ac.state==="suspended")ac.resume(); return ac; }
function tone(midi, when, len, vol, type="sine"){ const o=ac.createOscillator(), g=ac.createGain(); o.type=type; o.frequency.value=440*2**((midi-69)/12);
  g.gain.setValueAtTime(0,when); g.gain.linearRampToValueAtTime(vol,when+.02); g.gain.exponentialRampToValueAtTime(.0001,when+len); o.connect(g); g.connect(master); o.start(when); o.stop(when+len+.05); }
const CHORDS=[[48,64,67,72],[43,62,67,71],[45,64,69,72],[41,65,69,72],[48,64,67,76],[40,64,67,71],[41,65,69,74],[43,62,67,74]];
const MELODY=[76,0,79,84,83,0,79,0,81,0,84,76,77,0,81,0,79,0,76,72,71,0,76,79,81,77,0,86,83,0,79,0];
function tick(){ const t=ac.currentTime+.05, c=CHORDS[(step>>2)%8], k=step%4;
  if(k===0){tone(c[0],t,2.4,.12,"triangle"); c.slice(1).forEach(n=>tone(n-12,t,2.3,.025));}
  tone(c[1+[0,1,2,1][k]],t,1,.045); const m=MELODY[step%32]; if(m){tone(m,t,1.7,.09); tone(m+12,t,.6,.018);} step++; }
function setMusic(on){ musicOn=on; $("#music").classList.toggle("on",on); $("#music").setAttribute("aria-pressed",on); $("#music em").textContent=on?"Pause music":"Play music";
  if(MUSIC_FILE){ userAudio ||= Object.assign(new Audio(MUSIC_FILE),{loop:true,volume:.6}); on?userAudio.play().catch(()=>{}):userAudio.pause(); return; }
  clearInterval(timer); if(on){audio(); tick(); timer=setInterval(tick,520);} }
$("#music").onclick = () => setMusic(!musicOn);
function celebrateSound(){ audio(); const t=ac.currentTime;
  [72,76,79,84,88,91,96].forEach((n,i)=>tone(n,t+i*.08,.9,.14,"triangle"));
  [[67,0],[67,.25],[69,.4],[67,.8],[72,1.2],[71,1.6],[67,2.4],[67,2.65],[69,2.8],[67,3.2],[74,3.6],[72,4]].forEach(([n,d])=>tone(n+12,t+.8+d,.7,.13));
  const len=ac.sampleRate*1.4, buf=ac.createBuffer(1,len,ac.sampleRate), data=buf.getChannelData(0);
  for(let i=0;i<len;i++) data[i]=(Math.random()*2-1)*Math.pow(1-i/len,3)*(Math.random()<.08?1:.08);
  const s=ac.createBufferSource(), g=ac.createGain(); g.gain.value=.3; s.buffer=buf; s.connect(g); g.connect(master); s.start(t); }

/* ---------- confetti / hearts / sparkles canvas ---------- */
const fx=$("#fx"), fc=fx.getContext("2d"); let bits=[], running=false;
function size(){ const d=Math.min(devicePixelRatio,2); fx.width=innerWidth*d; fx.height=innerHeight*d; fc.setTransform(d,0,0,d,0,0); } size(); addEventListener("resize",size);
const COLORS=["#c9b6ff","#ffc2dc","#e8b4a0","#9b6bff","#ffffff","#ff6fae","#ffd36e"];
function burst(x,y,n=140,kinds=["rect","rect","❤️","⭐","✨","💖"]){ if(calm)n=n/4; if(mobile)n*=.65;
  for(let i=0;i<n;i++){const a=rand(0,6.283), v=rand(3,15); bits.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-6,r:rand(0,6),vr:rand(-.25,.25),s:rand(7,22),k:kinds[rand(0,kinds.length)|0],c:COLORS[rand(0,COLORS.length)|0],life:rand(90,190)});}
  if(!running){running=true; requestAnimationFrame(draw);} }
function draw(){ fc.clearRect(0,0,innerWidth,innerHeight); bits=bits.filter(p=>p.life>0&&p.y<innerHeight+40);
  for(const p of bits){p.vx*=.97; p.vy=p.vy*.97+.28; p.x+=p.vx; p.y+=p.vy; p.r+=p.vr; p.life--; fc.save(); fc.globalAlpha=Math.min(1,p.life/40); fc.translate(p.x,p.y); fc.rotate(p.r);
    if(p.k==="rect"){fc.fillStyle=p.c; fc.fillRect(-p.s/2,-p.s/4,p.s*Math.abs(Math.cos(p.r*2))+2,p.s/2);} else {fc.font=p.s+"px sans-serif"; fc.textAlign="center"; fc.fillText(p.k,0,0);} fc.restore();}
  if(bits.length) requestAnimationFrame(draw); else {running=false; fc.clearRect(0,0,innerWidth,innerHeight);} }
function heart(x,y,e="💗"){ const h=document.createElement("span"); h.className="float-heart"; h.textContent=e; h.style.cssText=`left:${x}px;top:${y}px;font-size:${rand(14,30)}px;--dx:${rand(-60,60)}px;--r:${rand(-40,40)}deg`; document.body.append(h); setTimeout(()=>h.remove(),1900); }

/* ---------- Three.js: floating stars, hearts, sparkles ---------- */
const pointer={x:0,y:0};
try{
  const R=new THREE.WebGLRenderer({canvas:$("#sky"),alpha:true,antialias:false}); R.setPixelRatio(Math.min(devicePixelRatio,1.6));
  const scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(60,1,.1,200); cam.position.z=30;
  const sprite=paint=>{const c=document.createElement("canvas"); c.width=c.height=64; paint(c.getContext("2d")); return new THREE.CanvasTexture(c);};
  const dot=sprite(g=>{const r=g.createRadialGradient(32,32,0,32,32,32); r.addColorStop(0,"#fff"); r.addColorStop(.25,"#ffffffaa"); r.addColorStop(1,"#fff0"); g.fillStyle=r; g.fillRect(0,0,64,64);});
  const love=sprite(g=>{g.shadowColor="#fff"; g.shadowBlur=10; g.fillStyle="#fff"; g.beginPath(); g.moveTo(32,52); g.bezierCurveTo(4,34,10,10,32,22); g.bezierCurveTo(54,10,60,34,32,52); g.fill();});
  const layer=(n,tex,sz,color,op)=>{const a=new Float32Array(n*3); for(let i=0;i<n;i++){a[i*3]=rand(-45,45); a[i*3+1]=rand(-35,35); a[i*3+2]=rand(-30,15);}
    const g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.BufferAttribute(a,3));
    const p=new THREE.Points(g,new THREE.PointsMaterial({map:tex,size:sz,color,transparent:true,opacity:op,depthWrite:false,blending:THREE.AdditiveBlending})); scene.add(p); return p;};
  const k=mobile?.45:1;
  const L=[layer(700*k|0,dot,.45,0xffffff,.8),layer(160*k|0,dot,1.5,0xc9b6ff,.6),layer(45*k|0,love,1.4,0xff8fc2,.75),layer(25*k|0,love,1,0xe8b4a0,.65)];
  const fit=()=>{R.setSize(innerWidth,innerHeight,false); cam.aspect=innerWidth/innerHeight; cam.updateProjectionMatrix();}; fit(); addEventListener("resize",fit);
  let last=0;
  (function loop(ms=0){requestAnimationFrame(loop); const dt=Math.min((ms-last)/16.7,3)||1; last=ms; if(calm&&ms>100)return;
    L.forEach((p,i)=>{const a=p.geometry.attributes.position.array; for(let j=1;j<a.length;j+=3){a[j]+=(.008+i*.007)*dt; if(a[j]>35)a[j]=-35;} p.geometry.attributes.position.needsUpdate=true; p.rotation.y=Math.sin(ms/9000+i)*.12; p.material.opacity=(i===0?.65+Math.sin(ms/700)*.2:p.material.opacity);});
    cam.position.x+=(pointer.x*4-cam.position.x)*.04; cam.position.y+=(-pointer.y*3-scrollY*.0004%4-cam.position.y)*.04; cam.lookAt(0,0,0); R.render(scene,cam);})();
}catch(e){console.warn("WebGL unavailable",e);}

/* final-screen slow stars */
const st=$("#stars"), sc=st.getContext("2d"); let S=[], finalVisible=false;
function sizeStars(){st.width=st.offsetWidth; st.height=st.offsetHeight; S=Array.from({length:mobile?130:300},()=>({x:rand(0,st.width),y:rand(0,st.height),r:rand(.3,1.8),p:rand(0,6)}));}
function stars(t){ if(finalVisible){sc.clearRect(0,0,st.width,st.height); for(const s of S){s.x+=s.r*.07; if(s.x>st.width)s.x=0; sc.globalAlpha=.45+.55*Math.abs(Math.sin(t/900+s.p)); sc.fillStyle="#fff"; sc.beginPath(); sc.arc(s.x,s.y,s.r,0,7); sc.fill();}} requestAnimationFrame(stars); }
sizeStars(); addEventListener("resize",sizeStars); requestAnimationFrame(stars);
setInterval(()=>{ if(finalVisible&&!document.hidden&&!calm) heart(rand(20,innerWidth-40),innerHeight-40,["💗","❤️","💜","🐷","💖"][rand(0,5)|0]); },420);
new IntersectionObserver(([e])=>finalVisible=e.isIntersecting,{threshold:.35}).observe($("#final"));

/* ---------- GSAP: split text + scroll animations ---------- */
gsap.registerPlugin(ScrollTrigger);
$$("[data-split]").forEach(el=>el.innerHTML=el.textContent.split(" ").map(w=>`<span class="w"><span>${w}</span></span>`).join(" "));
$$(".head h2").forEach(h=>gsap.from($$(".w>span",h),{yPercent:115,rotate:6,duration:1,stagger:.08,ease:"power4.out",scrollTrigger:{trigger:h,start:"top 88%"}}));
$$(".head .eyebrow").forEach(e=>gsap.from(e,{opacity:0,letterSpacing:"1em",duration:1.2,scrollTrigger:{trigger:e,start:"top 92%"}}));
gsap.to(".hero-inner",{yPercent:18,opacity:.15,ease:"none",scrollTrigger:{trigger:"#hero",start:"top top",end:"bottom top",scrub:true}});
gsap.to(".aurora",{yPercent:30,ease:"none",scrollTrigger:{trigger:"#hero",start:"top top",end:"bottom top",scrub:true}});
gsap.fromTo(".line i",{scaleY:0},{scaleY:1,ease:"none",scrollTrigger:{trigger:".line-wrap",start:"top 70%",end:"bottom 70%",scrub:true}});
$$(".story").forEach((s,i)=>{
  const tl=gsap.timeline({scrollTrigger:{trigger:s,start:"top 82%",onEnter:()=>{const r=$(".pic",s).getBoundingClientRect(); for(let k=0;k<12;k++)setTimeout(()=>heart(r.left+rand(0,r.width-20),Math.min(r.top+r.height*.6,innerHeight-60)),k*110);}}});
  tl.from($(".card",s),{x:mobile?40:(i%2?110:-110),opacity:0,rotate:i%2?7:-7,duration:1.1,ease:"power3.out"})
    .from($(".pic",s),{clipPath:"inset(100% 0 0 0)",duration:1,ease:"power4.inOut"},"-=.9")
    .from($("blockquote",s),{y:24,opacity:0,duration:.7},"-=.3");
  gsap.fromTo($(".pic img",s),{objectPosition:"50% 30%"},{objectPosition:"50% 60%",ease:"none",scrollTrigger:{trigger:s,scrub:true}});
});
gsap.from(".flip",{y:90,opacity:0,rotateX:-50,duration:.9,stagger:.08,ease:"back.out(1.5)",scrollTrigger:{trigger:"#cards",start:"top 82%"}});
gsap.from(".tile",{y:70,opacity:0,scale:.9,duration:.8,stagger:.07,ease:"power3.out",scrollTrigger:{trigger:"#masonry",start:"top 85%"}});
$$(".letter .s").forEach(s=>gsap.fromTo(s,{opacity:.06,y:22,filter:"blur(8px)"},{opacity:1,y:0,filter:"blur(0px)",ease:"none",scrollTrigger:{trigger:s,start:"top 94%",end:"top 68%",scrub:.6}}));
gsap.from(".cert",{scale:.7,rotate:-4,opacity:0,duration:1.1,ease:"elastic.out(1,.7)",scrollTrigger:{trigger:".cert",start:"top 80%",once:true,onEnter:()=>{
  burst(innerWidth/2,innerHeight*.45,130,["rect","rect","🐷","💗"]);
  const o={v:0}; gsap.to(o,{v:1000,duration:2.2,ease:"power2.out",onUpdate:()=>$("#plevel").textContent=Math.round(o.v)});
  gsap.from(".score:not(:nth-child(3)) .meter i",{scaleX:0,duration:2,stagger:.2});
  gsap.from(".stamp",{scale:4,opacity:0,delay:1.4,duration:.5,ease:"power4.in"});
}}});
gsap.timeline({scrollTrigger:{trigger:"#final",start:"top 40%"}})
  .from(".f1",{opacity:0,y:30,filter:"blur(14px)",duration:2})
  .from(".f2",{opacity:0,scale:.55,filter:"blur(20px)",duration:2},"+=.5")
  .from(".f3",{opacity:0,y:40,duration:1.4},"+=.3")
  .from(".finalheart,#replay",{opacity:0,duration:1});
gsap.to("#progress",{scaleX:1,ease:"none",scrollTrigger:{start:0,end:"max",scrub:.2}});
$$("main section").forEach((s,i)=>ScrollTrigger.create({trigger:s,start:"top 50%",end:"bottom 50%",onToggle:t=>$$("#dots a")[i].classList.toggle("on",t.isActive)}));

/* ---------- mouse interactions ---------- */
addEventListener("pointermove",e=>{pointer.x=e.clientX/innerWidth-.5; pointer.y=e.clientY/innerHeight-.5; if(e.pointerType==="mouse") $("#cursor").style.transform=`translate(${e.clientX}px,${e.clientY}px)`;});
if(matchMedia("(hover:hover)").matches&&!calm){
  $$(".tilt, .flip .tl").forEach(el=>{ const amt=el.classList.contains("cert")?5:14;
    el.addEventListener("pointermove",e=>{const r=el.getBoundingClientRect(); el.style.transform=`perspective(900px) rotateY(${((e.clientX-r.left)/r.width-.5)*amt}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*amt}deg)`;});
    el.addEventListener("pointerleave",()=>el.style.transform="");});
  $$(".magnetic").forEach(b=>{b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect(); gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.25,y:(e.clientY-r.top-r.height/2)*.4,duration:.3});}); b.addEventListener("pointerleave",()=>gsap.to(b,{x:0,y:0,duration:.6,ease:"elastic.out(1,.4)"}));});
}
$$(".flip").forEach(f=>{ f.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse")f.classList.add("on")}); f.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse")f.classList.remove("on")});
  f.addEventListener("click",e=>{if(e.pointerType!=="mouse")f.classList.toggle("on")}); f.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault(); f.classList.toggle("on")}}); });
$$(".like").forEach(b=>b.onclick=()=>{const r=b.getBoundingClientRect(); for(let i=0;i<9;i++)setTimeout(()=>heart(r.left+rand(0,120),r.top),i*60); b.textContent="💖 Loved forever";});
let lastHeart=0;
$("#gallery").addEventListener("pointermove",e=>{const n=performance.now(); if(n-lastHeart>170){lastHeart=n; heart(e.clientX,e.clientY);}});
setInterval(()=>{const r=$("#gallery").getBoundingClientRect(); if(r.top<innerHeight*.5&&r.bottom>innerHeight*.5&&!document.hidden&&!calm) heart(rand(0,innerWidth-30),innerHeight-30);},900);

/* funny zone */
const OINK=["Oink! 🐽","Drama loading… 😂","Feed me first 🍕","Cutest Pandhi 🎀","Who ate my snacks?! 😤"]; let o=0;
$("#bigpig").onclick=e=>{audio(); tone(50,ac.currentTime,.18,.2,"sawtooth"); tone(45,ac.currentTime+.14,.22,.2,"sawtooth"); $(".hint").textContent=OINK[o++%OINK.length]; const r=e.currentTarget.getBoundingClientRect(); burst(r.left+r.width/2,r.top+r.height/2,40,["🐷","🐽","💗"]);};
$("#party").onclick=()=>{celebrateSound(); burst(innerWidth*.2,innerHeight*.65); burst(innerWidth*.8,innerHeight*.65);};

/* lightbox */
const lb=$("#lightbox"), li=$("img",lb); let cur=0, opener;
function show(i){cur=(i+GALLERY.length)%GALLERY.length; const [n,c]=GALLERY[cur]; li.src=src(n); li.alt=c; $("figcaption",lb).textContent=c; gsap.fromTo(li,{scale:.82,opacity:0,rotateY:14},{scale:1,opacity:1,rotateY:0,duration:.55,ease:"power3.out"});}
function openLB(i){opener=document.activeElement; show(i); lb.classList.add("open"); document.body.classList.add("locked"); setTimeout(()=>$(".x",lb).focus(),420);}
function closeLB(){lb.classList.remove("open"); document.body.classList.remove("locked"); opener&&opener.focus({preventScroll:true});}
$$(".tile").forEach(t=>t.onclick=()=>openLB(+t.dataset.i));
$$(".story .pic").forEach((p,i)=>p.onclick=()=>openLB(GALLERY.findIndex(g=>g[0]===TIMELINE[i][0])));
$(".x",lb).onclick=closeLB; $(".prev",lb).onclick=()=>show(cur-1); $(".next",lb).onclick=()=>show(cur+1);
lb.onclick=e=>{if(e.target===lb)closeLB()};
addEventListener("keydown",e=>{if(!lb.classList.contains("open"))return; if(e.key==="Escape")closeLB(); if(e.key==="ArrowLeft")show(cur-1); if(e.key==="ArrowRight")show(cur+1);});
let tx=0; lb.addEventListener("touchstart",e=>tx=e.touches[0].clientX,{passive:true}); lb.addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-tx; if(Math.abs(d)>50)show(cur+(d<0?1:-1));});

/* memory film */
const FILM=[[4,"Once upon a time, there was a girl named Varsha…"],[3,"Who wore grace like it was made for her"],[5,"Soft, kind and quietly strong"],[2,"My safest place"],[7,"Blooming in every season"],[1,"Standing taller than the hills"],[8,"Bringing sunshine everywhere"],[9,"Still a kid at heart 🧸"],[12,"Royalty, honestly"],[10,"Cool without even trying"],[6,"My guardian angel"],[11,"Fly high, always"],[13,"Happy Birthday, Pandhi ❤️"]];
const screen=$("#screen"), DUR=5200; let fi=-1, el=0, playing=true, inView=false, prevT=0;
const slides=FILM.map(([n,c])=>{const d=document.createElement("div"); d.className="slide"; d.innerHTML=`<img class="bg" src="${src(n)}" alt=""><img class="fg" src="${src(n)}" alt="${c}">`; screen.prepend(d); return d;});
function go(i){slides[fi]?.classList.remove("on"); fi=i%FILM.length; const s=slides[fi], f=$(".fg",s); f.style.animation="none"; f.offsetWidth; f.style.animation=""; s.classList.add("on"); $("#filmcap").textContent=FILM[fi][1]; gsap.fromTo("#filmcap",{opacity:0,y:20,filter:"blur(8px)"},{opacity:1,y:0,filter:"blur(0px)",duration:1.2,delay:.3}); $("#count").textContent=`${fi+1} / ${FILM.length}`; el=0;}
go(0);
(function run(t=0){const dt=Math.min(t-prevT,100); prevT=t; if(playing&&inView){el+=dt; if(el>DUR)go(fi+1); $("#filmbar").style.transform=`scaleX(${(fi+el/DUR)/FILM.length})`;} screen.classList.toggle("paused",!(playing&&inView)); requestAnimationFrame(run);})();
new IntersectionObserver(([e])=>{if(e.isIntersecting&&!inView)go(fi); inView=e.isIntersecting},{threshold:.3}).observe(screen);
$("#pp").onclick=()=>{playing=!playing; $("#pp").textContent=playing?"❚❚":"▶"; $("#pp").setAttribute("aria-label",playing?"Pause":"Play");};
if(!screen.requestFullscreen) $("#full").hidden=true;
$("#full").onclick=()=>document.fullscreenElement?document.exitFullscreen():screen.requestFullscreen().catch(()=>{});

/* gift */
let waves=[];
$("#gift").onclick=()=>{const g=$("#gift"); if(g.classList.contains("opened"))return; g.classList.add("opened"); $("#secret").classList.add("show"); celebrateSound();
  const r=g.getBoundingClientRect(), x=r.left+r.width/2, y=r.top+r.height/2; burst(x,y,220);
  waves=[600,1200,1900].map(d=>setTimeout(()=>burst(rand(innerWidth*.15,innerWidth*.85),rand(innerHeight*.2,innerHeight*.55),110),d));
  setTimeout(()=>$("#secret").scrollIntoView({block:"nearest",behavior:"smooth"}),700);};
$("#again").onclick=()=>{waves.forEach(clearTimeout); $("#gift").classList.remove("opened"); $("#secret").classList.remove("show");};

/* ---------- loader ---------- */
const n={v:0};
gsap.to(n,{v:100,duration:3.4,ease:"power1.inOut",onUpdate:()=>{$(".bar i").style.width=n.v+"%"; $(".pct").textContent=Math.round(n.v)+"%";},onComplete:()=>{
  gsap.timeline().to(".load-stage",{autoAlpha:0,scale:.8,duration:.6})
    .fromTo(".reveal-stage",{autoAlpha:0},{autoAlpha:1,duration:.2})
    .from(".big-reveal",{scale:3.2,opacity:0,filter:"blur(24px)",duration:1.8,ease:"expo.out"},"<")
    .add(()=>burst(innerWidth/2,innerHeight/2,110,["❤️","✨","⭐","💖","rect"]),"-=1.3")
    .from(".reveal-stage p,.reveal-stage .btn,.reveal-stage small",{y:30,opacity:0,stagger:.18,duration:.7},"-=.8");
}});
const dust=setInterval(()=>heart(rand(0,innerWidth-30),innerHeight-20,["💗","✨","⭐"][rand(0,3)|0]),350);
$("#enter").onclick=()=>{clearInterval(dust); document.body.classList.remove("intro"); setMusic(true); scrollTo({top:0,behavior:"instant"});
  gsap.to("#loader",{opacity:0,scale:1.15,duration:1.1,ease:"power3.inOut",onComplete:()=>{$("#loader").remove(); document.body.classList.remove("locked"); ScrollTrigger.refresh();}});
  gsap.timeline({delay:.5}).from(".kicker .w>span",{yPercent:120,stagger:.09,duration:1,ease:"power4.out"})
    .from(".portrait",{scale:.5,opacity:0,duration:1.4,ease:"expo.out"},"-=.7")
    .from(".pandhi",{scale:.3,opacity:0,rotate:-10,duration:1.1,ease:"elastic.out(1,.55)"},"-=.6")
    .from(".actions .btn",{y:30,opacity:0,stagger:.15},"-=.6");};
history.scrollRestoration="manual";
