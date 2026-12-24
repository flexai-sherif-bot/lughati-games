/* بث شاشة الكمبيوتر للموبايل — مشاركة الشاشة مرة واحدة، والموبايل يشوف نفس الشكل
   ويدوس على الصورة فيتنفّذ الدوس على الكمبيوتر في نفس المكان. */
(function () {
    'use strict';
    if (typeof window === 'undefined') return;

    var M = {
        stream: null,
        timer: null,
        canvas: null,
        video: null,
        width: 760,
        quality: 0.5,
        activeUntil: 0,
        running: false
    };

    function pickMime() {
        return 'image/jpeg';
    }

    function frameInterval() {
        return Date.now() < M.activeUntil ? 260 : 950;
    }

    function loop(send, onState) {
        if (!M.running) return;
        var v = M.video;
        if (v && v.videoWidth) {
            var ratio = v.videoHeight / v.videoWidth;
            var w = M.width;
            var h = Math.round(w * ratio);
            if (M.canvas.width !== w || M.canvas.height !== h) {
                M.canvas.width = w;
                M.canvas.height = h;
            }
            var ctx = M.canvas.getContext('2d');
            ctx.drawImage(v, 0, 0, w, h);
            var data;
            try { data = M.canvas.toDataURL(pickMime(), M.quality); } catch (e) { data = ''; }
            if (data) send({ k: 'frame', d: data, w: w, h: h });
        }
        M.timer = setTimeout(function () { loop(send, onState); }, frameInterval());
    }

    M.supported = function () {
        return !!(navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia);
    };

    M.start = function (send, onState) {
        onState = onState || function () {};
        if (!M.supported()) { onState('unsupported'); return; }
        if (M.running) { onState('running'); return; }
        navigator.mediaDevices.getDisplayMedia({
            video: { frameRate: 5, width: { ideal: 1280 } },
            audio: false
        }).then(function (stream) {
            M.stream = stream;
            M.video = document.createElement('video');
            M.video.muted = true;
            M.video.playsInline = true;
            M.video.srcObject = stream;
            M.canvas = document.createElement('canvas');
            var track = stream.getVideoTracks()[0];
            if (track) {
                track.addEventListener('ended', function () { M.stop(send, onState); });
            }
            return M.video.play().then(function () {
                M.running = true;
                onState('on');
                loop(send, onState);
            });
        }).catch(function (err) {
            onState(err && err.name === 'NotAllowedError' ? 'denied' : 'failed');
        });
    };

    M.stop = function (send, onState) {
        M.running = false;
        if (M.timer) { clearTimeout(M.timer); M.timer = null; }
        if (M.stream) {
            M.stream.getTracks().forEach(function (t) { try { t.stop(); } catch (e) { /* لا شيء */ } });
            M.stream = null;
        }
        if (M.video) { M.video.srcObject = null; M.video = null; }
        if (send) send({ k: 'frameoff' });
        if (onState) onState('off');
    };

    M.running_ = function () { return M.running; };

    /* دوسة من الموبايل: بنحوّل النسبة لمكانها على شاشة الكمبيوتر وندوس هناك */
    M.applyScroll = function (dy, nx, ny) {
        M.activeUntil = Date.now() + 3500;
        var amount = Number(dy) || 0;
        if (!amount) return;
        var px = (nx == null ? 0.5 : Number(nx)) * window.innerWidth;
        var py = (ny == null ? 0.5 : Number(ny)) * window.innerHeight;
        if (scrollDeep(document, px, py, amount, 0)) return;
        window.scrollBy(0, amount);
    };

    function scrollable(node) {
        var view = node.ownerDocument && node.ownerDocument.defaultView;
        if (!view) return false;
        var style = null;
        try { style = view.getComputedStyle(node); } catch (e) { return false; }
        var oy = style ? style.overflowY : '';
        if (oy !== 'auto' && oy !== 'scroll' && oy !== 'overlay') return false;
        return node.scrollHeight > node.clientHeight + 4;
    }

    function scrollDeep(doc, x, y, dy, depth) {
        if (!doc || depth > 4) return false;
        var el = null;
        try { el = doc.elementFromPoint(x, y); } catch (e) { el = null; }
        if (!el) return false;
        var node = el;
        while (node && node !== doc.body && node !== doc.documentElement) {
            if (scrollable(node)) { node.scrollTop += dy; return true; }
            node = node.parentNode;
        }
        if (el.tagName === 'IFRAME') {
            var box = el.getBoundingClientRect();
            try {
                var inner = el.contentDocument;
                if (inner) {
                    if (scrollDeep(inner, x - box.left, y - box.top, dy, depth + 1)) return true;
                    var root = inner.scrollingElement || inner.documentElement;
                    if (root) { root.scrollTop += dy; if (inner.body) inner.body.scrollTop += dy; return true; }
                }
            } catch (e) { /* لا شيء */ }
        }
        var self = doc.scrollingElement || doc.documentElement;
        if (self && self.scrollHeight > self.clientHeight + 4) { self.scrollTop += dy; return true; }
        return false;
    }

    M.applyTap = function (nx, ny) {
        M.activeUntil = Date.now() + 3500;
        var x = Math.max(0, Math.min(1, Number(nx))) * window.innerWidth;
        var y = Math.max(0, Math.min(1, Number(ny))) * window.innerHeight;
        clickAt(document, x, y, 0);
    };

    function clickAt(doc, x, y, depth) {
        if (!doc || depth > 4) return false;
        var el = doc.elementFromPoint(x, y);
        if (!el) return false;
        if (el.tagName === 'IFRAME') {
            var box = el.getBoundingClientRect();
            try {
                var inner = el.contentDocument;
                if (inner) return clickAt(inner, x - box.left, y - box.top, depth + 1);
            } catch (e) { /* لا شيء */ }
        }
        var view = doc.defaultView || window;
        var opts = { bubbles: true, cancelable: true, clientX: x, clientY: y, view: view };
        try {
            el.dispatchEvent(new MouseEvent('pointerdown', opts));
            el.dispatchEvent(new MouseEvent('mousedown', opts));
            el.dispatchEvent(new MouseEvent('pointerup', opts));
            el.dispatchEvent(new MouseEvent('mouseup', opts));
            el.dispatchEvent(new MouseEvent('click', opts));
            return true;
        } catch (e) {
            try { el.click(); return true; } catch (e2) { return false; }
        }
    }

    M.test = function (send, onState) {
        /* اختبار بدون مشاركة شاشة: صورة مرسومة، للتأكد إن النقل والموبايل شغالين */
        M.canvas = document.createElement('canvas');
        M.canvas.width = 760;
        M.canvas.height = 428;
        var ctx = M.canvas.getContext('2d');
        var n = 0;
        M.running = true;
        (function tick() {
            if (!M.running) return;
            n += 1;
            ctx.fillStyle = '#071430';
            ctx.fillRect(0, 0, 760, 428);
            ctx.fillStyle = '#ffd84d';
            ctx.font = 'bold 42px Tahoma';
            ctx.textAlign = 'center';
            ctx.fillText('اختبار البث — إطار ' + n, 380, 200);
            ctx.font = '20px Tahoma';
            ctx.fillStyle = '#eaf1ff';
            ctx.fillText(new Date().toLocaleTimeString('ar-EG'), 380, 250);
            send({ k: 'frame', d: M.canvas.toDataURL('image/jpeg', 0.5), w: 760, h: 428 });
            M.timer = setTimeout(tick, 800);
        })();
        if (onState) onState('on');
    };

    window.LRMirror = M;
})();
