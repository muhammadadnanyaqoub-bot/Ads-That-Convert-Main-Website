/* Ads That Convert — site engine (one file for every page) */
(function(){
"use strict";
var d=document,de=d.documentElement,b=d.body,W=window;
var RM=de.classList.contains('rm');
var vw=innerWidth,vh=innerHeight;
function clamp(v,a,c){return v<a?a:v>c?c:v}
function $(s,c){return (c||d).querySelector(s)}
function $$(s,c){return [].slice.call((c||d).querySelectorAll(s))}

/* ---------- tracking: Google Tag Manager (fires the Meta Pixel). Only on the live domain so previews never pollute your data ---------- */
if(/adsthatconvert\.agency$/.test(location.hostname)){
  (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(W,d,'script','dataLayer','GTM-TGQVXH62');
}

/* ---------- Cal.com booking (pop-up on every "Book a Call" button, inline on Contact) ---------- */
var calLoaded=false,calInline=$('#my-cal-inline-strategy');
function loadCal(){
  if(calLoaded)return;calLoaded=true;
  (function(C,A,L){var p=function(a,ar){a.q.push(ar)};var dd=C.document;C.Cal=C.Cal||function(){var cal=C.Cal;var ar=arguments;if(!cal.loaded){cal.ns={};cal.q=cal.q||[];dd.head.appendChild(dd.createElement("script")).src=A;cal.loaded=true}if(ar[0]===L){var api=function(){p(api,arguments)};var ns=ar[1];api.q=api.q||[];if(typeof ns==="string"){cal.ns[ns]=cal.ns[ns]||api;p(cal.ns[ns],ar);p(cal,["initNamespace",ns])}else p(cal,ar);return}p(cal,ar)}})(W,"https://app.cal.com/embed/embed.js","init");
  Cal("init","strategy",{origin:"https://app.cal.com"});
  Cal.config=Cal.config||{};Cal.config.forwardQueryParams=true;
  Cal.ns.strategy("ui",{cssVarsPerTheme:{light:{"cal-brand":"#b1273f"}},hideEventTypeDetails:false,layout:"month_view"});
  if(calInline){
    Cal.ns.strategy("inline",{elementOrSelector:"#my-cal-inline-strategy",config:{"layout":"month_view","useSlotsViewOnSmallScreen":"true"},calLink:"ads-that-convert-call/strategy"})}
}
$$('a,button').forEach(function(a){
  if((a.classList.contains('btn')&&/book a/i.test(a.textContent))||a.getAttribute('data-cursor')==='Book'){
    a.setAttribute('data-cal-link','ads-that-convert-call/strategy');a.setAttribute('data-cal-namespace','strategy');
    a.setAttribute('data-cal-config','{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}');
    a.addEventListener('pointerenter',loadCal,{once:true});a.addEventListener('touchstart',loadCal,{once:true,passive:true});
  }
});
if(calInline)loadCal();else addEventListener('load',function(){setTimeout(loadCal,2500)});

/* ---------- loader (first page of a visit only) ---------- */
function startIntro(){b.classList.add('intro')}
if(de.classList.contains('ld')){
  var ld=$('#loader'),num=$('#ldn'),bar=$('#ldbar'),t0=performance.now(),DUR=950;
  (function tick(t){var p=clamp((t-t0)/DUR,0,1),e=1-Math.pow(1-p,3);
    num.textContent=String(Math.round(e*100)).padStart(3,'0');bar.style.transform='scaleX('+e+')';
    if(p<1)requestAnimationFrame(tick);
    else{setTimeout(function(){ld.classList.add('out');startIntro();try{sessionStorage.setItem('atc_seen','1')}catch(e){}
      setTimeout(function(){ld.remove();de.classList.remove('ld')},850)},150)}
  })(t0);
}else{var ldx=$('#loader');if(ldx)ldx.remove();requestAnimationFrame(startIntro)}

/* ---------- theme (white → maroon → black) ---------- */
var tio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)b.setAttribute('data-theme',e.target.getAttribute('data-theme'))})},{rootMargin:'-45% 0px -55% 0px'});
$$('main [data-theme]').forEach(function(el){tio.observe(el)});

