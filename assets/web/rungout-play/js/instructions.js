/* RungOut: the instruction set and the element library text. Copyright (c) 2026 BLAN Services, LLC. All rights reserved.
   One table drives the controller, the editor and the library. Every name a player sees is in this file.
   kind: in = decides the rung, out = acts on the rung. args: n label, t type, w written by the instruction.
   Each entry has what (what it does), tip (what bites people) and a small live example. */
(function (root) {
  'use strict';
  var RO = root.RO = root.RO || {}, I = RO.INS = {};
  var B = function (n, w) { return { n: n, t: 'bool', w: w }; }, N = function (n, w) { return { n: n, t: 'num', w: w }; };
  var T = [{ n: 'Timer', t: 'TIMER', w: 1 }], C = [{ n: 'Counter', t: 'COUNTER', w: 1 }], AX = { n: 'Axis', t: 'AXIS' }, MC = { n: 'Control tag', t: 'MOTION', w: 1 };
  function def(op, cat, kind, sym, name, args, o) { I[op] = Object.assign({ op: op, cat: cat, kind: kind, sym: sym, name: name, args: args }, o); }

  /* ---- contacts and coils ---- */
  def('XIC', 'Bits', 'in', 'xic', 'Examine on', [B('Bit')], {
    exec: function (c, x, i) { return i && c.val(x.a[0]); },
    what: 'Passes the rung along when its bit is 1. People also call it "examine if closed".',
    tip: 'It looks at the bit, not at the button. A normally closed stop button gives you a 1 while nobody is touching it, so a healthy stop button is examined with this one.',
    ex: [['Switch:BOOL', 'LT_Green:BOOL'], 'XIC(Switch)OTE(LT_Green)', 'Tap Switch. The light follows it.']
  });
  def('XIO', 'Bits', 'in', 'xio', 'Examine off', [B('Bit')], {
    exec: function (c, x, i) { return i && !c.val(x.a[0]); },
    what: 'Passes the rung along when its bit is 0. People also call it "examine if open".',
    tip: 'Use it for "not running", "not faulted" and interlocks. It has nothing to do with whether the field device is wired normally closed.',
    ex: [['Switch:BOOL', 'LT_Red:BOOL'], 'XIO(Switch)OTE(LT_Red)', 'Tap Switch. The light goes out when the bit comes on.']
  });
  def('OTE', 'Bits', 'out', 'ote', 'Output coil', [B('Bit', 1)], {
    prescan: function (c, x) { c.put(x.a[0], 0); },
    exec: function (c, x, i) { c.put(x.a[0], i); return i; },
    what: 'Writes the rung to its bit every scan: 1 when the rung is true, 0 when it is false.',
    tip: 'Use one per bit. If two rungs drive the same bit, the last one scanned wins and the first looks like it does nothing.',
    ex: [['Switch_A:BOOL', 'Switch_B:BOOL', 'LT_Blue:BOOL'], 'XIC(Switch_A)XIC(Switch_B)OTE(LT_Blue)', 'Both switches have to be on.']
  });
  def('OTL', 'Bits', 'out', 'otl', 'Latch', [B('Bit', 1)], {
    exec: function (c, x, i) { if (i) c.put(x.a[0], 1); return i; },
    what: 'Turns its bit on and leaves it on, even after the rung goes false.',
    tip: 'Something else has to turn it off, usually an unlatch on the same bit. It keeps its state through a switch to program mode, so check latches after a restart.',
    ex: [['Switch:BOOL', 'Clear:BOOL', 'Alarm:BOOL'], ['XIC(Switch)OTL(Alarm)', 'XIC(Clear)OTU(Alarm)'], 'Tap Switch on and off. Alarm stays until you tap Clear.']
  });
  def('OTU', 'Bits', 'out', 'otu', 'Unlatch', [B('Bit', 1)], {
    exec: function (c, x, i) { if (i) c.put(x.a[0], 0); return i; },
    what: 'Turns its bit off and leaves it off.',
    tip: 'If the latch and the unlatch rungs are both true, the one scanned last wins.',
    ex: [['Switch:BOOL', 'Clear:BOOL', 'Alarm:BOOL'], ['XIC(Switch)OTL(Alarm)', 'XIC(Clear)OTU(Alarm)'], 'Leave Switch on and tap Clear. The unlatch is scanned last, so it wins.']
  });
  def('ONS', 'Bits', 'in', 'ons', 'One shot', [B('Storage bit', 1)], {
    prescan: function (c, x) { c.put(x.a[0], 1); },
    exec: function (c, x, i) { var was = c.val(x.a[0]); c.put(x.a[0], i); return i && !was; },
    what: 'Lets the rung through for one scan each time the rung goes from false to true.',
    tip: 'The storage bit is how it remembers. Give every one shot its own. Two that share a bit will trip over each other.',
    ex: [['Switch:BOOL', 'Mem:BOOL', 'Count:DINT'], 'XIC(Switch)ONS(Mem)ADD(Count,1,Count)', 'Each tap adds one. Without the one shot it would add one every scan.']
  });
  def('OSR', 'Bits', 'out', 'box', 'One shot rising', [B('Storage bit', 1), B('Output bit', 1)], {
    prescan: function (c, x) { c.put(x.a[0], 1); c.put(x.a[1], 0); },
    exec: function (c, x, i) { var p = i && !c.val(x.a[0]); c.put(x.a[0], i); c.put(x.a[1], p); return i; },
    what: 'Turns its output bit on for one scan when the rung goes from false to true.',
    tip: 'The output bit is on for a single scan, far too quick to see. Use it to trigger something else.',
    ex: [['Switch:BOOL', 'Mem:BOOL', 'Pulse:BOOL', 'Hits:COUNTER:5'], ['XIC(Switch)OSR(Mem,Pulse)', 'XIC(Pulse)CTU(Hits)'], 'Pulse is too quick to see, but the counter catches it.']
  });
  def('OSF', 'Bits', 'out', 'box', 'One shot falling', [B('Storage bit', 1), B('Output bit', 1)], {
    prescan: function (c, x) { c.put(x.a[0], 0); c.put(x.a[1], 0); },
    exec: function (c, x, i) { var p = !i && c.val(x.a[0]); c.put(x.a[0], i); c.put(x.a[1], p); return i; },
    what: 'Turns its output bit on for one scan when the rung goes from true to false.',
    tip: 'Handy for "when the part leaves" or "when they let go of the button".',
    ex: [['Switch:BOOL', 'Mem:BOOL', 'Pulse:BOOL', 'Hits:COUNTER:5'], ['XIC(Switch)OSF(Mem,Pulse)', 'XIC(Pulse)CTU(Hits)'], 'It counts when you turn the switch off.']
  });

  /* ---- timers and counters ---- */
  var TOP = 2147483647, one = Math.fround;
  function timerRes(t) { t.ACC = 0; t.EN = t.TT = t.DN = 0; }
  /* The timing half of a timer. TON and RTO run it while the rung is true (on = 1), TOF while it is false (on = 0, with
     EN and DN the other way around). The first scan only starts the clock. Once it is finished ACC and PRE are left alone. */
  function time(c, t, on) {
    if (t.PRE < 0 || t.ACC < 0) throw { major: 'A timer has a negative preset or accumulated value.' };
    if (t.DN === on) t.TT = 0;
    else if (t.EN !== on) t.TT = 1;
    else { t.ACC = Math.min(TOP, t.ACC + c.now - (t._t || 0)); if (t.ACC >= t.PRE || t.ACC === TOP) { t.DN = on; t.TT = 0; } else t.TT = 1; }
    t._t = c.now; t.EN = on;
  }
  def('TON', 'Timers and counters', 'out', 'box', 'On-delay timer', T, {
    prescan: function (c, x) { timerRes(c.obj(x.a[0])); },
    exec: function (c, x, i) {
      var t = c.obj(x.a[0]); if (!i) { timerRes(t); return 0; }
      time(c, t, 1); return 1;
    },
    what: 'Times while its rung is true. When it has been true for the preset, the done bit (.DN) comes on. Times are in milliseconds, so 1000 is one second.',
    tip: 'Any scan with the rung false sends it back to zero. .EN is on as soon as the rung is true, .TT while it is timing and .DN when it is finished. Mixing those three up is a classic fault.',
    ex: [['Switch:BOOL', 'Delay:TIMER:3000', 'LT_Green:BOOL'], ['XIC(Switch)TON(Delay)', 'XIC(Delay.DN)OTE(LT_Green)'], 'Turn Switch on and wait three seconds.']
  });
  def('TOF', 'Timers and counters', 'out', 'box', 'Off-delay timer', T, {
    prescan: function (c, x) { var t = c.obj(x.a[0]); t.EN = t.TT = t.DN = 0; t.ACC = t.PRE; },
    exec: function (c, x, i) {
      var t = c.obj(x.a[0]); if (i) { t.EN = 1; t.TT = 0; t.DN = 1; t.ACC = 0; return 1; }
      time(c, t, 0); return 0;
    },
    what: 'Keeps its done bit (.DN) on while the rung is true and for the preset time after the rung goes false.',
    tip: 'Use it for a cooling fan that runs on after the motor stops. Do not reset it with RES.',
    ex: [['Switch:BOOL', 'RunOn:TIMER:3000', 'LT_White:BOOL'], ['XIC(Switch)TOF(RunOn)', 'XIC(RunOn.DN)OTE(LT_White)'], 'Turn Switch on, then off. The light hangs on for three seconds.']
  });
  def('RTO', 'Timers and counters', 'out', 'box', 'Retentive timer', T, {
    prescan: function (c, x) { var t = c.obj(x.a[0]); t.EN = t.TT = 0; },
    exec: function (c, x, i) {
      var t = c.obj(x.a[0]); if (!i) { t.EN = t.TT = 0; return 0; }
      time(c, t, 1); return 1;
    },
    what: 'Times while its rung is true and holds its place when the rung goes false. It picks up where it left off.',
    tip: 'Only RES sends it back to zero. Good for run hours and grease intervals.',
    ex: [['Switch:BOOL', 'Clear:BOOL', 'Hours:TIMER:5000', 'LT_Amber:BOOL'], ['XIC(Switch)RTO(Hours)', 'XIC(Hours.DN)OTE(LT_Amber)', 'XIC(Clear)RES(Hours)'], 'Run it in short bursts until it adds up to five seconds.']
  });
  /* Count up and count down. Running off the end of the range sets past and leaves DN where it was. Coming back over it
     clears both flags. */
  function count(t, i, edge, by, past, other) {
    if (i && !t[edge]) {
      var next = t.ACC + by; t.ACC = next | 0;
      if (t.ACC !== next) { if (t[other]) t.OV = t.UN = 0; else t[past] = 1; }
    }
    t[edge] = i ? 1 : 0; if (!t.OV && !t.UN) t.DN = t.ACC >= t.PRE ? 1 : 0;
  }
  def('CTU', 'Timers and counters', 'out', 'box', 'Count up', C, {
    prescan: function (c, x) { c.obj(x.a[0]).CU = 1; },
    exec: function (c, x, i) {
      var t = c.obj(x.a[0]);
      count(t, i, 'CU', 1, 'OV', 'UN'); return i;
    },
    what: 'Adds one each time its rung goes from false to true. The done bit (.DN) is on while the count is at or past the preset.',
    tip: 'It keeps counting past the preset and it never clears itself. Reset it with RES.',
    ex: [['Switch:BOOL', 'Clear:BOOL', 'Parts:COUNTER:3', 'LT_White:BOOL'], ['XIC(Switch)CTU(Parts)', 'XIC(Parts.DN)OTE(LT_White)', 'XIC(Clear)RES(Parts)'], 'Three taps and the light comes on.']
  });
  def('CTD', 'Timers and counters', 'out', 'box', 'Count down', C, {
    prescan: function (c, x) { c.obj(x.a[0]).CD = 1; },
    exec: function (c, x, i) {
      var t = c.obj(x.a[0]);
      count(t, i, 'CD', -1, 'UN', 'OV'); return i;
    },
    what: 'Takes one away each time its rung goes from false to true. Pair it with a count up on the same counter to track what is in and what is out.',
    tip: 'The done bit still means "at or past the preset", not "reached zero".',
    ex: [['In:BOOL', 'Out:BOOL', 'OnBelt:COUNTER:3', 'LT_Red:BOOL'], ['XIC(In)CTU(OnBelt)', 'XIC(Out)CTD(OnBelt)', 'XIC(OnBelt.DN)OTE(LT_Red)'], 'Tap In to add and Out to take away.']
  });
  def('RES', 'Timers and counters', 'out', 'res', 'Reset', [{ n: 'Timer or counter', t: 'res', w: 1 }], {
    exec: function (c, x, i) { if (i) { var t = c.obj(x.a[0]); t.ACC = 0; ['EN', 'TT', 'DN', 'CU', 'CD', 'OV', 'UN'].forEach(function (k) { if (k in t) t[k] = 0; }); } return i; },
    what: 'Sets a timer or counter back to zero and clears its bits.',
    tip: 'Scan order matters. A reset placed above the rung that uses the done bit can wipe it out before anything sees it.',
    ex: [['Switch:BOOL', 'Clear:BOOL', 'Parts:COUNTER:3', 'LT_White:BOOL'], ['XIC(Switch)CTU(Parts)', 'XIC(Parts.DN)OTE(LT_White)', 'XIC(Clear)RES(Parts)'], 'Count up, then tap Clear.']
  });

  /* ---- compare ---- */
  /* A whole number next to one with decimals is turned into one with decimals first. */
  function alike(c, x) { var r = x.a.map(function (s) { return c.ref(s); }), dec = r.some(function (q) { return q.real; }); return r.map(function (q) { return dec ? one(q.get()) : q.get(); }); }
  function cmp(op, name, sign, fn, what) {
    def(op, 'Compare', 'in', 'box', name, [N('Source A'), N('Source B')], {
      sign: sign, exec: function (c, x, i) { var v; if (!i) return 0; v = alike(c, x); return fn(v[0], v[1]); }, what: what,
      tip: op === 'EQU' || op === 'NEQ' ? 'Be careful with decimals and with anything that moves. A position or count can step right past the exact number.' : 'Ask yourself what should happen when the two are exactly the same. That is the difference between ' + (op === 'GRT' || op === 'GEQ' ? 'GRT and GEQ' : 'LES and LEQ') + '.',
      ex: [['Switch:BOOL', 'Clear:BOOL', 'Parts:COUNTER:9', 'LT_Blue:BOOL'], ['XIC(Switch)CTU(Parts)', op + '(Parts.ACC,3)OTE(LT_Blue)', 'XIC(Clear)RES(Parts)'], 'Tap Switch to count and watch the light as the count passes 3.']
    });
  }
  cmp('EQU', 'Equal', '=', function (a, b) { return a === b; }, 'True when A and B are the same.');
  cmp('NEQ', 'Not equal', '≠', function (a, b) { return a !== b; }, 'True when A and B are different.');
  cmp('GRT', 'Greater than', '>', function (a, b) { return a > b; }, 'True when A is bigger than B.');
  cmp('GEQ', 'Greater or equal', '≥', function (a, b) { return a >= b; }, 'True when A is B or bigger.');
  cmp('LES', 'Less than', '<', function (a, b) { return a < b; }, 'True when A is smaller than B.');
  cmp('LEQ', 'Less or equal', '≤', function (a, b) { return a <= b; }, 'True when A is B or smaller.');
  def('LIM', 'Compare', 'in', 'box', 'Limit test', [N('Low limit'), N('Test'), N('High limit')], {
    exec: function (c, x, i) { if (!i) return 0; var v = alike(c, x), l = v[0], t = v[1], h = v[2]; if (l !== l || t !== t || h !== h) return 0; return l <= h ? t >= l && t <= h : t >= l || t <= h; },
    what: 'True when the test value is between the low and high limits, counting the limits themselves.',
    tip: 'If the low limit is bigger than the high limit it flips and checks for outside the band. Swapped limits do not give an error, just wrong answers.',
    ex: [['Switch:BOOL', 'Clear:BOOL', 'Parts:COUNTER:9', 'LT_Green:BOOL'], ['XIC(Switch)CTU(Parts)', 'LIM(2,Parts.ACC,4)OTE(LT_Green)', 'XIC(Clear)RES(Parts)'], 'The light is on from 2 through 4.']
  });

  /* ---- move and math ---- */
  def('MOV', 'Move and math', 'out', 'box', 'Move a value', [N('Source'), N('Destination', 1)], {
    exec: function (c, x, i) { if (i) c.put(x.a[1], c.val(x.a[0])); return i; },
    what: 'Copies the source into the destination every scan the rung is true.',
    tip: 'Moving a number with decimals into a whole-number tag rounds it. An exact half goes to the even number.',
    ex: [['Switch:BOOL', 'Preset:DINT:1500', 'Delay:TIMER:4000', 'LT_Green:BOOL'], ['XIC(Switch)MOV(Preset,Delay.PRE)', 'XIC(Switch)TON(Delay)', 'XIC(Delay.DN)OTE(LT_Green)'], 'The move changes the timer from four seconds to one and a half.']
  });
  function math(op, name, sign, fn, what, tip) {
    def(op, 'Move and math', 'out', 'box', name, [N('Source A'), N('Source B'), N('Destination', 1)], {
      sign: sign,
      exec: function (c, x, i) {
        if (!i) return i;
        var a = c.ref(x.a[0]), b = c.ref(x.a[1]), d = c.ref(x.a[2]), int = !a.real && !b.real && !d.real, v = int ? fn(a.get(), b.get(), 1) : fn(one(a.get()), one(b.get()), 0);
        d.set(int ? v | 0 : one(v)); return i;
      }, what: what, tip: tip,
      ex: [['Switch:BOOL', 'Mem:BOOL', 'Total:DINT:' + (op === 'ADD' || op === 'MUL' ? 1 : 64)], 'XIC(Switch)ONS(Mem)' + op + '(Total,2,Total)', 'Each tap does the math once.']
    });
  }
  math('ADD', 'Add', '+', function (a, b) { return a + b; }, 'Puts A plus B in the destination.', 'It runs every scan the rung is true. Put a one shot in front if you want it once.');
  math('SUB', 'Subtract', '−', function (a, b) { return a - b; }, 'Puts A minus B in the destination.', 'It runs every scan the rung is true. Put a one shot in front if you want it once.');
  math('MUL', 'Multiply', '×', function (a, b, int) { return int ? Math.imul(a, b) : a * b; }, 'Puts A times B in the destination.', 'Whole numbers past about two billion wrap around to negative.');
  math('DIV', 'Divide', '÷', function (a, b, int) { return !int ? a / b : b === 0 ? a : Math.trunc(a / b); }, 'Puts A divided by B in the destination.', 'With whole numbers the remainder is dropped, so 7 divided by 2 is 3. Dividing whole numbers by zero leaves you with A, and with decimals it goes to infinity, so check the bottom number first.');
  def('CLR', 'Move and math', 'out', 'box', 'Clear', [N('Destination', 1)], {
    exec: function (c, x, i) { if (i) c.put(x.a[0], 0); return i; },
    what: 'Sets a number to zero.', tip: 'For a timer or counter use RES, which clears its bits too.',
    ex: [['Switch:BOOL', 'Clear:BOOL', 'Mem:BOOL', 'Total:DINT:5'], ['XIC(Switch)ONS(Mem)ADD(Total,1,Total)', 'XIC(Clear)CLR(Total)'], 'Add a few, then clear it.']
  });

  /* ---- motion ---- */
  function edge(c, x, i, start) {
    var m = c.obj(x.a[1]), ax = c.io && c.io.axis;
    if (i && !x._s) {
      x._s = 1; m.EN = 1; m.DN = m.ER = m.PC = m.IP = 0; x._c = null;
      var cmd = ax ? start(ax, m) : null;
      if (!cmd) m.ER = 1; else x._c = cmd;
    }
    var k = x._c;
    if (k) {
      if (k.state === 'error') { m.ER = 1; m.IP = 0; x._c = null; }
      else if (k.state === 'stopped') { m.IP = 0; x._c = null; }
      else { if (!k.slow) m.DN = 1; m.IP = k.moves && k.state === 'run' ? 1 : 0; if (k.state === 'done') { m.DN = 1; if (k.moves) m.PC = 1; x._c = null; } }
    }
    if (!i) { x._s = 0; if (m.DN || m.ER) m.EN = 0; }
    return i;
  }
  function pre(c, x) { var m = c.obj(x.a[1]); m.EN = m.DN = m.ER = 0; if (/^MA[HJMS]$/.test(x.op)) m.IP = 0; x._s = 0; x._c = null; }
  function motion(op, name, args, start, o) { def(op, 'Motion', 'out', 'box', name, [AX, MC].concat(args), Object.assign({ prescan: pre, exec: function (c, x, i) { return edge(c, x, i, function (ax, m) { return start(ax, c, x, m); }); } }, o)); }
  var HOME = 'XIC(Slide.On)ONS(Mem)MAH(Slide,Home)', ON = 'XIC(Enable)MSO(Slide,ServoOn)', OFF = 'XIO(Enable)MSF(Slide,ServoOff)';
  var MT = ['Enable:BOOL', 'Go:BOOL', 'Back:BOOL', 'Mem:BOOL', 'Slide:AXIS', 'ServoOn:MOTION', 'ServoOff:MOTION', 'Home:MOTION', 'Out:MOTION', 'In:MOTION'];
  motion('MSO', 'Servo on', [], function (ax) { return ax.enable(true); }, {
    what: 'Powers up the servo drive so the slide holds its position and can be moved.',
    tip: 'Motion instructions act once, when the rung goes from false to true. Watch the axis .On bit to know the drive really came up.',
    ex: [MT, [ON, OFF], 'Tap Enable. The slide holds position while the servo is on.'] });
  motion('MSF', 'Servo off', [], function (ax) { return ax.enable(false); }, {
    what: 'Turns the servo drive off. The slide coasts and nothing holds it.',
    tip: 'Any move in progress is dropped.', ex: [MT, [ON, OFF], 'Turn Enable on, then off.'] });
  motion('MAH', 'Home the axis', [], function (ax) { return ax.home(); }, {
    what: 'Runs the slide back to its home switch and calls that spot zero.',
    tip: 'Until it is homed the position number means nothing, and a move can run the slide into its end stop. The control tag .PC bit and the axis .Homed bit come on when it is finished.',
    ex: [MT, [ON, HOME, OFF], 'Tap Enable. The servo comes on, then the slide goes home.'] });
  motion('MAM', 'Move the axis', [N('Position'), N('Speed')], function (ax, c, x) { return ax.move(c.val(x.a[2]), c.val(x.a[3])); }, {
    what: 'Sends the slide to a position in millimeters at a speed in millimeters per second. .IP is on while it moves and .PC comes on when it arrives.',
    tip: '.DN only means the move was started. Use .PC to know it got there. The move fires once per false to true, so a rung that stays true will not send it again.',
    ex: [MT, [ON, HOME, 'XIC(Slide.Homed)XIC(Go)MAM(Slide,Out,400,200)', 'XIC(Slide.Homed)XIC(Back)MAM(Slide,In,0,200)', OFF], 'Tap Enable and let it home, then tap Go or Back.'] });
  motion('MAJ', 'Jog the axis', [N('Direction 0 or 1'), N('Speed')], function (ax, c, x) { return ax.jog(c.val(x.a[2]) ? -1 : 1, c.val(x.a[3])); }, {
    what: 'Runs the slide in one direction until something stops it. Direction 0 is away from home and 1 is toward home.',
    tip: 'It does not stop when the rung goes false. Pair it with a stop.',
    ex: [MT.concat(['Halt:MOTION']), [ON, HOME, 'XIC(Go)MAJ(Slide,Out,0,120)', 'XIO(Go)MAS(Slide,Halt)', OFF], 'With Enable on and the slide homed, turn Go on to jog and off to stop.'] });
  motion('MAS', 'Stop the axis', [], function (ax) { return ax.stop(); }, {
    what: 'Brings any move or jog to a stop and keeps the servo on.',
    tip: '.DN means the stop was started. .PC comes on when the slide has really stopped. This is a programmed stop, not a safety stop. An E-stop takes the power away.',
    ex: [MT.concat(['Halt:MOTION']), [ON, HOME, 'XIC(Go)MAJ(Slide,Out,0,120)', 'XIO(Go)MAS(Slide,Halt)', OFF], 'Turn Go on to jog and off to stop.'] });
  motion('MAFR', 'Reset the axis fault', [], function (ax) { return ax.reset(); }, {
    what: 'Clears a faulted axis so the servo can be turned back on.',
    tip: 'It clears the fault, not the cause. If the slide is still against its end stop, home it before you move it.',
    ex: [MT.concat(['Clear:MOTION']), [ON, 'XIC(Go)MAM(Slide,Out,450,300)', 'XIC(Back)MAFR(Slide,Clear)', OFF], 'Turn on Enable and Go without homing. It hits the end stop. Turn Enable off, then tap Back to reset it.'] });

  /* ---- odds and ends ---- */
  def('AFI', 'Other', 'in', 'afi', 'Always false', [], {
    exec: function () { return 0; },
    what: 'Never lets the rung through. Handy for switching a rung off while you test.',
    tip: 'Easy to forget. A rung that should work and never does may have one of these sitting on it.',
    ex: [['Switch:BOOL', 'LT_Red:BOOL'], 'XIC(Switch)AFI()OTE(LT_Red)', 'Tap Switch. Nothing happens, on purpose.'] });
  def('NOP', 'Other', 'out', 'nop', 'Do nothing', [], {
    exec: function (c, x, i) { return i; },
    what: 'Does nothing. It holds a place for a rung you have not written yet.',
    tip: 'A rung with only this on it is a good spot for a comment.',
    ex: [['Switch:BOOL'], 'XIC(Switch)NOP()', 'The rung goes true and nothing happens.'] });

  /* Other words people look these up by. Signs are listed on their own. */
  var ALSO = {
    XIC: 'normally open no contact n.o. input switch button sensor start stop seal in', XIO: 'normally closed nc contact n.c. not input switch button sensor', OTE: 'coil relay light motor start stop seal in output', OTL: 'latching set hold remember keep', OTU: 'unlatching reset clear drop',
    ONS: 'oneshot pulse edge trigger single scan', OSR: 'oneshot pulse edge trigger single scan', OSF: 'oneshot pulse edge trigger single scan',
    TON: 'timer on delay on tmr wait flash flasher blink stopwatch', TOF: 'timer off delay off tmr', RTO: 'retentive timer tmr hours run time total stopwatch', CTU: 'counter up count parts', CTD: 'counter down count', RES: 'reset timer counter zero',
    EQU: '= == equals same as compare', NEQ: '<> != ≠ not equal different compare', GRT: '> greater more bigger than above compare', GEQ: '>= ≥ greater than or equal more bigger at least above compare', LES: '< less smaller than below under compare', LEQ: '<= ≤ less than or equal smaller at most below under compare', LIM: 'limit between range window compare inside',
    MOV: 'move copy store set value load write', ADD: '+ plus sum math', SUB: '- − minus subtract take away math', MUL: '* × x times multiply math', DIV: '/ ÷ divide divided math', CLR: 'clear zero reset',
    MSO: 'servo motor enable', MSF: 'servo motor disable', MAH: 'servo homing home zero', MAJ: 'servo jogging jog', MAM: 'servo motor position', MAS: 'servo stop motion halt', MAFR: 'servo fault reset clear'
  };
  function flat(s) { return ' ' + String(s).toLowerCase().replace(/[-_/.,;:"'()\u2010-\u2015]+/g, ' ').replace(/\s+/g, ' ').trim() + ' '; }
  /* A word also finds its plural and the other way around. */
  function root1(w) { return w.length > 3 && /[^s]s$/.test(w) ? w.slice(0, -1) : w; }
  /* True when every word that was typed starts a word in the text. */
  function hasAll(text, q) { var t = flat(text); return flat(q).trim().split(' ').filter(function (w) { return !/^(a|an|the|of)$/.test(w); }).every(function (w) { return t.indexOf(' ' + w) >= 0 || t.indexOf(' ' + root1(w) + ' ') >= 0; }); }
  /* One letter wrong, missing, extra or swapped with the next. */
  function near(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false; var i = 0; while (i < a.length && a[i] === b[i]) i++;
    return a.slice(i + 1) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i) || a.slice(i) === b.slice(i + 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
  }
  /* The instructions that match what somebody typed: a sign, then names and everyday words, then the full text, then a near miss. */
  RO.findIns = function (q) {
    q = String(q).trim().toLowerCase(); var all = Object.keys(I); if (!q) return all; function pick(fn) { return all.filter(function (k) { return fn(k, k + ' ' + I[k].name + ' ' + (/^Timers/.test(I[k].cat) ? '' : I[k].cat) + ' ' + (ALSO[k] || ''), I[k].what + ' ' + I[k].plain); }); }
    if (!/[a-z0-9]/.test(q)) return pick(function (k) { return (' ' + (ALSO[k] || '') + ' ').indexOf(' ' + q.replace(/\s+/g, '') + ' ') >= 0; });
    if (!flat(q).trim()) return []; var L = all.filter(function (k) { return k.toLowerCase() === q; }); if (L.length) return L;
    L = pick(function (k, a) { return hasAll(a, q); }); if (!L.length) L = pick(function (k, a, b) { return hasAll(a + ' ' + b, q); });
    if (!L.length && /\s/.test(q)) { var w = flat(q).trim().split(' '); if (w.every(function (x) { return I[x.toUpperCase()]; })) L = w.map(function (x) { return x.toUpperCase(); }).filter(function (x, i, A) { return A.indexOf(x) === i; }); }
    if (!L.length) L = pick(function (k, a) { var t = flat(a).trim().split(' '); return flat(q).trim().split(' ').every(function (x) { return x.length < 4 ? (' ' + t.join(' ')).indexOf(' ' + x) >= 0 : t.some(function (y) { return y.length > 3 && near(root1(x), root1(y)); }); }); });
    return L;
  };
  RO.isBranchWord = function (q) { return !!flat(q).trim() && hasAll('branch two ways through or parallel side by side seal in around either ' + RO.BRANCH_PLAIN, q); };
  /* A tag by its name or what it is for, in any order: "start button" and "pb start" both find PB_Start. */
  RO.tagHit = function (text, q) { var t = flat(text), raw = String(text).toLowerCase(), s = String(q).trim().toLowerCase(); return !s || raw.indexOf(s) >= 0 || flat(q).trim().split(' ').every(function (w) { return t.indexOf(root1(w)) >= 0; }); };
  RO.CATS = ['Bits', 'Timers and counters', 'Compare', 'Move and math', 'Motion', 'Other'];
  /* One plain line each, for someone who has never seen a ladder. "On" for a rung means power can get to that point. */
  var PLAIN = {
    XIC: 'Lets power through while a button, sensor or bit is on.',
    XIO: 'The opposite. Lets power through while a button, sensor or bit is off.',
    OTE: 'Turns on a light, motor or bit while power reaches it. Lose the power and it goes off.',
    OTL: 'Turns something on and leaves it on, even after the power to it goes away.',
    OTU: 'Turns off something that a latch left on.',
    ONS: 'Lets power through for one quick blip, so holding a button only counts once.',
    OSR: 'Gives one quick blip on a bit when something turns on.',
    OSF: 'Gives one quick blip on a bit when something turns off.',
    TON: 'Waits before turning on. Example: hold the button for 3 seconds, then start.',
    TOF: 'Waits before turning off. Example: the fan runs 10 more seconds after the motor stops.',
    RTO: 'A stopwatch that pauses instead of starting over. Good for adding up run time.',
    CTU: 'Adds one each time something happens, like each part that goes by.',
    CTD: 'Takes one away each time something happens, like each part taken out.',
    RES: 'Puts a timer or counter back to zero.',
    EQU: 'Lets power through when two numbers are the same.',
    NEQ: 'Lets power through when two numbers are different.',
    GRT: 'Lets power through when the first number is bigger than the second.',
    GEQ: 'Lets power through when the first number is the same as the second or bigger.',
    LES: 'Lets power through when the first number is smaller than the second.',
    LEQ: 'Lets power through when the first number is the same as the second or smaller.',
    LIM: 'Lets power through when a number is inside a range, like 100 to 200.',
    MOV: 'Copies a number from one place to another.',
    ADD: 'Adds two numbers and saves the answer.',
    SUB: 'Takes the second number away from the first and saves the answer.',
    MUL: 'Multiplies two numbers and saves the answer.',
    DIV: 'Divides the first number by the second and saves the answer.',
    CLR: 'Sets a number back to zero.',
    MSO: 'Turns on the motor that moves the slide. Do this before any move.',
    MSF: 'Turns off the motor that moves the slide.',
    MAH: 'Sends the slide to its starting point, so it knows where zero is. Do this before you send it to a position.',
    MAM: 'Sends the slide to a spot you pick, at a speed you pick.',
    MAJ: 'Keeps the slide moving one way until something stops it.',
    MAS: 'Stops the slide, whatever move it is making.',
    MAFR: 'Clears a slide fault, so you can turn its motor back on.',
    AFI: 'Always blocks the power. Use it to switch a rung off while you test.',
    NOP: 'Does nothing at all. It only holds a spot.'
  };
  Object.keys(PLAIN).forEach(function (k) { I[k].plain = PLAIN[k]; });
  RO.BRANCH_PLAIN = 'Gives the power a second path. If either path is on, it gets through.';

  /* What each tag type is, for the tag list and the library. */
  RO.TYPE_HELP = {
    BOOL: ['On or off', 'One bit. 0 or 1.'],
    DINT: ['Whole number', 'About minus two billion to two billion. You can use its bits too: Name.0 to Name.31.'],
    REAL: ['Number with decimals', 'For positions, weights and anything that is not whole.'],
    TIMER: ['Timer', 'Holds .PRE and .ACC in milliseconds and the bits .EN, .TT and .DN.'],
    COUNTER: ['Counter', 'Holds .PRE and .ACC and the bits .CU, .CD, .DN, .OV and .UN.'],
    MOTION: ['Motion control', 'One per motion instruction. Bits: .EN, .DN, .ER, .IP and .PC.'],
    AXIS: ['Servo axis', 'The slide. .Position and the bits .On, .Homed, .Moving and .Faulted. Read only.']
  };
  if (typeof module !== 'undefined') module.exports = RO;
})(typeof window !== 'undefined' ? window : globalThis);
