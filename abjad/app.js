'use strict';
(() => {
const data=window.ABJAD_DATA;
const A=data.letters,B=Object.fromEntries(A.map(a=>[a.letter,a]));
const screen=document.querySelector('#screen'); const toplabel=document.querySelector('#topscore'); const effectToggle=document.querySelector('#effect-toggle');
const nf=new Intl.NumberFormat('ar-SA'); const n=x=>nf.format(x);
const audioName=x=>`audio/p${String(A.indexOf(x)+1).padStart(2,'0')}.mp3`;
const read=()=>{try{return JSON.parse(localStorage.getItem('abjad-lughati-v1')||'{}')||{};}catch{return{};}};
const initial=read(); const saved={visited:[...new Set(Array.isArray(initial.visited)?initial.visited.filter(i=>A.some(x=>x.id===i)):[])],points:Number.isSafeInteger(initial.points)&&initial.points>=0?initial.points:0,mute:initial.mute===true};
const write=()=>{try{localStorage.setItem('abjad-lughati-v1',JSON.stringify(saved));}catch{}};
const top=()=>toplabel.textContent=`النِّقَاطُ: ${n(saved.points)}`;
const points=x=>{saved.points+=x;write();top();}; const daily=(Math.floor(Date.now()/86400000)%A.length+A.length)%A.length;
const shuffled=items=>{let arr=[...items];for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]];}return arr;};
let selected=daily, audio=null, qr=null, sr=null, route='';
const stop=()=>{if(audio){audio.pause();audio=null;}};
let effects=null,master=null;
const muteUi=()=>{effectToggle.setAttribute('aria-pressed',String(saved.mute));effectToggle.textContent=saved.mute?'تَشْغِيلُ الْمُؤَثِّرَاتِ':'كِتْمُ الْمُؤَثِّرَاتِ';if(master)master.gain.value=saved.mute?0:1;};
effectToggle.onclick=()=>{saved.mute=!saved.mute;write();muteUi();};
function cue(kind){try{if(saved.mute||audio&&!audio.paused&&!audio.ended)return;const C=window.AudioContext||window.webkitAudioContext;if(!C)return;if(!effects){effects=new C();master=effects.createGain();master.connect(effects.destination);}if(effects.state==='suspended')effects.resume().catch(()=>{});
 const pattern={right:[[659,.075],[880,.10]],wrong:[[330,.10],[277,.10]],next:[[523,.08],[660,.09],[784,.09]]}[kind];let t=effects.currentTime+.012;for(const [hz,dur] of pattern){const tone=effects.createOscillator(),env=effects.createGain();tone.type='sine';tone.frequency.value=hz;env.gain.setValueAtTime(.001,t);env.gain.exponentialRampToValueAtTime(.14,t+.018);env.gain.exponentialRampToValueAtTime(.001,t+dur);tone.connect(env);env.connect(master);tone.start(t);tone.stop(t+dur+.004);t+=dur+.009;}
 }catch{} }