/* ---------- header + mobile menu ---------- */
var head=$('#head'),burger=$('#burger'),mnav=$('#mnav');
if(burger){burger.addEventListener('click',function(){var o=mnav.classList.toggle('open');burger.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);
  $$('a',mnav).forEach(function(a,i){a.style.transitionDelay=o?(120+i*45)+'ms':'0ms'});b.style.overflow=o?'hidden':''});
$$('a',mnav).forEach(function(a){a.addEventListener('click',function(){mnav.classList.remove('open');burger.classList.remove('open');b.style.overflow=''})});}

/* ---------- reveal + count-up ---------- */
var rio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add('in');rio.unobserve(e.target);
  $$('[data-count]',e.target).forEach(countUp)})},{threshold:.12,rootMargin:'0px 0px -60px 0px'});
$$('.rv').forEach(function(el){rio.observe(el)});
function countUp(el){var to=+el.dataset.count,pre=el.dataset.pre||'',suf=el.dataset.suf||'',t0=performance.now();
  if(RM)return;(function f(t){var p=clamp((t-t0)/1400,0,1),e=1-Math.pow(1-p,4);el.textContent=pre+Math.round(to*e)+suf;if(p<1)requestAnimationFrame(f)})(t0)}

/* ---------- rotating hero words ---------- */
var rw=$$('#rot .w'),ri=0;
if(rw.length&&!RM)setInterval(function(){var cur=rw[ri];cur.classList.remove('on');cur.classList.add('off');ri=(ri+1)%rw.length;var nx=rw[ri];nx.classList.remove('off');nx.classList.add('on');
  setTimeout(function(){cur.classList.remove('off')},700)},2600);

/* ---------- visibility flags for continuous loops ---------- */
var vis={};
var vio=new IntersectionObserver(function(es){es.forEach(function(e){e.target._vis=e.isIntersecting;if(e.target.id)vis[e.target.id]=e.isIntersecting})});

/* ---------- custom cursor ---------- */
var hasCur=de.classList.contains('has-cur');
var cRing=$('.cur-ring'),cDot=$('.cur-dot'),cGlow=$('.cur-glow'),cLab=cRing?$('span',cRing):null;
var mx=vw/2,my=vh/2,rx=mx,ry=my,gx=mx,gy=my,moved=false;
addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;moved=true;
  if(hasCur){[cRing,cDot,cGlow].forEach(function(c){c.classList.remove('hide')})}},{passive:true});
d.addEventListener('mouseleave',function(){if(hasCur)[cRing,cDot,cGlow].forEach(function(c){c.classList.add('hide')})});
if(hasCur){
  d.addEventListener('mouseover',function(e){
    var t=e.target.closest('[data-cursor],a,button,summary,.rimg,.rg-img,.arc,.fold,.lg');
    var lab=t?(t.getAttribute('data-cursor')||(t.classList.contains('rimg')||t.classList.contains('rg-img')?'Open':t.classList.contains('arc')?'Drag':t.classList.contains('fold')&&!t.classList.contains('soon')?'Open':'')):'';
    [cRing,cDot].forEach(function(c){c.classList.toggle('hov',!!t&&!lab);c.classList.toggle('lab',!!lab)});
    if(lab)cLab.textContent=lab;
  });
}

/* ---------- tilt toward cursor: hero logo, page visuals, footer wordmark ---------- */
var hobj=$('#hobj'),logo=$('#logo3d'),chips=hobj?$$('.chip',hobj):[],tx=0,ty=0;
if(hobj)vio.observe(hobj);
var tilts=$$('[data-tilt]');tilts.forEach(function(t){t._tx=0;t._ty=0;vio.observe(t)});

