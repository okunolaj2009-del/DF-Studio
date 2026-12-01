const I={room:'assets/images/room.webp',law:'assets/images/law.webp',dress:'assets/images/dress.webp',kid1:'assets/images/kid1.webp',kid2:'assets/images/kid2.webp',fish:'assets/images/fish.webp',man:'assets/images/man.webp',queen:'assets/images/queen.webp',director:'assets/images/director.webp',exp:'assets/images/gallery/g09.webp'};
const G=[
{i:'law',t:'Professional',q:'Your title. Your story. Framed with power.',d:'Call-to-bar, graduation and executive portraits with a polished, commanding finish.'},
{i:'dress',t:'Portrait',q:'Confidence looks good in every frame.',d:'Soft studio light and a pose that feels like you on your best day.'},
{i:'kid1',t:'Kids',q:'Their laughter, kept forever.',d:'Relaxed sessions where real joy becomes your favourite print.'},
{i:'kid2',t:'Kids',q:'Every child deserves a spotlight.',d:'Dramatic light and big personality, captured with patience.'},
{i:'fish',t:'Editorial',q:'Bold. Poised. Impossible to scroll past.',d:'Fashion-forward concepts with considered direction and styling.'},
{i:'man',t:'Heritage',q:'Culture worn proudly, captured beautifully.',d:'Agbada, aso-oke and traditional wear photographed with dignity.'},
{i:'queen',t:'Kids',q:'Little queens deserve royal frames.',d:'Birthdays and milestones turned into portraits they will treasure.'}];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
{const u=new URL(I.room,location.href).href;$$('.studio').forEach(e=>{e.style.backgroundImage=`linear-gradient(rgba(0,0,0,.28),rgba(0,0,0,.5)),url("${u}")`})}
$$('[data-i]').forEach(e=>e.src=I[e.dataset.i]);
$('#gal').innerHTML=G.map((g,n)=>`<article class="shot ${n%2?'rev':''}"><div class="ph rv"><img src="${I[g.i]}" alt="${g.t} portrait"></div><div class="cap rv"><span class="tag">0${n+1} / ${g.t}</span><blockquote>“${g.q}”</blockquote><p>${g.d}</p><button class="btn" data-book="${g.t}">Book this look</button></div></article>`).join('');
/* router + skeleton */
const pages=['home','gallery','photos','prices','contact','director','experience'];let cur=null,tm;
function show(h,r){if(h===cur)return;if(cur)pos[cur]=scrollY;cur=h;clearTimeout(tm);
pages.forEach(p=>$('#pg-'+p).classList.remove('on'));$('#sk').classList.add('on');scrollTo(0,0);
document.body.classList.toggle('light',['gallery','prices','director'].includes(h));
$$('[data-nav]').forEach(a=>a.classList.toggle('act',a.dataset.nav===h));
tm=setTimeout(()=>{$('#sk').classList.remove('on');$('#pg-'+h).classList.add('on');if(r)scrollTo(0,pos[h]||0);reveal();if(h==='home')count()},800)}
function route(r){let h=location.hash.slice(1);if(!pages.includes(h))h='home';show(h,r)}
if('scrollRestoration' in history)history.scrollRestoration='manual';
let pos={},ovOpen=0,skip=0,armed=0;
try{if(!(history.state&&history.state.p)){history.replaceState({root:1},'',location.href);history.pushState({p:1},'',location.href)}}catch(_){}
route();
addEventListener('popstate',e=>{const s=e.state||{};
if(ovOpen){ovOpen=0;$('#md').classList.remove('on');$('#lb').classList.remove('on');return}
if(skip){skip=0;return}
if(s.root){if(armed){armed=0;history.go(-1);return}armed=1;toast('Swipe back again to leave the site');setTimeout(()=>{armed=0},2500);try{history.pushState({p:1},'',location.href)}catch(_){}return}
route(1)});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();const h=a.getAttribute('href').slice(1);if(!pages.includes(h))return;if(h===cur){scrollTo({top:0,behavior:'smooth'});return}try{history.pushState({p:1},'','#'+h);route(0)}catch(_){location.hash=h}});
let io;function reveal(){const els=$$('.page.on .rv');if(!('IntersectionObserver'in window)){els.forEach(e=>e.classList.add('in'));return}
io&&io.disconnect();io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});els.forEach(e=>{e.classList.remove('in');io.observe(e)})}
function count(){const el=$('#rn');let t0=null;(function f(t){t0=t0||t;const p=Math.min((t-t0)/1500,1);el.textContent=(5*(1-Math.pow(1-p,3))).toFixed(1);if(p<1)requestAnimationFrame(f)})(performance.now())}
function toast(m){const t=$('#ts');t.textContent=m;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),3000)}
/* booking */
const types=['Portrait','Professional','Kids','Heritage','Editorial','Family','Event','360° Photobooth'];
let pick=types[0],step=0;
$('#chips').innerHTML=types.map((t,i)=>`<button class="chip ${i?'':'on'}">${t}</button>`).join('');
$('#chips').onclick=e=>{const c=e.target.closest('.chip');if(!c)return;$$('.chip').forEach(x=>x.classList.remove('on'));c.classList.add('on');pick=c.textContent};
function go(n){step=n;if(n===1)$('#pkn').textContent='Selected: '+pick;$$('.st').forEach(s=>s.classList.toggle('on',+s.dataset.s===n));$$('.dots i').forEach((d,i)=>d.classList.toggle('on',i<=n))}
function openM(t){const m=types.find(x=>t&&x===t);if(m){pick=m;$$('.chip').forEach(c=>c.classList.toggle('on',c.textContent===m))}go(0);showOv('#md')}
const closeM=()=>hideOv();
function showOv(s){$(s).classList.add('on');if(!ovOpen){ovOpen=1;try{history.pushState({ov:1},'',location.href)}catch(_){}}}
function hideOv(){const w=ovOpen;$('#md').classList.remove('on');$('#lb').classList.remove('on');if(w){ovOpen=0;skip=1;history.back()}}
document.addEventListener('click',e=>{const tb=e.target.closest('.pt');if(tb){rp(+tb.dataset.t);return}const k=e.target.closest('[data-pkg]');if(k){pick=k.dataset.pkg;go(1);showOv('#md');return}const b=e.target.closest('[data-book]');if(b){openM(b.dataset.book);return}
if(e.target.closest('[data-back]'))go(step-1);
if(e.target.closest('[data-next]')){if(step===1){const n=$('#bn').value.trim(),p=$('#bp').value.trim();if(!n||!p){toast('Please add your name and phone number');return}
const d=$('#bd').value||'a date to be confirmed';$('#sum').textContent=`${n}, your booking (${pick}) for ${d} is ready. Send it on WhatsApp and we’ll confirm your slot.`;
$('#wa').href='https://wa.me/2348034327804?text='+encodeURIComponent(`Hello DF+ Studio, I’m ${n} (${p}). I’d like to book: ${pick}, on ${d}.`)}go(step+1)}
if(e.target===$('#md')||e.target.closest('#mx'))closeM();
const im=e.target.closest('.ph img,.work img,.gl img');if(im){$('#lb img').src=im.src;showOv('#lb')}
if(e.target.closest('#lb'))hideOv()});
addEventListener('keydown',e=>{if(e.key==='Escape')hideOv();});
$('#cf').onsubmit=e=>{e.preventDefault();const f=e.target;location.href=`mailto:defunconnectplus@gmail.com?subject=${encodeURIComponent('Message from '+f.n.value)}&body=${encodeURIComponent(f.m.value+'\n\n'+f.c.value)}`;toast('Thank you. Your message is on its way.');f.reset()};

