/* RungOut: the circuit under the hardware troubleshooter. Copyright (c) 2026 BLAN Services, LLC. All rights reserved.
   Every wire, contact, fuse and load is a resistance. The voltages are solved from that, so meter readings come out of
   the circuit and are never typed in by hand. AC is worked in RMS volts, which is what a meter shows.
   A row is a list of parts from one rail to another; { br: [leg, leg] } is a parallel branch. Wires between parts are
   made here, one per gap, with a test point at each end. */
(function (root) {
  'use strict';
  var RO = root.RO = root.RO || {};
  var LEAK = 1e-10, METER = 1e-7, CLOSED = 0.02;

  function build(spec) {
    var b = { parts: {}, order: [], links: [], nodes: {}, names: [], rows: [] };
    function node(n) { if (!(n in b.nodes)) { b.nodes[n] = b.names.length; b.names.push(n); } return n; }
    spec.sources.forEach(function (s) { node(s.p); node(s.n); });
    function wire(row, from, to, num, a, z) {
      var id = 'W:' + from + '>' + to, w = { id: id, k: 'wire', name: 'Wire ' + num + ' from ' + a + ' to ' + z, num: num, a: node(from), b: node(to), row: row };
      b.parts[id] = w; b.order.push(id); return w;
    }
    spec.rows.forEach(function (r, ri) {
      var num = (r.num || (ri + 1) * 10), jn = 0, row = { spec: r, i: ri, wires: [] }, pendAll = []; b.rows.push(row);
      function label(n) { var id = n.split('.')[0], p = b.parts[id]; return p && p.k !== 'wire' ? p.short || p.id : /^J/.test(n) ? 'the junction' : n; }
      function add(from, to, n) { var o = { from: from, to: to, n: n }; pendAll.push(o); return o; }
      /* One number for everything tied together, the way a print is numbered. It changes across each part. */
      function series(list, from, to, n, last) {
        var cur = from, before = b.parts;
        list.forEach(function (x) {
          if (x.br) {
            var j = 'J' + ri + '_' + (++jn), out = num++;
            x._w = add(cur, j + 'a', n); x._j = [j + 'a', j + 'b'];
            node(j + 'a'); node(j + 'b');
            x.br.forEach(function (leg) { series(leg, j + 'a', j + 'b', n, out); });
            cur = j + 'b'; n = out;
          } else {
            var p = Object.assign({ row: ri }, x); p.a = node(x.id + '.1'); p.b = node(x.id + '.2');
            if (x.k === 's3') p.c = node(x.id + '.3');
            before[x.id] = p; b.order.push(x.id);
            x._w = add(cur, p.a, n); cur = p.b; n = x === list[list.length - 1] && last != null ? last : num++;
            if (p.c) x._w3 = add(p.c, r.to, n + 'C');
          }
        });
        list._end = add(cur, to, n);
      }
      node(r.from); node(r.to);
      series(r.e, r.from, r.to, num++, null);
      pendAll.forEach(function (o) { var w = wire(ri, o.from, o.to, o.n, label(o.from), label(o.to)); o.id = w.id; row.wires.push(w.id); });
    });
    return b;
  }

  function Circuit(spec, faults) { this.spec = spec; this.net = spec._net || (spec._net = build(spec)); this.faults0 = faults || {}; this.reset(); }
  Circuit.prototype = {
    reset: function () { this.faults = {}; var k; for (k in this.faults0) this.faults[k] = Object.assign({}, this.faults0[k]); this.act = Object.assign({}, this.spec.act); this.power = true; this.coil = {}; this.sense = {}; this.loose = {}; this.blown = {}; for (k in this.faults) if (this.faults[k].blown) this.blown[k] = 1; this.v = null; this.key = ''; this.blew = []; },
    part: function (id) { return this.net.parts[id]; },
    contact: function (p) { var on = p.by in this.coil ? this.coil[p.by].on : this.act[p.by]; return p.no ? !!on : !on; },
    /* Resistance of a part right now, or 0 for an open. */
    ohmsOf: function (p) {
      var f = this.faults[p.id] || {}, closed;
      if (f.open || (this.loose[p.id] || {}).open) return 0;
      switch (p.k) {
        case 'wire': return f.r || 0.01;
        case 'fuse': return this.blown[p.id] ? 0 : 0.03;
        case 'heater': return 0.05;
        case 'load': case 'pin': return f.short ? 0.15 : p.r;
        case 'sw': closed = f.stuck === 'closed' || (f.stuck !== 'open' && this.contact(p)); return closed ? f.r || CLOSED : 0;
        case 'pout': closed = this.power && (f.stuck === 'closed' || (f.stuck !== 'open' && !!this.act[p.by])); return closed ? CLOSED : 0;
        case 's3': return !f.npn && this.sees(p) ? 5 : 0;
      }
      return 0;
    },
    /* A three-wire sensor has power and sees something. The good ones here put brown on black. One of the other kind (npn) puts blue on it. */
    sees: function (p) { var f = this.faults[p.id] || {}; return !!this.sense[p.id] && (f.stuck === 'closed' || (f.stuck !== 'open' && !!this.act[p.by])); },
    solve: function (extra, live) {
      var net = this.net, n = net.names.length, adj = [], g0 = new Float64Array(n), cur = new Float64Array(n), i, id, me = this;
      for (i = 0; i < n; i++) { adj.push(new Map()); g0[i] = LEAK; }
      function link(a, b, g) { if (a === b) return; adj[a].set(b, (adj[a].get(b) || 0) + g); adj[b].set(a, (adj[b].get(a) || 0) + g); }
      for (i = 0; i < net.order.length; i++) { id = net.order[i]; var p = net.parts[id], r = this.ohmsOf(p); if (r) link(net.nodes[p.a], net.nodes[p.b], 1 / r); if (p.c && !(this.faults[id] || {}).stuck2) link(net.nodes[p.a], net.nodes[p.c], 1 / 10000); if (p.c && (this.faults[id] || {}).npn && this.sees(p)) link(net.nodes[p.b], net.nodes[p.c], 1 / 5); }
      this.spec.sources.forEach(function (s) {
        var neg = net.nodes[s.n], pos = net.nodes[s.p]; g0[neg] += 1000;      /* the return side of every supply is bonded to ground */
        if (live) { g0[pos] += 20; cur[pos] += s.v * 20; }
      });
      if (extra) { link(extra.a, extra.b, extra.g); if (extra.i) { cur[extra.a] += extra.i; cur[extra.b] -= extra.i; } }
      /* eliminate node by node, then substitute back */
      var ord = net.ord || (net.ord = order(net)), diag = new Float64Array(n), left = [], k, e;
      for (k = 0; k < n; k++) {
        i = ord[k]; var nb = Array.from(adj[i]), d = g0[i]; for (e = 0; e < nb.length; e++) d += nb[e][1];
        diag[i] = d; left[i] = nb;
        for (e = 0; e < nb.length; e++) {
          var a = nb[e][0], ga = nb[e][1]; adj[a].delete(i); cur[a] += cur[i] * ga / d; g0[a] += ga * g0[i] / d;
          for (var q = e + 1; q < nb.length; q++) link(a, nb[q][0], ga * nb[q][1] / d);
        }
      }
      var v = new Float64Array(n);
      for (k = n - 1; k >= 0; k--) { i = ord[k]; var s = cur[i]; for (e = 0; e < left[i].length; e++) s += left[i][e][1] * v[left[i][e][0]]; v[i] = s / diag[i]; }
      return v;
    },
    V: function (node) { return this.v ? this.v[this.net.nodes[node]] : 0; },
    across: function (id) { var p = this.net.parts[id]; return Math.abs(this.V(p.a) - this.V(p.b)); },
    /* 0 to 1 and a bit: how much of its rated voltage a load is getting. A dead load does nothing with it. */
    load: function (id) { var p = this.net.parts[id], f = this.faults[id] || {}; return f.open || f.short ? 0 : this.across(id) / p.v; },
    settle: function () {
      for (var n = 0; n < 12; n++) {
        this.v = this.solve(null, this.power); var ch = false, id, p;
        for (id in this.net.parts) {
          p = this.net.parts[id];
          if (p.k === 'fuse' && !this.blown[id] && this.across(id) / 0.03 > p.amps * 1.5) { this.blown[id] = 1; this.blew.push(id); ch = true; }
          if (p.k === 's3') { var on = this.V(p.a) - this.V(p.c) > 10; if (on !== !!this.sense[id]) { this.sense[id] = on; ch = true; } }
        }
        if (!ch) break;
      }
      this.stamp();
    },
    stamp: function () { var k = this.power ? 'P' : 'p', id; for (id in this.net.parts) { var p = this.net.parts[id]; if (p.k !== 'wire' && p.k !== 'load') k += '|' + this.ohmsOf(p); if (p.k === 's3') k += this.sees(p) ? 's' : ''; } for (id in this.loose) if (this.loose[id].open) k += '|' + id; this.key = k + JSON.stringify(this.faults); return this.key; },
    touch: function () { this.v = null; },
    /* A loose one: it lets go once the thing that shakes it (when) has run for a moment (after), and stays open for a while after it stops (hold). */
    shake: function (dt) {
      for (var id in this.faults) {
        var f = this.faults[id], l; if (!f.when) continue; l = this.loose[id] || (this.loose[id] = { t: 0, open: 0 });
        if (this.act[f.when]) { l.t += dt; if (l.t >= f.after) l.open = f.hold; } else { l.t = 0; l.open = Math.max(0, l.open - dt); }
      }
    },
    step: function (dt) {
      this.shake(dt);
      var old = this.key; if (!this.v || this.stamp() !== old) this.settle();
      for (var id in this.net.parts) {
        var p = this.net.parts[id]; if (!p.relay) continue;
        var c = this.coil[id] || (this.coil[id] = { on: 0, t: 0 }), f = this.load(id), want = c.on ? f > 0.35 : f > 0.75;
        c.t = want === !!c.on ? 0 : c.t + dt; if (c.t >= 20) { c.on = want ? 1 : 0; c.t = 0; }
      }
      return this;
    },
    run: function (ms) { for (var i = 0; i < ms; i += 10) this.step(10); return this; },
    /* The meter. Volts puts 10 megohms across the leads. Ohms only means something with the power off. */
    volts: function (a, b) { var v = this.solve({ a: this.net.nodes[a], b: this.net.nodes[b], g: METER }, this.power); return a === b ? 0 : v[this.net.nodes[a]] - v[this.net.nodes[b]]; },
    ohms: function (a, b) {
      if (a === b) return 0; var i = 1e-4, v = this.solve({ a: this.net.nodes[a], b: this.net.nodes[b], g: 1e-9, i: i }, false), r = (v[this.net.nodes[a]] - v[this.net.nodes[b]]) / i;
      return r > 2e7 ? Infinity : r;
    },
    /* Parts with the same unit come as one piece: change the contactor and you change its coil and every contact on it. */
    unit: function (id) { var u = this.net.parts[id].unit, out = [id], k; if (u) for (k in this.net.parts) if (k !== id && this.net.parts[k].unit === u) out.push(k); return out; },
    bad: function (id) { var me = this; return this.unit(id).some(function (k) { return !!me.blown[k] || !!me.faults[k]; }); },
    replace: function (id) { var me = this, was = this.faults[id]; this.unit(id).forEach(function (k) { delete me.faults[k]; delete me.blown[k]; delete me.loose[k]; }); this.v = null; return was; }
  };
  /* Row nodes first and rails last keeps the solve quick. */
  function order(net) {
    var rail = {}; net.rows.forEach(function (r) { rail[r.spec.from] = rail[r.spec.to] = 1; });
    var idx = net.names.map(function (_, i) { return i; }); return idx.filter(function (i) { return !rail[net.names[i]]; }).concat(idx.filter(function (i) { return rail[net.names[i]]; }));
  }
  /* Every place a lead can go: both ends of every part, and the rails. */
  RO.testPoints = function (net) { return net.names.filter(function (n) { return n[0] !== 'J'; }); };
  RO.pointName = function (net, n) {
    var m = /^(.+)\.([123])$/.exec(n), p = m && net.parts[m[1]]; if (!p) return n;
    return (p.short || p.id) + (p.k === 's3' ? ['', ' brown', ' black', ' blue'][+m[2]] : ' ' + (m[2] === '1' ? 'left' : 'right') + ' side');
  };
  /* What an operator does after a repair: shut it down, let go of everything, power up and run it. */
  RO.checkout = function (c) { var a = c.act; c.act = Object.assign({}, c.spec.act); c.power = false; c.run(300); c.power = true; c.run(300); var r = c.spec.test(c); c.act = a; return r; };
  RO.Circuit = Circuit;
  if (typeof module !== 'undefined') module.exports = RO;
})(typeof window !== 'undefined' ? window : globalThis);
