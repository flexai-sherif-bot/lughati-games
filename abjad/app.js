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
<div class="levels"><div class="level"><span>٢ · الْحَرَكَاتُ وَالْمُدُودُ</span><small>قَرِيبًا</small></div><div class="level"><span>٣ · الْكَلِمَاتُ وَالْكِتَابَةُ</span><small>قَرِيبًا</small></div><div class="level"><span>٤ · الْقِرَاءَةُ وَالْإِمْلَاءُ</span><small>قَرِيبًا</small></div></div>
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
 const group=sr.deck[sr.i],goal=shuffled(group)[0],others=group.filter(g=>g!==goal), cells=shuffled([goal,goal,goal,...Array.from({length:6},(_,j)=>others[j%others.length])]);let left=3;
 screen.innerHTML=back('الْحُرُوفُ الْمُتَشَابِهَةُ')+`<section class="card"><div class="quiz-top"><h2>جِدْ كُلَّ نُسَخِ الْحَرْفِ</h2><span class="tag quiz-progress">اللَّوْحَةُ ${n(sr.i+1)} مِنْ ${n(sr.deck.length)}</span></div><div class="sort-target"><span>الْحَرْفُ الْمَطْلُوبُ</span><b class="letter">${goal}</b><span class="pill" id="remaining">${n(left)} مُتَبَقِّيَةٌ</span></div><div class="sortboard">${cells.map((v,i)=>`<button type="button" class="choice" data-letter="${v}" aria-label="${B[v].name} · ${n(i+1)}">${v}</button>`).join('')}</div><p role="status" id="result" class="feedback">تَأَمَّلِ النِّقَاطَ وَشَكْلَ الْحَرْفِ.</p><button type="button" id="next" disabled>اللَّوْحَةُ التَّالِيَةُ ←</button></section>`;
 const result=document.querySelector('#result'),buttons=[...screen.querySelectorAll('.choice')],next=document.querySelector('#next');
 buttons.forEach(b=>{b.onclick=()=>{
  if(b.disabled||left===0)return;b.disabled=true;
  if(b.dataset.letter===goal){left--;sr.found++;points(5);cue(left?'right':'next');b.classList.add('yes');b.setAttribute('aria-label',`${B[goal].name} · صَحِيحٌ`);result.textContent=left?'صَحِيحٌ! تَابِعِ الْبَحْثَ.':'أَحْسَنْتَ! وَجَدْتَ كُلَّ النُّسَخِ.';result.className='feedback good';document.querySelector('#remaining').textContent=`${n(left)} مُتَبَقِّيَةٌ`;if(!left){buttons.forEach(p=>p.disabled=true);next.disabled=false;next.focus();}}
  else{sr.misses++;cue('wrong');b.classList.add('no');result.className='feedback hint';result.textContent=`هَذَا «${b.dataset.letter}». نَحْنُ نَبْحَثُ عَنْ «${goal}».`;} };});
 next.onclick=()=>{sr.i++;search();screen.querySelector('.choice')?.focus();};
}
function finish(title,text,again){screen.innerHTML=back(title)+`<section class="card finish"><h1>أَحْسَنْتَ!</h1><p>${text}</p><div class="actions"><button type="button" id="again" class="gold">اِلْعَبْ مَرَّةً أُخْرَى</button><a class="btn" href="#home">أَلْعَابُ أَبْجَد</a></div></section>`;document.querySelector('#again').onclick=again;document.querySelector('#again').focus();}
function printable(){screen.innerHTML=`<div class="do-not-print">${back('بِطَاقَاتُ الْحُرُوفِ')}<div class="section-head"><h2>بِطَاقَاتُ الْحُرُوفِ لِلطِّبَاعَةِ</h2><button type="button" id="do-print" class="gold">اِطْبَعِ الْبِطَاقَاتِ</button></div></div><div class="print-grid">${A.map(x=>`<article class="mini-card">${img(x)}<span class="word">${x.word}</span>${forms(x)}${x.oneWay?'<small>لَا يَتَّصِلُ بِمَا بَعْدَهُ.</small>':''}</article>`).join('')}</div>`;document.querySelector('#do-print').onclick=()=>window.print();}
function render(){const next=location.hash.slice(1)||'home'; if(next==='main')return;const previous=route;route=next;stop(); switch(next){case 'cards':cards();break;case 'listen':listen(previous!=='listen');break;case 'search':search(previous!=='search');break;case 'print':printable();break;default:home();}document.querySelector('main').focus({preventScroll:true});window.scrollTo(0,0);}
window.addEventListener('hashchange',render);top();muteUi();render();
})();
