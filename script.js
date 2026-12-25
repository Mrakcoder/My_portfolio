/* ===== EDIT HERE ===== */
const HERO={wide:"media/hero-landscape.mp4",tall:"theory of trust teaser.mp4"};
const CONTACT={Email:"akbest592005@gmail.com",YouTube:"http://www.youtube.com/@I.MSkyOfficial"}; // Email: address. Others: full https:// link
//ANIMATIONS WORK
const ANIMATIONS=[ // shape: "wide" (16:9) or "tall" (9:16). First three show on Home.
{title:"Project one",info:"Spaceship Reveal",shape:"wide",src:"theory of trust teaser.mp4",poster:"ak-05-1.png"},
{title:"Project two",info:"BMW car Chase",shape:"tall",src:"No WAy.mp4",poster:"ebe2b3b1-2d02-40b7-b0cf-b3f1862d1fe6.png"},
{title:"Project three",info:"Lighting and camera study",shape:"wide",src:"media/anim-3.mp4",poster:"media/mercedes car inter.png"}];
const IMAGES=[ // shape: "wide", "tall" or "square"
{title:"Studio still",info:"Automotive render",shape:"wide",src:"mercedes car 2.png"},
{title:"Detail study",info:"Materials and lighting",shape:"tall",src:"mercedes car 1.png"},
{title:"Car Interior",info:"Scene design",shape:"square",src:"mercedes car inter.png"},
{title:"Morning Maybach",info:"Lighting experiment",shape:"wide",src:"maybach forest.png"},
{title:"Artwork",info:"Digital art",shape:"square",src:"media/image-5.jpg"}]
/* ===================== */
const $=s=>document.querySelector(s),el=(t,p={})=>Object.assign(document.createElement(t),p);
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
let list=[],at=0;

function card(item,group,isVideo){
  const b=el("button",{className:"item",type:"button"}),f=el("span",{className:"frame "+item.shape});
  f.append(el("small",{textContent:isVideo?"Video coming soon":"Render coming soon"}));
  const img=el("img",{alt:item.title,loading:"lazy",src:isVideo?item.poster:item.src});
  img.onerror=()=>img.remove();f.append(img);
  if(isVideo){
    const v=el("video",{muted:true,loop:true,playsInline:true,preload:"none"});f.append(v);
    v.onplaying=()=>v.style.opacity=1;
    b.onpointerenter=e=>{if(calm||e.pointerType!=="mouse")return;if(!v.src)v.src=item.src;v.play().catch(()=>{})};
    b.onpointerleave=()=>{v.pause();v.style.opacity=0};
  }
  b.append(f,el("h3",{textContent:item.title}),el("p",{textContent:item.info}));
  b.onclick=()=>{list=group;at=group.indexOf(item);show();$("#box").showModal()};
  return b;
}
function show(){
  const item=list[at],video=ANIMATIONS.includes(item);
  const m=el(video?"video":"img",video?{controls:true,autoplay:true,playsInline:true,poster:item.poster,src:item.src}:{alt:item.title,src:item.src});
  m.onerror=()=>m.replaceWith(el("p",{textContent:"This file isn’t added yet: "+item.src}));
  $("#media").replaceChildren(m);$("#boxTitle").textContent=item.title;$("#boxInfo").textContent=item.info;
}
const step=d=>{at=(at+d+list.length)%list.length;show()};
$("#prev").onclick=()=>step(-1);$("#next").onclick=()=>step(1);
$("#close").onclick=()=>$("#box").close();
$("#box").onclose=()=>$("#media").replaceChildren();
$("#box").onkeydown=e=>{if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1)};

ANIMATIONS.slice(0,3).forEach(p=>$("#featured").append(card(p,ANIMATIONS,true)));
function gallery(f){$("#animations-list").replaceChildren(...ANIMATIONS.filter(p=>f==="all"||p.shape===f).map(p=>card(p,ANIMATIONS,true)))}
gallery("all");
$("#filters").onclick=e=>{const f=e.target.dataset.f;if(!f)return;for(const b of $("#filters").children)b.setAttribute("aria-pressed",b===e.target);gallery(f)};
IMAGES.forEach(p=>$("#images-list").append(card(p,IMAGES,false)));
for(const [name,value] of Object.entries(CONTACT)){
  const a=el(value?"a":"span");
  if(value)Object.assign(a,{href:name==="Email"?"mailto:"+value:value,target:"_blank",rel:"noopener"});
  a.append(el("b",{textContent:name}),value||"To be added");$("#links").append(a);
}

const hero=$("#heroVideo"),pause=$("#pause"),portrait=matchMedia("(orientation: portrait)");
function loadHero(){hero.classList.remove("on");pause.hidden=true;hero.src=portrait.matches?HERO.tall:HERO.wide;if(!calm)hero.play().catch(()=>{})}
hero.onloadeddata=()=>{hero.classList.add("on");pause.hidden=false};
hero.onplay=()=>pause.textContent="Pause video";hero.onpause=()=>pause.textContent="Play video";
pause.onclick=()=>hero.paused?hero.play():hero.pause();
portrait.addEventListener("change",loadHero);loadHero();

function route(){
  const h=location.hash.slice(1)||"home",page=["animations","images"].includes(h)?h:"home";
  for(const v of ["home","animations","images"])$("#view-"+v).hidden=v!==page;
  for(const a of document.querySelectorAll("nav a"))a.toggleAttribute("aria-current",a.hash==="#"+h);
  document.title=(page==="home"?"Aakash Kumar":page==="images"?"Images | Aakash Kumar":"Animations | Aakash Kumar")+(page==="home"?" | Automotive CGI Artist":"");
  if(page!=="home"||h==="home")scrollTo({top:0,behavior:"instant"});else $("#"+CSS.escape(h))?.scrollIntoView();
}
addEventListener("hashchange",route);route();