/* ---------- marquee ---------- */
var mqs=$$('.mq-row');mqs.forEach(function(r){r.innerHTML+=r.innerHTML;r._x=0;r._w=0;vio.observe(r)});
var lastY=scrollY,vel=0;

/* ---------- arc carousel ---------- */
var arc=$('#arc'),acs=arc?$$('.ac',arc):[],aOff=0,aVel=0,drag=null,aSkew=0;
if(arc){vio.observe(arc);
  arc.addEventListener('pointerdown',function(e){drag={lx:e.clientX};arc.setPointerCapture(e.pointerId)});
  arc.addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.lx;drag.lx=e.clientX;aOff+=dx;aVel=dx});
  ['pointerup','pointercancel'].forEach(function(n){arc.addEventListener(n,function(){drag=null})});
}

/* ---------- scroll line ---------- */
var main=$('#main'),svg=$('#pathsvg'),pth=$('#pth'),pdot=$('#pdot'),pLen=0,samples=[];
function buildPath(){
  if(!svg)return;
  var H=main.offsetHeight,Wd=main.offsetWidth,first=main.querySelector('section'),top=first?first.offsetHeight*.9:300;
  svg.setAttribute('width',Wd);svg.setAttribute('height',H);svg.setAttribute('viewBox','0 0 '+Wd+' '+H);svg.style.height=H+'px';
  var y=top,x=Wd*.9,seg=vw<760?900:1150,left=true,dd='M'+x+' '+y,end=H-260;
  if(end<=y+200){pth.setAttribute('d','');pLen=0;return}
  while(y<end){var ny=Math.min(y+seg,end),nx=left?Wd*(vw<760?.05:.04):Wd*(vw<760?.95:.96);
    dd+=' C'+x+' '+(y+seg*.55)+' '+nx+' '+(ny-seg*.55)+' '+nx+' '+ny;x=nx;y=ny;left=!left}
  pth.setAttribute('d',dd);pLen=pth.getTotalLength();pth.style.strokeDasharray=pLen;
  samples=[];for(var i=0;i<=400;i++){var L=pLen*i/400;samples.push([L,pth.getPointAtLength(L).y])}
}
function lenAtY(Y){if(Y<=samples[0][1])return 0;for(var i=1;i<samples.length;i++){if(samples[i][1]>=Y){var a=samples[i-1],c=samples[i];return a[0]+(c[0]-a[0])*((Y-a[1])/((c[1]-a[1])||1))}}return pLen}

/* ---------- scroll-linked pieces ---------- */
var reel=$('#reel'),reelf=$('#reelf'),diamond=$('#diamond'),svcHead=$('.svc-head');
var stacks=$$('.stack,.rstack').map(function(s){return $$('.scard,.rcard',s)});
var how=$('#how'),tabs=how?$$('.tab',how):[],panes=how?$$('.pane',how):[],sts=how?$$('.st',how):[],mockt=$('#mockt'),curStep=-1;
var witems=$$('.witem'),otag=$('#otag'),curW=-1;
function stackScale(cards){
  var rects=cards.map(function(c){return c.getBoundingClientRect()});
  cards.forEach(function(c,i){var sum=0;for(var j=i+1;j<cards.length;j++){sum+=clamp((rects[i].bottom-rects[j].top)/rects[i].height,0,1)}
    c.style.setProperty('--s',(1-Math.min(sum,3)*.045).toFixed(4));c.style.setProperty('--b',(1-Math.min(sum,3)*.18).toFixed(3))});
}
function setStep(s){if(s===curStep||!how)return;curStep=s;
  tabs.forEach(function(t,i){t.classList.toggle('on',i===s)});panes.forEach(function(p,i){p.classList.toggle('on',i===s)});
  sts.forEach(function(p,i){p.classList.toggle('on',i===s)});if(mockt)mockt.firstChild.nodeValue=panes[s].dataset.title+' '}
tabs.forEach(function(t,i){t.addEventListener('click',function(){var r=how.getBoundingClientRect(),top=scrollY+r.top;
  W.scrollTo({top:top+(how.offsetHeight-vh)*(i/4+.02),behavior:RM?'auto':'smooth'})})});
