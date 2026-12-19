/* ناقل الرسائل بين الشاشة والموبايل — MQTT عبر WebSocket على خدمات مجانية بدون حساب */
(function () {
  var BROKERS = [
    { url: 'wss://public.cloud.shiftr.io', opts: { username: 'public', password: 'public' } },
    { url: 'wss://broker.hivemq.com:8884/mqtt', opts: {} }
  ];
  var PREFIX = 'flexai-lughati/r/';

  window.LRBus = function (o) {
    var code = String(o.code || '').toUpperCase();
    var onMsg = o.onMsg || function () {};
    var onStatus = o.onStatus || function () {};
    var topic = PREFIX + code;
    var me = Math.random().toString(36).slice(2, 8);
    var client = null, closed = false, idx = 0;

    function loadLib(cb) {
      if (window.mqtt) return cb();
      var s = document.createElement('script');
      s.src = '/lughati-games/remote/vendor/mqtt.min.js';
      s.onload = cb;
      s.onerror = function () { onStatus('libfail'); };
      document.head.appendChild(s);
    }

    function tryBroker() {
      if (closed) return;
      if (idx >= BROKERS.length) { onStatus('offline'); return; }
      var b = BROKERS[idx];
      onStatus('connecting');
      var opts = {
        clientId: 'lr_' + code + '_' + me,
        clean: true,
        keepalive: 30,
        reconnectPeriod: 0,
        connectTimeout: 9000
      };
      for (var k in b.opts) opts[k] = b.opts[k];
      var c;
      try { c = mqtt.connect(b.url, opts); } catch (e) { idx++; return tryBroker(); }

      var settled = false;
      var timer = setTimeout(function () {
        if (settled) return;
        settled = true;
        try { c.end(true); } catch (e) {}
        idx++;
        tryBroker();
      }, 10000);

      c.on('connect', function () {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        client = c;
        c.subscribe(topic, { qos: 0 });
        onStatus('online:' + b.url);
        c.on('message', function (t, payload) {
          var m;
          try { m = JSON.parse(payload.toString()); } catch (e) { return; }
          if (m && m.from !== me) onMsg(m);
        });
        c.on('close', function () {
          if (client !== c) return;
          client = null;
          idx = 0;
          onStatus('reconnecting');
          setTimeout(tryBroker, 1200);
        });
        if (o.onReady) o.onReady();
      });
      c.on('error', function () {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        try { c.end(true); } catch (e) {}
        idx++;
        tryBroker();
      });
    }

    loadLib(tryBroker);

    return {
      send: function (obj) {
        if (!client) return false;
        obj.from = me;
        try { client.publish(topic, JSON.stringify(obj), { qos: 0 }); } catch (e) { return false; }
        return true;
      },
      online: function () { return !!client; },
      close: function () { closed = true; try { if (client) client.end(true); } catch (e) {} }
    };
  };
})();
