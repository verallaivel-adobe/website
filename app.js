const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover)').matches,online=location.protocol.startsWith('http');
history.scrollRestoration='manual';
let L=0;const T=x=>Array.isArray(x)?x[L]:x,tr=(e,i)=>L?i:e,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const size={};Object.values(DIM).flat().forEach(([n,w,h])=>size[n]=[w,h]);
const pic=(n,s='',x='')=>{const[w,h]=size[n]||[1280,720];return`<img src="img/${n}${size[n]?s:''}.jpg" width="${w}" height="${h}" alt="" loading="lazy" ${x}>`};
/* keterangan: label kecil, isi di bawahnya, tanpa koma */
const facts=m=>`<dl class="facts">${m.map(([k,v])=>`<div><dt>${T(k)}</dt><dd>${esc(T(v)).split('|').join('<br>')}</dd></div>`).join('')}</dl>`;
const gold=(a,at)=>`<p class="gold">${a.map(x=>`<b>${T(x)}</b>`).join('')}${at?`<span>${T(at)}</span>`:''}</p>`;
/* nama UPH College Challenge 2027 memakai warna #005F61 yang berkilau */
const teal=s=>String(s).replace('UPH College Challenge 2027','<span class="teal">$&</span>');
const PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.600l11-6.800z"/></svg>';
const start=v=>{const p=v.play();p&&p.catch(()=>{})};
/* gerakan kecil sekali jalan; diam kalau pengunjung meminta gerakan dikurangi */
const nudge=(el,k,ms=450)=>{if(!calm&&el&&el.animate)el.animate(k,{duration:ms,easing:'cubic-bezier(.2,.8,.2,1)'})};
const seen=(el,fn,o)=>new IntersectionObserver(e=>fn(e[e.length-1].isIntersecting),o).observe(el);

/* ---------- pembuka ---------- */
const reel=$('#reel');let heroOn=true,cut=0;
const clips=['samson','elle','mission'].map((k,i)=>{const v=document.createElement('video');v.muted=v.defaultMuted=true;v.playsInline=true;v.preload=i?'none':'auto';v.poster=`img/frame-${k}.jpg`;v.src=`video/loop-${k}.mp4`;reel.append(v);return v});
const showClip=n=>{cut=n%clips.length;clips.forEach((v,i)=>v.classList.toggle('on',i===cut));const v=clips[cut];v.currentTime=0;if(!calm&&heroOn)start(v);clips[(cut+1)%clips.length].preload='auto'};
clips.forEach((v,i)=>{v.ontimeupdate=()=>{if(i===cut&&v.duration&&v.currentTime>v.duration-1.3)showClip(cut+1)};v.onended=()=>{if(i===cut)showClip(cut+1)}});
seen(reel,on=>{heroOn=on;on&&!calm?start(clips[cut]):clips[cut].pause()});
/* kalau browser menahan video pembuka, coba lagi saat tab dibuka atau disentuh */
const wake=()=>{if(heroOn&&!calm&&!document.hidden&&clips[cut].paused)start(clips[cut])};['pointerdown','touchend','keydown','pageshow'].forEach(t=>addEventListener(t,wake,{passive:true}));document.addEventListener('visibilitychange',wake);
(()=>{const say=['Hello','Creative','Photographer','Videographer','Video Editor','Designer','Aivel Verall'];let n=0,w=0,ready=false;let first=true;try{first=!sessionStorage.seen}catch(e){}
 const t0=performance.now(),min=calm?600:first?4600:300;
 Promise.race([Promise.all([document.fonts.ready,new Promise(r=>{clips[0].oncanplay=clips[0].onerror=r})]),new Promise(r=>setTimeout(r,min+2500))]).then(()=>ready=true);
 const id=setInterval(()=>{const t=performance.now()-t0;n=ready&&t>=min?100:Math.min(99,Math.max(n,t/min*99));$('#count').textContent=Math.floor(n);$('#bar').style.transform=`scaleX(${n/100})`;
  const k=first&&!calm?Math.min(say.length-1,Math.floor(t/min*say.length)):say.length-1;if(k!==w){w=k;$('#say').innerHTML=`<span>${say[k]}</span>`}
  if(n===100){clearInterval(id);try{sessionStorage.seen=1}catch(e){}setTimeout(()=>{document.body.classList.remove('loading');showClip(0);route(true);soon()},first?420:0)}},30)})();

/* klik di pembuka: foto muncul di mana saja, menyingkir sendiri kalau akan menutupi tulisan */
const roll=['studio-01','comp-01','den-01','leica-01','cecil-02','grad-01','elaine-07','studio-02','comp-04','den-08','leica-02','cecil-03','grad-07','elaine-03','studio-05','comp-02','den-04'];let shot=0;
/* foto berikutnya diunduh lebih dulu, dan bingkai baru muncul kalau fotonya sudah siap */
const album={},ready=k=>album[k]||(album[k]=(()=>{const m=new Image(...size[k]),o={m,ok:false};m.alt='';m.src=`img/${k}-s.jpg`;o.wait=m.decode().then(()=>o.ok=true,()=>{delete album[k]});return o})());
const soon=()=>{for(let i=0;i<6;i++)ready(roll[(shot+i)%roll.length])};
const next=()=>{const n=roll.length,s=shot%n;for(let i=0;i<n;i++){const j=(s+i)%n,o=album[roll[j]];if(o&&o.ok&&!o.m.isConnected){[roll[s],roll[j]]=[roll[j],roll[s]];break}}shot++;return roll[s]};addEventListener("load",soon);
$('#home').addEventListener('click',e=>{if(e.target.closest('a,button'))return;
 const R=$('#home').getBoundingClientRect(),k=next(),o=ready(k),[iw,ih]=size[k],area=Math.min(190,R.width*.34),w=area*Math.sqrt(iw/ih)+16,h=(w-16)*ih/iw+34,a=shot*37%15-7,c=Math.cos(a/57.3),s=Math.abs(Math.sin(a/57.3)),bw=(w*c+h*s)/2+6,bh=(h*c+w*s)/2+6;
 const hit=$$('#name>*').map(n=>{const r=n.getBoundingClientRect();return[r.left-R.left-10,r.top-R.top-6,r.right-R.left+10,r.bottom-R.top+6]});
 const ok=(x,y)=>x>=bw&&x<=R.width-bw&&y>=64+bh&&y<=R.height-bh&&!hit.some(b=>x+bw>b[0]&&x-bw<b[2]&&y+bh>b[1]&&y-bh<b[3]);
 const x0=e.clientX-R.left,y0=e.clientY-R.top;let at=null;
 for(let r=0;r<R.width+R.height&&!at;r+=10)for(let i=0;i<(r?20:1);i++){const x=x0+r*Math.cos(i*.314),y=y0+r*Math.sin(i*.314);if(ok(x,y)){at=[x,y];break}}
 const f=document.createElement('i');f.className='flash';f.onanimationend=()=>f.remove();$('#home').append(f);soon();if(!at)return;
 const p=document.createElement('a'),id=k.split('-')[0];p.className='print';p.href='#/'+id;p.style.cssText=`left:${at[0]-w/2}px;top:${at[1]-h/2}px;width:${w}px;--a:${a}deg`;p.setAttribute('aria-label',T(PHOTO.find(q=>q.id===id).t));
 o.wait.then(()=>{if(!o.ok||cur)return;p.append(o.m);$('#prints').append(p);
 const bye=()=>{if(p.matches(':hover')){setTimeout(bye,800);return}p.classList.add('gone');setTimeout(()=>p.remove(),1000)};setTimeout(bye,6000);
 const all=$$('.print');if(all.length>6)all[0].remove()})});