const C=[
{l:'Events',t:'Event Packages',s:'Your special day, our priority.',p:[
['Basic Event','₦450,000',['1 photographer + 1 videographer','Full event day coverage','Soft copies of event pictures','Online gallery','Highlight film']],
['Classic Event','₦550,000',['2 photographers + 1 videographer','Full event day coverage','150+ professionally edited images','Wedding photobook (10×20, 20 pages)','Online gallery','Highlight film']],
['Signature Event','₦850,000',['2 photographers + 2 videographers','Full event day coverage','300+ professionally edited images','Pre-wedding shoot / Family frame','Online gallery','Event photobook (12×20, 30 pages)','One beautiful photo frame (16×20)','Cinematic highlight film & full video in a flashdrive']],
['Luxury Photography','₦1,200,000',['2 photographers + 2 videographers + drone coverage','Full event day coverage','500 professionally edited images','Online gallery','One beautiful photo frame (20×24)','Wedding photobook (12×24, 40 pages)','Teaser + cinematic films + uploaded to YouTube']]]},
{l:'NYSC POP',t:'NYSC Passing Out (POP) Photoshoot Packages',s:'You served. You survived. You made memories.',p:[
['POP Solo','₦30,000',['1 outfit (NYSC uniform)','Individual session','NYSC props & creative poses','4 edited images'],'For the corps member who wants to document the moment.'],
['POP Duo','₦50,000',['2 corps members','1 outfit per person','Individual portraits','3 edited images per person','2 edited images together'],'Two corpers, one unforgettable chapter.'],
['POP Squad','₦90,000',['3–4 corps members','1 outfit per person','Individual portraits','2 edited images per person','3 group photographs'],'For your camp crew, CDS friends and squad.'],
['POP Crew','₦125,000',['5–6 corps members','1 outfit per person','Individual portraits','2 edited images per person','4 group photographs'],'The bigger crew. The bigger memories.']],
a:[['Extra Edited Image','₦5,000'],['Digital Print out','₦5,000'],['BTS Video','₦25,000'],['Make up','₦25,000'],['12×16 Woodstick Frame','₦20,000']]},
{l:'Convocation',t:'Convocation Packages',s:'Celebrate your next chapter. Graduation in style.',p:[
['The Solo Grad','₦30,000',['1 outfit','An individual session','Graduation gown and props','4 edited images']],
['The Grad Duo','₦50,000',['2 graduates','1 outfit per person','Graduation gown and props','3 edited individual images per graduate','1 edited image of both graduates together']],
['The Grad Squad','₦90,000',['3–4 graduates','1 outfit per person','Graduation gown and props','3 edited individual images per graduate','3 edited group images']],
['The Grad Crew','₦125,000',['5–6 graduates','1 outfit per person','Graduation gown and props','2 edited individual images per graduate','4 edited group images']],
['The Family Moment','₦45,000',['1 outfit for the graduate','Up to 3 family members','Graduation gown and props','5 edited images','Graduate portraits and family combinations']],
['The Family Legacy','₦70,000',['2 outfits for the graduate','Up to 5 family members','Graduation gown and props','5 edited images','Graduate portraits and family combinations']],
['The Complete Grad','₦50,000',['1 outfit','An individual session','Graduation gown and props','30–45 secs BTS video','4 edited images']],
['The Grad Story','₦70,000',['1 outfit','An individual session','Graduation gown and props','30–45 secs BTS video','Full make-up session','4 edited images']]],
a:[['Extra Edited Image','₦5,000'],['Digital Print out','₦5,000'],['BTS Video','₦25,000'],['Make up','₦25,000'],['12×16 Woodsticker Frame','₦20,000']]},
{l:'Little Moment',t:'Little Moment Collection',s:'…Because every child deserves to shine.',p:[
['The Little Star','₦20,000',['1 outfit','20-min session','1 backdrop','3 edited images','2 unedited images','Simple props'],'For parents who want beautiful memories without a big budget.'],
['Sweet Moments','₦35,000',['2 outfits','30-min session','2 backdrop setups','5 edited images','5 unedited images','Access to studio props','Parent & child pics'],'For birthdays, milestone pictures and everyday childhood portraits.'],
['Birthday Magic','₦50,000',['2–3 outfits','45-min session','Birthday-themed setup','Cake smash (client provides cake)','8 edited images','All unedited pictures','Parents’ pictures','Birthday props'],'Designed to make birthdays feel like an event.'],
['Tiny Royalty','₦75,000',['3 outfits','60-min session','2 creative sets','12 edited images','All unedited pictures','Parent & sibling pics','Birthday/milestone theme','12×16 framed portrait'],'A premium experience for parents who want more variety.'],
['Childhood Story','₦120,000',['3–4 outfits','Up to 90-min session','3 creative sets','15 edited images','All unedited pictures','Family portraits','12×16 framed print','30–60s BTS video','Priority image delivery'],'A complete storytelling experience.']],
a:[['Extra Edited Image','₦5,000'],['Extra Outfit','₦10,000'],['Digital Print-out','₦5,000'],['12×16 Frame','₦20,000'],['Cake Smash Session','₦45,000'],['Special Birthday Set Design','From ₦80,000']]},
{l:'Family',t:'Family Shoot Packages',s:'Timeless moments. Beautiful memories. Captured together.',p:[
['Classic Family Moments','₦50,000',['Up to 3 family members','1 outfit change','45 minutes studio session','6 retouched digital images','All soft copies (unedited)','Same-day selection'],'Perfect for small families who want beautiful memories on a budget.'],
['Premium Family Vibes','₦75,000',['Up to 4 family members','2 outfit changes','1.5 hours studio session','10 retouched digital images','All soft copies (unedited)','Same-day selection','Complimentary A4 wall frame','45–60 sec family highlight video (cinematic edit with background music)'],'For families who want more variety and style.'],
['Luxury Family Experience','₦120,000',['Up to 6 family members','3 outfit changes','2 hours studio session','15 retouched digital images','All soft copies (unedited)','Same-day selection','2 complimentary A4 wall frames','Short behind-the-scenes video clip','60–90 sec family documentary-style video (combining highlights + BTS moments)'],'The full package for families who want the best memories captured.']],
a:[['Extra Family Member','₦10,000 each'],['Extra Retouched Image','₦5,000 each'],['Outdoor / Location Shoot','+₦50,000'],['Upgrade to Large Wall Frame','+₦55,000'],['Longer Family Video (90sec+)','+₦100,000']]},
{l:'Celebration',t:'Celebration Packages',s:'Because every milestone deserves beautiful memories. Studio portraits, birthday shoots, milestone celebrations and family moments.',p:[
['Celebration Basic','₦15,000',['1 outfit','15 minutes session','3 edited pictures (soft copies)','2 unedited pictures']],
['Basic Standard','₦20,000',['2 outfits','30 minutes session','4 edited pictures (soft copies)','2 unedited pictures']],
['Celebration Standard','₦30,000',['2 outfits','30 minutes session','6 edited pictures (soft copies)','3 unedited pictures']],
['Precious Moment Basic','₦40,000',['3 outfits','30 minutes session','6 edited pictures (soft copies)','3 unedited pictures']],
['Something Special','₦60,000',['3 outfits','1 hour session','6 edited pictures (soft copies)','3 unedited pictures','30 seconds reel','A4 framed print']],
['Precious Moment Standard','₦80,000',['4 outfits','1 hour session','8 edited pictures (soft copies)','3 unedited pictures','1 minute reel','A4 framed print']],
['Extra Special','₦120,000',['5 outfits','1 hour 30 minutes session','10 edited pictures (soft copies)','4 unedited pictures','60 seconds reel','16×12 framed print'],'',1]]},
{l:'Photobooth',t:'360 Photobooth Packages',s:'Ordinary parties are good… but parties with a 360° Photo Booth? Unforgettable!',p:[
['Silver Package (3 hrs)','₦150,000',['Red carpet','Silver shining','Stone masks','Pro lighting set-up']],
['Classic Package (5 hrs)','₦270,000',['Red carpet','Silver shining','Stone masks','Pro lighting set-up','Money gun (currency dollars)','Free 1 minute drone event / moment coverage']]]}];
const IC=[[/photographer|drone/i,'cam'],[/video|film|reel|clip|teaser|bts/i,'play'],[/photobook/i,'book'],[/print.?out/i,'print'],[/frame|woodstick/i,'frame'],[/gallery/i,'globe'],[/outfit|gown|uniform/i,'shirt'],[/make.?up|prop|backdrop|set|cake|theme|poses/i,'star'],[/location|outdoor/i,'pin'],[/image|picture|pic|portrait|retouch|cop|photo|delivery/i,'img'],[/min|hour|session/i,'clock'],[/coverage|day|selection/i,'cal'],[/member|graduate|family|sibling|corps|parent/i,'users']];
const ico=t=>`<svg class="i"><use href="#ic-${(IC.find(r=>r[0].test(t))||[0,'check'])[1]}"/></svg>`;
$('#pt').innerHTML=C.map((c,i)=>`<button class="pt ${i?'':'on'}" data-t="${i}">${c.l}</button>`).join('');
function rp(i){$$('.pt').forEach((b,j)=>b.classList.toggle('on',j===i));const c=C[i];
$('#pl').innerHTML=`<h3 style="font-size:clamp(26px,4vw,40px);margin-bottom:8px">${c.t}</h3><p class="ptag">${c.s}</p><div class="pg">${c.p.map((p,n)=>`<article class="pk">${p[4]?'<em class="mp">Most popular</em>':''}<span class="num">0${n+1}</span><h3>${p[0]}</h3>${p[3]?`<p class="pd">${p[3]}</p>`:''}<div class="pr">${p[1]}</div><ul>${p[2].map(f=>`<li>${ico(f)}<span>${f}</span></li>`).join('')}</ul><button class="btn" data-pkg="${p[0]} (${p[1]})">Book now</button></article>`).join('')}</div>${c.a?`<div class="ad"><h4>Add-ons</h4><ul class="adl">${c.a.map(a=>`<li>${ico(a[0])}<span>${a[0]}</span><b>${a[1]}</b></li>`).join('')}</ul></div>`:''}`}
rp(0);