function say(letter,onStart,onError,onEnd){stop();if(master&&effects){master.gain.cancelScheduledValues(effects.currentTime);master.gain.setValueAtTime(0,effects.currentTime);master.gain.setValueAtTime(saved.mute?0:1,effects.currentTime+.30);}const player=new Audio(audioName(letter));audio=player;let failed=false;
  function fail(){if(player===audio&&!failed){failed=true;onError?.();}}
  player.addEventListener('error',fail,{once:true});player.addEventListener('ended',()=>{if(player===audio)onEnd?.();},{once:true});
  player.play().then(()=>{if(player===audio)onStart?.();}).catch(fail);
}
const back=(label)=>`<div class="toolbar"><a class="btn" href="#home">↶ أَلْعَابُ أَبْجَد</a><span class="tag">${label}</span></div>`;
const img=(x)=>`<img src="art/${x.id}.svg" alt="${x.word}" decoding="async">`;
function forms(x){
 const middle=x.oneWay?'ـ'+x.letter:x.letter==='ه'?'ـهـ':'ـ'+x.letter+'ـ';
 const shapes=[['مُنْفَرِدًا',x.letter,''],['أَوَّلُ الْكَلِمَةِ',x.oneWay?x.letter:x.letter+'ـ',x.first],['وَسَطُ الْكَلِمَةِ',middle,x.middle],['آخِرُ الْكَلِمَةِ','ـ'+x.letter,x.last]];
 return '<div class="forms">'+shapes.map(([caption,form,example])=>`<div class="shape"><b>${caption}</b><span class="form-letter">${form}</span>${example?`<span class="example">${example}</span>`:''}</div>`).join('')+'</div>';
}
const info=x=>x.oneWay?'هَذَا الْحَرْفُ لَا يَتَّصِلُ بِالْحَرْفِ الَّذِي بَعْدَهُ. فِي الْوَسَطِ وَالْآخِرِ قَدْ يَتَّصِلُ بِمَا قَبْلَهُ فَقَطْ.':'';
const progress=()=>`<span class="tag">تَعَرَّفْتَ إِلَى ${n(saved.visited.length)} مِنْ ${n(28)}</span>`;
function home(){screen.innerHTML=`<section class="hero"><div><span class="tag">الْمُسْتَوَى الْأَوَّلُ</span><h1>أَبْجَد</h1><p>هُنَا نَتَعَرَّفُ إِلَى الْحُرُوفِ، وَنَسْمَعُ أَصْوَاتَهَا، وَنَلْعَبُ بِأَشْكَالِهَا.</p><div class="actions"><a class="btn gold" href="#cards">اِبْدَأْ مِنْ هُنَا: حَرْفُ الْيَوْمِ</a><a class="btn" href="#print">بِطَاقَاتٌ لِلطِّبَاعَةِ</a></div></div><div class="hero-art" aria-hidden="true"><span>ب</span><span>ت</span><span>ث</span></div></section>
<div class="section-head"><h2>أَلْعَابُ الْحُرُوفِ</h2>${progress()}</div>
<div class="grid"><article class="tile"><small>١ · أَتَعَرَّفُ</small><h2>حَرْفُ الْيَوْمِ</h2><p>حَرْفٌ كَبِيرٌ، وَصُورَةٌ، وَأَرْبَعَةُ أَشْكَالٍ.</p><a class="btn" href="#cards">اِفْتَحِ الْبِطَاقَةَ</a></article>
<article class="tile"><small>٢ · أَسْمَعُ</small><h2>اِسْمَعْ وَاخْتَرْ</h2><p>اِسْمَعِ الصَّوْتَ، ثُمَّ اخْتَرِ الْحَرْفَ.</p><a class="btn" href="#listen">اِبْدَأِ اللَّعِبَ</a></article>
<article class="tile"><small>٣ · أُمَيِّزُ</small><h2>الْحُرُوفُ الْمُتَشَابِهَةُ</h2><p>اِبْحَثْ عَنْ كُلِّ نُسَخِ الْحَرْفِ فِي اللَّوْحَةِ.</p><a class="btn" href="#search">اِبْدَأِ اللَّعِبَ</a></article></div>
<div class="levels"><a class="level" href="#level2"><span>٢ · الْحَرَكَاتُ وَالْمُدُودُ</span><small>اِبْدَأْ ←</small></a><a class="level" href="#level3"><span>٣ · الْكَلِمَاتُ وَالْكِتَابَةُ</span><small>اِبْدَأْ ←</small></a><a class="level" href="#level4"><span>٤ · الْقِرَاءَةُ وَالْإِمْلَاءُ</span><small>اِبْدَأْ ←</small></a></div>
<p class="note">التَّشْخِيصُ وَتَحْدِيدُ نُقْطَةِ الْبِدَايَةِ: قَرِيبًا. يُحْفَظُ التَّقَدُّمُ عَلَى هَذَا الْجِهَازِ فَقَطْ.</p>`;}
function cards(focus=''){stop();const x=A[selected]; const seen=saved.visited.includes(x.id);screen.innerHTML=back('حَرْفُ الْيَوْمِ')+`<section class="card"><div class="quiz-top"><h2>${x.name}</h2>${progress()}</div><div class="flash"><div class="flash-main"><span class="letter main-letter">${x.letter}</span><b>${x.name}</b></div><div class="illustration">${img(x)}<span class="word">${x.word}</span></div></div><div class="actions card-controls"><button type="button" class="gold" id="play">◉ اِسْمَعْ صَوْتَ الْحَرْفِ: ${x.sound}</button><button type="button" id="mark" ${seen?'disabled':''}>${seen?'✓ تَعَرَّفْتَ إِلَى هَذَا الْحَرْفِ':'☆ تَعَرَّفْتُ إِلَى هَذَا الْحَرْفِ'}</button><button type="button" id="prev">السَّابِقُ</button><button type="button" id="more">التَّالِي</button></div>${forms(x)}${x.oneWay?`<p class="note">${info(x)}</p>`:''}${x.id==='alif'?'<p class="note">هُنَا نَتَعَلَّمُ صَوْتَ «أَ» فِي «أَسَدٌ». أَلِفُ الْمَدِّ لَهَا تَدْرِيبٌ آخَرُ.</p>':''}<p id="sound-feedback" role="status" class="note"></p></section><section aria-label="لوحة الحروف"><h2>لَوْحَةُ الْحُرُوفِ</h2><div class="board">${A.map((l,i)=>`<button id="letter-${i}" type="button" class="board-letter${saved.visited.includes(l.id)?' seen':''}" data-i="${i}" aria-label="${l.name}" aria-current="${i===selected}">${l.letter}</button>`).join('')}</div></section>`;
 const error=()=>{const f=document.querySelector('#sound-feedback');if(f)f.textContent='لَمْ يَعْمَلِ الصَّوْتُ. حَاوِلْ مَرَّةً أُخْرَى.';};
 document.querySelector('#play').onclick=()=>say(x,()=>document.querySelector('#sound-feedback').textContent='',error);
 document.querySelector('#mark').onclick=()=>{if(!saved.visited.includes(x.id)){saved.visited.push(x.id);write();}cards('more');};
 document.querySelector('#prev').onclick=()=>{selected=(selected+A.length-1)%A.length;cards('prev');};
 document.querySelector('#more').onclick=()=>{selected=(selected+1)%A.length;cards('more');};
 screen.querySelectorAll('[data-i]').forEach(btn=>{btn.onclick=()=>{selected=Number(btn.dataset.i);cards('lesson');};});
 if(focus==='lesson'){const h=screen.querySelector('h2');h.tabIndex=-1;h.focus();}else if(focus)document.getElementById(focus)?.focus();
}
function listen(seed=false){stop();if(seed||!qr)qr={deck:shuffled(A).slice(0,10),i:0,correct:0,done:false};
 if(qr.i===qr.deck.length)return finish('اِسْمَعْ وَاخْتَرْ',`${n(qr.correct)} مِنْ ${n(qr.deck.length)} إِجَابَاتٍ صَحِيحَةٍ.`,()=>listen(true));
 const x=qr.deck[qr.i]; let heard=false; let locked=false;
 const dots=['ب','ن','ي'];const required=dots.includes(x.letter)?dots.filter(v=>v!==x.letter):[];
 const allgroups=[...data.groups,...data.phonetics];const similar=[...new Set(allgroups.filter(g=>g.includes(x.letter)).flat())].filter(v=>v!==x.letter&&!required.includes(v)).map(v=>B[v]);
 const distract=[...required.map(v=>B[v]),...shuffled(similar)].slice(0,3);distract.push(...shuffled(A.filter(g=>g!==x&&!distract.includes(g))).slice(0,3-distract.length));const opts=shuffled([x,...distract]);
 screen.innerHTML=back('اِسْمَعْ وَاخْتَرْ')+`<section class="card"><div class="quiz-top"><h2>أَيُّ حَرْفٍ تَسْمَعُ؟</h2><span class="tag quiz-progress">السُّؤَالُ ${n(qr.i+1)} مِنْ ${n(qr.deck.length)}</span></div><div class="listening"><button type="button" class="gold speaker" id="play">◉ اِسْمَعِ الصَّوْتَ</button></div><div class="choices">${opts.map(v=>`<button type="button" class="choice" data-id="${v.id}" aria-label="${v.name}" disabled>${v.letter}</button>`).join('')}</div><p role="status" id="result" class="feedback">اِضْغَطْ عَلَى زِرِّ الصَّوْتِ أَوَّلًا.</p><button type="button" id="next" disabled>السُّؤَالُ التَّالِي ←</button></section>`;
 const result=document.querySelector('#result'),buttons=[...screen.querySelectorAll('.choice')],play=document.querySelector('#play'),next=document.querySelector('#next');
 play.onclick=()=>{if(!locked){heard=false;buttons.forEach(b=>b.disabled=true);}say(x,()=>{if(locked)return;result.className='feedback';result.textContent='اِسْتَمِعْ إِلَى الصَّوْتِ.';play.textContent='◉ أَعِدِ الصَّوْتَ';},()=>{if(!locked){result.className='feedback hint';result.textContent='لَمْ يَعْمَلِ الصَّوْتُ. حَاوِلْ مَرَّةً أُخْرَى.';}},()=>{if(locked)return;heard=true;result.textContent='الْآنَ اخْتَرِ الْحَرْفَ الَّذِي سَمِعْتَهُ.';buttons.forEach(b=>b.disabled=false);});};
 buttons.forEach(b=>{b.onclick=()=>{if(!heard||locked)return;locked=true;const good=b.dataset.id===x.id;buttons.forEach(p=>{p.disabled=true;if(p.dataset.id===x.id){p.classList.add('yes');p.setAttribute('aria-label',`${x.name} · الْإِجَابَةُ الصَّحِيحَةُ`);}});if(good){qr.correct++;points(10);}else b.classList.add('no');cue(good?'right':'wrong');result.className=`feedback ${good?'good':'hint'}`;result.replaceChildren(document.createTextNode(good?'صَحِيحٌ! الصَّوْتُ لِلْحَرْفِ ':'الصَّوْتُ لِلْحَرْفِ '));const answer=document.createElement('span');answer.className='answer-char';answer.textContent=x.letter;const name=document.createElement('b');name.className='answer-name';name.textContent=x.name;result.append(answer,name);next.disabled=false;next.focus();};});
 next.onclick=()=>{qr.i++;listen();cue('next');document.querySelector('#play')?.focus();};
}
function search(seed=false){stop();if(seed||!sr)sr={deck:shuffled(data.groups),i:0,found:0,misses:0};
 if(sr.i===sr.deck.length)return finish('الْحُرُوفُ الْمُتَشَابِهَةُ',`وَجَدْتَ ${n(sr.found)} حَرْفًا. عَدَدُ الْمُحَاوَلَاتِ غَيْرِ الصَّحِيحَةِ: ${n(sr.misses)}.`,()=>search(true));
 const group=sr.deck[sr.i],goal=shuffled(group)[0],others=group.filter(g=>g!==goal), cells=shuffled([goal,goal,goal,...Array.from({length:9},(_,j)=>others[j%others.length])]);let left=3;
 screen.innerHTML=back('الْحُرُوفُ الْمُتَشَابِهَةُ')+`<section class="card"><div class="quiz-top"><h2>جِدْ كُلَّ حَرْفِ «${goal}» فِي اللَّوْحَةِ</h2><span class="tag quiz-progress">اللَّوْحَةُ ${n(sr.i+1)} مِنْ ${n(sr.deck.length)}</span></div><div class="sort-target"><span>الْحَرْفُ الْمَطْلُوبُ</span><b class="letter">${goal}</b><span class="pill" id="remaining">${n(left)} مُتَبَقِّيَةٌ</span></div><div class="sortboard">${cells.map((v,i)=>`<button type="button" class="choice" data-letter="${v}" aria-label="${B[v].name} · ${n(i+1)}">${v}</button>`).join('')}</div><p role="status" id="result" class="feedback">تَأَمَّلِ النِّقَاطَ وَشَكْلَ الْحَرْفِ.</p><button type="button" id="next" disabled>اللَّوْحَةُ التَّالِيَةُ ←</button></section>`;
 const result=document.querySelector('#result'),buttons=[...screen.querySelectorAll('.choice')],next=document.querySelector('#next');
 buttons.forEach(b=>{b.onclick=()=>{
  if(b.disabled||left===0)return;b.disabled=true;
  if(b.dataset.letter===goal){left--;sr.found++;points(5);cue(left?'right':'next');b.classList.add('yes');b.setAttribute('aria-label',`${B[goal].name} · صَحِيحٌ`);result.textContent=left?'صَحِيحٌ! تَابِعِ الْبَحْثَ.':'أَحْسَنْتَ! وَجَدْتَ كُلَّ النُّسَخِ.';result.className='feedback good';document.querySelector('#remaining').textContent=`${n(left)} مُتَبَقِّيَةٌ`;if(!left){buttons.forEach(p=>p.disabled=true);next.disabled=false;next.focus();}}
  else{sr.misses++;cue('wrong');b.classList.add('no');result.className='feedback hint';result.textContent=`هَذَا «${b.dataset.letter}». نَحْنُ نَبْحَثُ عَنْ «${goal}».`;} };});
 next.onclick=()=>{sr.i++;search();screen.querySelector('.choice')?.focus();};
}
function finish(title,text,again){screen.innerHTML=back(title)+`<section class="card finish"><h1>أَحْسَنْتَ!</h1><p>${text}</p><div class="actions"><button type="button" id="again" class="gold">اِلْعَبْ مَرَّةً أُخْرَى</button><a class="btn" href="#home">أَلْعَابُ أَبْجَد</a></div></section>`;document.querySelector('#again').onclick=again;document.querySelector('#again').focus();}
function printable(){screen.innerHTML=`<div class="do-not-print">${back('بِطَاقَاتُ الْحُرُوفِ')}<div class="section-head"><h2>بِطَاقَاتُ الْحُرُوفِ لِلطِّبَاعَةِ</h2><button type="button" id="do-print" class="gold">اِطْبَعِ الْبِطَاقَاتِ</button></div></div><div class="print-grid">${A.map(x=>`<article class="mini-card">${img(x)}<span class="word">${x.word}</span>${forms(x)}${x.oneWay?'<small>لَا يَتَّصِلُ بِمَا بَعْدَهُ.</small>':''}</article>`).join('')}</div>`;document.querySelector('#do-print').onclick=()=>window.print();}