addEventListener('pointerdown',e=>{if(calm||e.target.closest('input,select,textarea,video,iframe'))return;const t=document.createElement('i');t.className='tap';t.style.cssText=`left:${e.clientX}px;top:${e.clientY}px`;t.onanimationend=()=>t.remove();document.body.append(t)});

/* ---------- pilihan kategori ---------- */
const WANT=[['Photography','photo','leica-01',PHOTO.length],['Videography','video','frame-elle',1],['Video Editing','edit','frame-samson',EDIT.length],['Short Films','film','wide-01',FILM.length],['Design','design','wide-02',DESIGN.length+1]];
$('#want').innerHTML=WANT.map((w,i)=>`<li><a href="#${w[1]}" data-i="${i}"><span>${w[0]}</span><i>${w[3]}</i></a></li>`).join('');$('#peek').innerHTML=WANT.map((w,i)=>pic(w[2],'-s',i?'':'class="on"')).join('');
for(const t of['pointerover','focusin'])$('#want').addEventListener(t,e=>{const a=e.target.closest('a');if(a)$$('#peek img').forEach((m,i)=>m.classList.toggle('on',i===+a.dataset.i))});

/* ---------- foto: semua tampil utuh, baris rata kiri dan kanan ---------- */
const TAGS=[['all',['All','Semua']],['event',['Events','Acara']],['portrait','Portrait'],['product',['Product','Produk']],['motion','Motion'],['competition',['Competition','Kompetisi']]];let tag='all';
const pack=(l,r,min)=>{const out=[];let row=[],s=0;l.forEach(x=>{row.push(x);s+=r(x);if(s>=min){out.push([row,0]);row=[];s=0}});if(row.length)out.push([row,Math.max(0,min-s)]);return out};
const ratio=n=>size[n][0]/size[n][1];
const drawPhoto=()=>{const go=()=>{$('#sort').innerHTML=TAGS.map(([k,n])=>`<button data-k="${k}" aria-pressed="${k===tag}">${T(n)}</button>`).join('');
 $('#covers').innerHTML=pack(PHOTO.filter(p=>tag==='all'||p.tag===tag),p=>ratio(p.cover),2.1).map(([r,rest])=>`<div class="line">${r.map(p=>`<a class="cover" style="--r:${ratio(p.cover)}" href="#/${p.id}">${pic(p.cover)}<div><b>${p.t}</b><span>${p.y}</span></div></a>`).join('')}${rest?`<i style="--r:${rest}"></i>`:''}</div>`).join('')};
 document.startViewTransition&&!calm&&$('#covers').innerHTML&&!document.hidden?document.startViewTransition(go):go()};
$('#sort').onclick=e=>{const b=e.target.closest('button');if(b){tag=b.dataset.k;drawPhoto();$(`#sort [data-k="${tag}"]`).focus({preventScroll:true})}};
/* dua baris foto lepas, bergerak berlawanan arah */
$$('.belt>div').forEach((b,k)=>{const half=Math.ceil(DIM[MORE].length/2);b.innerHTML=[0,1].map(d=>DIM[MORE].map(([n],i)=>(i<half)===!k?`<button data-i="${i}" ${d?'aria-hidden="true" tabindex="-1"':`aria-label="Photo ${i+1}"`}>${pic(n,'-s')}</button>`:'').join('')).join('')});
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();$$('.belt img').forEach(m=>m.loading='eager')}},{rootMargin:'1200px 0px'}).observe($('#more'));
$('#more').onclick=e=>{const b=e.target.closest('button');if(b)openBox(MORE,+b.dataset.i)};

/* ---------- pemutar layar penuh ---------- */
const cinema=$('#cinema');
const watch=v=>{$('#cinema div').innerHTML=`<video class="${v.v?'tall':''}" controls autoplay playsinline src="video/${v.id}.mp4" poster="img/frame-${v.id}.jpg"></video>`;cinema.showModal()};
cinema.onclose=()=>$('#cinema div').innerHTML='';$('#cinema .cl').onclick=()=>cinema.close();cinema.onclick=e=>{if(e.target===cinema)cinema.close()};

