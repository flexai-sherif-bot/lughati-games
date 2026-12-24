/* كارت «ريموت الشاشة» في الصفحة الرئيسية لموقع الألعاب
   كود ٦ حروف يظهر على شاشة الفصل، وتطبيق «ريموت الفصل» يدخل الكود
   فيتنقّل في الموقع ويحمّل الدرس أو اللعبة على الشاشة.
   الميزة ليها مفتاح تشغيل/إيقاف محفوظ على الجهاز. */
(function () {
    'use strict';
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    var PREFIX = 'flexai-lughati/r/';
    var SCREEN = '/lughati-games/remote/screen.html';
    var STORE_ON = 'lg.remote.on';
    var STORE_CODE = 'lg.remote.code';
    var ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

    var R = { on: null, code: '', status: 'off', clients: [], me: '', overlay: false, lastSent: '', note: '', playing: false };

    function makeCode() {
        var out = '';
        for (var i = 0; i < 6; i += 1) out += ALPHA.charAt(Math.floor(Math.random() * ALPHA.length));
        return out;
    }
    function flag(key, fallback) {
        try { var v = window.localStorage.getItem(key); return v == null ? fallback : v === '1'; } catch (e) { return fallback; }
    }
    function setFlag(key, value) {
        try { window.localStorage.setItem(key, value ? '1' : '0'); } catch (e) { /* لا شيء */ }
    }
    function savedCode() {
        try {
            var v = String(window.localStorage.getItem(STORE_CODE) || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
            return /^[A-Z0-9]{4,8}$/.test(v) ? v : '';
        } catch (e) { return ''; }
    }
    function saveCode(code) { try { window.localStorage.setItem(STORE_CODE, code); } catch (e) { /* لا شيء */ } }
    function esc(value) {
        return String(value == null ? '' : value).replace(/[&<>"]/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
        });
    }

    var BROKERS = [
        { url: 'wss://public.cloud.shiftr.io', opts: { username: 'public', password: 'public' } },
        { url: 'wss://broker.hivemq.com:8884/mqtt', opts: {} }
    ];

    function loadLib(cb) {
        if (window.mqtt) { cb(); return; }
        var s = document.createElement('script');
        s.src = '/lughati-games/remote/vendor/mqtt.min.js';
        s.onload = cb;
        s.onerror = function () { setStatus('offline'); };
        document.head.appendChild(s);
    }

    function setStatus(status) { R.status = status; paint(); }

    function connect() {
        disconnect();
        if (!R.on) { setStatus('off'); return; }
        if (!R.code) { R.code = savedCode() || makeCode(); saveCode(R.code); }
        R.me = 'lgh_' + Math.random().toString(36).slice(2, 8);
        setStatus('connecting');
        loadLib(function () {
            for (var i = 0; i < BROKERS.length; i += 1) startBroker(BROKERS[i], i);
        });
    }

    function startBroker(broker, index) {
        if (!R.on) return;
        var opts = { clientId: 'lr_' + R.code + '_' + R.me + '_' + index, clean: true, keepalive: 30, reconnectPeriod: 0, connectTimeout: 9000 };
        for (var k in broker.opts) opts[k] = broker.opts[k];
        var client;
        try { client = window.mqtt.connect(broker.url, opts); } catch (e) { return; }
        var settled = false;
        var timer = setTimeout(function () {
            if (settled) return;
            settled = true;
            try { client.end(true); } catch (e) { /* لا شيء */ }
        }, 12000);
        client.on('connect', function () {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            if (R.clients.indexOf(client) < 0) R.clients.push(client);
            client.subscribe(PREFIX + R.code, { qos: 0 });
            setStatus('online');
            client.on('message', function (topic, payload) {
                var msg;
                try { msg = JSON.parse(payload.toString()); } catch (e) { return; }
                if (msg && msg.from !== R.me) onMessage(msg);
            });
            client.on('close', function () {
                var at = R.clients.indexOf(client);
                if (at >= 0) R.clients.splice(at, 1);
                setStatus(R.clients.length ? 'online' : 'reconnecting');
                setTimeout(function () { if (R.on) startBroker(broker, index); }, 2500);
            });
            publish(true);
        });
        client.on('error', function () {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            try { client.end(true); } catch (e) { /* لا شيء */ }
        });
    }

    function disconnect() {
        var list = R.clients || [];
        for (var i = 0; i < list.length; i += 1) { try { list[i].end(true); } catch (e) { /* لا شيء */ } }
        R.clients = [];
    }

    function send(obj) {
        var list = R.clients || [];
        if (!list.length) return false;
        obj.from = R.me;
        obj.id = Math.random().toString(36).slice(2, 10);
        var text = JSON.stringify(obj);
        var sent = false;
        for (var i = 0; i < list.length; i += 1) {
            try { list[i].publish(PREFIX + R.code, text, { qos: 0 }); sent = true; } catch (e) { /* لا شيء */ }
        }
        return sent;
    }

    /* ---------- الحالة اللي بتتبعت للموبايل ---------- */

    function activePane() {
        var pane = document.querySelector('.pane.on');
        return pane ? pane.id.replace('pane-', '') : '0';
    }

    function paneNames() {
        var out = [];
        var tabs = document.querySelectorAll('.tabbtn');
        for (var i = 0; i < tabs.length; i += 1) out.push((tabs[i].textContent || '').trim());
        return out;
    }

    function stateNow() {
        return {
            mode: 'platform',
            title: 'ألعاب لغتي — الصفحة الرئيسية',
            caps: { next: true, prev: true, back: true, reveal: false, audio: false, reset: false, wheel: false },
            panel: [
                { t: '⬆ فوق', c: 'scroll', n: -1 },
                { t: '⬇ تحت', c: 'scroll', n: 1 },
                { t: '➡ التالي', c: 'next' },
                { t: '⬅ السابق', c: 'prev' },
                { t: '🏠 الرئيسية', c: 'home' },
                { t: '📱 بث الشاشة', c: 'mirror' },
                { t: '⛶ ملء الشاشة', c: 'full' },
                { t: '🔒 اقفل الجلسة', c: 'lock' }
            ],
            tabs: paneNames(),
            buttons: []
        };
    }

    var lastReconnect = 0;
    function publish(force) {
        if (!R.on || R.overlay) return;
        if (!(R.clients || []).length) {
            if (Date.now() - lastReconnect > 8000) { lastReconnect = Date.now(); connect(); }
            return;
        }
        var payload = { k: 'state', s: stateNow() };
        var text = JSON.stringify(payload.s);
        if (!force && text === R.lastSent) return;
        if (send(payload)) R.lastSent = text;
    }

    function ack(cmd, result) { send({ k: 'ack', c: cmd, r: result || 'ok' }); }

    /* ---------- تنفيذ الأوامر ---------- */

    function scrollScreens(n) {
        var step = Math.max(240, Math.round(window.innerHeight * 0.82));
        window.scrollBy({ top: (n < 0 ? -step : step), behavior: 'smooth' });
    }

    function cardsInView() {
        var pane = document.querySelector('.pane.on') || document;
        return Array.prototype.slice.call(pane.querySelectorAll('.card, .ncard, .nlink'));
    }

    function stepCard(dir) {
        var cards = cardsInView();
        if (!cards.length) { scrollScreens(dir); return; }
        var best = null, bestDist = 1e9;
        for (var i = 0; i < cards.length; i += 1) {
            var box = cards[i].getBoundingClientRect();
            var dist = dir > 0 ? box.top : -box.bottom;
            if (dir > 0 ? dist > 40 : dist > -40) {
                if (Math.abs(dist) < Math.abs(bestDist)) { bestDist = dist; best = cards[i]; }
            }
        }
        if (best) best.scrollIntoView({ behavior: 'smooth', block: 'center' });
        else scrollScreens(dir);
    }

    function switchPane(name) {
        var tabs = document.querySelectorAll('.tabbtn');
        for (var i = 0; i < tabs.length; i += 1) {
            var label = (tabs[i].textContent || '').trim();
            if (label === name || label.indexOf(name) >= 0) { tabs[i].click(); return true; }
        }
        return false;
    }

    function openGame(slug) {
        var clean = String(slug || '').replace(/[^a-z0-9-]/gi, '');
        if (!clean) return;
        R.overlay = true;
        location.href = SCREEN + '#c=' + R.code + '&g=' + clean;
    }

    function startMirror() {
        if (window.self !== window.top) { try { window.parent.postMessage({ __lr: 'mirror' }, '*'); } catch (e) { /* لا شيء */ } return; }
        location.href = '/lughati-games/remote/screen.html#g=home&m=1';
        return;
        if (!window.LRMirror) { R.note = 'البث مش محمّل — حدّث الصفحة'; renderCard(); return; }
        window.LRMirror.start(function (m) { send(m); }, function (st) {
            if (st === 'on') { R.note = 'الشاشة بتتبعت على الموبايل — الكود: ' + R.code + ' — سيب التاب ده مفتوح'; }
            else if (st === 'denied') { R.note = 'المتصفح رفض مشاركة الشاشة — دوّس تاني واختار الشاشة أو التاب'; }
            else if (st === 'unsupported') { R.note = 'المتصفح ده مش بيدعم مشاركة الشاشة — استخدم Chrome أو Edge'; }
            else if (st === 'failed') { R.note = 'مشاركة الشاشة فشلت — جرّب تاني'; }
            else if (st === 'off') { R.note = 'البث وقف'; }
            renderCard();
            setTimeout(function () { if (R.note) { R.note = ''; renderCard(); } }, 6000);
        });
    }

    function toggleFull() {
        if (document.fullscreenElement) { document.exitFullscreen(); return; }
        if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
    }

    function lockSession() {
        disconnect();
        R.on = false;
        setFlag(STORE_ON, false);
        R.code = makeCode();
        saveCode(R.code);
        R.note = 'اتقفلت الجلسة. اضغط «تشغيل الريموت» لو عايز تكمل.';
        renderCard();
        ack('lock', 'locked');
    }

    var seen = {};
    function isDup(msg) {
        if (!msg.id) return false;
        if (seen[msg.id]) return true;
        seen[msg.id] = 1;
        var keys = Object.keys(seen);
        if (keys.length > 60) { for (var i = 0; i < 30; i += 1) delete seen[keys[i]]; }
        return false;
    }

    function onMessage(msg) {
        if (!msg) return;
        if (isDup(msg)) return;
        if (msg.k === 'hi') { publish(true); return; }
        if (msg.k === 'lock') { lockSession(); return; }
        if (msg.k !== 'cmd') return;

        switch (msg.c) {
        case 'scroll':
            if (msg.dy != null && window.LRMirror) window.LRMirror.applyScroll(msg.dy, msg.x, msg.y);
            else scrollScreens(msg.n || 1);
            break;
        case 'next': stepCard(1); break;
        case 'prev': stepCard(-1); break;
        case 'back': if (window.history.length > 1) window.history.back(); else window.scrollTo(0, 0); break;
        case 'home': window.scrollTo({ top: 0, behavior: 'smooth' }); break;
        case 'tab': switchPane(msg.t); break;
        case 'lesson':
        case 'game': openGame(msg.slug); break;
        case 'mirror':
            R.note = 'دوس على زرار «بث الشاشة للموبايل» على الكمبيوتر واختار الشاشة';
            renderCard();
            setTimeout(function () { R.note = ''; renderCard(); }, 6000);
            break;
        case 'tap': if (window.LRMirror) window.LRMirror.applyTap(msg.x, msg.y); break;
        case 'full': toggleFull(); break;
        case 'lock': lockSession(); break;
        default: break;
        }
        ack(msg.c, 'ok');
        R.lastSent = '';
        publish(true);
    }

    /* ---------- الكارت ---------- */

    function statusText() {
        if (!R.on) return { cls: 'off', text: 'الريموت متوقف' };
        if (R.status === 'online') return { cls: 'on', text: 'متصل — جاهز للتحكم' };
        if (R.status === 'connecting') return { cls: 'wait', text: 'بيجهّز الاتصال…' };
        if (R.status === 'reconnecting') return { cls: 'wait', text: 'بيعيد الاتصال…' };
        if (R.status === 'offline') return { cls: 'off', text: 'مفيش اتصال — جرّب «كود جديد»' };
        return { cls: 'wait', text: 'بيبدأ…' };
    }

    function inner() {
        var st = statusText();
        return '<div class="rmt-h">ريموت الشاشة</div>' +
            '<div class="rmt-wrap">' +
                '<div class="rmt-code-box">' +
                    '<span class="rmt-status rmt-' + st.cls + '"><i></i>' + esc(st.text) + '</span>' +
                    '<span class="rmt-code" id="rmt-code" dir="ltr">' + esc(R.on ? R.code : '------') + '</span>' +
                    '<span class="rmt-hint">افتح تطبيق «ريموت الفصل» على الموبايل، اكتب الكود، وهتتنقّل في الموقع وتفتح الدرس أو اللعبة على الشاشة من التليفون.</span>' +
                '</div>' +
                '<div class="rmt-actions">' +
                    '<button type="button" class="rmt-btn" data-rmt="new">كود جديد</button>' +
                    '<button type="button" class="rmt-btn alt" data-rmt="copy">انسخ الكود</button>' +
                    '<button type="button" class="rmt-btn ghost" data-rmt="toggle">' + (R.on ? 'إيقاف الريموت' : 'تشغيل الريموت') + '</button>' +
                    '<button type="button" class="rmt-btn" data-rmt="mirror">بث الشاشة للموبايل</button>' +
                '</div>' +
                (R.note ? '<p class="rmt-note">' + esc(R.note) + '</p>' : '') +
            '</div>';
    }

    function renderCard() {
        var box = document.getElementById('rmt-card');
        if (box) box.innerHTML = inner();
    }

    function paint() {
        var box = document.querySelector('#rmt-card .rmt-status');
        if (!box) return;
        var st = statusText();
        box.className = 'rmt-status rmt-' + st.cls;
        box.innerHTML = '<i></i>' + esc(st.text);
        var codeEl = document.getElementById('rmt-code');
        if (codeEl) codeEl.textContent = R.on ? R.code : '------';
    }

    function copyCode() {
        var done = function () {
            R.note = 'اتنسخ الكود: ' + R.code;
            renderCard();
            setTimeout(function () { R.note = ''; renderCard(); }, 4000);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(R.code).then(done, done);
        else done();
    }

    function toggleOn() {
        R.on = !R.on;
        setFlag(STORE_ON, R.on);
        R.note = '';
        if (R.on) { if (!R.code) R.code = makeCode(); saveCode(R.code); connect(); }
        else { disconnect(); setStatus('off'); }
        renderCard();
    }

    function newCode() {
        R.code = makeCode();
        saveCode(R.code);
        R.lastSent = '';
        R.note = 'كود جديد جاهز. اكتبه في التطبيق.';
        if (R.on) connect(); else setStatus('off');
        renderCard();
        setTimeout(function () { R.note = ''; renderCard(); }, 4000);
    }

    function injectStyles() {
        if (document.getElementById('rmt-style')) return;
        var css = '' +
            '#rmt-card{margin:18px auto 6px;max-width:1080px;background:linear-gradient(160deg,#0a1733,#050d20);' +
                'border:1px solid rgba(255,216,77,.45);border-radius:22px;padding:16px 18px;color:#eaf1ff;' +
                'box-shadow:0 14px 34px rgba(3,10,30,.45);font-family:inherit}' +
            '#rmt-card .rmt-h{font-size:19px;font-weight:900;color:#ffd84d;margin-bottom:10px}' +
            '#rmt-card .rmt-wrap{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}' +
            '#rmt-card .rmt-code-box{display:flex;flex-direction:column;gap:6px;min-width:220px}' +
            '#rmt-card .rmt-code{font-size:38px;font-weight:900;letter-spacing:8px;color:#ffd84d;background:#081733;' +
                'border:1px solid rgba(255,216,77,.5);border-radius:16px;padding:8px 18px;text-align:center;' +
                'text-shadow:0 2px 0 rgba(0,0,0,.5)}' +
            '#rmt-card .rmt-status{display:inline-flex;align-items:center;gap:7px;font-size:13px;font-weight:700}' +
            '#rmt-card .rmt-status i{width:10px;height:10px;border-radius:50%;background:#ff5a5a;box-shadow:0 0 8px #ff5a5a;display:inline-block}' +
            '#rmt-card .rmt-status.rmt-on i{background:#3ddc84;box-shadow:0 0 8px #3ddc84}' +
            '#rmt-card .rmt-status.rmt-wait i{background:#ffc107;box-shadow:0 0 8px #ffc107}' +
            '#rmt-card .rmt-status.rmt-off i{background:#8a94a8;box-shadow:none}' +
            '#rmt-card .rmt-hint{font-size:13px;line-height:1.85;opacity:.85;max-width:430px}' +
            '#rmt-card .rmt-actions{display:flex;flex-wrap:wrap;gap:8px}' +
            '#rmt-card .rmt-btn{border:0;border-radius:14px;padding:12px 18px;font-family:inherit;font-size:15px;font-weight:800;cursor:pointer;' +
                'background:linear-gradient(180deg,#ffe27a,#f0b429);color:#3a2600;box-shadow:0 3px 0 #8a6200}' +
            '#rmt-card .rmt-btn.alt{background:linear-gradient(180deg,#2a4b86,#183259);color:#eaf1ff;box-shadow:0 3px 0 #0d1d36}' +
            '#rmt-card .rmt-btn.ghost{background:transparent;color:inherit;border:1px solid rgba(120,140,180,.55);box-shadow:none}' +
            '#rmt-card .rmt-btn:active{transform:translateY(2px)}' +
            '#rmt-card .rmt-note{margin:8px 0 0;font-size:13px;color:#ffd84d;font-weight:700}' +
            '@media (max-width:620px){#rmt-card .rmt-code{font-size:30px;letter-spacing:5px}#rmt-card .rmt-actions{width:100%}' +
                '#rmt-card .rmt-btn{flex:1}}';
        var tag = document.createElement('style');
        tag.id = 'rmt-style';
        tag.textContent = css;
        document.head.appendChild(tag);
    }

    function install() {
        injectStyles();
        R.on = flag(STORE_ON, true);
        R.code = savedCode() || makeCode();
        saveCode(R.code);

        if (!document.getElementById('rmt-card')) {
            var card = document.createElement('section');
            card.id = 'rmt-card';
            card.innerHTML = inner();
            var hero = document.querySelector('.hero');
            if (hero && hero.parentNode) hero.parentNode.insertBefore(card, hero.nextSibling);
            else {
                var wrap = document.querySelector('.wrap') || document.body;
                wrap.insertBefore(card, wrap.firstChild);
            }
        }

        document.addEventListener('click', function (ev) {
            var target = ev.target;
            while (target && target !== document) {
                var act = target.getAttribute && target.getAttribute('data-rmt');
                if (act) {
                    ev.preventDefault();
                    if (act === 'new') newCode();
                    else if (act === 'copy') copyCode();
                    else if (act === 'toggle') toggleOn();
                    else if (act === 'mirror') startMirror();
                    return;
                }
                target = target.parentNode;
            }
        }, true);

        var scrollTimer = null;
        window.addEventListener('scroll', function () {
            if (scrollTimer) return;
            scrollTimer = setTimeout(function () { scrollTimer = null; publish(false); }, 1400);
        }, { passive: true });

        document.addEventListener('click', function (ev) {
            if (ev.target && ev.target.closest && ev.target.closest('.tabbtn')) {
                R.lastSent = '';
                setTimeout(function () { publish(true); }, 300);
            }
        });

        window.addEventListener('storage', function (e) {
            if (e.key === STORE_CODE && e.newValue && e.newValue !== R.code) {
                R.code = String(e.newValue).toUpperCase();
                R.lastSent = '';
                if (R.on) connect();
                renderCard();
            }
        });

        setInterval(function () { publish(true); }, 5000);
        window.__lgRemote = R;

        if (R.on) connect(); else setStatus('off');
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install);
    else install();
})();
