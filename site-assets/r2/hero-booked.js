/* Clinekt homepage hero: the dot wave and the four patients in the message box. Built by hero-booked/make_prod.py
   from hero-mark.html; edit there. ?shot holds it still for screenshots, as on the rest of the site. */
(function(){ var g=document.getElementById('bkHeroGraphic'); if(!g) return;
var dots=(function(){ var cv=g.querySelector('.bkm-dots'), pill=g.querySelector('.bkm-pill'), hero=g.closest?g.closest('.hero'):null; if(!cv||!cv.getContext||!hero) return {come:function(){},booked:function(){},leave:function(){}};
hero.insertBefore(cv,hero.querySelector('.copy'));
var TFIX=+((/[?&]t=([0-9.]+)/.exec(location.search)||[])[1]||14); var cx=cv.getContext('2d'), W=0,H=0,dpr=1,half=200,ph2=30,gap=13,t0=performance.now(), ringAt=-1, seen=true, raf=0, last=0, KEEP=[], logosY=1e9;
var stillDots=/[?&]shot\b/.test(location.search)||!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function box(el,pad,k){ if(!el||!el.offsetHeight) return; var r=el.getBoundingClientRect(), c=cv.getBoundingClientRect();
KEEP.push({x0:r.left-c.left,x1:r.right-c.left,y0:r.top-c.top,y1:r.bottom-c.top,pad:pad,k:k}); }
function size(){ var r=cv.getBoundingClientRect(); W=Math.round(r.width); H=Math.round(r.height); dpr=Math.min(2,window.devicePixelRatio||1);
cv.width=W*dpr; cv.height=H*dpr; KEEP=[];
box(hero.querySelector('h1'),W>700?70:34,.93); box(hero.querySelector('.copy .sub'),W>700?60:30,.93);
box(g.querySelector('.bkm-via'),40,.9); box(pill,W>700?64:34,.9); box(g.querySelector('.bkm-fig'),44,.9);
var mq=hero.querySelector('.marquee'); logosY=mq?mq.getBoundingClientRect().top-r.top:1e9; }
function ss(a,b,x){ x=(x-a)/(b-a); x=x<0?0:x>1?1:x; return x*x*(3-2*x); }
var STAY=true;
var inAt=1e15, outAt=-1, bookAt=-1e9, dir=1, SWEEP=STAY?4200:3000;
var LINES=false;
function draw(now){ var t=stillDots?TFIX:(now-t0)/1000;
cx.setTransform(dpr,0,0,dpr,0,0); cx.clearRect(0,0,W,H);
var mx=W/2, wide=W>700, ROWS=LINES?Math.max(14,Math.min(34,Math.round(H/(wide?21:30)))):Math.max(18,Math.min(40,Math.round(H/(wide?17:24)))), pw=LINES?1.28:1.7;
var pin=stillDots?9:(now-inAt)/SWEEP*1.6, pout=outAt<0||stillDots?-9:(now-outAt)/SWEEP*1.6; if(!STAY&&pout>2.2&&!stillDots) return;
var intro=stillDots?1:ss(0,1.4,(now-t0)/1000);
var surge=stillDots?0:Math.exp(-(now-bookAt)/900)*.7, S=Math.sin, NB=12, B=[]; if(LINES) for(var b=0;b<NB;b++) B.push([]);
for(var j=0;j<ROWS;j++){ var z=(j+.6)/ROWS, yb=H*.03+H*.99*Math.pow(z,pw), sp=LINES?(wide?16:13)+(wide?10:6)*z:(wide?10:9)+(wide?19:12)*z, n=Math.ceil(W/sp/2)+1;
var depth=ss(0,LINES?.1:.16,z)*(1-ss(.93,1,z)), px=0, py=0, pa=-1;
for(var i=-n;i<=n;i++){ var x=mx+i*sp, xn=x/W; if(!LINES&&(xn<-.02||xn>1.02)) continue;
var across=dir>0?xn:1-xn, vis, band=0;
if(STAY){ vis=intro; if(!stillDots){ var bd=(pin-.35-across)/.3; band=Math.exp(-bd*bd); } }
else vis=ss(0,1,(pin-across)/.6)*(1-ss(0,1,(pout-across)/.6));
var hgt=LINES?.55*S(i*.085+z*3.6-t*.42)+.33*S(i*.034-z*2.2+t*.27)+.12*S(i*.19+z*8.5+t*.2):.62*S(i*.2+z*7.4-t*.5)+.38*S(i*.09-z*4.1+t*.33), cr=hgt*.5+.5;
var y=yb-hgt*(LINES?13+25*z:4+18*z)*(1+surge+.55*band)-band*(3+9*z), clear=1;
for(var q=0;q<KEEP.length;q++){ var o=KEEP[q], ox=x<o.x0?o.x0-x:x>o.x1?x-o.x1:0, oy=y<o.y0?o.y0-y:y>o.y1?y-o.y1:0, d=Math.sqrt(ox*ox+oy*oy);
if(d<o.pad){ var c1=1-o.k*(1-ss(o.pad*.3,o.pad,d)); if(c1<clear) clear=c1; } }
if(y>logosY-26) clear*=1-.62*ss(logosY-26,logosY+14,y);
if(LINES){
var la=Math.min(1,(.17+.5*Math.pow(cr,1.8))*(STAY?.8+.6*band:1))*depth*vis*clear*(wide?1:.8);
if(pa>=0){ var m=(la+pa)/2, bk=Math.min(NB-1,Math.floor(m*NB)); if(m>.015) B[bk].push(px,py,x,y); }
px=x; py=y; pa=la; continue; }
if(vis<.01) continue;
var a=Math.min(1,(.3+.68*Math.pow(cr,1.6))*(STAY?.8+.5*band:1))*depth*vis*clear*(wide?1:.72); if(a<.02) continue;
var r=(.5+1.3*z)*(.68+.58*cr)*(.55+.45*vis)*(1+.3*band);
cx.fillStyle='rgba('+Math.round(150-150*cr)+','+Math.round(184-71*cr)+','+Math.round(232-5*cr)+','+a.toFixed(3)+')';
cx.beginPath(); cx.arc(x,y,r,0,6.2832); cx.fill(); } }
if(LINES){ cx.lineWidth=1; cx.lineCap='round';
for(var b2=0;b2<NB;b2++){ var L=B[b2]; if(!L.length) continue; var k=(b2+.5)/NB;
cx.strokeStyle='rgba('+Math.round(120-120*k)+','+Math.round(165-52*k)+','+Math.round(230-3*k)+','+(k*.95).toFixed(3)+')';
cx.beginPath(); for(var e=0;e<L.length;e+=4){ cx.moveTo(L[e],L[e+1]); cx.lineTo(L[e+2],L[e+3]); } cx.stroke(); } } }
function loop(now){ raf=0; if(!seen||document.hidden) return; if(now-last>30){ last=now; draw(now); } raf=requestAnimationFrame(loop); }
function go(){ if(!raf&&!stillDots) raf=requestAnimationFrame(loop); }
size(); draw(performance.now());
window.addEventListener('resize',function(){ size(); draw(performance.now()); });
if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){ size(); draw(performance.now()); });
if(window.IntersectionObserver) new IntersectionObserver(function(e){ seen=e[0].isIntersecting; if(seen) go(); }).observe(cv);
document.addEventListener('visibilitychange',go); go();
return {come:function(){ size(); dir=-dir; inAt=performance.now(); outAt=-1; }, booked:function(){ bookAt=performance.now(); }, leave:function(){ outAt=performance.now(); },
place:function(){ size(); draw(performance.now()); }}; })();
var ICON={
text:'<svg viewBox="0 0 24 24"><path d="M20.500 14a2 2 0 0 1-2 2H8.500l-5 4.300V6a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2z"/></svg>',
call:'<svg viewBox="0 0 24 24"><path d="M21 16.700v2.700a2 2 0 0 1-2.200 2 18.800 18.800 0 0 1-8.200-2.900 18.500 18.500 0 0 1-5.700-5.700A18.800 18.800 0 0 1 2 4.500a2 2 0 0 1 2-2.200h2.700a2 2 0 0 1 2 1.700c.100.900.400 1.800.700 2.600a2 2 0 0 1-.500 2.100l-1.100 1.100a15.200 15.200 0 0 0 5.700 5.700l1.100-1.100a2 2 0 0 1 2.100-.500c.800.300 1.700.600 2.600.700a2 2 0 0 1 1.700 2.100z"/></svg>',
web:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.500 2.600 3.800 5.600 3.800 9s-1.300 6.400-3.800 9c-2.500-2.600-3.800-5.600-3.800-9s1.300-6.400 3.800-9z"/></svg>',
ai:'<svg viewBox="0 0 24 24"><rect x="3.500" y="4.500" width="17" height="12" rx="2.500"/><path d="M8.500 20h7M12 16.500V20"/></svg>'};
var SCENES=[
{way:'text', who:'Dr. Brooks · Orthopedics · Westwood', via:'Text message', said:'Do you have anything before Friday?', when:'Booked Thursday at 3:30 PM', reply:'You’re booked for Thursday at 3:30 PM.'},
{way:'web', who:'Dr. Bennett · Oral Surgery · Glendale', via:'Website', said:'New patient, earliest visit please.', when:'Booked Monday at 10:30 AM', reply:'You’re booked for Monday at 10:30 AM.'},
{way:'ai', who:'Dr. Carter · Dermatology · Pasadena', via:'AI assistant', said:'Book me an appointment this week.', when:'Booked Friday at 1:15 PM', reply:'You’re booked for Friday at 1:15 PM.'},
{way:'call', who:'Dr. Hayes · Ophthalmology · Burbank', via:'Phone call', said:'I need a follow-up appointment.', when:'Booked Thursday at 9:40 AM', reply:'You’re booked for Thursday at 9:40 AM.'}];
SCENES=[SCENES[2],SCENES[0],SCENES[1],SCENES[3]];
function one(s){ return g.querySelector(s); }
var glyph=one('.bkm-glyph'), via=one('.bkm-name'), said=one('.bkm-said'), words=one('.bkm-words'), rest=one('.bkm-rest'), done=one('.bkm-when'), who=one('.bkm-who span');
var q=location.search, shot=/[?&]shot\b/.test(q), bookedShot=/[?&]state=booked\b/.test(q);
var THREAD=g.classList.contains('bkm-t');
var still=shot||!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
if(shot) document.documentElement.classList.add('shot');
function lay(S,typed,booked){
glyph.innerHTML=ICON[S.way]; via.textContent=S.via; done.textContent=THREAD?S.reply:S.when; if(who) who.textContent=S.who||'';
words.textContent=typed?S.said:''; rest.textContent=typed?'':S.said;
g.classList.remove('bkm-typing','bkm-sent','bkm-answering'); g.classList.toggle('bkm-has',!!typed); g.classList.toggle('bkm-booked',!!booked);
if(booked) g.classList.add('bkm-sent'); }
function send(){
if(!THREAD){ g.classList.add('bkm-sent'); return; }
var a=said.getBoundingClientRect().left; g.classList.add('bkm-sent'); var b=said.getBoundingClientRect().left;
said.style.transition='none'; said.style.transform='translateX('+(a-b)+'px)'; void said.offsetWidth; said.style.transition=''; said.style.transform=''; }
function type(text,ms,then){
var i=0; words.textContent=''; g.classList.add('bkm-typing','bkm-has');
(function tick(){ var c=text.charAt(i++), sp=document.createElement('span'); sp.textContent=c; words.appendChild(sp); rest.textContent=text.slice(i);
if(i<text.length) setTimeout(tick,ms*(c==='.'||c==='?'||c===','?5:1));
else { setTimeout(function(){ g.classList.remove('bkm-typing'); send(); },THREAD?450:700);
if(THREAD) setTimeout(function(){ g.classList.add('bkm-answering'); },870);
setTimeout(then,THREAD?1820:1000); } })(); }
function play(k,fade){ var S=SCENES[k];
if(fade) g.classList.add('bkm-out');
setTimeout(function(){ lay(S,false,false); void g.offsetWidth; g.classList.remove('bkm-out'); dots.come();
setTimeout(function(){ type(S.said,32,function(){
g.classList.remove('bkm-answering'); g.classList.add('bkm-booked'); dots.booked();
setTimeout(function(){ dots.leave(); },900);
setTimeout(function(){ play((k+1)%SCENES.length,true); },2500); }); },900);
},fade?340:0); }
var m=/[?&]scene=(\d)/.exec(q), first=m?Math.min(SCENES.length,Math.max(1,+m[1]))-1:0;
if(still){ lay(SCENES[first],true,bookedShot); return; }
lay(SCENES[first],false,false);
setTimeout(function(){ play(first,false); },900);
})();