/* ---------- videography: membesar saat digulir, klik untuk memutar di tempat ---------- */
const stage=$('#stage'),shoot=$('#shoot'),go=$('#go');shoot.src='video/loop-elle.mp4';go.innerHTML=PLAY;let live=false;
seen(stage,on=>{if(on&&!calm&&!live)start(shoot);if(!on)shoot.pause()},{threshold:.1});
stage.addEventListener('click',()=>{if(live)return;live=true;stage.classList.add('live');shoot.loop=false;shoot.muted=false;shoot.controls=true;shoot.src='video/elle.mp4';start(shoot)});
shoot.addEventListener('ended',()=>{if(!live)return;live=false;stage.classList.remove('live');shoot.controls=false;shoot.muted=true;shoot.loop=true;shoot.src='video/loop-elle.mp4';if(!calm)start(shoot)});
const follow=(el,b)=>{if(!fine||calm)return;el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left-r.width/2+'px');b.style.setProperty('--my',e.clientY-r.top-r.height/2+'px')});el.addEventListener('pointerleave',()=>{b.style.setProperty('--mx','0px');b.style.setProperty('--my','0px')})};follow(stage,go);
const grow=()=>{const r=stage.getBoundingClientRect();if(r.width&&r.top<innerHeight&&r.bottom>0)stage.style.setProperty('--g',calm?1:clamp(.74+(innerHeight-r.top)/innerHeight*.34,.74,1))};addEventListener('scroll',()=>requestAnimationFrame(grow),{passive:true});

/* ---------- video editing ---------- */
let ed=-1;const screenBtn=$('#screen .disc');screenBtn.innerHTML=PLAY;
screenBtn.insertAdjacentHTML('beforebegin',EDIT.map(v=>`<video muted loop playsinline preload="none" poster="img/frame-${v.id}.jpg" class="${v.v?'tall':''}" src="video/loop-${v.id}.mp4"></video>`).join(''));
const edit=i=>{if(i===ed)return;ed=i;$$('#screen video').forEach((v,j)=>{v.classList.toggle('on',j===i);j===i&&!calm&&edOn?start(v):v.pause()});$$('#editlist a').forEach((a,j)=>a.classList.toggle('on',j===i))};let edOn=false;
for(const t of['pointerover','focusin'])$('#editlist').addEventListener(t,e=>{const a=e.target.closest('a');if(a)edit(+a.dataset.i)});
seen($('#screen'),on=>{edOn=on;const v=$$('#screen video')[ed];if(v)on&&!calm?start(v):v.pause()});
$('#screen').onclick=()=>watch(EDIT[ed]);follow($('#screen'),screenBtn);

/* ---------- roda film: digeser bebas, ikut tangan, lalu berhenti pelan ---------- */
const wheel=$('#wheel'),rail=$('#rail'),N=FILM.length;let pos=0,goal=0,cur5=-1,spin=0,grab=null,moved=0,snap=0;
wheel.innerHTML=FILM.map((f,i)=>`<a href="#/${f.id}" data-i="${i}" draggable="false">${pic(f.p,'',`draggable="false" class="${ratio(f.p)>1?'flat':''}"`)}<span class="disc">${PLAY}</span></a>`).join('');$$('#wheel img').forEach((m,i)=>m.alt=FILM[i].t);
$('#names').innerHTML=FILM.map((f,i)=>`<b data-i="${i}">${f.t}</b>`).join('');
let auto=false;const openFilm=id=>{spot=scrollY;auto=true;location.hash='#/'+id};
const near=(i,p)=>{let k=((i-p)%N+N)%N;return k>N/2?k-N:k};
const STEP=()=>Math.min(230,innerWidth*.46);
const paint=()=>{const st=STEP();$$('#wheel a').forEach((a,i)=>{const d=near(i,pos),n=Math.abs(d);a.style.setProperty('--d',d);a.style.setProperty('--n',n);a.style.zIndex=20-Math.round(n*4);a.style.visibility=n>2.3?'hidden':'visible';a.tabIndex=n<.5?0:-1;a.classList.toggle('mid',n<.35)});
 $$('#names b').forEach((b,i)=>{const d=near(i,pos);b.style.transform=`translateX(calc(${d*st}px - 50%))`;b.style.opacity=clamp(Math.min(Math.abs(d)*1.6-.3,1.25-Math.abs(d)*.35),0,1);b.classList.toggle('on',Math.abs(d)<.5)});
 $('#ticks').style.backgroundPositionX=`${rail.clientWidth/2-1-pos*st%(st/12)}px`;$('#ticks').style.backgroundSize=`${st/12}px 100%`;
 const c=((Math.round(pos)%N)+N)%N;if(c!==cur5){cur5=c;filmInfo();nudge($('#rail>i'),[{transform:'scaleY(1.7)'},{transform:'none'}])}};
const run=()=>{if(grab===null){const d=goal-pos;if(Math.abs(d)<.0015){pos=goal;paint();spin=0;return}pos+=d*(calm?1:.085)}paint();spin=requestAnimationFrame(run)};
const roll5=g=>{goal=g;if(!spin)spin=requestAnimationFrame(run)};
const down=per=>e=>{if(e.button)return;grab={x:e.clientX,p:pos,per:per(),v:0,lx:e.clientX,lt:e.timeStamp};moved=0;goal=pos;if(!spin)spin=requestAnimationFrame(run)};
wheel.addEventListener('pointerdown',down(()=>Math.min(360,innerWidth*.62)));rail.addEventListener('pointerdown',down(STEP));
addEventListener('pointermove',e=>{if(!grab)return;moved=e.clientX-grab.x;pos=goal=grab.p-moved/grab.per;const dt=e.timeStamp-grab.lt;if(dt>0){grab.v=.6*grab.v+.4*(e.clientX-grab.lx)/dt;grab.lx=e.clientX;grab.lt=e.timeStamp}});
const drop=e=>{if(!grab)return;setTimeout(()=>moved=0);const g=grab,v=e.timeStamp-g.lt>90?0:g.v;grab=null;roll5(Math.round(pos-clamp(v*150/g.per,-1,1)))};addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
for(const el of[wheel,rail])el.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();pos+=e.deltaX/420;roll5(pos);clearTimeout(snap);snap=setTimeout(()=>roll5(Math.round(pos)),130)},{passive:false});
wheel.onkeydown=e=>{if(e.key==='ArrowRight')roll5(Math.round(goal)+1);if(e.key==='ArrowLeft')roll5(Math.round(goal)-1)};
const toFilm=i=>roll5(Math.round(pos)+Math.round(near(i,Math.round(pos))));
wheel.onclick=e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();e.stopPropagation();if(Math.abs(moved)>6)return;+a.dataset.i===cur5?openFilm(FILM[cur5].id):toFilm(+a.dataset.i)};
rail.onclick=e=>{const b=e.target.closest('b');if(b&&Math.abs(moved)<=6)toFilm(+b.dataset.i)};
const filmFacts=f=>facts([[R,f.role],[['Released','Tahun'],f.y],[['Length','Durasi'],f.d]]);
const filmInfo=()=>{const f=FILM[cur5];if(!f)return;$('#filminfo').innerHTML=`<div class="in"><h3>${f.t}</h3>${f.aw?gold(f.aw,f.awat):''}${filmFacts(f)}<a class="btn" href="#/${f.id}">${PLAY}${tr('Watch film','Tonton film')}</a></div>`};
$('#filminfo').onclick=e=>{if(e.target.closest('a'))auto=true};