const GL=[['assets/images/gallery/g01.webp',720,898,'Little Stars','Keep shining.'],
['assets/images/gallery/g02.webp',720,954,'Portraits','Grace, in every frame.'],
['assets/images/gallery/g03.webp',720,945,'Executive','Style that speaks first.'],
['assets/images/gallery/g04.webp',719,967,'Little Royals','Quiet drama, loud charm.'],
['assets/images/gallery/g05.webp',720,944,'Portraits','Soft light. Strong presence.'],
['assets/images/gallery/g06.webp',720,901,'Portraits','Rich tones, timeless poise.'],
['assets/images/gallery/g07.webp',720,957,'Maternity','A mother’s glow, outlined in light.'],
['assets/images/gallery/g08.webp',720,720,'Maternity','Mother, in the making.'],
['assets/images/gallery/g09.webp',720,713,'Celebration','Sixty and shining.'],
['assets/images/gallery/g10.webp',720,903,'Editorial','Bold colour, bolder confidence.'],
['assets/images/gallery/g11.webp',720,720,'Celebration','Joy, dressed in tradition.'],
['assets/images/gallery/g12.webp',720,963,'Birthday','Make it your day.'],
['assets/images/gallery/g13.webp',720,720,'Kids','Little personality, big energy.'],
['assets/images/gallery/g14.webp',720,895,'Kids','Pure joy, in one frame.'],
['assets/images/gallery/g15.webp',720,893,'Kids','Sweet, bright and full of grace.'],
['assets/images/gallery/g16.webp',720,894,'Graduation','Your chapter, framed.'],
['assets/images/gallery/g17.webp',720,957,'Professional','Poised for the next chapter.'],
['assets/images/gallery/g18.webp',720,951,'Professional','Called to the bar, captured with pride.'],
['assets/images/gallery/g19.webp',720,897,'Call to Bar','The title earned, the moment kept.'],
['assets/images/gallery/g20.webp',720,880,'Call to Bar','Proud of this moment.']];
$('#gl').innerHTML=GL.map(g=>`<figure class="gi"><img src="${g[0]}" width="${g[1]}" height="${g[2]}" alt="${g[3]}: ${g[4]}" loading="lazy"><figcaption><span>${g[3]}</span>${g[4]}</figcaption></figure>`).join('');
const SV=[['A','DF+ Photography',['Studio portraits and family photography','Corporate and graduation portraits','Weddings and event photography','Videography and visual storytelling']],['B','DF+ Event Solutions',['360° photo booth rentals','MC and DJ sourcing','Event content creation','Trusted vendor referrals and coordination']],['C','DF+ Academy',['Photography training','Creative skills development','Mentorship and professional development']]];
$('#svc').innerHTML=SV.map(s=>`<div class="card glass rv"><b>${s[0]}</b><h3>${s[1]}</h3><ul>${s[2].map(f=>`<li>${ico(f)}<span>${f}</span></li>`).join('')}</ul><a class="btn" target="_blank" rel="noopener noreferrer" href="https://wa.me/2348034327804?text=${encodeURIComponent('Hello DF+ Studio, I’d like to make an enquiry about '+s[1]+'.')}">Make enquiry</a></div>`).join('');

