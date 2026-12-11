(function () {
  !(function () {
    "use strict";
    var t = 25,
      e = 5,
      n = 100,
      o = "mp_skip3_data_v1",
      s = "tbai_settings_v1",
      i = "__TB_AB__",
      r = {
        history: [],
        mineCount: 3,
        isMin: !1,
        isDrag: !1,
        dragOff: { x: 0, y: 0 },
        pred: null,
        curMines: [],
        curSafes: [],
        predOn: !0,
        autoOn: !1,
        autoTmr: null,
        tilePos: null,
        tileKey: "",
        abOn: !1,
        abTimer: null,
        abRound: 0,
        abBusy: !1,
        abRevealed: !1,
        abBrd: "",
        lastStatus: "IDLE",
        lastTiles: [],
        cells: [],
        debug: !1,
        logs: [],
        tickStatus: null,
        sceneRef: null,
        lastDiag: 0,
        logoUrl: "",
        abPrevSpLen: 0,
        abLastGs: "",
        abLastActionAt: 0,
        abRevealing: !1,
        awaitResult: !1,
        lossCooldownUntil: 0,
        cooldownLogged: !1,
        martingale: { losses: 0, base: 1, current: 1 },
        settings: {
          bet: 1,
          mines: 3,
          picks: 5,
          delay: 700,
          revealDelay: 450,
          mode: "mix",
          maxRounds: 0,
          martingale: !1,
          martMultiplier: 2,
        },
      };
    function l(t) {
      var e = String(t || "").toUpperCase();
      return -1 !== e.indexOf("MART WIN") ||
        -1 !== e.indexOf("CASHOUT") ||
        -1 !== e.indexOf(" WIN ")
        ? { cat: "win", tag: "WIN" }
        : -1 !== e.indexOf("LOSS") ||
            -1 !== e.indexOf("ERR") ||
            -1 !== e.indexOf("BOMB") ||
            -1 !== e.indexOf("STOP") ||
            -1 !== e.indexOf("FAIL")
          ? { cat: "warn", tag: "WARN" }
          : -1 !== e.indexOf("PREDICT") ||
              -1 !== e.indexOf("SAFE") ||
              -1 !== e.indexOf("CONF") ||
              -1 !== e.indexOf("SKIP3") ||
              -1 !== e.indexOf("NOTEX")
            ? { cat: "ai", tag: "AI" }
            : -1 !== e.indexOf("BET") ||
                -1 !== e.indexOf("CLICK") ||
                -1 !== e.indexOf("REVEAL") ||
                -1 !== e.indexOf("TILE")
              ? { cat: "bet", tag: "BET" }
              : { cat: "sys", tag: "SYS" };
    }
    function c(t, e) {
      var n,
        o,
        s,
        i,
        r,
        l,
        c,
        u,
        d = String(e || "").split(/(\s+)/);
      for (n = 0; n < d.length; n++)
        (o = d[n]).indexOf("=") > 0
          ? ((s = o.indexOf("=")),
            (i = o.slice(0, s)),
            (r = o.slice(s + 1)),
            ((l = document.createElement("span")).className = "mvs3-hl-key"),
            (l.textContent = i + "="),
            ((c = document.createElement("span")).className =
              /^(true|win|ok|on)$/i.test(r)
                ? "mvs3-hl-ok"
                : /^(false|err|off|stop)$/i.test(r)
                  ? "mvs3-hl-err"
                  : "mvs3-hl-num"),
            (c.textContent = r),
            t.appendChild(l),
            t.appendChild(c))
          : /^#\d+$/.test(o) || /^GSH\w+$/i.test(o)
            ? (((u = document.createElement("span")).className =
                "mvs3-hl-gold"),
              (u.textContent = o),
              t.appendChild(u))
            : t.appendChild(document.createTextNode(o));
    }
    function u() {
      var t = document.getElementById("mvs3-debug");
      if (t) {
        var e,
          n,
          o,
          s,
          i,
          u,
          d,
          m,
          g,
          f,
          y = r.logFilter || "all",
          h = r.logs.slice(-40);
        for (t.innerHTML = "", e = 0; e < h.length; e++)
          (o = (n = h[e]).slice(0, 8)),
            (i = l((s = n.slice(9).replace(/^\[TBAI\]\s*/, "")))),
            ("all" !== y && i.cat !== y) ||
              (((u = document.createElement("div")).className =
                "mvs3-lrow mvs3-cat-" + i.cat),
              ((d = document.createElement("span")).className = "mvs3-lts"),
              (d.textContent = o),
              ((m = document.createElement("span")).className =
                "mvs3-ltag mvs3-tag-" + i.cat),
              (m.textContent = i.tag),
              ((g = document.createElement("span")).className = "mvs3-lmsg"),
              c(g, s),
              u.appendChild(d),
              u.appendChild(m),
              u.appendChild(g),
              t.appendChild(u));
        ((f = document.createElement("div")).className = "mvs3-prompt"),
          (f.innerHTML = 'root@tb-ai:~# <span class="mvs3-cursor"></span>'),
          t.appendChild(f),
          (t.scrollTop = t.scrollHeight);
      }
    }
    function d() {
      for (var t, e = ["[TBAI]"], n = 0; n < arguments.length; n++)
        e.push(arguments[n]);
      (t = e.join(" ")), console.log(t);
      try {
        r.logs.push(new Date().toISOString().slice(11, 19) + " " + t),
          r.logs.length > 80 && r.logs.shift(),
          r.debug && u(),
          r.debug &&
            window.postMessage(
              { channel: i, from: "page", type: "tbLog", payload: { line: t } },
              "*",
            );
      } catch (t) {}
    }
    function m() {
      var e,
        n,
        o,
        s = [];
      for (e = 0; e < t; e++) s.push(e);
      for (e = s.length - 1; e > 0; e--) {
        var i = Math.random();
        try {
          if ("undefined" != typeof crypto && crypto.getRandomValues) {
            var r = new Uint32Array(1);
            crypto.getRandomValues(r), (i = r[0] / 4294967296);
          }
        } catch (t) {}
        (n = Math.floor(i * (e + 1))), (o = s[e]), (s[e] = s[n]), (s[n] = o);
      }
      return s;
    }
    var g = {
      predict: function () {
        var t = m().slice(0, 5);
        return {
          safes: t,
          mode: "3+2",
          ai: t.slice(0, 3),
          random: t.slice(3, 5),
        };
      },
      observe: function () {},
      setBombs: function () {
        return g.predict();
      },
      reset: function () {},
      danger: function () {
        return null;
      },
      getLast: function () {
        return [];
      },
    };
    function f(e) {
      return (
        (e = Math.max(1, Math.min(t, parseInt(e, 10) || 5))), m().slice(0, e)
      );
    }
    function y(e, s) {
      if (e && e.length === t) {
        for (var i = 0; i < r.history.length; i++)
          if (r.history[i].brd === s) return;
        for (var l = [], c = [], u = 0; u < t; u++)
          "1" === e[u] ? l.push(u) : c.push(u);
        r.history.push({
          brd: s,
          gs: e,
          mines: l,
          safes: c,
          mineCount: l.length,
          ts: Date.now(),
        }),
          r.history.length > n && r.history.shift(),
          (r.tilePos = null),
          (r.tileKey = ""),
          (function () {
            try {
              localStorage.setItem(
                o,
                JSON.stringify({
                  history: r.history.slice(-n),
                  mineCount: r.mineCount,
                }),
              );
            } catch (t) {}
          })(),
          g.observe(l),
          (r.lastTiles = f(r.settings.picks)),
          j(),
          I(),
          d(
            "New round! Total:",
            r.history.length,
            "Best:",
            r.lastTiles.join(","),
          ),
          r.predOn && setTimeout(O, 300);
      }
    }
    function h(t) {
      var e = document.getElementById("mvs3-main");
      e &&
        t &&
        ((r.isDrag = !0),
        (r.dragOff.x = t.clientX - e.getBoundingClientRect().left),
        (r.dragOff.y = t.clientY - e.getBoundingClientRect().top));
    }
    function p(t) {
      var e = document.getElementById("mvs3-main");
      if (r.isDrag && e && t) {
        var n = e.offsetWidth || 300,
          o = e.offsetHeight || 420,
          s = Math.max(
            6,
            Math.min(window.innerWidth - n - 6, t.clientX - r.dragOff.x),
          ),
          i = Math.max(
            6,
            Math.min(
              window.innerHeight - Math.min(o, window.innerHeight - 12) - 6,
              t.clientY - r.dragOff.y,
            ),
          );
        (e.style.left = s + "px"),
          (e.style.right = "auto"),
          (e.style.top = i + "px");
      }
    }
    function v() {
      r.isDrag = !1;
    }
    function b() {
      var e,
        n,
        o,
        s,
        i = B(),
        l = [],
        c = [];
      if (((r.cells = []), i && i.pBox))
        for (c = M(i.pBox), e = 0; e < c.length; e++)
          (o = "number" == typeof (n = c[e])._index ? n._index : -1) >= 0 &&
            o < t &&
            (l[o] = n);
      if (
        ((r.cells = l),
        !l.length &&
          r.debug &&
          (s =
            "function" == typeof Date.now ? Date.now() : new Date().getTime()) -
            r.lastDiag >
            2000)
      ) {
        r.lastDiag = s;
        var u = C(),
          m = null,
          g = null,
          f = 0;
        try {
          m = u && u.SceneManager && u.SceneManager.Instance;
        } catch (t) {}
        try {
          g = m && m.NowScene;
        } catch (t) {}
        try {
          f = i && i.pBox ? M(i.pBox).length : -1;
        } catch (t) {}
        d(
          "NO CELLS laya=" +
            !!u +
            " sm=" +
            !!m +
            " nowScene=" +
            !!g +
            " scene=" +
            !!i +
            " pBoxKids=" +
            f,
        );
      }
      return l;
    }
    function x() {
      w();
    }
    function w() {
      var t = document.getElementById("mvs3-ov");
      t && t.remove();
    }
    function O() {
      // ✅ FIX-1: mine count have settings thi authoritative — game thi override NAHI
      r.mineCount = r.settings.mines;

      var n = (function (e) {
        for (
          var n = m(),
            o = Math.max(
              1,
              Math.min(
                t - 1,
                parseInt(r.settings.mines || r.mineCount, 10) || 3,
              ),
            ),
            s = n.slice(0, o),
            i = n.slice(o),
            l = {},
            c = [],
            u = 0;
          u < s.length;
          u++
        ) {
          var d = s[u],
            g = { index: d, hits: 1, sources: ["4th"] };
          (l[d] = g), c.push(g);
        }
        var f = Math.min(90, 55 + Math.floor(26 * Math.random()));
        return {
          picks: c,
          hitMap: l,
          safe: i,
          mines: s,
          confidence: Math.round(f),
          rounds: e ? e.length : 0,
          mineCount: o,
          sourceRounds: null,
          sourceGlobalIdx: [],
          method: "Skip-3 Replay",
        };
      })(r.history);
      (r.pred = n),
        (r.curMines = n ? n.mines : []),
        (r.curSafes = n ? n.safe : []),
        (r.lastTiles = f(r.settings.picks)),
        w(),
        j();
      var o = document.getElementById("mvs3-conf");
      o &&
        ((o.textContent = n ? n.confidence + "%" : "--"),
        o.style &&
          (o.style.color = n
            ? n.confidence > 70
              ? "#00ff88"
              : n.confidence > 50
                ? "#ffd700"
                : "#ff3c50"
            : "#888"));
      var s = document.getElementById("mvs3-mc");
      s && (s.textContent = r.mineCount + "M");
      var i = document.getElementById("mvs3-status");
      i &&
        (r.abOn
          ? ((i.textContent = "AUTO"), (i.style.color = "#00ff88"))
          : ((i.textContent = n ? "ON" : "WAIT"),
            (i.style.color = n ? "#00ff88" : "#888")));
      var l = document.getElementById("mvs3-safe");
      if (l)
        if (n && n.safe.length > 0) {
          var c = n.safe.map(function (t) {
            return "(" + (Math.floor(t / e) + 1) + "," + ((t % e) + 1) + ")";
          });
          l.textContent = c.join(" ");
        } else l.textContent = "--";
      var u = document.getElementById("mvs3-mine");
      if (u)
        if (n && n.mines.length > 0) {
          var g = n.mines.map(function (t) {
            return "(" + (Math.floor(t / e) + 1) + "," + ((t % e) + 1) + ")";
          });
          u.textContent = g.join(" ");
        } else u.textContent = "--";
      var y = document.getElementById("mvs3-source");
      y &&
        (n && n.sourceRounds
          ? (y.textContent = "4th+5th rounds | " + n.rounds + " total")
          : (y.textContent = "Ready")),
        d(
          "Prediction done:",
          n ? n.safe.length + " safe, " + n.mines.length + " mines" : "no data",
        );
    }
    function I() {
      var t = document.getElementById("mvs3-rounds");
      t && (t.textContent = r.history.length);
      var e = document.getElementById("mvs3-mc");
      e && (e.textContent = r.mineCount + "M");
      var n = document.getElementById("mvs3-mini-c");
      n && (n.textContent = r.history.length);
    }
    function C() {
      return window.Laya || null;
    }
    function M(t) {
      var e,
        n,
        o = [],
        s = [],
        i = 0;
      if (!t) return o;
      try {
        s = t._children || [];
      } catch (t) {
        s = [];
      }
      try {
        i = "number" == typeof t.numChildren ? t.numChildren : s.length;
      } catch (t) {
        i = s.length;
      }
      for (e = 0; e < i && e < 400; e++) {
        try {
          n = "function" == typeof t.getChildAt ? t.getChildAt(e) : s[e];
        } catch (t) {
          n = s[e];
        }
        n && o.push(n);
      }
      return o;
    }
    function T(t) {
      if (!t) return !1;
      try {
        if (t.pBox && M(t.pBox).length >= 20) return !0;
      } catch (t) {}
      try {
        if (
          "function" == typeof t.doBet &&
          ("function" == typeof t.onButtonClick ||
            "function" == typeof t.changeBetStatus)
        )
          return !0;
      } catch (t) {}
      return !1;
    }
    function S(t, e) {
      if (!t || e > 8) return null;
      var n,
        a,
        o = M(t);
      for (n = 0; n < o.length; n++) if (T(o[n])) return o[n];
      for (n = 0; n < o.length; n++) if ((a = S(o[n], e + 1))) return a;
      return null;
    }
    function B() {
      var t = C(),
        e = null,
        n = null;
      if (!t) return null;
      try {
        if (
          T((n = (e = t.SceneManager && t.SceneManager.Instance) && e.NowScene))
        )
          return (r.sceneRef = n), n;
      } catch (t) {}
      if (r.sceneRef && T(r.sceneRef)) return r.sceneRef;
      try {
        if ((n = S(t.stage, 0))) return (r.sceneRef = n), n;
      } catch (t) {}
      return null;
    }
    function E() {
      try {
        var t = C();
        return t && t.GameContext && t.GameContext.Instance
          ? t.GameContext.Instance.FairSimple
          : null;
      } catch (t) {
        return null;
      }
    }
    function R(t, e) {
      var n = document.getElementById(t);
      return n && void 0 !== n.value && "" !== n.value ? n.value : e;
    }
    function D() {
      try {
        localStorage.setItem(s, JSON.stringify(r.settings));
      } catch (t) {}
    }
    function L() {
      var t = {
        "mvs3-bet": r.settings.bet,
        "mvs3-mines": r.settings.mines,
        "mvs3-picks": r.settings.picks,
        "mvs3-delay": r.settings.delay,
        "mvs3-reveal": r.settings.revealDelay,
        "mvs3-max": r.settings.maxRounds,
        "mvs3-mode-sel": r.settings.mode,
        "mvs3-mart": r.settings.martingale ? "1" : "0",
        "mvs3-mart-mult": r.settings.martMultiplier,
      };
      for (var e in t)
        if (Object.prototype.hasOwnProperty.call(t, e)) {
          var n = document.getElementById(e);
          n && (n.value = t[e]);
        }
    }
    function N() {
      r.martingale.losses ||
        ((r.martingale.base = r.settings.bet),
        (r.martingale.current = r.settings.bet));
    }
    function A() {
      if (!r.settings.martingale) return r.settings.bet;
      var t = r.martingale.base || r.settings.bet,
        e = Math.max(1.1, parseFloat(r.settings.martMultiplier) || 2),
        n = t * Math.pow(e, r.martingale.losses);
      return (
        isFinite(n) || (n = t),
        (n = Math.max(t, Math.min(n, 1e6))),
        Math.round(100 * n) / 100
      );
    }
    function k() {
      (r.settings.bet = Math.max(1, parseFloat(R("mvs3-bet", 1)) || 1)),
        (r.settings.mines = Math.max(
          1,
          Math.min(10, parseInt(R("mvs3-mines", 3), 10) || 3),
        )),
        (r.settings.picks = Math.max(
          1,
          Math.min(24, parseInt(R("mvs3-picks", 5), 10) || 5),
        )),
        (r.settings.delay = Math.max(
          100,
          parseInt(R("mvs3-delay", 700), 10) || 700,
        )),
        (r.settings.revealDelay = Math.max(
          80,
          parseInt(R("mvs3-reveal", 450), 10) || 450,
        )),
        (r.settings.maxRounds = Math.max(
          0,
          parseInt(R("mvs3-max", 0), 10) || 0,
        ));
      var t = String(R("mvs3-mode-sel", "mix"));
      (r.settings.mode = "notex" === t || "skip3" === t ? t : "mix"),
        (r.settings.martingale = 1 === parseInt(R("mvs3-mart", 0), 10)),
        (r.settings.martMultiplier = Math.max(
          1.1,
          parseFloat(R("mvs3-mart-mult", 2)) || 2,
        )),
        N(),
        D(),
        (r.mineCount = r.settings.mines),
        (r.lastTiles = f(r.settings.picks)),
        j(),
        r.pred,
        J();
    }
    function j() {
      var t = document.getElementById("mvs3-best");
      if (t)
        if (((t.innerHTML = ""), r.lastTiles && r.lastTiles.length))
          for (var e = 0; e < r.lastTiles.length; e++) {
            var n = document.createElement("span");
            (n.className = "mvs3-tile-chip"),
              (n.textContent = String(r.lastTiles[e] + 1)),
              t.appendChild(n);
          }
        else t.textContent = "--";
      var o = document.getElementById("mvs3-mode");
      o && (o.textContent = String(r.settings.mode).toUpperCase());
      var s = document.getElementById("mvs3-conf"),
        i = document.getElementById("mvs3-conf-bar");
      s &&
        r.pred &&
        ((s.textContent = r.pred.confidence + "%"),
        i &&
          (i.style.width =
            Math.min(100, Math.max(0, r.pred.confidence)) + "%"));
    }
    function Z(t, e) {
      r.lastStatus = t;
      var n = document.getElementById("mvs3-status");
      n && ((n.textContent = t), (n.style.color = e || "#888"));
    }
    function U() {
      var t = document.getElementById("mvs3-start");
      t &&
        ((t.textContent = r.abOn ? "STOP AUTOBET" : "START AUTOBET"),
        (t.style.background = r.abOn
          ? "linear-gradient(95deg,#ff3b5c,#ff7088)"
          : "linear-gradient(95deg,#00e676,#00e5ff)"),
        (t.style.color = r.abOn ? "#1a0206" : "#02120b"),
        (t.style.boxShadow = r.abOn
          ? "0 0 18px rgba(255,59,92,.45)"
          : "0 0 16px rgba(0,255,136,.32)"));
      var e = document.getElementById("mvs3-live-dot"),
        n = document.getElementById("mvs3-live-sub");
      e &&
        ((e.style.background = r.abOn ? "#00ff88" : "#ff3b5c"),
        (e.style.boxShadow = r.abOn ? "0 0 8px #00ff88" : "none")),
        n &&
          (n.textContent = r.abOn ? "ACTIVE · AUTO RUNNING" : "STANDBY · DRAG");
    }
    function J() {
      try {
        window.postMessage(
          {
            channel: i,
            from: "page",
            type: "tbStatus",
            payload: {
              rounds: r.history.length,
              status: r.lastStatus,
              auto: r.abOn,
              best: r.lastTiles.slice(),
              mode: r.settings.mode,
              bet: A(),
              mines: r.settings.mines,
              picks: r.settings.picks,
              delay: r.settings.delay,
              revealDelay: r.settings.revealDelay,
              martingale: r.settings.martingale,
              martMultiplier: r.settings.martMultiplier,
              martLosses: r.martingale.losses,
              rand: r.abRound,
              conf: r.pred ? r.pred.confidence : null,
            },
          },
          "*",
        );
      } catch (t) {}
    }
    function G(t, e, n) {
      var o,
        s,
        i,
        r = C(),
        l = r && r.Event ? r.Event.CLICK : "click";
      if (!t) return !1;
      for (o = 0; o < e.length; o++)
        if ((i = t[(s = e[o])]))
          try {
            if (i.btn && "function" == typeof i.btn.event)
              return i.btn.event(l), d("BTN CLICK " + s + ".btn"), !0;
            if ("function" == typeof i.event)
              return i.event(l), d("BTN CLICK " + s), !0;
          } catch (t) {}
      try {
        if ("function" == typeof t.onButtonClick)
          return (
            t.onButtonClick(n || e[0]),
            d("BTN CLICK onButtonClick(" + (n || e[0]) + ")"),
            !0
          );
      } catch (t) {}
      return d("BTN CLICK FAIL " + e.join("/") + " scene=" + !!t), !1;
    }
    var X = !1,
      W = 0;
    function Y() {
      if (!X)
        try {
          var t = C(),
            e = t && t.TcpLogicManager && t.TcpLogicManager.Instance;
          if (!e || "function" != typeof e.doSendFairSimpleOpeByData) return;
          var n = e.doSendFairSimpleOpeByData;
          (e.doSendFairSimpleOpeByData = function () {
            return W++, n.apply(this, arguments);
          }),
            (X = !0),
            d("TCP hook installed");
        } catch (t) {}
    }
    var P = !1;
    function z(t) {
      var e = String(t || "");
      return (
        /error\s*code\s*86\b/i.test(e) ||
        /operation\s+failed,?\s+please\s+try\s+again\b/i.test(e) ||
        /\u64cd\u4f5c\u5931\u8d25\uff0c\u8bf7\u91cd\u65b0\u5c1d\u8bd5/.test(e)
      );
    }
    function q(t) {
      var e = C(),
        n = "function" == typeof Date.now ? Date.now() : new Date().getTime();
      (r.lossCooldownUntil = n + 1000),
        (r.cooldownLogged = !1),
        (r.awaitResult = !1),
        (r.abRevealed = !1),
        (r.abRevealing = !1);
      try {
        e &&
          e.TcpManager &&
          e.TcpManager.Instance &&
          (e.TcpManager.Instance.isBetting = !1);
      } catch (t) {}
      d(
        "ERR86 suppressed cooldown=1000ms text=" + String(t || "").slice(0, 80),
      ),
        J();
    }
    function K(t, e, n) {
      var o = C(),
        s = !1,
        i = "-";
      if ((Y(), n))
        try {
          o.TcpManager &&
            o.TcpManager.Instance &&
            (o.TcpManager.Instance.isBetting = !1);
        } catch (t) {}
      try {
        t._canTouch = !0;
      } catch (t) {}
      try {
        n && "function" == typeof t.onbtn
          ? (t.onbtn(), (s = !0), (i = "onbtn"))
          : t.btn && o && o.Event && "function" == typeof t.btn.event
            ? (t.btn.event(o.Event.CLICK), (s = !0), (i = "btn"))
            : "function" == typeof t.onbtn &&
              (t.onbtn(), (s = !0), (i = "onbtn"));
      } catch (t) {}
      return (
        d(
          "CLICK cell=" +
            (e + 1) +
            " mode=" +
            i +
            " status=" +
            (B() ? B().status : "?"),
        ),
        s
      );
    }
    function H() {
      var t = C(),
        e = !1;
      try {
        e = !!(
          t &&
          t.TcpManager &&
          t.TcpManager.Instance &&
          t.TcpManager.Instance.isBetting
        );
      } catch (t) {}
      return e;
    }
    function F() {
      var t = B(),
        e = !1;
      try {
        e = G(t, ["btnCashout", "btn_cashout", "cashoutBtn"], "btnCashout");
      } catch (t) {}
      if (!e)
        try {
          t && "function" == typeof t.doCashOut && (t.doCashOut(), (e = !0));
        } catch (t) {}
      (r.abRevealing = !1),
        (r.awaitResult = !0),
        (r.abLastActionAt =
          "function" == typeof Date.now ? Date.now() : new Date().getTime()),
        d("CASHOUT click=" + e);
    }
    function Q(t, e) {
      if (r.abOn && t && t.length) {
        e = e || 0;
        var n,
          o,
          s,
          i,
          l,
          c,
          u = B(),
          m = E(),
          g = C();
        if (
          ((s =
            u && "number" == typeof u.STATUS_CASHOUT ? u.STATUS_CASHOUT : 4),
          (i = u && "number" == typeof u.STATUS_WAIT ? u.STATUS_WAIT : 6),
          !u || (u.status !== s && u.status !== i))
        )
          return (
            d(
              "PICK abort status=" +
                (u ? u.status : "?") +
                " expected=" +
                s +
                "/" +
                i,
            ),
            (r.abRevealing = !1),
            void (r.abRevealed = !1)
          );
        if (H()) {
          if (e < 4)
            return void setTimeout(function () {
              Q(t, e + 1);
            }, 180);
          d("PICK busy=1 force unlock attempt=" + e);
          try {
            g.TcpManager.Instance.isBetting = !1;
          } catch (t) {}
        }
        if (((o = t[0]), m && m.sp_array && m.sp_array.indexOf(o) >= 0))
          if ((t.shift(), t.length)) {
            var f = Math.max(
              120,
              Math.round(0.5 * (r.settings.revealDelay || 450)),
            );
            setTimeout(function () {
              Q(t, 0);
            }, f);
          } else setTimeout(F, 550);
        else {
          if (!(n = b()[o]))
            return e < 4
              ? void setTimeout(function () {
                  Q(t, e + 1);
                }, 200)
              : (d("PICK skip missing cell=" + (o + 1)),
                t.shift(),
                void (t.length
                  ? setTimeout(
                      function () {
                        Q(t, 0);
                      },
                      Math.max(180, r.settings.revealDelay || 450),
                    )
                  : setTimeout(F, 550)));
          (l = m && m.sp_array ? m.sp_array.length : 0),
            (c = W),
            K(n, o, !0),
            (r.abLastActionAt =
              "function" == typeof Date.now
                ? Date.now()
                : new Date().getTime()),
            setTimeout(function () {
              if (r.abOn) {
                var n2 = B(),
                  s2 = E(),
                  i2 = s2 && s2.sp_array ? s2.sp_array.length : 0,
                  u2 = W > c,
                  inSp = !!(s2 && s2.sp_array && s2.sp_array.indexOf(o) >= 0),
                  // ✅ FIX-4: cell na _gameStatus ne pan verify karo
                  cellObj = b()[o],
                  cellSt = cellObj && "number" == typeof cellObj._gameStatus
                    ? cellObj._gameStatus
                    : -1,
                  cellOK = cellSt >= 2,
                  g2 = i2 > l || inSp || cellOK,
                  f2 =
                    n2 && "number" == typeof n2.STATUS_CASHOUT
                      ? n2.STATUS_CASHOUT
                      : 4,
                  y2 =
                    n2 && "number" == typeof n2.STATUS_WAIT
                      ? n2.STATUS_WAIT
                      : 6;
                if (!n2 || (n2.status !== f2 && n2.status !== y2))
                  return (
                    d("PICK stop round ended after cell=" + (o + 1)),
                    (t.length = 0),
                    void (r.abRevealing = !1)
                  );
                if (!u2 && !g2 && e < 4)
                  return (
                    d(
                      "PICK retry cell=" +
                        (o + 1) +
                        " attempt=" +
                        (e + 1) +
                        " cellSt=" +
                        cellSt,
                    ),
                    void setTimeout(function () {
                      Q(t, e + 1);
                    }, 220)
                  );
                if (
                  (t.shift(),
                  (r.abLastActionAt =
                    "function" == typeof Date.now
                      ? Date.now()
                      : new Date().getTime()),
                  d(
                    "PICK ok cell=" +
                      (o + 1) +
                      " rem=" +
                      t.length +
                      " sp=" +
                      l +
                      "->" +
                      i2 +
                      " cellSt=" +
                      cellSt,
                  ),
                  t.length > 0)
                ) {
                  var h2 = Math.max(
                      150,
                      parseInt(r.settings.revealDelay, 10) || 450,
                    ),
                    p2 = Math.floor(90 * Math.random());
                  setTimeout(function () {
                    Q(t, 0);
                  }, h2 + p2);
                } else setTimeout(F, 550);
              } else r.abRevealing = !1;
            }, 180);
        }
      } else r.abRevealing = !1;
    }
    function V() {
      if (r.abOn) {
        try {
          var t,
            e,
            n,
            o,
            s,
            i,
            l,
            c = C(),
            u = B(),
            m = E(),
            g =
              "function" == typeof Date.now ? Date.now() : new Date().getTime();
          if (
            (r.abLastActionAt || (r.abLastActionAt = g),
            !r.abRevealing &&
              g - r.abLastActionAt > 15000 &&
              (d("WATCHDOG reset after " + (g - r.abLastActionAt) + "ms"),
              (r.abRevealed = !1),
              (r.abBusy = !1),
              (r.abLastActionAt = g)),
            c && u && m)
          ) {
            t = u.status;
            // ✅ FIX-5: status string numeric hoy to number ma normalize karo
            if (typeof t === "string" && /^-?\d+$/.test(t)) t = parseInt(t, 10);
            e = m.gs || "";
            n = m.sp_array ? m.sp_array.length : 0;
            o = "number" == typeof u.STATUS_BET ? u.STATUS_BET : 1;
            s = "number" == typeof u.STATUS_CASHOUT ? u.STATUS_CASHOUT : 4;
            i = "number" == typeof u.STATUS_WAIT ? u.STATUS_WAIT : 6;
            if (typeof o === "string" && /^-?\d+$/.test(o))
              o = parseInt(o, 10);
            if (typeof s === "string" && /^-?\d+$/.test(s))
              s = parseInt(s, 10);
            if (typeof i === "string" && /^-?\d+$/.test(i))
              i = parseInt(i, 10);

            if (
              (m.brd &&
                m.brd !== r.abBrd &&
                ((r.abBrd = m.brd), (r.abRevealed = !1), d("NEW BRD " + m.brd)),
              r.abLastGs &&
                !e &&
                ((r.abRevealed = !1), (r.abRevealing = !1), d("GS RESET")),
              r.abPrevSpLen > 0 &&
                0 === n &&
                t === s &&
                ((r.abRevealed = !1), d("SP RESET")),
              (r.abLastGs = e),
              (r.abPrevSpLen = n),
              r.debug &&
                r.tickStatus !== t &&
                (d(
                  "TICK status=" +
                    t +
                    " bet=" +
                    o +
                    " pick=" +
                    s +
                    " wait=" +
                    i +
                    " gs=" +
                    e +
                    " sp=" +
                    n +
                    " busy=" +
                    H(),
                ),
                (r.tickStatus = t)),
              (t !== i && t !== o) || (r.abRevealed = !1),
              r.awaitResult && t === o)
            ) {
              var y = m.rm > 0;
              (r.awaitResult = !1),
                (h = y),
                r.settings.martingale &&
                  (h ? (r.martingale.losses = 0) : r.martingale.losses++,
                  (r.martingale.current = A()),
                  N(),
                  d(
                    "MART " +
                      (h ? "WIN reset" : "LOSS +1") +
                      " losses=" +
                      r.martingale.losses +
                      " nextBet=" +
                      r.martingale.current,
                  )),
                y ||
                  ((r.lossCooldownUntil = g + 1000),
                  (r.cooldownLogged = !1),
                  d("LOSS detected cooldown=1000ms"));
            }
            if (r.lossCooldownUntil > g)
              r.cooldownLogged ||
                (d(
                  "ACTION WAIT cooldown=" +
                    (r.lossCooldownUntil - g) +
                    "ms status=" +
                    t,
                ),
                (r.cooldownLogged = !0)),
                Z("WAIT 1s", "#ffd700");
            else if (t !== o || H() || r.abBusy)
              t !== s ||
                r.abRevealed ||
                0 !== n ||
                ((r.abRevealed = !0),
                (r.abRevealing = !0),
                (r.abLastActionAt = g),
                Z("PICK", "#ffd700"),
                (l = r.lastTiles.length
                  ? r.lastTiles.slice()
                  : f(r.settings.picks)),
                d("PICK START busy=" + H() + " tiles=" + l.join(",")),
                setTimeout(function () {
                  Q(l, 0);
                }, r.settings.delay));
            else {
              // ✅ FIX-3: bet block restructure — abRound only on success
              r.cooldownLogged && (d("COOLDOWN done"), (r.cooldownLogged = !1));
              r.abBusy = !0;

              if (
                r.settings.maxRounds > 0 &&
                r.abRound >= r.settings.maxRounds
              ) {
                r.abBusy = !1;
                return void $();
              }

              r.lastTiles = f(r.settings.picks);
              j();
              x();
              Z("BET try", "#21d4fd");
              d(
                "BET try round=" +
                  (r.abRound + 1) +
                  " tiles=" +
                  r.lastTiles.join(",") +
                  " bet=" +
                  A() +
                  " mines=" +
                  r.settings.mines,
              );

              var _betOK = (function () {
                var t2 = C(),
                  e2 = B();
                if (!t2 || !e2) return !1;
                try {
                  if (
                    t2.TcpManager &&
                    t2.TcpManager.Instance &&
                    t2.TcpManager.Instance.isBetting
                  )
                    return !1;
                  t2.GameContext &&
                    t2.GameContext.Instance &&
                    ((t2.GameContext.Instance.isAuto = !1),
                    (t2.GameContext.Instance.autoArray = []));
                } catch (err) {}

                // ✅ FIX-2: mine count ne badha possible property names par set karo
                (function () {
                  var t3 = C(),
                    e3 = B();
                  if (t3 && e3) {
                    var n3 = A(),
                      o3 = r.settings.mines;
                    try {
                      void 0 !== e3.betMoney && (e3.betMoney = n3);
                    } catch (err) {}
                    try {
                      void 0 !== e3._betMoney && (e3._betMoney = n3);
                    } catch (err) {}
                    try {
                      "function" == typeof e3.freshBetMoney &&
                        e3.freshBetMoney();
                    } catch (err) {}
                    try {
                      t3.GameContext &&
                        t3.GameContext.Instance &&
                        (t3.GameContext.Instance.mineCount = o3);
                    } catch (err) {}
                    try {
                      t3.GameContext &&
                        t3.GameContext.Instance &&
                        (t3.GameContext.Instance.mine_count = o3);
                    } catch (err) {}
                    try {
                      void 0 !== e3.mineCount && (e3.mineCount = o3);
                    } catch (err) {}
                    try {
                      void 0 !== e3._mineCount && (e3._mineCount = o3);
                    } catch (err) {}
                    try {
                      void 0 !== e3.mine_count && (e3.mine_count = o3);
                    } catch (err) {}
                    try {
                      void 0 !== e3._mine_count && (e3._mine_count = o3);
                    } catch (err) {}
                    try {
                      "function" == typeof e3.freshMine && e3.freshMine();
                    } catch (err) {}
                    try {
                      t3.CommonUtils &&
                        t3.CommonUtils.setLocalStorageItem &&
                        t3.CommonUtils.setLocalStorageItem(
                          "COOKIE_BETMONEY",
                          String(n3),
                        );
                    } catch (err) {}
                    try {
                      t3.CommonUtils &&
                        t3.CommonUtils.setLocalStorageItem &&
                        t3.CommonUtils.setLocalStorageItem(
                          "COOKIE_MINECOUNT",
                          String(o3),
                        );
                    } catch (err) {}
                    d("MINE set all props=" + o3);
                  }
                })();

                var n4 = G(e2, ["btnBet", "btn_bet", "betBtn"], "btnBet");
                if (!n4)
                  try {
                    e2.doBet(), (n4 = !0);
                  } catch (err) {
                    n4 = !1;
                  }
                return d("BET click=" + n4), n4;
              })();

              if (_betOK) {
                r.abRound++;
                Z("BET #" + r.abRound, "#21d4fd");
                d("BET OK round=" + r.abRound);
              } else {
                Z("BET FAIL retry", "#ff3c50");
                d("BET FAIL — retrying next tick");
              }

              r.abLastActionAt = g;
              J();
              r.abBusy = !1;
            }
          } else Z("NO GAME", "#ff3c50");
        } catch (t) {
          d("Auto error", t && t.message), Z("ERR", "#ff3c50");
        }
        var h;
        r.abTimer = setTimeout(V, 250);
      }
    }
    function _() {
      if (!r.abOn) {
        k();
        var t = B();
        d(
          "START diag scene=" +
            !!t +
            " pBox=" +
            (t && t.pBox ? M(t.pBox).length : -1) +
            " btnBet=" +
            !(!t || !t.btnBet) +
            " cashout=" +
            !(!t || !t.btnCashout),
        ),
          (r.abOn = !0),
          (r.abRound = 0),
          (r.abRevealed = !1),
          (r.abRevealing = !1),
          (r.abBusy = !1),
          (r.abPrevSpLen = 0),
          (r.abLastGs = ""),
          (r.awaitResult = !1),
          (r.lossCooldownUntil = 0),
          (r.cooldownLogged = !1),
          (r.martingale.losses = 0),
          N(),
          (r.abLastActionAt =
            "function" == typeof Date.now ? Date.now() : new Date().getTime()),
          (r.abBrd = ""),
          (r.predOn = !0),
          O(),
          U(),
          Z("AUTO", "#00ff88"),
          J(),
          V(),
          d("Autobet started");
      }
    }
    function $() {
      (r.abOn || r.abTimer) &&
        ((r.abOn = !1),
        r.abTimer && (clearTimeout(r.abTimer), (r.abTimer = null)),
        (r.abBusy = !1),
        (r.abRevealing = !1),
        (r.awaitResult = !1),
        (r.lossCooldownUntil = 0),
        (r.cooldownLogged = !1),
        U(),
        Z("STOP", "#ff3c50"),
        J(),
        d("Autobet stopped"));
    }
    function tt() {
      var t = document.getElementById("mvs3-bombs");
      if (t) {
        var e = g.setBombs(t.value);
        (r.mineCount = g.getLast().length || r.mineCount),
          (r.lastTiles = f(r.settings.picks)),
          j(),
          r.pred,
          Z(e ? "AI SET" : "BAD INPUT", e ? "#ffd700" : "#ff3c50"),
          J();
      }
    }
    function et() {
      var t = document.getElementById("mvs3-full"),
        e = document.getElementById("mvs3-mini");
      t &&
        e &&
        (r.isMin
          ? ((t.style.display = "flex"),
            (e.style.display = "none"),
            (r.isMin = !1))
          : ((t.style.display = "none"),
            (e.style.display = "flex"),
            (r.isMin = !0)));
    }
    function nt() {
      r.abOn && $(),
        (r.history = []),
        (r.pred = null),
        (r.curMines = []),
        (r.curSafes = []),
        (r.lastTiles = []),
        (r.tilePos = null),
        (r.tileKey = ""),
        localStorage.removeItem(o),
        w(),
        I();
      var t = document.getElementById("mvs3-conf");
      t && (t.textContent = "--");
      var e = document.getElementById("mvs3-status");
      e && ((e.textContent = "OFF"), (e.style.color = "#888"));
      var n = document.getElementById("mvs3-safe");
      n && (n.textContent = "--");
      var s = document.getElementById("mvs3-mine");
      s && (s.textContent = "--");
      var i = document.getElementById("mvs3-best");
      i && (i.textContent = "--");
      var l = document.getElementById("mvs3-source");
      l && (l.textContent = "Ready");
    }
    function at(t) {
      r.debug = "boolean" == typeof t ? t : !r.debug;
      var e = document.getElementById("mvs3-debug-wrap"),
        n = document.getElementById("mvs3-dbg"),
        o = document.getElementById("mvs3-debug");
      e && (e.style.display = "block"),
        n &&
          (n.style.background = r.debug
            ? "rgba(255,215,0,.3)"
            : "rgba(255,215,0,.1)"),
        o && u(),
        d("Debug " + (r.debug ? "ON" : "OFF"));
    }
    function ot() {
      var t,
        e,
        n,
        o = [],
        s = new Date().toISOString();
      try {
        t = E();
      } catch (e) {
        t = null;
      }
      try {
        e = B();
      } catch (t) {
        e = null;
      }
      try {
        n = C();
      } catch (t) {
        n = null;
      }
      return (
        o.push("=== TBAI DEBUG ==="),
        o.push("time: " + s),
        o.push(
          "url: " +
            (function () {
              try {
                return String(location.href || "").replace(
                  /([?&])(token|gep)=[^&]*/gi,
                  "$1$2=[redacted]",
                );
              } catch (t) {
                return "";
              }
            })(),
        ),
        o.push(
          "status: " +
            (r.lastStatus || "-") +
            " / scene=" +
            (e ? e.status : "-") +
            " / bet=" +
            (e && e.STATUS_BET) +
            " / pick=" +
            (e && e.STATUS_CASHOUT) +
            " / wait=" +
            (e && e.STATUS_WAIT),
        ),
        o.push("settings: " + JSON.stringify(r.settings)),
        o.push(
          "state: auto=" +
            r.abOn +
            " round=" +
            r.abRound +
            " busy=" +
            r.abBusy +
            " revealed=" +
            r.abRevealed +
            " revealing=" +
            r.abRevealing +
            " cooldown=" +
            Math.max(0, r.lossCooldownUntil - Date.now()) +
            "ms brd=" +
            r.abBrd,
        ),
        o.push(
          "game: gs=" +
            (t && t.gs ? t.gs : "-") +
            " sp=" +
            (t && t.sp_array ? t.sp_array.length : 0) +
            " tcpBusy=" +
            H() +
            " cells=" +
            r.cells.length,
        ),
        o.push(
          "tiles: " +
            (r.lastTiles.length
              ? r.lastTiles
                  .map(function (t) {
                    return t + 1;
                  })
                  .join(",")
              : "-"),
        ),
        o.push("history: " + JSON.stringify(r.history.slice(-5))),
        o.push(
          "laya: " + !!n + " sceneRef=" + !!r.sceneRef + " tcpHook=" + !!X,
        ),
        o.push("--- LOGS ---"),
        o.push.apply(o, r.logs.slice(-80)),
        o.join("\n")
      );
    }
    function st(t) {
      try {
        var e = document.createElement("textarea");
        (e.value = t),
          (e.style.position = "fixed"),
          (e.style.opacity = "0"),
          document.body.appendChild(e),
          e.select(),
          document.execCommand("copy"),
          document.body.removeChild(e);
      } catch (t) {}
    }
    function it(t) {
      try {
        window.postMessage(
          {
            channel: i,
            from: "page",
            type: "tbDebugData",
            payload: { text: t || ot() },
          },
          "*",
        );
      } catch (t) {}
    }
    function rt(t) {
      var e,
        n,
        o = ["mvs3-mini-logo", "mvs3-hdr-logo"];
      if (((r.logoUrl = t || ""), r.logoUrl))
        for (e = 0; e < o.length; e++)
          (n = document.getElementById(o[e])) &&
            ((n.src = r.logoUrl), (n.style.display = "block"));
    }
    var lt = !1,
      ct = "";
    function ut() {
      !(function () {
        try {
          var t = localStorage.getItem(o);
          if (t) {
            var e = JSON.parse(t);
            (r.history = e.history || []),
              (r.mineCount = e.mineCount || 3),
              d("Loaded", r.history.length, "rounds");
          }
        } catch (t) {}
      })(),
        (function () {
          try {
            var t = JSON.parse(localStorage.getItem(s) || "null");
            if (t && "object" == typeof t)
              for (var e in r.settings)
                Object.prototype.hasOwnProperty.call(t, e) &&
                  (r.settings[e] = t[e]);
          } catch (t) {}
        })(),
        (r.debug = !0),
        N(),
        (function () {
          var t = document.getElementById("mvs3-main");
          t && t.remove();
          var e = document.createElement("div");
          (e.id = "mvs3-main"),
            (e.style.cssText =
              'position:fixed;top:14px;right:12px;z-index:2147483647;font-family:"Inter","Segoe UI",system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent;'),
            (e.innerHTML =
              '<style>@keyframes mvs3SpinCW{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}@keyframes mvs3SpinCCW{from{transform:rotate(360deg)}to{transform:rotate(0deg)}}@keyframes mvs3Float{0%,100%{transform:translateY(0px) rotate(0deg)}50%{transform:translateY(-11px) rotate(2deg)}}@keyframes mvs3Wave{0%{transform:scale(.94);opacity:.72}100%{transform:scale(1.62);opacity:0}}@keyframes mvs3Laser{0%{top:-10%;opacity:0}15%{opacity:1}85%{opacity:1}100%{top:108%;opacity:0}}@keyframes mvs3ScanSlide{0%{transform:translateX(-110%)}100%{transform:translateX(350%)}}@keyframes mvs3FadeIn{0%{opacity:0;transform:scale(.92)}100%{opacity:1;transform:scale(1)}}@keyframes mvs3Blink{0%,49%{opacity:1}50%,100%{opacity:0}}@keyframes mvs3LogIn{0%{opacity:0;transform:translateX(-4px)}100%{opacity:1;transform:translateX(0)}}.mvs3-fab{position:fixed;right:18px;bottom:22px;z-index:2147483647;width:74px;height:74px;display:flex;align-items:center;justify-content:center;cursor:grab;touch-action:none;animation:mvs3Float 3s ease-in-out infinite;}.mvs3-fab.dragging{cursor:grabbing;animation:none;}.mvs3-fab-radar{position:absolute;inset:-9px;border-radius:50%;background:conic-gradient(from 0deg,rgba(0,255,136,.48) 0deg,rgba(0,229,255,.16) 55deg,transparent 95deg);animation:mvs3SpinCW 2.4s linear infinite;pointer-events:none;filter:blur(1px);}.mvs3-fab-wave{position:absolute;inset:-5px;border-radius:20px;border:1.5px solid #00ff88;opacity:0;pointer-events:none;animation:mvs3Wave 2.4s cubic-bezier(.16,1,.3,1) infinite;}.mvs3-fab-wave.w2{border-color:#00e5ff;animation-delay:1.2s;}.mvs3-fab-ret1{position:absolute;inset:-13px;width:calc(100% + 26px);height:calc(100% + 26px);pointer-events:none;animation:mvs3SpinCW 9s linear infinite;}.mvs3-fab-ret2{position:absolute;inset:-6px;width:calc(100% + 12px);height:calc(100% + 12px);pointer-events:none;animation:mvs3SpinCCW 5.5s linear infinite;}.mvs3-fab-shell{position:relative;width:100%;height:100%;border-radius:19px;padding:2.5px;background:linear-gradient(135deg,#00ff88,#00e5ff);box-shadow:0 0 24px rgba(0,255,136,.52),0 0 10px rgba(0,229,255,.38);overflow:hidden;display:flex;align-items:center;justify-content:center;}.mvs3-fab-shell img{width:100%;height:100%;object-fit:cover;border-radius:16px;display:block;background:#02050a;pointer-events:none;}.mvs3-fab-laser{position:absolute;left:0;right:0;height:2.5px;background:linear-gradient(90deg,transparent,#00ff88,#fff,#00e5ff,transparent);box-shadow:0 0 10px #00ff88;animation:mvs3Laser 2.2s ease-in-out infinite;pointer-events:none;}.mvs3-fab-badge{position:absolute;bottom:-16px;left:50%;transform:translateX(-50%);white-space:nowrap;font:800 8px/1 monospace;letter-spacing:1.2px;color:#00ff88;background:rgba(3,8,16,.9);border:1px solid rgba(0,255,136,.42);padding:2px 6px;border-radius:99px;pointer-events:none;}#mvs3-full{position:relative;width:min(308px,calc(100vw - 14px));max-height:calc(100vh - 20px);background:linear-gradient(168deg,rgba(5,10,18,.96),rgba(3,6,12,.98));border:1px solid rgba(0,255,136,.55);border-radius:15px;overflow:hidden;box-shadow:0 22px 60px rgba(0,0,0,.92),0 0 28px rgba(0,255,136,.14),inset 0 1px 0 rgba(0,229,255,.22);display:flex;flex-direction:column;animation:mvs3FadeIn .22s ease;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);color:#e2fef2;}.mvs3-hc{position:absolute;width:10px;height:10px;border-color:#00e5ff;pointer-events:none;z-index:4;}.mvs3-tl{top:4px;left:4px;border-top:2px solid;border-left:2px solid;border-top-left-radius:4px;}.mvs3-tr{top:4px;right:4px;border-top:2px solid;border-right:2px solid;border-top-right-radius:4px;}.mvs3-bl{bottom:4px;left:4px;border-bottom:2px solid;border-left:2px solid;border-bottom-left-radius:4px;}.mvs3-br{bottom:4px;right:4px;border-bottom:2px solid;border-right:2px solid;border-bottom-right-radius:4px;}#mvs3-logo-box{display:flex;align-items:center;justify-content:space-between;padding:8px 11px;background:linear-gradient(90deg,rgba(0,255,136,.12),rgba(0,229,255,.06),rgba(0,0,0,.4));border-bottom:1px solid rgba(0,255,136,.22);cursor:grab;touch-action:none;}#mvs3-logo-box:active{cursor:grabbing;}.mvs3-hdr-l{display:flex;align-items:center;gap:8px;min-width:0;}.mvs3-hdr-av{width:34px;height:34px;border-radius:9px;padding:2px;background:linear-gradient(135deg,#00ff88,#00e5ff);box-shadow:0 0 12px rgba(0,255,136,.45);flex-shrink:0;overflow:hidden;}.mvs3-hdr-av img{width:100%;height:100%;object-fit:cover;border-radius:7px;display:block;background:#02050a;}.mvs3-min-btn{width:26px;height:26px;border-radius:7px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);color:#cbd5e1;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:14px;font-weight:900;line-height:1;}.mvs3-min-btn:hover{background:rgba(0,255,136,.18);border-color:rgba(0,255,136,.5);color:#00ff88;}.mvs3-body{padding:8px 10px 10px;overflow-y:auto;display:flex;flex-direction:column;gap:6.5px;}.mvs3-body::-webkit-scrollbar{width:4px;}.mvs3-body::-webkit-scrollbar-thumb{background:rgba(0,255,136,.32);border-radius:99px;}.mvs3-kpis{display:grid;grid-template-columns:1fr 1fr 1.25fr .72fr;gap:5px;}.mvs3-kpi{background:rgba(2,6,14,.88);border:1px solid rgba(0,255,136,.16);border-radius:9px;padding:5px 3px;text-align:center;}.mvs3-kpi-v{font:900 12px/1.1 monospace;color:#00ff88;}.mvs3-kpi-l{font:700 7px/1 monospace;letter-spacing:.7px;color:#64748b;margin-top:3px;}.mvs3-conf-track{width:84%;height:3px;background:#1e293b;border-radius:99px;margin:4px auto 0;overflow:hidden;}#mvs3-conf-bar{height:100%;width:0%;background:linear-gradient(90deg,#00ff88,#00e5ff);transition:width .3s ease;}#mvs3-mc{display:flex;align-items:center;justify-content:center;border-radius:9px;background:rgba(255,190,11,.12);border:1px solid rgba(255,190,11,.55);color:#fbbf24;font:900 11px/1 monospace;}.mvs3-tiles-box{position:relative;overflow:hidden;background:linear-gradient(105deg,rgba(0,255,136,.1),rgba(0,229,255,.05));border:1px solid rgba(0,255,136,.38);border-radius:10px;padding:7px 9px;}.mvs3-scanline{position:absolute;left:0;bottom:0;height:2px;width:40%;background:linear-gradient(90deg,transparent,#00ff88,#00e5ff,transparent);animation:mvs3ScanSlide 2.2s linear infinite;}#mvs3-best{display:flex;flex-wrap:wrap;gap:5px;margin-top:5px;min-height:24px;align-items:center;font:800 11px/1 monospace;color:#fff;}.mvs3-tile-chip{display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:24px;padding:0 6px;border-radius:6px;background:rgba(2,8,16,.92);border:1px solid #00ff88;color:#fff;font:800 12px/1 monospace;box-shadow:0 0 10px rgba(0,255,136,.28);}.mvs3-g3{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;}.mvs3-g2{display:grid;grid-template-columns:1fr 1fr;gap:5px;}.mvs3-gbomb{display:grid;grid-template-columns:1.5fr .9fr 1fr;gap:5px;}.mvs3-fld{background:rgba(2,6,13,.92);border:1px solid rgba(148,163,184,.2);border-radius:8px;padding:3px 4px 4px;}.mvs3-fld:focus-within{border-color:#00e5ff;box-shadow:0 0 0 2px rgba(0,229,255,.15);}.mvs3-fld-l{display:block;font:800 7px/1 monospace;letter-spacing:.6px;color:#64748b;text-align:center;margin-bottom:2px;}.mvs3-in{width:100%;box-sizing:border-box;background:transparent;border:0;color:#00ff88;font:800 11px/1.2 monospace;padding:1px;text-align:center;outline:none;}.mvs3-sel{width:100%;box-sizing:border-box;background:rgba(2,6,13,.95);border:1px solid rgba(0,255,136,.26);border-radius:8px;color:#00e5ff;font:800 10px/1.2 monospace;padding:6px 4px;text-align:center;outline:none;cursor:pointer;}.mvs3-sel:focus{border-color:#00ff88;}.mvs3-acts{display:grid;grid-template-columns:2fr 1fr 1fr;gap:5px;}.mvs3-btn{border-radius:9px;padding:8px 4px;text-align:center;cursor:pointer;font:900 10px/1 monospace;letter-spacing:.35px;transition:filter .15s,transform .12s;}.mvs3-btn:active{transform:scale(.97);}#mvs3-start{background:linear-gradient(95deg,#00e676,#00e5ff);color:#02120b;box-shadow:0 0 16px rgba(0,255,136,.32);}.mvs3-btn-scan{background:rgba(0,229,255,.12);border:1px solid rgba(0,229,255,.45);color:#22d3ee;}.mvs3-btn-rst{background:rgba(255,59,92,.12);border:1px solid rgba(255,59,92,.45);color:#fb7185;}.mvs3-btn-set{display:flex;align-items:center;justify-content:center;border-radius:8px;background:rgba(0,229,255,.15);border:1px solid rgba(0,229,255,.5);color:#22d3ee;font:900 10px/1 monospace;cursor:pointer;}#mvs3-debug-wrap{background:#02050a;border:1px solid rgba(0,255,136,.34);border-radius:10px;overflow:hidden;box-shadow:inset 0 4px 16px rgba(0,0,0,.85);}.mvs3-dbar{display:flex;align-items:center;justify-content:space-between;gap:4px;padding:5px 7px;background:rgba(0,255,136,.07);border-bottom:1px solid rgba(0,255,136,.16);}.mvs3-lf{padding:2px 5px;border-radius:4px;font:800 8px/1 monospace;color:#64748b;cursor:pointer;border:1px solid transparent;}.mvs3-lf.active{color:#00ff88;background:rgba(0,255,136,.15);border-color:rgba(0,255,136,.42);}.mvs3-dact{padding:2px 6px;border-radius:4px;font:800 8px/1 monospace;cursor:pointer;}#mvs3-debug{height:126px;overflow-y:auto;padding:5px 6px;font:9px/1.45 monospace;}#mvs3-debug::-webkit-scrollbar{width:5px;}#mvs3-debug::-webkit-scrollbar-thumb{background:rgba(0,255,136,.35);border-radius:99px;}.mvs3-lrow{display:flex;align-items:flex-start;gap:4px;padding:2px 4px;border-radius:4px;margin-bottom:2px;border-left:2px solid transparent;animation:mvs3LogIn .18s ease;word-break:break-word;}.mvs3-cat-ai{border-left-color:#00e5ff;background:rgba(0,229,255,.05);}.mvs3-cat-bet{border-left-color:#00ff88;background:rgba(0,255,136,.05);}.mvs3-cat-win{border-left-color:#34d399;background:rgba(16,185,129,.12);}.mvs3-cat-warn{border-left-color:#ff3b5c;background:rgba(255,59,92,.1);}.mvs3-cat-sys{border-left-color:#c084fc;background:rgba(192,132,252,.06);}.mvs3-lts{color:#475569;font-size:8px;flex-shrink:0;padding-top:1px;}.mvs3-ltag{flex-shrink:0;font:900 7.5px/1.2 monospace;padding:1px 4px;border-radius:3px;}.mvs3-tag-ai{background:rgba(0,229,255,.16);color:#22d3ee;}.mvs3-tag-bet{background:rgba(0,255,136,.16);color:#00ff88;}.mvs3-tag-win{background:rgba(16,185,129,.28);color:#6ee7b7;}.mvs3-tag-warn{background:rgba(255,59,92,.22);color:#fb7185;}.mvs3-tag-sys{background:rgba(192,132,252,.2);color:#d8b4fe;}.mvs3-lmsg{color:#cbd5e1;}.mvs3-hl-key{color:#64748b;}.mvs3-hl-ok{color:#00ff88;font-weight:700;}.mvs3-hl-err{color:#fb7185;font-weight:700;}.mvs3-hl-num{color:#22d3ee;font-weight:700;}.mvs3-hl-gold{color:#fbbf24;font-weight:800;}.mvs3-prompt{color:rgba(0,255,136,.75);font-size:8.5px;padding:2px 4px;}.mvs3-cursor{display:inline-block;width:5px;height:10px;background:#00ff88;vertical-align:middle;animation:mvs3Blink .9s steps(1) infinite;}@media (max-width:480px){.mvs3-fab{width:64px;height:64px;right:14px;bottom:16px;}#mvs3-full{width:calc(100vw - 14px);max-height:calc(100vh - 16px);}#mvs3-debug{height:108px;}}</style><div id="mvs3-mini" class="mvs3-fab" style="display:none;" title="Drag or Tap to open TB//AI"><div class="mvs3-fab-radar"></div><div class="mvs3-fab-wave"></div><div class="mvs3-fab-wave w2"></div><svg class="mvs3-fab-ret1" viewBox="0 0 120 120" fill="none"><circle cx="60" cy="60" r="56" stroke="#00ff88" stroke-opacity=".55" stroke-width="1.5" stroke-dasharray="18 10 6 10"/><path d="M60 1V9M60 111V119M1 60H9M111 60H119" stroke="#00e5ff" stroke-width="2" stroke-linecap="round"/></svg><svg class="mvs3-fab-ret2" viewBox="0 0 108 108" fill="none"><circle cx="54" cy="54" r="50" stroke="#00e5ff" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="8 14"/></svg><div class="mvs3-fab-shell"><img id="mvs3-mini-logo" src="" alt="TB AI"><div class="mvs3-fab-laser"></div></div><div class="mvs3-fab-badge">TB//AI</div></div><div id="mvs3-full"><span class="mvs3-hc mvs3-tl"></span><span class="mvs3-hc mvs3-tr"></span><span class="mvs3-hc mvs3-bl"></span><span class="mvs3-hc mvs3-br"></span><div id="mvs3-logo-box"><div class="mvs3-hdr-l"><div class="mvs3-hdr-av"><img id="mvs3-hdr-logo" src="" alt="AI"></div><div><div style="font:900 11px/1.1 monospace;letter-spacing:.8px;color:#fff;">TB_MINES <span style="color:#00ff88;">// AI</span></div><div style="display:flex;align-items:center;gap:5px;margin-top:3px;"><span id="mvs3-live-dot" style="width:6px;height:6px;border-radius:50%;background:#ff3b5c;display:inline-block;"></span><span id="mvs3-live-sub" style="font:700 8px/1 monospace;letter-spacing:1px;color:#64748b;">STANDBY · DRAG</span></div></div></div><div class="mvs3-min-btn" onclick="event.stopPropagation();window.MVS3.toggle()" title="Minimize to Floating Icon">&#x2212;</div></div><div class="mvs3-body"><div class="mvs3-kpis"><div class="mvs3-kpi"><div class="mvs3-kpi-v" id="mvs3-rounds">0</div><div class="mvs3-kpi-l">ROUND</div></div><div class="mvs3-kpi"><div class="mvs3-kpi-v" style="color:#22d3ee;" id="mvs3-conf">--</div><div class="mvs3-conf-track"><div id="mvs3-conf-bar"></div></div></div><div class="mvs3-kpi"><div class="mvs3-kpi-v" style="color:#fb7185;" id="mvs3-status">OFF</div><div class="mvs3-kpi-l">STATUS</div></div><div id="mvs3-mc">3M</div></div><div class="mvs3-tiles-box"><div style="display:flex;justify-content:space-between;align-items:center;"><span style="font:900 9px/1 monospace;letter-spacing:1px;color:#00ff88;">// BEST_TILES</span><span id="mvs3-mode" style="font:900 8.5px/1 monospace;padding:2px 6px;border-radius:4px;background:rgba(255,190,11,.15);border:1px solid rgba(255,190,11,.45);color:#fbbf24;">MIX</span></div><div id="mvs3-best">--</div><div class="mvs3-scanline"></div></div><div class="mvs3-g3"><div class="mvs3-fld"><span class="mvs3-fld-l">BET</span><input id="mvs3-bet" class="mvs3-in" type="number" min="1" step="1" value="1"></div><div class="mvs3-fld"><span class="mvs3-fld-l">MINES</span><input id="mvs3-mines" class="mvs3-in" type="number" min="1" max="10" step="1" value="3"></div><div class="mvs3-fld"><span class="mvs3-fld-l">PICKS</span><input id="mvs3-picks" class="mvs3-in" type="number" min="1" max="24" step="1" value="5"></div></div><div class="mvs3-g3"><div class="mvs3-fld"><span class="mvs3-fld-l">DELAY</span><input id="mvs3-delay" class="mvs3-in" type="number" min="100" step="50" value="700"></div><div class="mvs3-fld"><span class="mvs3-fld-l">REVEAL</span><input id="mvs3-reveal" class="mvs3-in" type="number" min="80" step="20" value="450"></div><div class="mvs3-fld"><span class="mvs3-fld-l">MAX</span><input id="mvs3-max" class="mvs3-in" type="number" min="0" step="1" value="0"></div></div><div class="mvs3-g2"><select id="mvs3-mode-sel" class="mvs3-sel"><option value="mix">MODE: MIX</option><option value="notex">MODE: NOTEX</option><option value="skip3">MODE: SKIP3</option></select><select id="mvs3-mart" class="mvs3-sel"><option value="0">MART: OFF</option><option value="1">MART: ON</option></select></div><div class="mvs3-gbomb"><div class="mvs3-fld" style="display:flex;align-items:center;"><input id="mvs3-bombs" class="mvs3-in" style="color:#e2e8f0;font-size:10px;" placeholder="Bombs 3 12 17"></div><div class="mvs3-fld" style="display:flex;align-items:center;"><input id="mvs3-mart-mult" class="mvs3-in" style="color:#22d3ee;" type="number" min="1.1" step="0.1" value="2" title="Multiplier"></div><div class="mvs3-btn-set" onclick="window.MVS3.setBombs()">SET</div></div><div class="mvs3-acts"><div id="mvs3-start" class="mvs3-btn" onclick="window.MVS3.toggleBet()">START AUTOBET</div><div class="mvs3-btn mvs3-btn-scan" onclick="window.MVS3.predict()">SCAN</div><div class="mvs3-btn mvs3-btn-rst" onclick="window.MVS3.reset()">RESET</div></div><div id="mvs3-debug-wrap"><div class="mvs3-dbar"><div style="display:flex;align-items:center;gap:3px;"><span style="font:900 9px/1 monospace;color:#00ff88;">&gt;_</span><div id="mvs3-log-filters" style="display:flex;gap:2px;"><span class="mvs3-lf active" data-flt="all" onclick="window.MVS3.setLogFilter(\'all\')">ALL</span><span class="mvs3-lf" data-flt="ai" onclick="window.MVS3.setLogFilter(\'ai\')">AI</span><span class="mvs3-lf" data-flt="bet" onclick="window.MVS3.setLogFilter(\'bet\')">BET</span><span class="mvs3-lf" data-flt="win" onclick="window.MVS3.setLogFilter(\'win\')">WIN</span></div></div><div style="display:flex;gap:4px;"><span class="mvs3-dact" style="background:rgba(0,255,136,.12);border:1px solid rgba(0,255,136,.42);color:#00ff88;" onclick="window.MVS3.copyDebug()">COPY</span><span class="mvs3-dact" style="background:rgba(255,190,11,.15);border:1px solid rgba(255,190,11,.5);color:#fbbf24;" onclick="window.MVS3.toggle()">MINI</span></div></div><div id="mvs3-debug"></div></div></div></div>'),
            document.body.appendChild(e),
            L(),
            u();
          for (
            var n = [
                "mvs3-bet",
                "mvs3-mines",
                "mvs3-picks",
                "mvs3-delay",
                "mvs3-reveal",
                "mvs3-max",
                "mvs3-mode-sel",
                "mvs3-mart",
                "mvs3-mart-mult",
              ],
              o = 0;
            o < n.length;
            o++
          ) {
            var s = document.getElementById(n[o]);
            s && s.addEventListener("change", k);
          }
          r.logoUrl && rt(r.logoUrl),
            (function () {
              try {
                window.postMessage(
                  { channel: i, from: "page", type: "tbGetLogoUrl" },
                  "*",
                );
              } catch (t) {}
            })();
          var l = document.getElementById("mvs3-logo-box");
          l &&
            ((l.onmousedown = h),
            (l.ontouchstart = function (t) {
              t.touches && t.touches[0] && h(t.touches[0]);
            })),
            document.addEventListener("mousemove", p),
            document.addEventListener(
              "touchmove",
              function (t) {
                r.isDrag && t.touches && t.touches[0] && p(t.touches[0]);
              },
              { passive: !0 },
            ),
            document.addEventListener("mouseup", v),
            document.addEventListener("touchend", v);
          var c = document.getElementById("mvs3-mini");
          if (c) {
            var d = !1,
              m = !1,
              g = 0,
              f = 0,
              y = 0,
              b = 0;
            function x(t) {
              var e = t.touches ? t.touches[0] : t;
              if (e) {
                (d = !0), (m = !1);
                var n = c.getBoundingClientRect();
                (g = e.clientX),
                  (f = e.clientY),
                  (y = n.left),
                  (b = n.top),
                  c.classList.add("dragging");
              }
            }
            function w(t) {
              if (d) {
                var e = t.touches ? t.touches[0] : t;
                if (e) {
                  var n = e.clientX - g,
                    o = e.clientY - f;
                  if ((Math.hypot(n, o) > 6 && (m = !0), m)) {
                    var s = c.offsetWidth || 74,
                      i = c.offsetHeight || 74,
                      r = Math.max(
                        8,
                        Math.min(window.innerWidth - s - 8, y + n),
                      ),
                      l = Math.max(
                        8,
                        Math.min(window.innerHeight - i - 18, b + o),
                      );
                    (c.style.left = r + "px"),
                      (c.style.top = l + "px"),
                      (c.style.right = "auto"),
                      (c.style.bottom = "auto");
                  }
                }
              }
            }
            function O() {
              d && ((d = !1), c.classList.remove("dragging"), m || et());
            }
            c.addEventListener("mousedown", x),
              c.addEventListener("touchstart", x, { passive: !0 }),
              document.addEventListener("mousemove", w),
              document.addEventListener("touchmove", w, { passive: !0 }),
              document.addEventListener("mouseup", O),
              document.addEventListener("touchend", O);
          }
        })(),
        (function () {
          if (!lt) {
            lt = !0;
            var e = JSON.parse;
            (JSON.parse = function () {
              var n = e.apply(this, arguments);
              try {
                if (
                  n &&
                  "object" == typeof n &&
                  n.gs &&
                  n.gs.length === t &&
                  /^[01]+$/.test(n.gs)
                ) {
                  for (var o = 0, s = 0; s < n.gs.length; s++)
                    "1" === n.gs[s] && o++;
                  o >= 2 && o <= 10 && y(n.gs, n.brd);
                }
              } catch (t) {}
              return n;
            }),
              setInterval(function () {
                try {
                  var e = window.Laya;
                  if (!e || !e.GameContext || !e.GameContext.Instance) return;
                  Y(),
                    (function () {
                      if (!P)
                        try {
                          var t = C(),
                            e = t && t.CommonUtils,
                            n = t && t.ErrorShower;
                          if (!e && !n) return;
                          if (n && "function" == typeof n.showError) {
                            var o = n.showError;
                            n.showError = function () {
                              var t = arguments[0],
                                e = 0;
                              if (
                                ("number" == typeof t
                                  ? (e = t)
                                  : t &&
                                    "object" == typeof t &&
                                    t.error &&
                                    (e = t.error),
                                !r.abOn || 86 !== e)
                              )
                                return o.apply(this, arguments);
                              q("error code 86");
                            };
                          }
                          if (
                            e &&
                            "function" == typeof e.showNormalMessageInitTcp
                          ) {
                            var s = e.showNormalMessageInitTcp;
                            e.showNormalMessageInitTcp = function () {
                              if (!r.abOn || !z(arguments[0]))
                                return s.apply(this, arguments);
                              q(arguments[0]);
                            };
                          }
                          if (e && "function" == typeof e.showMessage) {
                            var i = e.showMessage;
                            e.showMessage = function () {
                              if (!r.abOn || !z(arguments[0]))
                                return i.apply(this, arguments);
                              q(arguments[0]);
                            };
                          }
                          (P = !0), d("Error popup hook installed");
                        } catch (t) {}
                    })();
                  var n = e.GameContext.Instance.FairSimple;
                  // ✅ FIX-1: mine_count ne game thi override NAHI karie — user setting authoritative
                  // (original aa block hato: n.mine_count && n.mine_count !== r.mineCount && ((r.mineCount = n.mine_count), I()))
                  if (
                    n &&
                    n.brd &&
                    n.brd !== ct &&
                    ((ct = n.brd),
                    n.gs && n.gs.length === t && /^[01]+$/.test(n.gs))
                  ) {
                    for (var o = 0, s = 0; s < n.gs.length; s++)
                      "1" === n.gs[s] && o++;
                    o >= 2 && o <= 10 && y(n.gs, n.brd);
                  }
                  var i = e.GameContext.Instance.lastBrd;
                  if (
                    i &&
                    i.gs &&
                    i.gs.length === t &&
                    i.brd &&
                    !r.history.find(function (t) {
                      return t.brd === i.brd;
                    })
                  ) {
                    for (var l = 0, c = 0; c < i.gs.length; c++)
                      "1" === i.gs[c] && l++;
                    l >= 2 && l <= 10 && y(i.gs, i.brd);
                  }
                  r.predOn && r.pred && x();
                } catch (t) {}
              }, 500);
          }
        })(),
        I(),
        j(),
        U(),
        d("Init done! Rounds:", r.history.length),
        J();
    }
    (window.MVS3 = {
      toggle: et,
      togglePred: function () {
        r.predOn = !r.predOn;
        var t = document.getElementById("mvs3-t1k"),
          e = document.getElementById("mvs3-t1d");
        t && (t.style.background = r.predOn ? "#00ff88" : "#333"),
          e &&
            ((e.style.background = "#fff"),
            (e.style.left = r.predOn ? "14px" : "2px")),
          r.predOn ? O() : w();
      },
      toggleAuto: function () {
        r.autoOn = !r.autoOn;
        var t = document.getElementById("mvs3-t2k"),
          e = document.getElementById("mvs3-t2d");
        t && (t.style.background = r.autoOn ? "#21d4fd" : "#333"),
          e &&
            ((e.style.background = "#fff"),
            (e.style.left = r.autoOn ? "14px" : "2px")),
          r.autoOn
            ? (r.autoTmr = setInterval(function () {
                if (!r.predOn) {
                  r.predOn = !0;
                  var t = document.getElementById("mvs3-t1k"),
                    e = document.getElementById("mvs3-t1d");
                  t && (t.style.background = "#00ff88"),
                    e &&
                      ((e.style.background = "#fff"), (e.style.left = "14px"));
                }
                O();
              }, 2000))
            : r.autoTmr && (clearInterval(r.autoTmr), (r.autoTmr = null));
      },
      toggleBet: function () {
        r.abOn ? $() : _();
      },
      start: _,
      stop: $,
      applySettings: k,
      setBombs: tt,
      resetAI: function () {
        g.reset();
        var t = document.getElementById("mvs3-bombs");
        t && (t.value = ""),
          (r.lastTiles = f(r.settings.picks)),
          j(),
          Z("AI RST", "#888"),
          J();
      },
      predict: O,
      reset: nt,
      toggleDebug: at,
      setLogFilter: function (t) {
        r.logFilter = t || "all";
        for (
          var e = document.querySelectorAll("#mvs3-log-filters .mvs3-lf"),
            n = 0;
          n < e.length;
          n++
        ) {
          var o = e[n].getAttribute("data-flt") === r.logFilter;
          e[n].className = o ? "mvs3-lf active" : "mvs3-lf";
        }
        u();
      },
      copyDebug: function () {
        var t = ot();
        return (
          (function (t) {
            try {
              if (navigator.clipboard && navigator.clipboard.writeText)
                return void navigator.clipboard.writeText(t).catch(function () {
                  st(t);
                });
            } catch (t) {}
            st(t);
          })(t),
          it(t),
          d("DEBUG COPY chars=" + t.length),
          t.length
        );
      },
      debugText: ot,
      cellInfo: function (t) {
        var e,
          n = b()[t];
        return n
          ? ((e = (function (t) {
              var e,
                n,
                o,
                s,
                i,
                r,
                l,
                c,
                u,
                d,
                m = C(),
                g = document.querySelector("canvas"),
                f = null,
                y = t.img || t.btn || t,
                h = null;
              e =
                g && g.getBoundingClientRect
                  ? g.getBoundingClientRect()
                  : {
                      left: 0,
                      top: 0,
                      width: window.innerWidth,
                      height: window.innerHeight,
                    };
              try {
                h = y.getBounds ? y.getBounds() : null;
              } catch (t) {}
              (s = h ? h.x + h.width / 2 : (y.width || t.width || 100) / 2),
                (i = h ? h.y + h.height / 2 : (y.height || t.height || 80) / 2),
                (r = y.parent || t);
              try {
                if (
                  m &&
                  m.Utils &&
                  "function" == typeof m.Utils.getTransformRelativeToWindow &&
                  (l = m.Utils.getTransformRelativeToWindow(r, s, i)) &&
                  isFinite(l.x) &&
                  isFinite(l.y)
                )
                  return {
                    x: l.x,
                    y: l.y,
                    sx: l.scaleX || 1,
                    sy: l.scaleY || 1,
                    ok: !0,
                  };
              } catch (t) {}
              try {
                r.localToGlobal && (f = r.localToGlobal({ x: s, y: i }, !0));
              } catch (t) {}
              if (!f)
                try {
                  t.localToGlobal &&
                    (f = t.localToGlobal(
                      { x: (t.width || 100) / 2, y: (t.height || 80) / 2 },
                      !0,
                    ));
                } catch (t) {}
              try {
                m && m.stage && (c = m.stage._canvasTransform);
              } catch (t) {}
              if (f && c)
                return (
                  (u = c.a * f.x + c.c * f.y + c.tx),
                  (d = c.b * f.x + c.d * f.y + c.ty),
                  (n = Math.sqrt(c.a * c.a + c.b * c.b) || 1),
                  (o = Math.sqrt(c.c * c.c + c.d * c.d) || 1),
                  { x: e.left + u, y: e.top + d, sx: n, sy: o, ok: !0 }
                );
              var p = 1900,
                v = 1080;
              try {
                m &&
                  m.stage &&
                  ((p =
                    m.stage.realDesignWidth ||
                    m.stage.designWidth ||
                    m.stage.width ||
                    p),
                  (v =
                    m.stage.realDesignHeight ||
                    m.stage.designHeight ||
                    m.stage.height ||
                    v));
              } catch (t) {}
              return (
                (n = e.width / p),
                (o = e.height / v),
                f
                  ? {
                      x: e.left + f.x * n,
                      y: e.top + f.y * o,
                      sx: n,
                      sy: o,
                      ok: !0,
                    }
                  : {
                      x: e.left + (t.x + (t.width || 100) / 2) * n,
                      y: e.top + (t.y + (t.height || 80) / 2) * o,
                      sx: n,
                      sy: o,
                      ok: !1,
                    }
              );
            })(n)),
            {
              index: t,
              x: Math.round(e.x),
              y: Math.round(e.y),
              gameStatus: n._gameStatus,
              canTouch: n._canTouch,
              w: n.width,
              h: n.height,
            })
          : null;
      },
      forceClick: function (t) {
        var e = b()[t];
        return !!e && K(e, t, !0);
      },
      getState: function () {
        return r;
      },
    }),
      window.addEventListener("message", function (t) {
        if (
          t.source === window &&
          t.data &&
          t.data.channel === i &&
          "bridge" === t.data.from
        ) {
          var e,
            n = t.data.type,
            o = t.data.payload || {};
          if ("tbStart" === n) _();
          else if ("tbStop" === n) $();
          else if ("tbSettings" === n) {
            for (e in o)
              Object.prototype.hasOwnProperty.call(o, e) &&
                (r.settings[e] = o[e]);
            D(), L(), k();
          } else if ("tbBombs" === n) {
            var s = document.getElementById("mvs3-bombs");
            s && ((s.value = o.value || ""), tt());
          } else if ("tbReset" === n) nt();
          else if ("tbDebug" === n) at(!!o.on);
          else if ("tbDumpDebug" === n) it();
          else if ("tbLogoUrl" === n) rt(o.url);
          else if ("tbStatus" === n) J();
        }
      }),
      "loading" === document.readyState
        ? document.addEventListener("DOMContentLoaded", ut)
        : ut();
  })();
})();