/* ---------- desain ---------- */
const MOOD=[['happy',['Happy','Senang'],'#fccb1d'],['angry',['Angry','Marah'],'#e2638a'],['sad',['Sad','Sedih'],'#6aa5d8'],['anxious',['Anxious','Cemas'],'#f08a35'],['grateful',['Grateful','Bersyukur'],'#2fd3a6']];let mood=0,half=0,verse=1,jarOn=false,wait=0;
const setMark=(m,v,first)=>{verse=(v+4)%5+1;mood=m;const src=`img/jar-${MOOD[m][0]}-${verse}.jpg`;if(first)$('#mark .a').src=src;else{const im=$(++half%2?'#mark .b':'#mark .a');im.src=src;$('#mark').style.setProperty('--r',half)}moods();wait=0};
const moods=()=>{$('#moods').innerHTML=MOOD.map((m,i)=>`<button style="--c:${m[2]}" data-i="${i}" aria-pressed="${i===mood}">${T(m[1])}</button>`).join('');$('#verse').textContent=`${verse} / 5`;$('#mark').setAttribute('aria-label',tr('Next verse','Ayat berikutnya'));$('.turn [data-v="-1"]').setAttribute('aria-label',tr('Previous verse','Ayat sebelumnya'));$('.turn [data-v="1"]').setAttribute('aria-label',tr('Next verse','Ayat berikutnya'))};
$('#moods').onclick=e=>{const b=e.target.closest('button');if(b){setMark(+b.dataset.i,1);const m=$(`#moods [data-i="${mood}"]`);m.focus({preventScroll:true});nudge(m,[{transform:'scale(.9)'},{transform:'scale(1.08)'},{transform:'none'}])}};
$('#mark').onclick=()=>setMark(mood,verse+1);$$('.turn .arrow').forEach(b=>b.onclick=()=>{setMark(mood,verse+ +b.dataset.v);nudge(b,[{transform:'none'},{transform:`translateX(${b.dataset.v*7}px)`},{transform:'none'}],350)});
seen($('#mark'),on=>jarOn=on,{threshold:.6});setInterval(()=>{if(jarOn&&!calm&&!document.hidden&&!$('.turn').matches(':hover')&&++wait>=5)setMark(mood,verse+1)},1000);
const tilt=(el,d)=>{if(!fine||calm)return;el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*d+'deg');el.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*d*.6+'deg')});el.addEventListener('pointerleave',()=>{el.style.setProperty('--ry','0deg');el.style.setProperty('--rx','0deg')})};tilt($('#mark'),30);

/* ---------- tentang ---------- */
const face=$('#face');face.addEventListener('pointermove',e=>{const r=face.getBoundingClientRect();face.style.setProperty('--x',e.clientX-r.left+'px');face.style.setProperty('--y',e.clientY-r.top+'px');face.classList.add('on')});face.addEventListener('pointerleave',()=>face.classList.remove('on'));
if(!fine)seen(face,on=>face.classList.toggle('on',on),{threshold:.5});
let counted=false;const cv=()=>{const list=a=>a.map(([t,at,d,pt])=>`<li><div><b>${T(t).split('|').join('<br>')}</b><span>${at}</span></div><time>${T(d)}</time>${pt.length?`<ul>${pt.map(x=>`<li>${T(x)}</li>`).join('')}</ul>`:''}</li>`).join(''),sec=(h,b,c='')=>`<section class="cvs ${c}"><h3>${T(h)}</h3><div>${b}</div></section>`;
 $('#cv').innerHTML=sec(['Education','Pendidikan'],`<ul class="cvl">${list(EDU)}</ul>`)+sec(['Work Experience','Pengalaman Kerja'],`<ul class="cvl">${list(JOBS)}</ul>`)+sec(['Organizational Experience','Pengalaman Organisasi'],`<ul class="cvl">${list(ORG)}</ul>`)
 +sec(['Committee Experience','Pengalaman Kepanitiaan'],`<div class="tech"><p><strong>${TECH.length}</strong><span><b>${tr('EduTech Team','Tim EduTech')}</b>${tr('Events at UPH College where I was part of the Educational Technology team','Acara UPH College tempat saya menjadi bagian dari tim Educational Technology')}</span></p><ol>${TECH.map(t=>`<li>${t[0]}<time>${t[1]}</time></li>`).join('')}</ol></div><ul class="pairs">${OTHERROLE.map(o=>`<li><b>${T(o[0])}</b><span>${teal(o[1])}</span></li>`).join('')}</ul>`,'hi')
 +sec(['Awards','Prestasi'],`<ul class="won">${WON.map(w=>`<li><b>${T(w[0])}</b><span>${w[1]}</span>${w[2]?`<em>${w[2]}</em>`:''}</li>`).join('')}</ul><h4>${tr('Also competed in','Juga mengikuti')}</h4><ul class="pairs">${JOINED.map(o=>`<li><b>${o[1]}</b><span>${o[0]==='Photography'?tr('Photography','Fotografi'):tr('Short film','Film pendek')}</span></li>`).join('')}</ul>`)
 +sec(['Skills','Keterampilan'],`<div class="trio"><div><h4>Software</h4>${SKILL.join('<br>')}</div><div><h4>${tr('Equipment','Peralatan')}</h4>${KIT.join('<br>')}</div><div><h4>${tr('Languages','Bahasa')}</h4>${tr('Indonesian<br>English','Indonesia<br>Inggris')}</div></div>`);
 const big=$('.tech strong');seen(big,on=>{if(on&&!counted){counted=true;count(big)}},{threshold:.6})};