/* background music: tap to play, soft fade, stays on across pages */
const bgm=$('#bgm'),sn=$('#snd'),sl=sn.querySelector('.sl');let want=false,raf;
function fade(to,ms,done){cancelAnimationFrame(raf);const f=bgm.volume,t0=performance.now();(function s(t){const p=Math.min((t-t0)/ms,1);try{bgm.volume=Math.max(0,Math.min(1,f+(to-f)*p))}catch(_){}if(p<1)raf=requestAnimationFrame(s);else if(done)done()})(t0)}
function setS(on){want=on;sn.classList.toggle('on',on);sn.classList.add('used');sn.setAttribute('aria-pressed',on);sn.setAttribute('aria-label',on?'Pause background music':'Play background music');sl.textContent=on?'Music on':'Play music';
if(on){try{bgm.volume=0}catch(_){}const p=bgm.play();if(p&&p.catch)p.catch(()=>{setS(false);toast('Could not play music. Tap the button again.')});fade(.7,2500)}else fade(0,700,()=>{if(!want)bgm.pause()})}
sn.addEventListener('click',()=>setS(!want));
bgm.addEventListener('error',()=>{if(want){setS(false);toast('The music file could not be loaded.')}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)bgm.pause();else if(want)bgm.play().catch(()=>{})});

