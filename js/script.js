// ===== EDITE AQUI =====
var PIX_KEY="COLOQUE-SUA-CHAVE-PIX-AQUI",WA="5519992934905",DATE=new Date("2027-08-09T15:30:00-03:00");
var GIFTS=[
 {s:"miojo",kw:"noodles",c:"Lua de mel",e:"🍜",t:"Jantar da lua de mel",d:"Um miojo romântico à luz de velas — nosso banquete cinco estrelas!",v:30,img:"https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=85"},
 {s:"coco",kw:"coconut",c:"Lua de mel",e:"🥥",t:"Drinks na praia",d:"Um coco gelado para brindar ao nosso amor",v:80,img:"https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=85"},
 {s:"aviao",kw:"airplane",c:"Lua de mel",e:"✈️",t:"Passagem para o paraíso",d:"Ajude a gente a decolar rumo à lua de mel",v:200,img:"https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=85"},
 {s:"hotel",kw:"hotel",c:"Lua de mel",e:"🏨",t:"Uma noite de hotel",d:"Uma noite especial com café da manhã",v:300,img:"https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=85"},
 {s:"sorvete",kw:"icecream",c:"Lua de mel",e:"🍦",t:"Sorvete depois do passeio",d:"Uma sobremesa para adoçar nosso passeio",v:45,img:"https://images.unsplash.com/photo-1501446529957-6226bd447c46?auto=format&fit=crop&w=900&q=85"},
 {s:"mala",kw:"suitcase",c:"Lua de mel",e:"🧳",t:"Aventura sem roteiro",d:"Uma ajudinha para nossas descobertas a dois",v:120,img:"https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=900&q=85"},
 {s:"cafe-na-cama",kw:"breakfast",c:"Nossa casa",e:"☕",t:"Café da manhã na cama",d:"Pão de queijo, café fresquinho e preguiça a dois",v:50,img:"https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=85"},
 {s:"sofa",kw:"sofa",c:"Nossa casa",e:"🛋️",t:"Entrada do sofá novo",d:"Para maratonar séries agarradinhos",v:100,img:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85"},
 {s:"pizza",kw:"pizza",c:"Nossa casa",e:"🍕",t:"Noite de pizza",d:"A primeira pizza como recém-casados",v:60,img:"https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=900&q=85"},
 {s:"planta",kw:"plant",c:"Nossa casa",e:"🌱",t:"Plantinha para nossa casa",d:"Uma nova vida para cuidar e ver crescer",v:35,img:"https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=85"},
 {s:"cinema",kw:"popcorn",c:"Nossa casa",e:"🍿",t:"Cinema em casa",d:"Pipoca, cobertor e escolha difícil do filme",v:40,img:"https://images.unsplash.com/photo-1574267432553-4b4628081c31?auto=format&fit=crop&w=900&q=85"},
 {s:"cozinha",kw:"cooking",c:"Nossa casa",e:"🍳",t:"Kit sobrevivência culinária",d:"Para nossas primeiras experiências na cozinha",v:90,img:"https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=85"},
 {s:"descanso",kw:"spa",c:"Experiências",e:"💆",t:"Dia de descanso",d:"Um momento de spa para relaxar depois da festa",v:150,img:"https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=85"},
 {s:"brinde",kw:"champagne",c:"Experiências",e:"🥂",t:"Brinde dos noivos",d:"Um brinde especial para celebrar essa nova fase",v:90,img:"https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=900&q=85"},
 {s:"fotos",kw:"camera",c:"Experiências",e:"📸",t:"Memórias para sempre",d:"Ajude a registrar nossas aventuras",v:110,img:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85"},
 {s:"cota-livre",kw:"heart",c:"Livre",e:"💛",t:"Cota livre",d:"Escolha o valor e faça parte da nossa história",v:0,img:"https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=900&q=85"}];
var STORY=[
 {i:"👀",n:"Nos conhecemos",w:"[data]",t:"Onde tudo começou",x:"Conte aqui como vocês se conheceram."},
 {i:"☕",n:"1º encontro",w:"[data]",t:"O primeiro encontro",x:"Aquele café que virou horas de conversa."},
 {i:"💞",n:"Namoro",w:"[data]",t:"Começamos a namorar",x:"O dia em que decidimos caminhar juntos."},
 {i:"🌅",n:"O pedido",w:"[data]",t:"O pedido na praia",x:"Um pôr do sol, um joelho no chão e um sim emocionado."},
 {i:"💍",n:"Noivado",w:"[data]",t:"Noivos!",x:"Começamos a planejar o dia mais especial das nossas vidas."},
 {i:"🌸",n:"Casamento",w:"09/08/2027",t:"O grande dia",x:"Villa Vezzane, às 15h30. Esperamos você lá!"}];
// ======================
var $=function(s){return document.querySelector(s)},$$=function(s){return document.querySelectorAll(s)};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var RM=matchMedia("(prefers-reduced-motion: reduce)").matches,NS="http://www.w3.org/2000/svg",CL=["#9db8e6","#b5a1dc","#f3cb4e","#f2a6b8","#f8cbd3","#8fb3e8","#e9b6e0"];
var FL={"lav1":"img/flores/lav1.webp","lav2":"img/flores/lav2.webp","sun1":"img/flores/sun1.webp","sun2":"img/flores/sun2.webp","sun3":"img/flores/sun3.webp","yel1":"img/flores/yel1.webp","yel2":"img/flores/yel2.webp","peo":"img/flores/peo.webp","pk1":"img/flores/pk1.webp","pk2":"img/flores/pk2.webp","pk3":"img/flores/pk3.webp","pk4":"img/flores/pk4.webp","pk5":"img/flores/pk5.webp","pk6":"img/flores/pk6.webp","pk7":"img/flores/pk7.webp","or1":"img/flores/or1.webp","or2":"img/flores/or2.webp","or3":"img/flores/or3.webp","or4":"img/flores/or4.webp","leaf1":"img/flores/leaf1.webp","leaf2":"img/flores/leaf2.webp","spr1":"img/flores/spr1.webp","spr2":"img/flores/spr2.webp","blu":"img/flores/blu.webp","ch":"img/flores/ch.webp","rg":"img/flores/rg.webp","cl":"img/flores/cl.webp","cm":"img/flores/cm.webp","venue":"img/venue.webp"};
$$("[data-flower]").forEach(function(im){im.src=FL[im.dataset.flower]||FL.lav1||""});


function deco(sel,list){var s=$(sel);if(!s)return;list.forEach(function(d,j){var i=new Image();i.src=FL[d[0]];i.alt="";i.setAttribute("aria-hidden","true");i.className="fl"+(d[6]?" m":"");
 i.style[d[1]]=d[2];i.style.top=d[3];i.style.width=d[4]+"px";i.style.setProperty("--r",d[5]+"deg");i.style.animationDelay=(-j*1.7)+"s";s.insertBefore(i,s.firstChild)})}
$("#venue").src=FL.venue;
deco("#inicio",[["lav1","left","-6px","3%",96,0],["lav2","right","-4px","2%",92,0],["sun1","left","9%","2%",74,-12,1],["pk3","right","11%","7%",70,15,1],["yel1","left","1%","33%",90,-20],["or3","right","0","35%",84,10],["pk1","left","4%","58%",70,0],["peo","right","6%","60%",64,0,1],["leaf1","left","-4px","73%",92,15],["or2","right","3%","77%",56,0],["sun2","left","12%","88%",64,0,1],["blu","right","3%","87%",112,-10],["pk2","right","1%","48%",70,5,1]]);
deco(".door.l",[["lav1","left","8px","7%",104,0],["sun1","right","62px","11%",80,-10],["yel1","left","5%","52%",96,-15],["pk1","right","68px","70%",72,0],["blu","left","2px","85%",124,0]]);
deco(".door.r",[["lav2","right","8px","7%",100,0],["or3","left","62px","12%",84,8],["leaf2","right","6%","50%",86,10],["pk3","left","66px","70%",70,0],["spr2","right","2px","84%",96,0]]);
deco("#contagem",[["sun3","left","3%","10%",66,-10,1],["pk5","right","3%","58%",58,0,1],["spr1","left","6%","72%",90,0,1]]);
deco("#retrospectiva",[["pk6","left","1%","8%",80,-15,1],["or1","right","1%","12%",78,10,1],["leaf2","left","3%","78%",70,0,1],["yel2","right","0","78%",90,0,1]]);
deco("#roteiro",[["lav1","left","2%","10%",80,0,1],["spr1","right","2%","16%",90,10,1],["sun1","right","6%","68%",70,0,1],["pk4","left","5%","72%",60,0,1]]);
deco("#detalhes",[["or3","left","2%","6%",70,0,1],["lav2","right","2%","8%",80,0,1],["blu","left","1%","84%",100,-8,1],["spr2","right","2%","80%",80,0,1]]);
deco("#presentes",[["sun2","left","3%","3%",60,0,1],["pk7","right","2%","4%",60,0,1]]);
deco("#rsvp",[["pk6","left","8%","20%",80,-10,1],["or1","right","8%","24%",80,10,1]]);
$$("h2").forEach(function(h,j){var d=document.createElement("div");d.className="dv rv";d.innerHTML='<i></i><img alt="" src="'+FL[["pk1","sun2","or2","pk5","yel1","peo"][j%6]]+'"><i></i>';h.after(d)});
$$(".tl span").forEach(function(s,i){s.innerHTML='<img class="ico" alt="" src="'+FL[["ch","rg","cl","cm"][i]]+'">'});
$("#frow").innerHTML=["lav1","pk1","sun1","or1","yel1","pk3","lav2"].map(function(k){return'<img alt="" src="'+FL[k]+'">'}).join("");

/* contagem */
function tick(){var d=DATE-new Date();if(d<0){$("#count").innerHTML="";$("#msg").textContent="Hoje é o dia! 💍";return}
 var D=Math.floor(d/864e5),H=Math.floor(d/36e5)%24,M=Math.floor(d/6e4)%60,S=Math.floor(d/1e3)%60;
 $("#count").innerHTML=[[D,"dias"],[H,"horas"],[M,"minutos"],[S,"segundos"]].map(function(a){return"<div><b>"+a[0]+"</b><span>"+a[1]+"</span></div>"}).join("");
 $("#msg").textContent="Faltam "+D+" dias para o nosso grande dia"}
tick();setInterval(tick,1000);
/* retrospectiva */
var cur=0;$("#path").insertAdjacentHTML("beforeend",STORY.map(function(s){return'<button><em>'+s.i+'</em>'+s.n+'</button>'}).join(""));
$$("#path button").forEach(function(b,k){b.onclick=function(){go(k)}});
function go(k){cur=Math.max(0,Math.min(STORY.length-1,k));var s=STORY[cur];
 $$("#path button").forEach(function(b,j){b.classList.toggle("on",j===cur);b.classList.toggle("done",j<cur)});
 $("#bar").style.width=cur/(STORY.length-1)*92+"%";
 var p=$("#pol");p.style.animation="none";p.offsetHeight;p.style.animation="";p.style.transform="rotate("+(cur%2?3:-3)+"deg)";
 p.innerHTML='<div class="ph">'+s.i+'</div><div class="cap">'+esc(s.n)+'</div>';
 $("#tx").innerHTML='<div class="w">'+esc(s.w)+'</div><h3>'+esc(s.t)+'</h3><p>'+esc(s.x)+'</p>';
 $("#prev").style.opacity=cur?1:.4;$("#next").style.opacity=cur<STORY.length-1?1:.4}
$("#prev").onclick=function(){go(cur-1)};$("#next").onclick=function(){go(cur+1)};
var x0=null,st=$(".story");st.addEventListener("touchstart",function(e){x0=e.touches[0].clientX},{passive:true});
st.addEventListener("touchend",function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)go(cur+(d<0?1:-1));x0=null});go(0);
/* presentes */
/* ordem das fotos: 1) sua foto em img/presentes/<nome>.jpg  2) link do presente (img)  3) foto genérica por palavra-chave  4) emoji */
function srcs(k){var g=GIFTS[k];return["img/presentes/"+g.s+".jpg",g.img,"https://loremflickr.com/900/675/"+g.kw+"?lock="+(k+1)].filter(Boolean)}
var cats=["Todos"].concat(GIFTS.map(function(g){return g.c}).filter(function(c,i,a){return a.indexOf(c)===i}));
function renderG(f){$("#chips").innerHTML=cats.map(function(c){return'<button class="'+(c===f?"on":"")+'" data-c="'+c+'">'+c+'</button>'}).join("");
 $("#gifts").innerHTML=GIFTS.map(function(g,k){return(f==="Todos"||g.c===f)?'<div class="gift"><div class="pic"><img data-k="'+k+'" data-n="0" src="'+srcs(k)[0]+'" alt="'+g.t+'" loading="lazy"></div><div class="b"><h3>'+g.t+'</h3><p>'+g.d+'</p><div class="val">'+(g.v?"R$ "+g.v:"Valor livre")+'</div><button class="btn" data-k="'+k+'">Presentear</button></div></div>':""}).join("");
 $$("#gifts .pic img").forEach(function(im){im.onerror=function(){var k=+im.dataset.k,n=+im.dataset.n+1,l=srcs(k);if(n<l.length){im.dataset.n=n;im.src=l[n]}else im.parentNode.textContent=GIFTS[k].e}});
 $$("#chips button").forEach(function(b){b.onclick=function(){renderG(b.dataset.c)}});
 $$(".gift .btn").forEach(function(b){b.onclick=function(){var g=GIFTS[b.dataset.k];$("#mE").textContent=g.e;$("#mT").textContent=g.t;$("#mV").textContent=g.v?"R$ "+g.v+",00":"Valor à sua escolha";$("#pix").textContent=PIX_KEY;$("#copy").textContent="Copiar chave";
  $("#wa").href="https://wa.me/"+WA+"?text="+encodeURIComponent("Oi! Acabei de presentear vocês com: "+g.t+" 💛");$("#modal").classList.add("open")}})}