/* ===== المستوى الثاني: الحركات والمدود ===== */
const D2=window.ABJAD2_DATA;
let hr=null, md=null;
function home2(){
 const seenH=saved.harakat?Object.keys(saved.harakat).length:0;
 screen.innerHTML=`<section class="hero"><div><span class="tag">الْمُسْتَوَى الثَّانِي</span><h1>الْحَرَكَاتُ وَالْمُدُودُ</h1><p>نَتَعَرَّفُ الْفَتْحَةَ وَالْكَسْرَةَ وَالضَّمَّةَ وَالسُّكُونَ وَالشَّدَّةَ، وَنَمُدُّ الصَّوْتَ بِالْأَلِفِ وَالْوَاوِ وَالْيَاءِ.</p><div class="actions"><a class="btn gold" href="#hcards">اِبْدَأْ: بِطَاقَاتُ الْحَرَكَاتِ</a><a class="btn" href="#abjad1">الْمُسْتَوَى الْأَوَّلُ</a></div></div><div class="hero-art" aria-hidden="true"><span>َ</span><span>ِ</span><span>ُ</span></div></section>
<div class="section-head"><h2>أَلْعَابُ الْحَرَكَاتِ</h2><span class="tag">تَعَرَّفْتَ إِلَى ${n(seenH)} مِنْ ${n(D2.harakat.length)}</span></div>
<div class="grid"><article class="tile"><small>١ · أَتَعَرَّفُ</small><h2>بِطَاقَاتُ الْحَرَكَاتِ</h2><p>كُلُّ حَرَكَةٍ بِشَكْلِهَا وَصَوْتِهَا.</p><a class="btn" href="#hcards">اِفْتَحِ الْبِطَاقَاتِ</a></article>
<article class="tile"><small>٢ · أُحَدِّدُ</small><h2>أَيُّ حَرَكَةٍ؟</h2><p>اُنْظُرْ إِلَى الْحَرْفِ وَاخْتَرِ الْحَرَكَةَ الصَّحِيحَةَ.</p><a class="btn" href="#hpick">اِبْدَأِ اللَّعِبَ</a></article>
<article class="tile"><small>٣ · أَمُدُّ</small><h2>الْمُدُودُ</h2><p>أَيُّ حَرْفٍ يَمُدُّ الصَّوْتَ؟</p><a class="btn" href="#mud">اِبْدَأِ اللَّعِبَ</a></article></div>`;
}
function hcards(){
 screen.innerHTML=back('بِطَاقَاتُ الْحَرَكَاتِ')+`<div class="grid">`+D2.harakat.map(h=>`<article class="tile"><small>${h.name}</small><div style="font-size:64px;line-height:1.1;font-weight:900;color:#ffd84d">ـ${h.mark}</div><p>${h.desc}</p><button type="button" class="btn" data-h="${h.id}">عَلِّمْ كَمَا تَعَرَّفْتُ</button></article>`).join('')+`</div>`;
 screen.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{saved.harakat=saved.harakat||{};saved.harakat[b.dataset.h]=true;write();points(2);b.textContent='✓ تَعَرَّفْتُ';b.disabled=true;});
}
function hpick(seed=false){
 if(seed||!hr)hr={deck:shuffled(D2.words).slice(0,8),i:0,correct:0};
 const it=hr.deck[hr.i]; if(!it){screen.innerHTML=back('أَيُّ حَرَكَةٍ؟')+`<section class="card"><h2>خَلَصَتِ الْجَوْلَةُ</h2><p>أَجَبْتَ صَحِيحًا ${n(hr.correct)} مِنْ ${n(hr.deck.length)}.</p><div class="actions"><a class="btn gold" href="#hpick" data-restart="1">جَوْلَةٌ جَدِيدَةٌ</a><a class="btn" href="#level2">رُجُوعٌ</a></div></section>`; const r=screen.querySelector('[data-restart]'); if(r)r.onclick=e=>{e.preventDefault();hpick(true);}; return; }
 const isSh=it.h==='shadda'; const pool=isSh?D2.harakat.filter(o=>o.id!=='fatha'):D2.harakat;
 const opts=shuffled(pool).slice(0,3); if(!opts.some(o=>o.id===it.h))opts[0]=D2.harakat.find(o=>o.id===it.h);
 screen.innerHTML=back('أَيُّ حَرَكَةٍ؟')+`<section class="card"><div class="quiz-top"><h2 class="bigq">${it.show}</h2><span class="tag">${n(hr.i+1)} / ${n(hr.deck.length)}</span></div><p>${isSh?'مَا الشَّكْلُ الَّذِي يُضَاعِفُ الْحَرْفَ؟':`مَا الْحَرَكَةُ عَلَى حَرْفِ «${it.letter}»؟`}</p><div class="actions" id="hopts">`+opts.map(o=>`<button type="button" class="btn" data-o="${o.id}">${o.name}</button>`).join('')+`</div><p id="hfb" class="note" role="status"></p></section>`;
 const say=screen.querySelector('[data-say]');if(say)say.onclick=()=>{const u=new SpeechSynthesisUtterance(it.s.replace(/[_—]+/g,' '));u.lang='ar-SA';u.rate=.85;try{speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){}};
 screen.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{
  const ok=b.dataset.o===it.h; screen.querySelectorAll('[data-o]').forEach(x=>x.disabled=true);
  b.style.borderColor=ok?'#22c55e':'#ef4444';
  const fb=screen.querySelector('#hfb'); if(fb)fb.textContent=ok?'أَحْسَنْتَ! '+(D2.harakat.find(o=>o.id===it.h).name):'الصَّحِيحُ: '+(D2.harakat.find(o=>o.id===it.h).name);
  if(ok){hr.correct++;points(2);cue('right');}else cue('wrong');
  setTimeout(()=>{hr.i++;hpick();},900);
 });
}
function mud(seed=false){
 if(seed||!md)md={deck:shuffled(D2.mudud).slice(0,8),i:0,correct:0};
 const it=md.deck[md.i]; if(!it){screen.innerHTML=back('الْمُدُودُ')+`<section class="card"><h2>خَلَصَتِ الْجَوْلَةُ</h2><p>أَجَبْتَ صَحِيحًا ${n(md.correct)} مِنْ ${n(md.deck.length)}.</p><div class="actions"><a class="btn gold" href="#mud" data-restart="1">جَوْلَةٌ جَدِيدَةٌ</a><a class="btn" href="#level2">رُجُوعٌ</a></div></section>`; const r=screen.querySelector('[data-restart]'); if(r)r.onclick=e=>{e.preventDefault();mud(true);}; return; }
 const opts=shuffled([['ا','الْأَلِفُ'],['و','الْوَاوُ'],['ي','الْيَاءُ']]);
 screen.innerHTML=back('الْمُدُودُ')+`<section class="card"><div class="quiz-top"><h2 class="bigw">${it.w}</h2><span class="tag">${n(md.i+1)} / ${n(md.deck.length)}</span></div><p>بِأَيِّ حَرْفٍ يَمْتَدُّ الصَّوْتُ فِي هَذِهِ الْكَلِمَةِ؟</p><div class="actions" id="mopts">`+opts.map(([v,nm])=>`<button type="button" class="btn" data-v="${v}">${nm}</button>`).join('')+`</div><p id="mfb" class="note" role="status"></p></section>`;
 screen.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{
  const ok=b.dataset.v===it.vowel; screen.querySelectorAll('[data-v]').forEach(x=>x.disabled=true);
  b.style.borderColor=ok?'#22c55e':'#ef4444';
  const fb=screen.querySelector('#mfb'); if(fb)fb.textContent=(ok?'أَحْسَنْتَ! ':'الصَّحِيحُ: ')+it.why;
  if(ok){md.correct++;points(2);cue('right');}else cue('wrong');
  setTimeout(()=>{md.i++;mud();},1400);
 });
}