/* ---------- kontak: satu paragraf yang diisi ---------- */
const CRAFT=[['photography','fotografi'],['videography','videografi'],['video editing','editing video'],['short film','film pendek'],['design','desain']];
const IDEAS=[["it's a sweet seventeen and we want it to feel warm...",'we have a new product and need photos for the launch...','I want my wedding to look like a film...'],['ini acara sweet seventeen dan kami ingin suasananya hangat...','kami punya produk baru dan butuh foto untuk launching...','aku ingin video pernikahanku terasa seperti film...']];
const form=()=>{const o=['fn','fw','fe','fd','fm'].map(i=>$('#'+i)?.[i==='fw'?'selectedIndex':'value']??'');const i=(id,ph,x='')=>`<input id="${id}" placeholder="${ph}" aria-label="${ph}" ${x}>`,sel=`<select id="fw" aria-label="${tr('Service','Bidang')}">${CRAFT.map(c=>`<option>${T(c)}</option>`).join('')}</select>`,area=`<textarea id="fm" rows="2" aria-label="${tr('Tell me about it','Ceritakan idemu')}"></textarea>`;
 $('#ask').innerHTML=tr(`<p>Hi Aivel, my name is ${i('fn','your name','required autocomplete="name"')} and I'm interested in your ${sel} work. I'm planning ${i('fe','an event or project')} around <button type="button" id="fd" aria-haspopup="dialog" aria-expanded="false"></button> and I'd love to have you on board. Let me tell you a bit more,</p>${area}`,`<p>Halo Aivel, namaku ${i('fn','nama kamu','required autocomplete="name"')} dan aku tertarik dengan karya ${sel} kamu. Aku sedang merencanakan ${i('fe','acara atau proyek')} sekitar tanggal <button type="button" id="fd" aria-haspopup="dialog" aria-expanded="false"></button> dan ingin mengajak kamu bekerja sama. Jadi begini,</p>${area}`)+`<button class="btn">${tr('Send on WhatsApp','Kirim lewat WhatsApp')}</button>`;
 ['fn','fw','fe','fd','fm'].forEach((k,j)=>{if(o[j]!=='')$('#'+k)[k==='fw'?'selectedIndex':'value']=o[j]});closeCal();dateText();fit()};
/* ---------- kalender: hari ini dan tanggal yang sudah lewat tidak bisa dipilih ---------- */
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,day=s=>new Date(s+'T00:00'),besok=()=>{const n=new Date;return new Date(n.getFullYear(),n.getMonth(),n.getDate()+1)};
const nice=s=>day(s).toLocaleDateString(tr('en-GB','id-ID'),{day:'numeric',month:'long',year:'numeric'}),cal=$('#cal');let calAt=null;
const dateText=()=>{const b=$('#fd');if(b.value&&day(b.value)<besok())b.value='';b.textContent=b.value?nice(b.value):tr('choose a date','pilih tanggal');b.classList.toggle('set',!!b.value);b.setAttribute('aria-label',tr('Date: ','Tanggal: ')+b.textContent)};
const drawCal=()=>{const y=calAt.getFullYear(),m=calAt.getMonth(),lo=besok(),loc=tr('en-GB','id-ID'),pick=$('#fd').value,n=new Date(y,m+1,0).getDate(),gap=(new Date(y,m,1).getDay()+6)%7;
 cal.innerHTML=`<header><button type="button" data-go="-1" aria-label="${tr('Previous month','Bulan sebelumnya')}" ${new Date(y,m,1)<=lo?'disabled':''}>←</button><b aria-live="polite">${calAt.toLocaleDateString(loc,{month:'long',year:'numeric'})}</b><button type="button" data-go="1" aria-label="${tr('Next month','Bulan berikutnya')}">→</button></header><div class="days">`
 +Array.from({length:7},(_,i)=>`<i>${new Date(2024,0,1+i).toLocaleDateString(loc,{weekday:'short'})}</i>`).join('')
 +Array.from({length:n},(_,i)=>{const d=new Date(y,m,i+1),s=iso(d);return`<button type="button" data-d="${s}" ${i?'':`style="grid-column:${gap+1}"`} aria-label="${nice(s)}" aria-pressed="${s===pick}" ${d<lo?'disabled':''}>${i+1}</button>`}).join('')+'</div>'};
const openCal=()=>{const b=$('#fd'),lo=besok(),d=b.value?day(b.value):lo;calAt=new Date(d.getFullYear(),d.getMonth(),1);cal.setAttribute('aria-label',tr('Choose a date','Pilih tanggal'));drawCal();cal.hidden=false;b.setAttribute('aria-expanded','true');
 const P=$('#contact').getBoundingClientRect(),r=b.getBoundingClientRect(),w=cal.offsetWidth,pad=parseFloat(getComputedStyle($('#contact')).paddingLeft);cal.style.left=clamp(r.left-P.left,pad,P.width-pad-w)+'px';cal.style.top=r.bottom-P.top+10+'px';
 cal.scrollIntoView({block:'nearest'});(cal.querySelector('[aria-pressed=true]')||cal.querySelector('[data-d]:not([disabled])'))?.focus({preventScroll:true})};