function onScroll(){
  var y=scrollY;
  if(head&&!head.classList.contains('static'))head.classList.toggle('scrolled',y>20);
  if(pLen){var target=lenAtY(y+vh*.62);pth.style.strokeDashoffset=pLen-target;
    var pt=pth.getPointAtLength(Math.max(target,0.1));pdot.setAttribute('cx',pt.x);pdot.setAttribute('cy',pt.y);pdot.style.opacity=target>2?1:0}
  if(vw>760&&reel){var r=reel.getBoundingClientRect(),q=clamp((vh*.7-r.top)/(r.height-vh*.3),0,1),e=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2;
    reelf.style.setProperty('--w',72+28*e);reelf.style.setProperty('--h',62+38*e);reelf.style.setProperty('--r',28*(1-e));reelf.style.setProperty('--sp',e*40)}
  if(svcHead&&diamond){var hr=svcHead.getBoundingClientRect();diamond.style.setProperty('--dy',clamp((hr.top-vh*.25)/(vh*.55),0,1).toFixed(3))}
  stacks.forEach(function(s){if(s.length)stackScale(s)});
  if(how&&vw>900){var hr2=how.getBoundingClientRect(),p=clamp(-hr2.top/(hr2.height-vh),0,1);
    tabs.forEach(function(t,i){t.style.setProperty('--p',clamp(p*4-i,0,1))});setStep(Math.min(3,Math.floor(p*4)))}
  if(witems.length&&otag&&vw>860){var best=0,bd=1e9;witems.forEach(function(w,i){var r=w.getBoundingClientRect(),dd=Math.abs(r.top+r.height/2-vh/2);if(dd<bd){bd=dd;best=i}});
    if(best!==curW){curW=best;witems.forEach(function(w,i){w.classList.toggle('on',i===best)});var it=witems[best];
      otag.style.left=it.dataset.x+'%';otag.style.top=it.dataset.y+'%';otag.innerHTML='<b>'+(best+1)+'</b><span>'+it.dataset.tag+'</span>'}}
  vel=clamp(vel+(y-lastY)*.08,-30,30);lastY=y;
}
var ticking=false;
addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(function(){onScroll();ticking=false})}},{passive:true});

/* ---------- main animation loop ---------- */
function loop(){
  if(hasCur){rx+=(mx-rx)*.2;ry+=(my-ry)*.2;gx+=(mx-gx)*.07;gy+=(my-gy)*.07;
    cDot.style.transform='translate('+mx+'px,'+my+'px)';cRing.style.transform='translate('+rx+'px,'+ry+'px)';cGlow.style.transform='translate('+gx+'px,'+gy+'px)'}
  if(hobj&&vis.hobj&&!RM){var r=hobj.getBoundingClientRect(),nx=clamp((mx-(r.left+r.width/2))/(vw/2),-1,1),ny=clamp((my-(r.top+r.height/2))/(vh/2),-1,1);
    tx+=(nx-tx)*.06;ty+=(ny-ty)*.06;
    logo.style.transform='rotateY('+(tx*24)+'deg) rotateX('+(-ty*20)+'deg) translate3d('+(tx*18)+'px,'+(ty*14)+'px,0)';
    chips.forEach(function(c){var k=+c.dataset.depth;c.style.transform='translate3d('+(tx*k)+'px,'+(ty*k*.7)+'px,0)'})}
  if(!RM&&moved)tilts.forEach(function(t){if(!t._vis)return;var r=t.getBoundingClientRect(),k=+t.dataset.tilt||10,
      nx=clamp((mx-(r.left+r.width/2))/(vw/2),-1,1),ny=clamp((my-(r.top+r.height/2))/(vh/2),-1,1);
    t._tx+=(nx-t._tx)*.07;t._ty+=(ny-t._ty)*.07;
    t.style.transform='rotateY('+(t._tx*k)+'deg) rotateX('+(-t._ty*k*.8)+'deg) translate3d('+(t._tx*k*.8)+'px,0,0)'});
  vel*=.92;
  if(!RM)mqs.forEach(function(r){if(!r._vis)return;if(!r._w)r._w=r.scrollWidth/2;var s=+r.dataset.speed;r._x-=s*(1+Math.abs(vel)*.35)*(vel<0?-1:1);
    if(r._x<=-r._w)r._x+=r._w;if(r._x>0)r._x-=r._w;r.style.transform='translate3d('+r._x+'px,0,0)'});
  if(arc&&vis.arc){if(!drag){aVel*=.94;aOff+=aVel+(RM?0:-.35)}var cw=acs[0].offsetWidth,S=cw*1.08,T=S*acs.length,R=Math.max(vw*.62,560);
    aSkew+=(aVel*.6-aSkew)*.1;
    acs.forEach(function(c,i){var pos=((i*S+aOff)%T+T)%T-T/2,a=pos/R;if(Math.abs(a)>1.5){c.style.opacity=0;return}
      c.style.opacity=1;c.style.transform='translate3d('+(R*Math.sin(a))+'px,'+(R*(1-Math.cos(a))+20)+'px,0) rotate('+(a*57.3)+'deg) skewX('+clamp(aSkew,-12,12)+'deg)'})}
  requestAnimationFrame(loop);
}

