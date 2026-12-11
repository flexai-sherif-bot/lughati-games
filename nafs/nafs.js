(function(){
  'use strict';
  var SRC = window.LESSON_SRC || {};
  var Q = (SRC.questions || []).map(function(q){ if(q && !q.wrongs && q.wrong) q.wrongs = q.wrong; return q; })
          .filter(function(q){ return q && q.q && q.correct && (q.wrongs||[]).length >= 2; });
  var P = (SRC.pairs || []).filter(function(p){ return p && p.left && p.right; });
  var app = document.getElementById('app');
  // ===== نفس مجمّع أصوات ألعاب الدروس: 25 مقطع تشجيع + صوت الخطأ + صوت النهاية =====
  var SBASE = '/lughati-games/sounds/';
  var PRAISE = [SBASE + 'cheer.mp3'];
  for (var _i = 3; _i <= 26; _i++) { PRAISE.push(SBASE + 'extra' + (_i < 10 ? '0' : '') + _i + '.mp3'); }
  var SAD = SBASE + 'sad.mp3', END = SBASE + 'champ_intro.mp3';
  var pool = PRAISE.map(function (src) { return { src: src, el: null }; });
  var lastPick = -1, player = null;
  function play(kind){
    try{
      if(player){ try{ player.pause(); }catch(e){} }
      if(kind === 'ok'){
        var i = Math.floor(Math.random() * pool.length);
        if(i === lastPick) i = (i + 1) % pool.length;
        lastPick = i;
        var slot = pool[i];
        if(!slot.el){ slot.el = new Audio(slot.src); slot.el.volume = .85; slot.el.preload = 'auto'; }
        player = slot.el;
        try{ player.currentTime = 0; }catch(e){}
        document.documentElement.setAttribute('data-nafs-snd', 'praise' + i + '/' + pool.length);
      } else {
        player = new Audio(kind === 'end' ? END : SAD);
        player.volume = .85;
        document.documentElement.setAttribute('data-nafs-snd', kind === 'end' ? 'end' : 'sad');
      }
      var pr = player.play(); if(pr && pr.catch) pr.catch(function(){});
    }catch(e){}
  }
  function shuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i];a[i]=a[j];a[j]=t; } return a; }
  function pick(a,n){ return shuffle(a).slice(0,n); }
  function el(tag,cls,html){ var e=document.createElement(tag); if(cls) e.className=cls; if(html!=null) e.innerHTML=html; return e; }

  // ===== مؤثرات الشاشة: نفس مؤثرات ألعاب الدروس (نجوم + وميض + نفخة + كونفيتي) =====
  var REDUCE = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var FX_CSS = ''
    + '.pol-star{position:fixed;pointer-events:none;z-index:9999;font-size:22px;line-height:1;'
    + 'transform:translate(-50%,-50%);animation:polStarFly .9s cubic-bezier(.2,.7,.3,1) forwards}'
    + '@keyframes polStarFly{0%{opacity:0;transform:translate(-50%,-50%) scale(.4)}'
    + '20%{opacity:1}100%{opacity:0;transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(1.25) rotate(var(--rot))}}'
    + '.pol-puff{position:fixed;pointer-events:none;z-index:9999;width:14px;height:14px;border-radius:50%;'
    + 'transform:translate(-50%,-50%);animation:polPuff .5s ease-out forwards}'
    + '@keyframes polPuff{0%{opacity:.7;transform:translate(-50%,-50%) scale(.6)}100%{opacity:0;transform:translate(-50%,-50%) scale(2.2)}}'
    + '.pol-confetti{position:fixed;top:-12px;width:9px;height:14px;border-radius:2px;pointer-events:none;z-index:9998;'
    + 'animation:polFall linear forwards}'
    + '@keyframes polFall{to{transform:translateY(110vh) rotate(720deg);opacity:.9}}'
    + '.pol-flash{animation:polFlash .6s ease}@keyframes polFlash{0%{filter:brightness(1)}35%{filter:brightness(1.12)}100%{filter:brightness(1)}}';
  (function(){ var st = document.createElement('style'); st.textContent = FX_CSS; document.head.appendChild(st); })();

  function burst(x, y, glyphs, n){
    for (var i = 0; i < n; i += 1){
      var s = document.createElement('span');
      s.className = 'pol-star';
      s.textContent = glyphs[i % glyphs.length];
      var a = (Math.PI * 2 * i) / n + Math.random() * 0.5;
      var r = 46 + Math.random() * 54;
      s.style.left = x + 'px';
      s.style.top = y + 'px';
      s.style.setProperty('--dx', (Math.cos(a) * r).toFixed(1) + 'px');
      s.style.setProperty('--dy', (Math.sin(a) * r - 24).toFixed(1) + 'px');
      s.style.setProperty('--rot', Math.round(Math.random() * 180 - 90) + 'deg');
      s.style.animationDelay = (Math.random() * 0.08).toFixed(2) + 's';
      document.body.appendChild(s);
      (function (node) { setTimeout(function () { node.remove(); }, 1150); }(s));
    }
  }
  function puff(node, color){
    var b = node.getBoundingClientRect();
    var p = document.createElement('div');
    p.className = 'pol-puff';
    p.style.left = (b.left + b.width / 2) + 'px';
    p.style.top = (b.top + b.height / 2) + 'px';
    p.style.background = color;
    document.body.appendChild(p);
    setTimeout(function () { p.remove(); }, 560);
  }
  function confetti(n){
    var colors = ['#d4a017', '#f6d365', '#17a34a', '#2563eb', '#dc2626', '#9333ea'];
    for (var i = 0; i < n; i += 1){
      var c = document.createElement('div');
      c.className = 'pol-confetti';
      c.style.left = (Math.random() * 100) + 'vw';
      c.style.background = colors[i % colors.length];
      c.style.animationDuration = (1.6 + Math.random() * 1.6).toFixed(2) + 's';
      c.style.animationDelay = (Math.random() * 0.5).toFixed(2) + 's';
      document.body.appendChild(c);
      (function (node) { setTimeout(function () { node.remove(); }, 3600); }(c));
    }
  }
  function flash(node){
    if (!node) return;
    node.classList.remove('pol-flash');
    void node.offsetWidth;
    node.classList.add('pol-flash');
  }
  function fxAnswer(node, ok, host){
    if (REDUCE || !node) return;
    if (ok){
      var b = node.getBoundingClientRect();
      burst(b.left + b.width / 2, b.top + b.height / 2, ['\u2b50', '\u2728', '\ud83c\udf1f', '\ud83d\udcab'], 9);
      flash(host || node);
    } else {
      puff(node, 'rgba(220,38,38,.5)');
    }
  }
  function fxWin(){ if (REDUCE) return; confetti(70); setTimeout(function(){ confetti(35); }, 750); }

  var MODES = [];
  if(Q.length >= 10) MODES.push({id:'mcq', name:'اختيار من متعدد', hint:Q.length+' سؤالًا من بنك المهارة'});
  if(P.length >= 6){
    MODES.push({id:'tf', name:'صح أو خطأ', hint:P.length+' عبارة'});
    MODES.push({id:'fill', name:'إكمال الفراغ', hint:P.length+' مفردة'});
    MODES.push({id:'match', name:'توصيل بالنقر', hint:'٥ أزواج في كل جولة'});
    MODES.push({id:'dnd', name:'سحب وإفلات', hint:'٥ أزواج في كل جولة'});
  }

  function header(sub){
    var bar = el('div','bar');
    bar.appendChild(el('span','brand','نافس'));
    var b = el('a','back','← رجوع'); b.href='../';
    var h = el('a','back home','\u2302 الرئيسية'); h.href='/lughati-games/';
    var navrow = el('div','navrow'); navrow.appendChild(b); navrow.appendChild(h);
    bar.appendChild(navrow);
    var p = el('div');
    p.appendChild(bar);
    p.appendChild(el('div','sub', sub || SRC.title || ''));
    return p;
  }

  function renderMenu(){
    app.innerHTML='';
    app.appendChild(header(SRC.title || ''));
    var panel = el('div','panel');
    panel.appendChild(el('div','qhead','<span>اختر نوع التدريب</span><span>'+MODES.length+' أنواع</span>'));
    var m = el('div','modes');
    MODES.forEach(function(mode){
      var b = el('button','mode', mode.name + '<small>' + mode.hint + '</small>');
      b.onclick = function(){ start(mode.id); };
      m.appendChild(b);
    });
    panel.appendChild(m);
    app.appendChild(panel);
    if(SRC.source) app.appendChild(el('div','srcnote', SRC.source));
  }

  function prog(cur,total){
    var w = el('div');
    var head = el('div','qhead');
    head.appendChild(el('span',null,'سؤال '+(cur+1)+' من '+total));
    head.appendChild(el('span',null,'النقاط: '+score));
    w.appendChild(head);
    var bar = el('div','pbar'); var i = el('i'); i.style.width = (cur/total*100)+'%'; bar.appendChild(i);
    w.appendChild(bar);
    return w;
  }

  var state=null, score=0;

  function start(mode){
    score=0;
    if(mode==='mcq') state={mode:mode, items:pick(Q,10), i:0};
    else if(mode==='tf') state={mode:mode, items:tfItems(10), i:0};
    else if(mode==='fill') state={mode:mode, items:fillItems(10), i:0};
    else state={mode:mode, items:pick(P,5), i:0};
    step();
  }

  function tfItems(n){
    var out=[], pool=shuffle(P);
    for(var i=0;i<Math.min(n,pool.length);i++){
      var truth = Math.random() < .5;
      var right = pool[i].right;
      if(!truth){
        var others = P.filter(function(x){ return x.right !== right; });
        right = others[Math.floor(Math.random()*others.length)].right;
      }
      out.push({left:pool[i].left, right:right, truth:truth});
    }
    return out;
  }

  function fillItems(n){
    var out=[], pool=shuffle(P);
    for(var i=0;i<Math.min(n,pool.length);i++){
      var rights = P.map(function(x){return x.right;}).filter(function(r){return r!==pool[i].right;});
      var opts = shuffle([pool[i].right].concat(pick(rights,2)));
      out.push({left:pool[i].left, right:pool[i].right, opts:opts});
    }
    return out;
  }

  function step(){
    app.innerHTML='';
    app.appendChild(header(SRC.title || ''));
    var it = state.items[state.i];
    var panel = el('div','panel');
    if(state.mode!=='match' && state.mode!=='dnd'){
      panel.appendChild(prog(state.i, state.items.length));
    }
    if(state.mode==='mcq') qMcq(panel,it);
    else if(state.mode==='tf') qTf(panel,it);
    else if(state.mode==='fill') qFill(panel,it);
    else pairsGame(panel);
    app.appendChild(panel);
    if(SRC.source) app.appendChild(el('div','srcnote', SRC.source));
  }

  var PAGEREF = /^\s*ص\s*[٠-٩0-9]+\s*\.?\s*$/;
  function cleanWhy(w){
    w = (w || '').trim();
    if (!w) return '';
    if (PAGEREF.test(w)) return '';
    return w.replace(/^\s*ص\s*[٠-٩0-9]+\s*\.?\s*/, '').trim();
  }
  function afterAnswer(panel, ok, why){
    if(ok){ score++; play('ok'); } else { play('no'); }
    why = cleanWhy(why);
    if(why) panel.appendChild(el('div','why', why));
    var b = el('button','next','التالي ←');
    b.onclick = function(){
      state.i++;
      if(state.i >= state.items.length) finish(); else step();
    };
    panel.appendChild(b);
    setTimeout(function(){ b.style.display='block'; }, 30);
  }

  function qMcq(panel,it){
    panel.appendChild(el('div','stem', it.q));
    var opts = shuffle([it.correct].concat(it.wrongs.slice(0,2)));
    var box = el('div','opts');
    var done=false;
    opts.forEach(function(o){
      var b = el('button','opt', o);
      b.onclick = function(){
        if(done) return; done=true;
        var ok = o === it.correct;
        b.className = 'opt ' + (ok?'ok':'no');
        fxAnswer(b, ok, panel);
        Array.prototype.forEach.call(box.children, function(c){
          if(c.textContent === it.correct) c.className='opt ok';
          c.disabled=true;
        });
        afterAnswer(panel, ok, (ok?'':'الصح: '+it.correct+' — ') + (it.why||''));
      };
      box.appendChild(b);
    });
    panel.appendChild(box);
  }

  function qTf(panel,it){
    panel.appendChild(el('div','stem','«'+it.left+'» تعني «'+it.right+'»'));
    var box = el('div','tf');
    var done=false;
    [['صح','true'],['خطأ','false']].forEach(function(pair){
      var b = el('button',null,pair[0]); b.setAttribute('data-v',pair[1]);
      b.onclick = function(){
        if(done) return; done=true;
        var ok = (pair[1]==='true') === it.truth;
        fxAnswer(b, ok, panel);
        afterAnswer(panel, ok, ok ? '' : (it.truth ? 'العبارة صحيحة.' : 'العبارة غير صحيحة.'));
      };
      box.appendChild(b);
    });
    panel.appendChild(box);
  }

  function qFill(panel,it){
    panel.appendChild(el('div','stem','«'+it.left+'» = ..........'));
    var box = el('div','opts'); var done=false;
    it.opts.forEach(function(o){
      var b = el('button','opt',o);
      b.onclick = function(){
        if(done) return; done=true;
        var ok = o === it.right;
        b.className='opt '+(ok?'ok':'no');
        fxAnswer(b, ok, panel);
        Array.prototype.forEach.call(box.children,function(c){ if(c.textContent===it.right) c.className='opt ok'; c.disabled=true; });
        afterAnswer(panel, ok, ok?'':('الصح: '+it.right));
      };
      box.appendChild(b);
    });
    panel.appendChild(box);
  }

  function pairsGame(panel){
    var items = state.items;
    var dnd = state.mode === 'dnd';
    panel.appendChild(el('div','qhead','<span>'+(dnd?'اسحب من اليمين وأفلت على المقابل':'اضغط على الكلمة ثم على مقابلها')+'</span><span>'+items.length+' أزواج</span>'));
    var wrap = el('div','pairs');
    var leftCol = el('div','pcol'), rightCol = el('div','pcol');
    var sel = null, doneCount = 0, mistakes = 0;
    var rights = shuffle(items.map(function(p){return p.right;}));
    items.forEach(function(p){
      var b = el('button','chip',p.left); b.setAttribute('data-left',p.left);
      if(dnd) b.draggable = true;
      b.onclick = function(){ if(b.classList.contains('done')) return; if(sel) sel.classList.remove('sel'); sel=b; b.classList.add('sel'); };
      if(dnd){
        b.ondragstart = function(ev){ ev.dataTransfer.setData('text/plain', p.left); };
      }
      leftCol.appendChild(b);
    });
    rights.forEach(function(r){
      var b = el('button','chip',r); b.setAttribute('data-right',r);
      function tryMatch(left){
        var p = items.filter(function(x){return x.left===left;})[0];
        if(!p) return;
        if(p.right === r){
          b.classList.add('done'); b.disabled = true;
          var lb = leftCol.querySelector('[data-left="'+CSS.escape(left)+'"]');
          if(lb){ lb.classList.add('done'); lb.disabled = true; }
          score++; doneCount++; play('ok'); fxAnswer(b, true, panel);
          if(doneCount === items.length) finishPairs(panel, items.length, mistakes);
        } else {
          mistakes++; play('no'); fxAnswer(b, false, panel);
          b.classList.add('bad'); setTimeout(function(){ b.classList.remove('bad'); }, 500);
        }
      }
      b.onclick = function(){
        if(b.classList.contains('done')) return;
        if(sel) tryMatch(sel.getAttribute('data-left'));
      };
      if(dnd){
        b.ondragover = function(ev){ ev.preventDefault(); };
        b.ondrop = function(ev){ ev.preventDefault(); tryMatch(ev.dataTransfer.getData('text/plain')); };
      }
      rightCol.appendChild(b);
    });
    wrap.appendChild(leftCol); wrap.appendChild(rightCol);
    panel.appendChild(wrap);
  }

  function finishPairs(panel,total,mistakes){
    fxWin();
    setTimeout(function(){
      app.innerHTML='';
      app.appendChild(header(SRC.title||''));
      var p = el('div','panel res');
      p.appendChild(el('div','big', total+'/'+total));
      p.appendChild(el('p','أكملت كل الأزواج'+(mistakes?(' — أخطاء: '+mistakes):' — من غير أخطاء')));
      var again = el('button','next','جولة جديدة'); again.style.display='block';
      again.onclick = function(){ start(state.mode); };
      p.appendChild(again);
      var menu = el('button','mode','أنواع تدريب تانية');
      menu.onclick = renderMenu;
      p.appendChild(menu);
      app.appendChild(p);
    }, 350);
  }

  function finish(){
    play('end'); fxWin();
    app.innerHTML='';
    app.appendChild(header(SRC.title||''));
    var p = el('div','panel res');
    p.appendChild(el('div','big', score+'/'+state.items.length));
    var msg = score === state.items.length ? 'ممتاز! كل الإجابات صح' :
              score >= state.items.length*0.7 ? 'شغل حلو — كمّل كده' : 'محتاج تدريب تاني — جرّب تاني';
    p.appendChild(el('p',null,msg));
    var again = el('button','next','جولة جديدة'); again.style.display='block';
    again.onclick = function(){ start(state.mode); };
    p.appendChild(again);
    var menu = el('button','mode','أنواع تدريب تانية');
    menu.onclick = renderMenu;
    p.appendChild(menu);
    app.appendChild(p);
  }

  if(!MODES.length){
    app.appendChild(header(SRC.title||''));
    app.appendChild(el('div','panel','مفيش بيانات كفاية للتدريب هنا.'));
    return;
  }
  var want=(location.search.match(/[?&]m=([a-z]+)/)||[])[1];
  if(want && MODES.some(function(m){return m.id===want;})) start(want); else renderMenu();
})();