const closeCal=back=>{if(cal.hidden)return;cal.hidden=true;$('#fd').setAttribute('aria-expanded','false');back&&$('#fd').focus({preventScroll:true})};
$('#ask').addEventListener('click',e=>{if(e.target.closest('#fd'))cal.hidden?openCal():closeCal()});
cal.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.d){$('#fd').value=b.dataset.d;dateText();closeCal(true);return nudge($('#fd'),[{opacity:0},{opacity:1}])}const g=b.dataset.go;calAt.setMonth(calAt.getMonth()+ +g);drawCal();const n=cal.querySelector(`[data-go="${g}"]`);(n.disabled?cal.querySelector('[data-go="1"]'):n).focus({preventScroll:true})});
cal.addEventListener('keydown',e=>{const k={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key],b=e.target.closest('[data-d]');if(!k||!b)return;e.preventDefault();const d=day(b.dataset.d);d.setDate(d.getDate()+k);if(d<besok())return;if(d.getMonth()!==calAt.getMonth()){calAt=new Date(d.getFullYear(),d.getMonth(),1);drawCal()}cal.querySelector(`[data-d="${iso(d)}"]`).focus()});
addEventListener('keydown',e=>{if(e.key==='Escape')closeCal(true)});document.addEventListener('pointerdown',e=>{if(!e.target.closest('#cal,#fd'))closeCal()});document.addEventListener('focusin',e=>{if(!e.target.closest('#cal,#fd'))closeCal()});addEventListener('resize',()=>closeCal());addEventListener('hashchange',()=>closeCal());
const fit=()=>{['fn','fe'].forEach(k=>{const e=$('#'+k);e.style.width=Math.max(e.value.length,e.placeholder.length)+1.5+'ch'});const s=$('#fw');s.style.width=T(CRAFT[s.selectedIndex]).length+2.6+'ch'};$('#ask').addEventListener('input',fit);
let ti=0,tc=0;setInterval(()=>{const f=$('#fm');if(!f||f.value||document.activeElement===f){if(f)f.placeholder='';return}const s=IDEAS[L][ti%3];if(calm){f.placeholder=s;return}tc++;if(tc>s.length+34){tc=0;ti++}f.placeholder=s.slice(0,tc)+(tc<s.length?'|':'')},55);
$('#ask').onsubmit=e=>{e.preventDefault();if($('#fd').value&&day($('#fd').value)<besok()){dateText();return openCal()}const v=s=>$(s).value.trim(),d=v('#fd')?nice(v('#fd')):'',ev=v('#fe');
 const plan=ev||d?tr(` I'm planning ${ev||'something'}${d?` around ${d}`:''} and I'd love to have you on board.`,` Aku sedang merencanakan ${ev||'sesuatu'}${d?` sekitar tanggal ${d}`:''} dan ingin mengajak kamu bekerja sama.`):'';
 const m=tr(`Hi Aivel, my name is ${v('#fn')} and I'm interested in your ${v('#fw')} work.`,`Halo Aivel, namaku ${v('#fn')} dan aku tertarik dengan karya ${v('#fw')} kamu.`)+plan+(v('#fm')?'\n\n'+v('#fm'):'');window.open('https://wa.me/6287789517625?text='+encodeURIComponent(m),'_blank','noopener');note('Kirim form WhatsApp: '+CRAFT[$('#fw').selectedIndex][1]);
 const b=$('#ask .btn');b.textContent=tr('Opening WhatsApp...','Membuka WhatsApp...');setTimeout(()=>b.textContent=tr('Send on WhatsApp','Kirim lewat WhatsApp'),2500)};

/* ---------- statistik (Umami, tanpa cookie). Nama dan pesan dari form tidak pernah dikirim ---------- */
const later=[],told=new Set,send=f=>{if(window.umami)f();else if(later.length<40)later.push(f)},note=n=>send(()=>umami.track(n)),once=n=>{if(!told.has(n)){told.add(n);note(n)}};
addEventListener('load',()=>later.splice(0).forEach(send));
let viewed=0;const view=p=>{const first=!viewed++,url=(p?`/${p.type}/${p.id}`:'/')+(first?location.search:''),title=p?[].concat(p.t)[0]:'Homepage';send(()=>umami.track(x=>({...x,url,title,referrer:first?x.referrer:''})))};
[['photo','Fotografi'],['video','Videografi'],['edit','Video Editing'],['film','Film Pendek'],['design','Desain'],['about','Tentang'],['cv','CV'],['contact','Kontak']].forEach(([id,n])=>{let t;seen($('#'+id),on=>{clearTimeout(t);if(on)t=setTimeout(()=>once('Lihat bagian: '+n),2000)},{rootMargin:'-49% 0px -49% 0px'})});
let secs=0;const marks={15:'15 detik',30:'30 detik',60:'1 menit',120:'2 menit',300:'5 menit',600:'10 menit'};setInterval(()=>{if(!document.hidden&&marks[++secs])note('Bertahan '+marks[secs])},1000);
document.addEventListener('play',e=>{const v=e.target;if(v.controls){const x=[SHOOT,...EDIT].find(x=>v.src.endsWith(`/${x.id}.mp4`));x&&once('Putar video: '+[].concat(x.t)[0])}},true);
document.addEventListener('click',e=>{const a=e.target.closest('#links a');if(a)note('Klik kontak: '+(/instagram/.test(a.href)?'Instagram':/tiktok/.test(a.href)?'TikTok':/wa\.me/.test(a.href)?'WhatsApp':'Email'))});
/* buka aivelverall.com/?saya supaya kunjungan pemilik tidak ikut dihitung; ?saya=0 untuk membatalkan */
const own=new URLSearchParams(location.search).get('saya');if(own!==null)try{if(own==='0')localStorage.removeItem('umami.disabled');else localStorage.setItem('umami.disabled','1');alert(own==='0'?'Kunjungan dari perangkat ini dihitung lagi di statistik.':'Kunjungan dari perangkat ini tidak dihitung di statistik.')}catch(e){}