/* ---------- result detail pop-up ---------- */
var modal=$('#modal');
function openModal(c){$('#mimg').src=c.dataset.img;$('#mh').textContent=c.dataset.win;$('#mp').textContent=c.dataset.desc;$('#mtag').textContent=c.dataset.tag;
  $('#msrc').textContent=c.dataset.src;$('#mmkt').textContent=c.dataset.mkt;modal.classList.add('open');b.style.overflow='hidden';$('#mclose').focus()}
function closeModal(){if(!modal)return;modal.classList.remove('open');b.style.overflow=''}
if(modal){
  $$('[data-win]').forEach(function(c){$$('.rimg,.rbtn,.rg-img,.rg-open',c).forEach(function(el){el.addEventListener('click',function(e){e.preventDefault();openModal(c)})})});
  $('#mclose').addEventListener('click',closeModal);modal.addEventListener('click',function(e){if(e.target===modal)closeModal()});
  addEventListener('keydown',function(e){if(e.key==='Escape')closeModal()});
}

/* ---------- reviews carousel ---------- */
var qs=$$('#rvcard .q'),dots=$$('#rvd i'),qi=0,qT;
function showQ(n){var dir=n>qi||(qi===qs.length-1&&n===0);qs[qi].classList.remove('on');qs[qi].classList.toggle('left',dir);qi=(n+qs.length)%qs.length;
  qs.forEach(function(q,i){if(i!==qi&&!q.classList.contains('on'))q.classList.toggle('left',false)});qs[qi].classList.remove('left');qs[qi].classList.add('on');
  dots.forEach(function(x,i){x.classList.toggle('on',i===qi)});clearInterval(qT);qT=setInterval(function(){showQ(qi+1)},6500)}
if(qs.length>1){$('#rvn').addEventListener('click',function(){showQ(qi+1)});$('#rvp').addEventListener('click',function(){showQ(qi-1)});
  qT=setInterval(function(){showQ(qi+1)},6500)}

/* ---------- hover details ---------- */
$$('.price').forEach(function(p){p.addEventListener('mousemove',function(e){var r=p.getBoundingClientRect();p.style.setProperty('--mx',(e.clientX-r.left)+'px');p.style.setProperty('--my',(e.clientY-r.top)+'px')})});
$$('.lg').forEach(function(l){l.addEventListener('mouseenter',function(e){var r=l.getBoundingClientRect();l.style.setProperty('--x',(e.clientX-r.left)+'px');l.style.setProperty('--y',(e.clientY-r.top)+'px')})});