/* ===== المستوى الثالث: الكلمات والكتابة ===== */
let f3=null,c3=null,b3=null;
const bare=s=>s.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g,'');
function home3(){
 screen.innerHTML=`<section class="hero"><div><span class="tag">الْمُسْتَوَى الثَّالِثُ</span><h1>الْكَلِمَاتُ وَالْكِتَابَةُ</h1><p>نَقْرَأُ الْكَلِمَةَ، وَنَعْرِفُ أَوَّلَ حَرْفٍ فِيهَا، وَنَعُدُّ حُرُوفَهَا، وَنُرَتِّبُهَا.</p><div class="actions"><a class="btn gold" href="#wfirst">اِبْدَأْ: أَوَّلُ حَرْفٍ</a><a class="btn" href="#level2">الْمُسْتَوَى الثَّانِي</a></div></div><div class="hero-art" aria-hidden="true"><span>ـ</span><span>ـ</span><span>ـ</span></div></section>
<div class="section-head"><h2>أَلْعَابُ الْكَلِمَاتِ</h2><span class="tag">${n(A.length)} كَلِمَةً</span></div>
<div class="grid"><article class="tile"><small>١ · أُحَدِّدُ</small><h2>أَوَّلُ حَرْفٍ</h2><p>اُنْظُرْ إِلَى الصُّورَةِ وَاخْتَرْ أَوَّلَ حَرْفٍ فِي الْكَلِمَةِ.</p><a class="btn" href="#wfirst">اِبْدَأِ اللَّعِبَ</a></article>
<article class="tile"><small>٢ · أَعُدُّ</small><h2>كَمْ حَرْفًا؟</h2><p>عُدَّ حُرُوفَ الْكَلِمَةِ، فَالْحَرَكَاتُ لَيْسَتْ حُرُوفًا.</p><a class="btn" href="#wcount">اِبْدَأِ اللَّعِبَ</a></article>
<article class="tile"><small>٣ · أُرَتِّبُ</small><h2>رَكِّبِ الْكَلِمَةَ</h2><p>حُرُوفٌ مَخْلُوطَةٌ: اخْتَرِ الْكَلِمَةَ الصَّحِيحَةَ.</p><a class="btn" href="#wbuild">اِبْدَأِ اللَّعِبَ</a></article></div>`;
}
function pick3(correct,pool){const o=shuffled(pool.filter(x=>x!==correct)).slice(0,2);o.push(correct);return shuffled(o);}
function wfirst(seed=false){
 if(seed||!f3)f3={deck:shuffled(A).slice(0,8),i:0,ok:0};
 const it=f3.deck[f3.i];
 if(!it){screen.innerHTML=back('أَوَّلُ حَرْفٍ')+`<section class="card"><h2 class="bigw">خَلَصَتِ الْجَوْلَةُ</h2><p>أَجَبْتَ صَحِيحًا ${n(f3.ok)} مِنْ ${n(f3.deck.length)}.</p><div class="actions"><a class="btn gold" href="#wfirst" data-r="1">جَوْلَةٌ جَدِيدَةٌ</a><a class="btn" href="#level3">رُجُوعٌ</a></div></section>`;const r=screen.querySelector('[data-r]');if(r)r.onclick=e=>{e.preventDefault();wfirst(true);};return;}
 const opts=pick3(it.letter,A.map(x=>x.letter));
 screen.innerHTML=back('أَوَّلُ حَرْفٍ')+`<section class="card"><div class="quiz-top"><span class="tag">${n(f3.i+1)} / ${n(f3.deck.length)}</span></div><div class="illustration" style="max-width:320px;width:100%">${img(it)}</div><h2 class="bigw">${it.word}</h2><p>بِأَيِّ حَرْفٍ تَبْدَأُ الْكَلِمَةُ؟</p><div class="actions">${opts.map(l=>`<button type="button" class="btn" data-l="${l}" style="font-size:clamp(34px,5vw,58px);font-family:Abjad Naskh,Arial">${l}</button>`).join('')}</div><p id="wfb" class="note" role="status"></p></section>`;
 screen.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{
  const ok=b.dataset.l===it.letter;screen.querySelectorAll('[data-l]').forEach(x=>x.disabled=true);
  b.style.borderColor=ok?'#22c55e':'#ef4444';
  const fb=screen.querySelector('#wfb');if(fb)fb.textContent=ok?'أَحْسَنْتَ! تَبْدَأُ بِـ «'+it.letter+'»':'الصَّحِيحُ: تَبْدَأُ بِـ «'+it.letter+'»';
  if(ok){f3.ok++;points(3);cue('right');}else cue('wrong');
  setTimeout(()=>{f3.i++;wfirst();},900);});
}
function wcount(seed=false){
 if(seed||!c3)c3={deck:shuffled(A).slice(0,8),i:0,ok:0};
 const it=c3.deck[c3.i];
 if(!it){screen.innerHTML=back('كَمْ حَرْفًا؟')+`<section class="card"><h2 class="bigw">خَلَصَتِ الْجَوْلَةُ</h2><p>أَجَبْتَ صَحِيحًا ${n(c3.ok)} مِنْ ${n(c3.deck.length)}.</p><div class="actions"><a class="btn gold" href="#wcount" data-r="1">جَوْلَةٌ جَدِيدَةٌ</a><a class="btn" href="#level3">رُجُوعٌ</a></div></section>`;const r=screen.querySelector('[data-r]');if(r)r.onclick=e=>{e.preventDefault();wcount(true);};return;}
 const len=bare(it.word).length;
 const opts=shuffled([...new Set([len-1,len,len+1].filter(v=>v>0))]).slice(0,3).map(String);
 screen.innerHTML=back('كَمْ حَرْفًا؟')+`<section class="card"><div class="quiz-top"><span class="tag">${n(c3.i+1)} / ${n(c3.deck.length)}</span></div><h2 class="bigw">${it.word}</h2><p>عُدَّ حُرُوفَ هَذِهِ الْكَلِمَةِ. كَمْ حَرْفًا؟</p><div class="actions">${opts.map(v=>`<button type="button" class="btn" data-v="${v}">${n(+v)}</button>`).join('')}</div><p id="cfb" class="note" role="status"></p></section>`;
 screen.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{
  const ok=+b.dataset.v===len;screen.querySelectorAll('[data-v]').forEach(x=>x.disabled=true);
  b.style.borderColor=ok?'#22c55e':'#ef4444';
  const fb=screen.querySelector('#cfb');if(fb)fb.textContent=ok?'أَحْسَنْتَ! '+n(len)+' حُرُوفٍ':'الصَّحِيحُ: '+n(len)+' حُرُوفٍ ('+bare(it.word)+')';
  if(ok){c3.ok++;points(3);cue('right');}else cue('wrong');
  setTimeout(()=>{c3.i++;wcount();},1000);});
}
function wbuild(seed=false){
 if(seed||!b3)b3={deck:shuffled(A.filter(x=>bare(x.word).length===3)).slice(0,8),i:0,ok:0};
 const it=b3.deck[b3.i];
 if(!it){screen.innerHTML=back('رَكِّبِ الْكَلِمَةَ')+`<section class="card"><h2 class="bigw">خَلَصَتِ الْجَوْلَةُ</h2><p>أَجَبْتَ صَحِيحًا ${n(b3.ok)} مِنْ ${n(b3.deck.length)}.</p><div class="actions"><a class="btn gold" href="#wbuild" data-r="1">جَوْلَةٌ جَدِيدَةٌ</a><a class="btn" href="#level3">رُجُوعٌ</a></div></section>`;const r=screen.querySelector('[data-r]');if(r)r.onclick=e=>{e.preventDefault();wbuild(true);};return;}
 const others=shuffled(A.filter(x=>bare(x.word).length===3&&x.id!==it.id)).slice(0,2).map(x=>x.word);
 const opts=shuffled([it.word,...others]);
 const scr=shuffled(bare(it.word).split('')).join(' ');
 screen.innerHTML=back('رَكِّبِ الْكَلِمَةَ')+`<section class="card"><div class="quiz-top"><span class="tag">${n(b3.i+1)} / ${n(b3.deck.length)}</span></div><h2 class="bigw" style="letter-spacing:.25em">${scr}</h2><p>أَيُّ كَلِمَةٍ تَتَكَوَّنُ مِنْ هَذِهِ الْحُرُوفِ؟</p><div class="actions">${opts.map(w=>`<button type="button" class="btn" data-w="${w}">${w}</button>`).join('')}</div><p id="bfb" class="note" role="status"></p></section>`;
 screen.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{
  const ok=b.dataset.w===it.word;screen.querySelectorAll('[data-w]').forEach(x=>x.disabled=true);
  b.style.borderColor=ok?'#22c55e':'#ef4444';
  const fb=screen.querySelector('#bfb');if(fb)fb.textContent=ok?'أَحْسَنْتَ!':'الصَّحِيحُ: '+it.word;
  if(ok){b3.ok++;points(3);cue('right');}else cue('wrong');
  setTimeout(()=>{b3.i++;wbuild();},1000);});
}