/* ---------- halaman project ---------- */
const ALL=[...PHOTO.map(p=>({...p,type:'photo'})),...EDIT.map(p=>({...p,type:'edit'})),...FILM.map(p=>({...p,type:'film'})),...DESIGN.map(p=>({...p,type:'design'}))];let cur=null;
const lit=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('lit');lit.unobserve(e.target)}}),{threshold:.12});
/* foto berdiri tiga sebaris, foto mendatar dua sebaris, bergantian */
const rows=im=>{const a=im.map((x,i)=>[...x,i]),P=a.filter(x=>x[1]<x[2]),W=a.filter(x=>x[1]>=x[2]),out=[];let p=im[0][1]<im[0][2];while(P.length||W.length){const s=p&&P.length||!W.length?P.splice(0,P.length===4?2:3):W.splice(0,W.length===3?3:2);out.push(s);p=!p}return out};
const gallery=p=>{const im=DIM[p.id];if(p.cap)return`<div class="tales">${im.map(([n],i)=>{const c=p.cap[i];return`<article class="row ${ratio(n)>1?'wide':''}"><button data-i="${i}" aria-label="${esc(c.t)}">${pic(n)}</button><div><h2>${c.t}</h2><p class="meta">${c.at}</p>${c.aw?gold([c.aw]):''}<p>${T(c.s)}</p></div></article>`}).join('')}</div>`;
 return`<div class="story">${rows(im).map(r=>`<div class="row ${r[0][1]<r[0][2]?'p':'w'}">${r.map(([n,w,h,i])=>`<button data-i="${i}" style="--r:${w/h}" aria-label="${tr('Open photo ','Buka foto ')}${i+1}">${pic(n)}</button>`).join('')}</div>`).join('')}</div>`};
const body=p=>{if(p.type==='photo')return gallery(p);
 if(p.type==='film')return`<div class="player">${online?`<iframe src="https://www.youtube-nocookie.com/embed/${p.yt}?rel=0&playsinline=1${auto?'&autoplay=1':''}" title="${esc(p.t)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`:`<div class="still">${pic(p.w||p.p)}<p>${tr('The film plays right here once the website is online.','Film diputar langsung di sini saat website sudah online.')}</p></div>`}</div><div class="credits"><div><h2>${tr('The story','Cerita')}</h2><p>${T(p.s)}</p></div><div><h2>${tr('The team','Tim')}</h2><dl>${p.cr.map(c=>`<dt>${c[0]}</dt><dd>${c[1].split('|').map(n=>n==='Aivel Verall'?`<mark>${n}</mark>`:n).join('<br>')}</dd>`).join('')}</dl></div></div>`;
 if(p.type==='edit')return`<div class="player ${p.v?'tall':''}"><video controls playsinline preload="metadata" poster="img/frame-${p.id}.jpg" src="video/${p.id}.mp4"></video></div>`;
 return`<button class="bigposter" data-poster>${pic(p.img)}</button><p class="center"><a class="btn" href="#/${p.film}">${tr('See the film','Lihat film')}</a></p>`};
const thumb=n=>n.type==='photo'?pic(n.cover,'-s'):n.type==='film'?pic(n.w||n.p,'-s'):n.type==='edit'?`<img src="img/frame-${n.id}.jpg" alt="" loading="lazy">`:pic(n.img,'-s');
const drawPage=()=>{const p=cur;$('#page').classList.toggle('side',!!p.v);const g=ALL.filter(x=>x.type===p.type),n=g[(g.indexOf(p)+1)%g.length];
 $('#page').innerHTML=`<header><div><h1>${teal(T(p.t))}</h1>${p.aw?gold(p.type==='film'?p.aw:[p.aw],p.awat):''}</div>${p.type==='film'?'':`<p>${T(p.s)}</p>`}${p.type==='film'?filmFacts(p):facts(p.m)}</header>${body(p)}<a class="next" href="#/${n.id}"><span>${tr('Interested in other projects?','Tertarik melihat project lainnya?')}</span>${thumb(n)}<b>${teal(T(n.t))}</b></a>`;$$('#page .row').forEach(r=>lit.observe(r));document.title=T(p.t)+' | Aivel Verall';auto=false};
$('#page').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)openBox(cur.id,+b.dataset.i);if(e.target.closest('[data-poster]'))openBox(null,0,[cur.img])});

