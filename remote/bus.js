/* ناقل الرسائل بين الشاشة والموبايل — MQTT عبر WebSocket على خدمات مجانية بدون حساب
   بيتصل بأكتر من بوركر في نفس الوقت عشان الشاشة والموبايل يلتقوا مهما كان اللي شغال. */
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
    var clients = [];
    var closed = false;

    function loadLib(cb) {
      if (window.mqtt) return cb();
      var s = document.createElement('script');
      s.src = '/lughati-games/remote/vendor/mqtt.min.js';
      s.onload = cb;
      s.onerror = function () { onStatus('libfail'); };
      document.head.appendChild(s);
    }

    function status() {
      if (closed) return;
      if (clients.length) onStatus('online:' + (clients[0]._url || ''));
      else onStatus('offline');
    }

    function open(broker, index) {
      if (closed) return;
      var opts = {
        clientId: 'lr_' + code + '_' + me + '_' + index,
        clean: true,
        keepalive: 30,
        reconnectPeriod: 0,
        connectTimeout: 9000
      };
      for (var k in broker.opts) opts[k] = broker.opts[k];
      var c;
      try { c = mqtt.connect(broker.url, opts); } catch (e) { return; }
      var settled = false;
      var timer = setTimeout(function () {
        if (settled) return;
        settled = true;
        try { c.end(true); } catch (e) {}
        setTimeout(function () { open(broker, index); }, 4000);
      }, 12000);

      c.on('connect', function () {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        c._url = broker.url;
        clients.push(c);
        c.subscribe(topic, { qos: 0 });
        status();
        c.on('message', function (t, payload) {
          var m;
          try { m = JSON.parse(payload.toString()); } catch (e) { return; }
          if (m && m.from !== me) onMsg(m);
        });
        c.on('close', function () {
          var at = clients.indexOf(c);
          if (at >= 0) clients.splice(at, 1);
          status();
          setTimeout(function () { open(broker, index); }, 2500);
        });
        if (o.onReady) o.onReady();
      });
      c.on('error', function () {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        try { c.end(true); } catch (e) {}
        setTimeout(function () { open(broker, index); }, 4000);
      });
    }

    loadLib(function () {
      for (var i = 0; i < BROKERS.length; i += 1) open(BROKERS[i], i);
    });

    return {
      send: function (obj) {
        if (!clients.length) return false;
        obj.from = me;
        if (!obj.id) obj.id = Math.random().toString(36).slice(2, 10);
        var text = JSON.stringify(obj);
        var sent = false;
        for (var i = 0; i < clients.length; i += 1) {
          try { clients[i].publish(topic, text, { qos: 0 }); sent = true; } catch (e) {}
        }
        return sent;
      },
      online: function () { return clients.length > 0; },
      close: function () {
        closed = true;
        for (var i = 0; i < clients.length; i += 1) { try { clients[i].end(true); } catch (e) {} }
        clients = [];
      }
    };
  };
})();