/* ===== المستوى الرابع: القراءة والإملاء ===== */
let r4=null,v4=null;
function home4(){
 const D4=window.ABJAD4_DATA||{sentences:[],vowels:[]};
 screen.innerHTML=`<section class="hero"><div><span class="tag">الْمُسْتَوَى الرَّابِعُ</span><h1>الْقِرَاءَةُ وَالْإِمْلَاءُ</h1><p>نَقْرَأُ الْجُمْلَةَ وَنُكْمِلُهَا بِالْكَلِمَةِ الصَّحِيحَةِ، وَنَخْتَارُ شَكْلَ آخِرِ الْكَلِمَةِ.</p><div class="actions"><a class="btn gold" href="#read">اِبْدَأْ: اِقْرَأْ وَاخْتَرْ</a><a class="btn" href="#level3">الْمُسْتَوَى الثَّالِثُ</a></div></div><div class="hero-art" aria-hidden="true"><span>ـ</span><span>ـ</span><span>ـ</span></div></section>
<div class="section-head"><h2>أَلْعَابُ الْقِرَاءَةِ</h2><span class="tag">${n(D4.sentences.length+D4.vowels.length)} سُؤَالًا</span></div>
<div class="grid"><article class="tile"><small>١ · أَقْرَأُ</small><h2>اِقْرَأْ وَاخْتَرْ</h2><p>جُمْلَةٌ نَاقِصَةٌ، اخْتَرِ الْكَلِمَةَ الَّتِي تُكْمِلُهَا.</p><a class="btn" href="#read">اِبْدَأِ اللَّعِبَ</a></article>
<article class="tile"><small>٢ · أَضْبِطُ</small><h2>الشَّكْلُ الصَّحِيحُ</h2><p>اخْتَرِ الشَّكْلَ الصَّحِيحَ لِآخِرِ الْكَلِمَةِ فِي الْجُمْلَةِ.</p><a class="btn" href="#vow">اِبْدَأِ اللَّعِبَ</a></article>
<article class="tile"><small>٣ · أَقْرَأُ بِصَوْتٍ عَالٍ</small><h2>اِقْرَأْ لِي</h2><p>اِضْغَطْ «اِسْمَعِ الْجُمْلَةَ» ثُمَّ اقْرَأْهَا بِنَفْسِكَ.</p><a class="btn" href="#read">اِبْدَأِ اللَّعِبَ</a></article>
<article class="tile" style="border-color:#ffd56a"><small>٤ · أَكْتُبُ مَا أَسْمَع</small><h2>وِرْشَةُ الْقِرَاءَةِ وَالْإِمْلَاء</h2><p>إِمْلَاءٌ مَسْمُوعٌ وَمَقَاطِعُ صَوْتِيَّة، بِنِقَاطٍ وَتَحَدٍّ وَمُؤَثِّرَات.</p><a class="btn gold" href="#studio">اِبْدَأِ التَّحَدِّي</a></article></div>`;
}
function q4(kind,st,pool,back_to,title){
 const D4=window.ABJAD4_DATA;
 const items=kind==='read'?D4.sentences:D4.vowels;
 if(st.i>=items.length){
  screen.innerHTML=back(title)+`<section class="card"><h2 class="bigw">خَلَصَتِ الْجَوْلَةُ</h2><p>أَجَبْتَ صَحِيحًا ${n(st.ok)} مِنْ ${n(items.length)}.</p><div class="actions"><a class="btn gold" href="#${kind}" data-r="1">جَوْلَةٌ جَدِيدَةٌ</a><a class="btn" href="#level4">رُجُوعٌ</a></div></section>`;
  const r=screen.querySelector('[data-r]');if(r)r.onclick=e=>{e.preventDefault();st.i=0;st.ok=0;st.deck=shuffled(items);q4(kind,st,pool,back_to,title);};return;}
 const it=st.deck[st.i];
 const opts=shuffled([it.a,...it.w]);
 screen.innerHTML=back(title)+`<section class="card"><div class="quiz-top"><span class="tag">${n(st.i+1)} / ${n(items.length)}</span></div><h2 class="bigw" style="font-size:clamp(30px,5vw,62px);line-height:1.5">${it.s}</h2><p>${kind==='read'?'أَكْمِلِ الْجُمْلَةَ بِالْكَلِمَةِ الْمُنَاسِبَةِ':'اخْتَرِ الشَّكْلَ الصَّحِيحَ لِآخِرِ الْكَلِمَةِ'}</p>${kind==='read'?'<div class="actions" style="margin-bottom:6px"><button type="button" class="btn gold" data-say="1" aria-label="اِسْمَعِ الْجُمْلَةَ">🔊 اِسْمَعِ الْجُمْلَةَ</button></div>':''}<div class="actions">${opts.map(o=>`<button type="button" class="btn" data-o="${o}" style="font-size:clamp(22px,3.4vw,34px)">${o}</button>`).join('')}</div><p id="q4fb" class="note" role="status"></p></section>`;
 screen.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{
  const ok=b.dataset.o===it.a;screen.querySelectorAll('[data-o]').forEach(x=>x.disabled=true);
  b.style.borderColor=ok?'#22c55e':'#ef4444';
  const fb=screen.querySelector('#q4fb');if(fb)fb.textContent=ok?'أَحْسَنْتَ!':('الصَّحِيحُ: '+it.a);
  if(ok){st.ok++;points(4);cue('right');}else cue('wrong');
  setTimeout(()=>{st.i++;q4(kind,st,pool,back_to,title);},1100);});
}
function readgame(seed=false){ if(seed||!r4)r4={deck:shuffled(window.ABJAD4_DATA.sentences),i:0,ok:0}; q4('read',r4,null,'#level4','اِقْرَأْ وَاخْتَرْ'); }
function vowgame(seed=false){ if(seed||!v4)v4={deck:shuffled(window.ABJAD4_DATA.vowels),i:0,ok:0}; q4('vow',v4,null,'#level4','الشَّكْلُ الصَّحِيحُ'); }

function render(){const next=location.hash.slice(1)||'home'; if(next==='main')return;const previous=route;route=next;stop(); if(window.ABJAD_GAMES2&&window.ABJAD_GAMES2[next]){window.ABJAD_GAMES2[next]();document.querySelector('main').focus({preventScroll:true});window.scrollTo(0,0);return;} switch(next){case 'cards':cards();break;case 'listen':listen(previous!=='listen');break;case 'search':search(previous!=='search');break;case 'print':printable();break;case 'level2':home2();break;case 'abjad1':home();break;case 'hcards':hcards();break;case 'hpick':hpick(previous!=='hpick');break;case 'mud':mud(previous!=='mud');break;case 'level3':home3();break;case 'wfirst':wfirst(previous!=='wfirst');break;case 'wcount':wcount(previous!=='wcount');break;case 'wbuild':wbuild(previous!=='wbuild');break;case 'level4':home4();break;case 'read':readgame(previous!=='read');break;case 'vow':vowgame(previous!=='vow');break;default:home();}document.querySelector('main').focus({preventScroll:true});window.scrollTo(0,0);}
window.addEventListener('hashchange',render);top();muteUi();render();
})();