/* ---------- FAQ smooth open ---------- */
$$('.faq details').forEach(function(dt){var sm=$('summary',dt),an=$('.ans',dt);if(!an)return;
  sm.addEventListener('click',function(e){if(RM)return;e.preventDefault();
    if(dt.open){var h=an.offsetHeight;an.animate([{height:h+'px',opacity:1},{height:'0px',opacity:0}],{duration:380,easing:'cubic-bezier(.2,.7,.2,1)'}).onfinish=function(){dt.open=false}}
    else{dt.open=true;var h2=an.offsetHeight;an.animate([{height:'0px',opacity:0},{height:h2+'px',opacity:1}],{duration:450,easing:'cubic-bezier(.2,.7,.2,1)'})}})});

/* ---------- footer link scramble ---------- */
var CH='ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*';
$$('.scr').forEach(function(a){var orig=a.textContent,busy=false;a.addEventListener('mouseenter',function(){if(busy||RM)return;busy=true;var f=0,n=orig.length;
  var iv=setInterval(function(){a.textContent=orig.split('').map(function(ch,i){return ch===' '?' ':i<f/1.6?orig[i]:CH[Math.random()*CH.length|0]}).join('');f++;
    if(f/1.6>n){clearInterval(iv);a.textContent=orig;busy=false}},28)})});

/* ---------- email links: let visitors choose Gmail, Outlook, their mail app, or copy ---------- */
(function(){
  var pop=null;
  function close(){if(pop){pop.remove();pop=null}}
  d.addEventListener('click',function(e){
    var a=e.target.closest('a[href^="mailto:"]');
    if(!a){if(pop&&!e.target.closest('.mpop'))close();return}
    e.preventDefault();close();
    var to=a.getAttribute('href').slice(7).split('?')[0],enc=encodeURIComponent(to);
    pop=d.createElement('div');pop.className='mpop';pop.setAttribute('role','menu');
    pop.innerHTML='<b>'+to+'</b><a role="menuitem" target="_blank" rel="noopener" href="https://mail.google.com/mail/?view=cm&fs=1&to='+enc+'">Open in Gmail</a>'+
      '<a role="menuitem" target="_blank" rel="noopener" href="https://outlook.live.com/mail/0/deeplink/compose?to='+enc+'">Open in Outlook.com</a>'+
      '<a role="menuitem" href="mailto:'+to+'" data-direct="1">Use my email app</a><button type="button" role="menuitem">Copy address</button>';
    b.appendChild(pop);
    var r=a.getBoundingClientRect(),pw=pop.offsetWidth,ph=pop.offsetHeight;
    var x=clamp(r.left,12,innerWidth-pw-12),y=r.bottom+8;if(y+ph>innerHeight-12)y=r.top-ph-8;
    pop.style.left=x+'px';pop.style.top=Math.max(12,y)+'px';
    pop.querySelector('[data-direct]').addEventListener('click',function(ev){ev.stopPropagation();location.href='mailto:'+to;close()});
    pop.querySelector('button').addEventListener('click',function(){var bt=this;function ok(){bt.textContent='Copied ✓';setTimeout(close,900)}
      if(navigator.clipboard)navigator.clipboard.writeText(to).then(ok,ok);else{var t=d.createElement('textarea');t.value=to;b.appendChild(t);t.select();try{d.execCommand('copy')}catch(_){}t.remove();ok()}});
    $$('a',pop).forEach(function(x){if(!x.dataset.direct)x.addEventListener('click',function(){setTimeout(close,100)})});
  },true);
  addEventListener('keydown',function(e){if(e.key==='Escape')close()});
  addEventListener('scroll',close,{passive:true});
})();

/* ---------- cookie notice ---------- */
(function(){var ok;try{ok=localStorage.getItem('atc_cookie_ok')}catch(e){}if(ok)return;
  var cb=d.createElement('div');cb.className='ckbar';cb.setAttribute('role','region');cb.setAttribute('aria-label','Cookie notice');
  cb.innerHTML='<span>We use cookies &amp; marketing pixels to improve your experience and measure results. <a href="privacy.html">Learn more</a>.</span><button class="btn btn-wine" type="button">Got it</button>';
  setTimeout(function(){b.appendChild(cb)},1800);
  cb.querySelector('button').addEventListener('click',function(){try{localStorage.setItem('atc_cookie_ok','1')}catch(e){}cb.remove()});})();