/* ---------- pindah halaman: Back selalu kembali ke tempat project diklik ---------- */
let depth=0,spot=null,leaving=false;
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#/"]');if(a&&!cur)spot=scrollY},true);
const route=first=>{leaving=false;const m=location.hash.match(/^#\/([\w-]+)$/),p=m&&ALL.find(x=>x.id===m[1]),st=history.state;
 const fresh=!st||st.d===undefined;depth=fresh?(p&&first!==true?depth+1:0):st.d;if(fresh)try{history.replaceState({d:depth},'')}catch(e){}
 const act=()=>{stopAll();const from=cur;if(p){cur=p;$('#site').hidden=true;$('#page').hidden=false;drawPage();scrollTo({top:0,behavior:'instant'});$('#page').focus({preventScroll:true})}
  else{const was=cur,id=location.hash.slice(1),t=id&&document.getElementById(id);cur=null;$('#page').hidden=true;$('#page').innerHTML='';$('#site').hidden=false;document.title='Aivel Verall | Creative Visual Media';
   if(was||first===true){const y=!fresh&&spot!==null&&was?spot:t?t.offsetTop:0;scrollTo({top:y,behavior:'instant'})}else if(!fresh&&t)t.scrollIntoView()}
  if(first===true||p||from)view(p);
  $('#back').hidden=!p;document.body.classList.toggle('inpage',!!p);grow()};
 if(first===true||calm||(!p&&!cur))return act();const s=$('#shut');s.classList.remove('go');void s.offsetWidth;s.classList.add('go');setTimeout(act,280)};
const stopAll=()=>{$$('#site video').forEach(v=>clips.includes(v)||v.pause());if(cinema.open)cinema.close();if(box.open)box.close()};
addEventListener('hashchange',()=>route());
$('#back').onclick=()=>{if(leaving)return;if(depth>0){leaving=true;setTimeout(()=>leaving=false,1500);history.go(-depth)}else location.hash=cur?cur.type:'home'};

/* foto besar */
const box=$('#box');let bi=0,bl=[],bc=null;const openBox=(id,i,list)=>{bl=list||DIM[id].map(x=>x[0]);bc=cur&&cur.id===id&&cur.cap;show(i)};
const show=i=>{const way=box.open?Math.sign(i-bi):0;bi=(i+bl.length)%bl.length;const g=$('#box img');g.src=`img/${bl[bi]}.jpg`;g.decode().then(()=>nudge(g,[{opacity:0,transform:way?`translateX(${way*46}px)`:'scale(.95)'},{opacity:1,transform:'none'}]),()=>{});g.alt=bc?bc[bi].t:'';$('#box p').textContent=bc?bc[bi].t:bl.length>1?`${bi+1} / ${bl.length}`:'';$$('#box .pv,#box .nx').forEach(b=>b.hidden=bl.length<2);if(!box.open)box.showModal()};
$('#box .pv').onclick=()=>show(bi-1);$('#box .nx').onclick=()=>show(bi+1);$('#box .cl').onclick=()=>box.close();box.onclick=e=>{if(e.target===box)box.close()};box.onkeydown=e=>{if(e.key==='ArrowRight')show(bi+1);if(e.key==='ArrowLeft')show(bi-1)};
let bx=0;box.onpointerdown=e=>bx=e.clientX;box.onpointerup=e=>{const d=e.clientX-bx;if(Math.abs(d)>60)show(bi-Math.sign(d))};

/* ---------- bahasa ---------- */
const words=()=>{document.documentElement.lang=tr('en','id');$$('[data-id]').forEach(e=>{e.dataset.en??=e.textContent;e.textContent=L?e.dataset.id:e.dataset.en});$$('#lang button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.l===L));
 drawPhoto();filmInfo();$('#up').setAttribute('aria-label',tr('Back to top','Kembali ke atas'));go.setAttribute('aria-label',tr('Play with sound','Putar dengan suara'));screenBtn.setAttribute('aria-label',tr('Play with sound','Putar dengan suara'));
 $('#shootinfo').innerHTML=`<div><h3>${SHOOT.t}</h3><p>${T(SHOOT.s)}</p></div>${facts(SHOOT.m)}`;
 $('#editlist').innerHTML=EDIT.map((v,i)=>`<li><a href="#/${v.id}" data-i="${i}"><b>${teal(T(v.t))}</b><span>${T(v.at)}</span></a></li>`).join('');const k=Math.max(ed,0);ed=-1;edit(k);
 $('#posters').innerHTML=DESIGN.map(d=>`<a href="#/${d.id}">${pic(d.img)}<b>${T(d.t)}</b><span>${tr('Film poster','Poster film')}</span></a>`).join('');$$('#posters a').forEach(a=>tilt(a,12));moods();
 $('#names2').innerHTML=TOGETHER.map(c=>`<li>${c}</li>`).join('');cv();form();if(cur)drawPage()};
$('#lang').onclick=e=>{const b=e.target.closest('button');if(!b||+b.dataset.l===L)return;L=+b.dataset.l;words();nudge($(cur?'#page':'#site'),[{opacity:.15},{opacity:1}],500);note('Ganti bahasa: '+(L?'Indonesia':'Inggris'));try{localStorage.lang=L}catch(e){}};
try{L=+localStorage.lang||0}catch(e){}
paint();words();setMark(0,1,true);addEventListener('resize',()=>{paint();grow()});
const navs=$$('#top nav a:not(.homelink)'),spy=()=>{const y=innerHeight*.45,c=$('#contact').getBoundingClientRect().top<y?'contact':$('#about').getBoundingClientRect().top<y?'about':$('#work').getBoundingClientRect().top<y?'work':'';navs.forEach(a=>a.classList.toggle('on',!cur&&a.hash==='#'+c))};addEventListener('scroll',()=>requestAnimationFrame(spy),{passive:true});

/* ---------- kembali ke atas: baru muncul setelah lewat sekitar satu layar ---------- */
const up=$('#up'),lift=()=>{const on=scrollY>innerHeight*1.1;up.classList.toggle('on',on);up.inert=!on;up.style.setProperty('--p',clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight),0,1))};addEventListener('scroll',lift,{passive:true});addEventListener('resize',lift);
up.onclick=()=>{scrollTo({top:0});(cur?$('#page'):$('#top .logo')).focus({preventScroll:true})};lift();

/* ---------- gerakan kecil ---------- */
document.addEventListener('touchstart',()=>{},{passive:true}); /* iPhone baru menampilkan efek tekan kalau ini ada */
/* tombol sedikit tertarik ke arah kursor */
if(fine&&!calm){let near5=null;document.addEventListener('pointermove',e=>{const b=e.target.closest?.('.btn');if(near5&&near5!==b)near5.style.translate='';near5=b;if(b){const r=b.getBoundingClientRect();b.style.translate=`${clamp((e.clientX-r.left-r.width/2)*.12,-8,8)}px ${clamp((e.clientY-r.top-r.height/2)*.2,-5,5)}px`}})}
/* angka menghitung naik saat pertama kali terlihat */
const count=el=>{const n=+el.textContent,t0=performance.now();if(calm||!n)return;const f=t=>{const k=clamp((t-t0)/900,0,1);el.textContent=Math.round(n*(1-(1-k)**3));if(k<1)requestAnimationFrame(f)};el.textContent=0;requestAnimationFrame(f)};
const countOnce=(q,all)=>{let done=false;seen($(q),on=>{if(on&&!done){done=true;$$(all).forEach(count)}},{threshold:.2})};countOnce('#want','#want i');
/* garis di daftar editing berjalan mengikuti video yang sedang diputar */
$$('#screen video').forEach((v,i)=>v.addEventListener('timeupdate',()=>{if(i===ed&&v.duration)$$('#editlist a')[i].style.setProperty('--p',v.currentTime/v.duration)}));
/* nama belum diisi: kolomnya menggeleng pelan */
$('#ask').addEventListener('invalid',e=>nudge(e.target,[0,-7,6,-4,2,0].map(x=>({transform:`translateX(${x}px)`})),420),true);