/* reviews: saved through the Google Apps Script set in js/config.js; falls back to WhatsApp */
const RU=((window.DFCONFIG||{}).reviewsUrl||'').trim();let rate=0;
const rst=$('#rst');for(let i=1;i<=5;i++){const b=document.createElement('button');b.type='button';b.dataset.v=i;b.setAttribute('aria-label',i+(i>1?' stars':' star'));b.innerHTML='<svg viewBox="0 0 24 24"><use href="#star"/></svg>';rst.appendChild(b)}
function paint(n){$$('#rst button').forEach(b=>{b.classList.toggle('on',+b.dataset.v<=n);b.setAttribute('aria-pressed',+b.dataset.v===n)})}
rst.addEventListener('click',e=>{const b=e.target.closest('button');if(b){rate=+b.dataset.v;paint(rate)}});
function stars(n){n=Math.round(Number(n)||0);return '<span class="rv-st">'+[1,2,3,4,5].map(i=>`<svg viewBox="0 0 24 24" class="${i<=n?'f':''}"><use href="#star"/></svg>`).join('')+'</span>'}
function showRv(d){const s=$('#rvs'),l=$('#rvl');s.textContent='';l.textContent='';
if(!d||!d.count){s.textContent='No reviews yet. Be the first to share your experience.';return}
s.innerHTML=`<b>${(Number(d.average)||0).toFixed(1)}</b><span>${stars(d.average)}<br>${Number(d.count)||0} review${d.count>1?'s':''}</span>`;
(d.reviews||[]).forEach(r=>{const it=document.createElement('div');it.className='rv-item';it.innerHTML=stars(r.rating);const p=document.createElement('p');p.textContent=r.comment;const sm=document.createElement('small');sm.textContent=r.name+(r.date?' · '+r.date:'');it.append(p,sm);l.appendChild(it)})}
if(RU){fetch(RU+'?action=list',{cache:'no-store'}).then(r=>r.json()).then(showRv).catch(()=>{$('#rvs').textContent='Reviews could not be loaded right now.'})}else{$('#rvs').textContent='Share your experience with DF+ Studio. Your review helps other clients choose with confidence.'}
$('#rf').addEventListener('submit',e=>{e.preventDefault();const f=e.target,m=$('#rfm');if(f.elements['website'].value)return;
const name=$('#rvname').value.trim(),comment=$('#rc').value.trim();
if(!rate||!name||comment.length<5){m.textContent='Please choose a star rating and add your name and a short comment.';return}
if(!RU){window.open('https://wa.me/2348034327804?text='+encodeURIComponent('Hello DF+ Studio, I’d like to leave a review.\nRating: '+rate+'/5\n'+comment+'\n— '+name),'_blank','noopener');m.textContent='Opening WhatsApp so you can send your review.';return}
let last=0;try{last=+localStorage.getItem('dfrv')||0}catch(_){}
if(Date.now()-last<600000){m.textContent='Thank you. Please wait a few minutes before sending another review.';return}
const b=f.querySelector('button[type=submit]');b.disabled=true;m.textContent='Sending…';
fetch(RU,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({name:name,comment:comment,rating:rate,website:''})}).then(r=>r.json()).then(d=>{if(d&&d.ok){try{localStorage.setItem('dfrv',String(Date.now()))}catch(_){}m.textContent='Thank you! Your review will appear after it has been approved.';f.reset();rate=0;paint(0)}else m.textContent='Sorry, your review could not be sent. Please check your entries and try again.'}).catch(()=>{m.textContent='Sorry, your review could not be sent right now. Please try again later.'}).finally(()=>{b.disabled=false})});