/* ---------- init ---------- */
var wm=$('#wmark');
if(wm){var wmw=wm.parentNode;addEventListener('mousemove',function(e){var r=wm.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;var x=clamp((e.clientX-r.left)/r.width*100,-20,120),y=clamp((e.clientY-r.top)/r.height*100,-60,160);wm.style.setProperty('--gx',x+'%');wm.style.setProperty('--gy',y+'%');wmw.style.setProperty('--gx',x+'%')},{passive:true})}
function fitWM(){if(!wm)return;wm.style.fontSize='';var sp=wm.firstChild,w=wm.parentNode.clientWidth,sw=sp.offsetWidth;if(sw>w){wm.style.fontSize=(parseFloat(getComputedStyle(wm).fontSize)*w/sw*.98)+'px'}}
function layout(){vw=innerWidth;vh=innerHeight;fitWM();buildPath();mqs.forEach(function(r){r._w=0});curStep=-1;curW=-1;onScroll()}
addEventListener('resize',function(){clearTimeout(W._rs);W._rs=setTimeout(layout,150)});
if(d.fonts&&d.fonts.ready)d.fonts.ready.then(layout);
addEventListener('load',layout);
layout();setStep(0);requestAnimationFrame(loop);
})();

/* ---------- live partner dashboard (results page) ---------- */
(function(){
  var dash=document.getElementById('ldash');if(!dash)return;
  var spot=document.getElementById('ldspot');
  var RM=document.documentElement.classList.contains('rm');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){dash.classList.add('in');io.disconnect()}})});io.observe(dash);
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  var M='<span class="mask">********</span> ';
  var ICON={appt:['ok','✓','Appointments'],lead:['ld','+','Leads'],close:['cl','$','Job closed'],acct:['ac','★','Partner']};
  /* one event -> headline + detail. A partner first name is shown only when the event really belongs to that partner */
  function lines(ev){
    if(ev.title)return ['<b>'+esc(ev.title)+'</b>',ev.detail?esc(ev.detail):''];
    var who=ev.who?'<b>'+esc(ev.who)+'’s</b> '+M+esc(ev.niche)+' client'+(ev.plural?'s':''):'<b>'+esc(ev.mkt||'')+'</b> '+M+esc(ev.niche)+' client';
    var det=ev.detail?esc(ev.detail):
      ev.type==='close'?'just closed a <b>'+esc(ev.value)+'</b> job':
      ev.type==='lead'?'got <b>'+esc(ev.count)+' new leads</b> at <b>'+esc(ev.cpl)+'</b> per lead':'just booked an appointment';
    return [who,det];
  }
  var queue=[],qi=0,live=false,tm=null;
  function show(ev){
    var ic=ICON[ev.type]||ICON.appt,l=lines(ev),old=spot.querySelector('.sp.on');
    if(old){old.classList.remove('on');old.classList.add('off');setTimeout(function(){old.remove()},600)}
    var c=document.createElement('div');c.className='sp '+ic[0];
    c.innerHTML='<span class="sp-av'+(ev.logo?' lg':'')+'">'+(ev.logo?'<img src="'+esc(ev.logo)+'" alt="'+esc(ev.agency||'')+' logo" width="48" height="48">':esc(ev.initials||''))+'<i class="ring"></i></span><div class="sp-tx"><small><span class="pill '+ic[0]+'">'+ic[1]+' '+ic[2]+'</span>'+(ev.agency?'<em class="ag">'+esc(ev.agency)+'</em>':'')+(live?'<em>just now</em>':'')+'</small><p>'+l[0]+'</p><p class="d">'+l[1]+'</p></div>'+
      '<span class="sp-burst" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><span class="sp-shine" aria-hidden="true"></span>';
    spot.appendChild(c);spot.style.height=Math.max(c.offsetHeight,110)+'px';void c.offsetWidth;c.classList.add('on');
  }
  var lastD=0; /* each card stays 3–7 s, never the same twice in a row */
  function step(){
    if(!queue.length){tm=setTimeout(step,3000);return}
    var ev=queue[qi%queue.length];show(ev);
    var d;do{d=3000+Math.round(Math.random()*4)*1000}while(d===lastD);lastD=d;if(RM)d=7000;qi++;
    tm=setTimeout(step,d);
  }
  var feed=dash.getAttribute('data-feed'),dq=dash.getAttribute('data-queue');
  if(feed){ /* REAL MODE: real events (appointments, leads, closed jobs) from your feed */
    live=true;var bd=document.getElementById('ldbadge');if(bd){bd.className='live';bd.innerHTML='<i></i>LIVE'}var ft=document.getElementById('ldft');if(ft)ft.textContent='Latest activity';
    function pull(){fetch(feed,{cache:'no-store'}).then(function(r){return r.json()}).then(function(rows){if(rows&&rows.length){queue=rows.slice(0,12)}}).catch(function(){})}
    pull();setInterval(pull,30000);
  }else if(dq){try{queue=JSON.parse(dq)}catch(e){}
  }else{ /* NO FEED YET: real, published wins. Add who:'FirstName' to a win only if it is that partner's client */
    /* Real wins only. Each card uses a result that the partner agency itself reported, or a published case study they own */
    var P='partner-';
    var NT={agency:'No Tomorrow Agency',logo:P+'nowtomorrow.webp',who:'Jamie'};
    function A(o,b){for(var k in b)o[k]=b[k];return o}
    queue=[
      A({type:'close',niche:'Roofing',detail:'6 jobs won from £2K ad spend (UK)'},NT),
      {type:'lead',who:'Miller',agency:'Avir Advertising',logo:P+'aviar.webp',niche:'home service',plural:1,detail:'cost per lead down from $159 to $47 across 21 accounts'},
      {type:'lead',who:'Jake',agency:'Dynasty Group',logo:P+'dynasty.webp',niche:'Solar',detail:'236 leads at $32 each'},
      {type:'appt',who:'Ethan',agency:'GoFocus AI',logo:P+'gofocus.webp',niche:'HVAC',detail:'up to a 50% booking rate on a $0-down offer'},
      A({type:'close',niche:'Kitchen',detail:'$50K–$70K in jobs from one account'},NT),
      {type:'acct',who:'Mikhail',agency:'Best Marketing Services',logo:P+'bestmarketing.webp',niche:'local business',plural:1,detail:'23 accounts managed, each with its own weekly report'},
      A({type:'appt',niche:'Windows & Doors',detail:'39 estimates booked from £6K spend (UK)'},NT),
      {type:'acct',who:'Emmanuel',agency:'Goldspring Agency',logo:P+'goldspring.webp',niche:'Heating',plural:1,detail:'Meta ads & creatives with a weekly report on every account'},
      A({type:'close',niche:'Garden',detail:'£50K revenue · 11 appointments booked (UK)'},NT),
      {type:'acct',who:'Jake',agency:'Dynasty Group',logo:P+'dynasty.webp',niche:'Solar',plural:1,detail:'9 accounts taken over from in-house ads'},
      A({type:'close',niche:'Roofing',detail:'$25K revenue from $3K ad spend (US)'},NT)];


  }
  /* start when the dashboard is on screen; pause while the tab is hidden */
  var started=false;new IntersectionObserver(function(es){if(es[0].isIntersecting&&!started){started=true;setTimeout(step,700)}}).observe(dash);
  document.addEventListener('visibilitychange',function(){if(!started)return;if(document.hidden){clearTimeout(tm)}else{clearTimeout(tm);tm=setTimeout(step,800)}});
})();