renderG("Todos");
$("#close").onclick=function(){$("#modal").classList.remove("open")};
$("#modal").onclick=function(e){if(e.target.id==="modal")$("#modal").classList.remove("open")};
$("#copy").onclick=function(){var b=this;try{navigator.clipboard.writeText(PIX_KEY).then(function(){b.textContent="Copiado! 💛"},function(){b.textContent="Toque na chave para copiar"})}catch(e){b.textContent="Toque na chave para copiar"}};
/* rsvp */
$("#rf").onsubmit=function(e){e.preventDefault();var t=($("#rs").value==="s"?"Confirmo presença":"Infelizmente não poderei comparecer")+" no casamento de Maria Luíza e José Victor. Nome: "+$("#rn").value+($("#rs").value==="s"?" ("+$("#rq").value+")":"");
 var a=document.createElement("a");a.href="https://wa.me/"+WA+"?text="+encodeURIComponent(t);a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove()};
/* mural */
var notes=[];try{notes=JSON.parse(localStorage.getItem("recados")||"[]")}catch(e){}
function renderN(){$("#msgs").innerHTML=notes.length?notes.slice().reverse().map(function(n){return'<div><b>'+esc(n.n)+'</b><br>'+esc(n.m)+'</div>'}).join(""):'<p style="grid-column:1/-1;text-align:center;color:var(--mute)">Seja o primeiro a deixar um recado 💌</p>'}
$("#form").onsubmit=function(e){e.preventDefault();notes.push({n:$("#nm").value,m:$("#ms").value});try{localStorage.setItem("recados",JSON.stringify(notes))}catch(x){}this.reset();renderN()};renderN();
$("#theme").onclick=function(){var r=document.documentElement,d=r.dataset.theme?r.dataset.theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches;r.dataset.theme=d?"light":"dark";this.textContent=d?"🌙":"☀️"};
/* revelar */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;t.classList.add("in");if(t._s)grow(t._s,1700);io.unobserve(t)}})},{threshold:.2});
$$(".rv").forEach(function(el,i){el.style.transitionDelay=(i%4)*.08+"s";io.observe(el)});$$(".dv").forEach(function(el){io.observe(el)});

/* pétalas */
(function(){var c=$("#petals"),x=c.getContext("2d"),P=[],W,H,cs=["#f3b7c4","#f8d6dc","#f4d27a","#fff1f3"];function rs(){W=c.width=innerWidth;H=c.height=innerHeight}rs();addEventListener("resize",rs);
 for(var i=0;i<18;i++)P.push({x:Math.random()*W,y:Math.random()*H,r:4+Math.random()*6,v:.4+Math.random()*.8,s:Math.random()*6,c:cs[i%4]});
 function f(){x.clearRect(0,0,W,H);P.forEach(function(p){p.y+=p.v;p.s+=.02;p.x+=Math.sin(p.s)*.7;if(p.y>H+10){p.y=-10;p.x=Math.random()*W}x.save();x.translate(p.x,p.y);x.rotate(p.s);x.globalAlpha=.7;x.fillStyle=p.c;x.beginPath();x.ellipse(0,0,p.r,p.r*.55,0,0,6.3);x.fill();x.restore()});requestAnimationFrame(f)}
 if(!RM)f()})();
