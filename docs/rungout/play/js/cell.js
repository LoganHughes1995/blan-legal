/* RungOut: the whole cell. Its program, its wiring, its checkout and its fault list. Copyright (c) 2026 BLAN Services, LLC. All rights reserved.
   The mystery fault and "break it for a buddy" both use this. The app has more faults than this. */
(function (root) {
  'use strict';
  var RO = root.RO = root.RO || {};
  var CELL = RO.CELL = {};

  /* ---------- program ---------- */
  CELL.tags = ['Safe:BOOL::Nothing is stopping the machine', 'Run:BOOL::The cell is running', 'T_Warn:TIMER:2000:Horn sounds this long before anything moves', 'T_Eye:TIMER:100:Part settles before the push',
    'Push_Cyc:BOOL::A push is in progress', 'Ext_Seen:BOOL::The pusher has been all the way out', 'C_Parts:COUNTER:3:Parts in the bin', 'T_Flash:TIMER:400:Flasher, off time', 'T_Flash2:TIMER:400:Flasher, on time',
    'Ax_On:MOTION::Servo on', 'Ax_Off:MOTION::Servo off', 'Ax_Home:MOTION::Home the slide', 'Ax_Out:MOTION::Move out', 'Ax_In:MOTION::Move back'];
  CELL.rungs = [
    ['Nothing is stopping the machine: E-stop out and both overloads healthy.', 'XIC(EStop_OK)XIC(M1_OL_OK)XIC(M2_OL_OK)OTE(Safe)'],
    ['Start and stop. Run holds itself in until Stop is pushed or Safe drops out.', 'XIC(Safe)XIC(PB_Stop)[XIC(PB_Start),XIC(Run)]OTE(Run)'],
    ['Two second warning before anything moves.', 'XIC(Run)TON(T_Warn)'],
    ['Horn sounds during the warning.', 'XIC(Run)XIO(T_Warn.DN)OTE(Horn)'],
    ['Conveyor runs except while a part is being pushed.', 'XIC(T_Warn.DN)XIO(Push_Cyc)OTE(M1_Run)'],
    ['In Auto, a part at the eye starts the settle timer.', 'XIC(T_Warn.DN)XIC(SS_Auto)XIC(PE_Part)TON(T_Eye)'],
    ['Start a push.', 'XIC(T_Eye.DN)XIO(Ext_Seen)OTL(Push_Cyc)'],
    ['Pusher goes out until it reaches the end.', 'XIC(Push_Cyc)XIO(Ext_Seen)XIC(Run)OTE(SOL_Push)'],
    ['Remember that it got all the way out.', 'XIC(Push_Cyc)XIC(LS_Ext)OTL(Ext_Seen)'],
    ['Back home again, or the cell was stopped: forget the push.', '[XIC(Ext_Seen)XIC(LS_Ret),XIO(Run)][OTU(Push_Cyc),OTU(Ext_Seen)]'],
    ['Count each push.', 'XIC(LS_Ext)CTU(C_Parts)'],
    ['White light when the bin is full.', 'XIC(C_Parts.DN)OTE(LT_White)'],
    ['Blue button clears the count.', 'XIC(PB_Blue)RES(C_Parts)'],
    ['Turntable runs forward with the cell.', 'XIC(T_Warn.DN)XIO(M2_Rev)OTE(M2_Fwd)'],
    ['In Hand with the cell stopped, the yellow button runs the turntable backward.', 'XIC(PB_Yellow)XIO(SS_Auto)XIO(Run)XIC(Safe)XIO(M2_Fwd)OTE(M2_Rev)'],
    ['Servo on with the cell.', 'XIC(T_Warn.DN)MSO(Slide,Ax_On)'],
    ['Servo off when the cell stops.', 'XIO(Run)MSF(Slide,Ax_Off)'],
    ['Home the slide each time the servo comes on.', 'XIC(Slide.On)MAH(Slide,Ax_Home)'],
    ['Slide at home: send it out.', 'XIC(Slide.On)XIC(Slide.Homed)LEQ(Slide.Position,1)MAM(Slide,Ax_Out,400,250)'],
    ['Slide out: bring it back.', 'XIC(Slide.On)XIC(Slide.Homed)GEQ(Slide.Position,399)MAM(Slide,Ax_In,0,250)'],
    ['Flasher.', 'XIO(T_Flash2.DN)TON(T_Flash)'],
    ['Flasher, second half.', 'XIC(T_Flash.DN)TON(T_Flash2)'],
    ['Green lights when running.', 'XIC(Run)[OTE(LT_Green),OTE(ST_Green)]'],
    ['Red lights when stopped.', 'XIO(Run)[OTE(LT_Red),OTE(ST_Red)]'],
    ['Amber flashes when something has tripped or the E-stop is in.', 'XIO(Safe)XIC(T_Flash.DN)[OTE(LT_Amber),OTE(ST_Amber)]'],
    ['Blue light in Auto.', 'XIC(SS_Auto)OTE(LT_Blue)']
  ];
  CELL.program = function () { return RO.program(RO.ioTags().concat(CELL.tags), CELL.rungs); };
  CELL.should = ['Tap Start: the horn sounds for two seconds, then the conveyor, the turntable and the slide run.', 'In Auto, each part that reaches the photo eye is pushed off into the bin. The conveyor waits while it does.',
    'The white light comes on at three parts. The blue button clears the count.', 'Green lights when running, red when stopped, blue light in Auto, amber flashing when the E-stop is in or an overload is tripped.',
    'With the cell stopped and the switch in Hand, the yellow button runs the turntable backward.', 'Stop, the E-stop or a tripped overload stops everything, and nothing starts again until Start is tapped.'];

  /* ---------- checkout: run the cell like an operator and say the first thing that is wrong ---------- */
  CELL.check = function (r) {
    var m = r.m, c = r.c, d;
    function lit(k) { return m.on[k]; }
    function tap(k, ms) { m.press[k] = 1; r.run(ms || 150); m.press[k] = 0; r.run(60); }
    function sees(fn, ms) { for (var i = 0; i < ms; i += 10) { r.tick(); if (fn()) return true; } return false; }
    r.restart(); r.run(300); if (c.mode === 'faulted') return 'The controller faults.';
    if (m.m1.v > 5) return 'The conveyor runs before anyone pushes Start.';
    if (lit('SOL_Push') || m.cyl > 0.1) return 'The pusher is out before anyone pushes Start.';
    if (!lit('LT_Red')) return 'The red light is not on with the cell stopped.';
    if (!lit('ST_Red')) return 'The red section of the stack light is not on with the cell stopped.';
    if (!lit('LT_Blue')) return 'The blue light is not on in Auto.';
    if (sees(function () { return lit('LT_Amber') || lit('ST_Amber'); }, 1200)) return 'The amber light flashes with nothing tripped.';
    m.auto = 0; r.run(100); if (lit('LT_Blue')) return 'The blue light stays on in Hand.';
    m.press.PB_Yellow = 1; r.run(1200); if (m.m2.v > -100) return 'In Hand, the yellow button does not run the turntable backward.'; m.press.PB_Yellow = 0; r.run(600); if (Math.abs(m.m2.v) > 5) return 'The turntable keeps going after the yellow button is let go.';
    m.auto = 1; r.run(100); if (m.m2.v || m.m1.v) return 'Something runs before anyone pushes Start.';
    tap('PB_Start'); if (!lit('LT_Green') && !lit('Horn') && !m.m1.in) { r.run(2600); return m.m1.v > 5 ? 'The green light does not come on.' : 'Nothing happens when Start is pushed.'; }
    if (!lit('Horn')) return 'The horn does not sound before it starts.';
    if (m.m1.v > 5) return 'The conveyor starts without waiting for the horn.';
    r.run(1500); if (m.m1.v > 5) return 'The conveyor starts before the two second warning is up.';
    if (!lit('LT_Green')) return 'The green light does not come on.'; if (!lit('ST_Green')) return 'The green section of the stack light does not come on.'; if (lit('LT_Red') || lit('ST_Red')) return 'The red light stays on while the cell runs.';
    r.run(700); if (lit('Horn')) return 'The horn never stops.';
    r.run(500); if (m.m1.v < 50) return 'The conveyor does not run.';
    if (m.m2.v < 100) return 'The turntable does not run with the cell.';
    if (!sees(function () { return m.axis.on; }, 1500)) return 'The servo does not come on.';
    if (!sees(function () { return m.axis.homed; }, 4000)) return 'The slide does not home.';
    if (!sees(function () { return m.axis.pos() > 390; }, 5000)) return 'The slide does not go out.';
    if (!sees(function () { return m.axis.pos() < 10; }, 4000)) return 'The slide goes out and does not come back.';
    if (m.bin === 0 && !sees(function () { return m.bin > 0; }, 9000)) return m.m1.v < 5 ? (m.cyl > 0.9 ? 'The pusher goes out and stays out, and the conveyor waits forever.' : 'The conveyor stops at the photo eye and nothing gets pushed.') : 'Parts go right past the photo eye.';
    if (!sees(function () { return m.cyl < 0.05 && m.m1.v > 90; }, 3000)) return m.cyl > 0.9 ? 'The pusher goes out and stays out.' : 'The conveyor does not start back up after a push.';
    d = m.missed; var early = 0; if (!sees(function () { if (m.cyl > 0.3 && lit('M1_Run')) early = 1; return m.bin >= 3; }, 16000)) return m.missed > d ? 'Some parts go right past the photo eye.' : 'It does not keep pushing parts.';
    if (early) return 'The conveyor starts back up while the pusher is still out.';
    r.run(300); if (!lit('LT_White')) return 'The white light does not come on at three parts.';
    tap('PB_Blue'); if (lit('LT_White')) return 'The blue button does not clear the count.';
    d = m.bin; if (!sees(function () { return m.bin >= d + 1; }, 6000)) return 'It stops pushing parts after the count is cleared.'; r.run(300); if (lit('LT_White')) return 'The white light comes on too soon after the count is cleared.';
    if (!sees(function () { return m.bin >= d + 3; }, 12000)) return 'It stops pushing parts after the count is cleared.'; r.run(400); if (!lit('LT_White')) return 'The white light is late. More than three parts are in the bin.';
    /* Hand: parts ride on by */
    m.auto = 0; r.run(1500); d = m.bin; var gone = m.missed; r.run(5000); if (m.bin > d) return 'It keeps pushing parts in Hand.'; if (m.missed === gone) return 'In Hand the conveyor stops at the photo eye. Parts should ride on by.'; m.auto = 1;
    m.press.PB_Stop = 1; r.run(1200); if (m.m1.v > 5 || m.m2.v > 5 || Math.abs(m.axis.v) > 5) return 'Stop does not stop everything.'; m.press.PB_Stop = 0; r.run(2600); if (m.m1.v > 5 || lit('LT_Green')) return 'It starts again by itself when Stop is let go.';
    tap('PB_Start'); r.run(3000); if (m.m1.v < 5 && !m.cyl && !c.val('Push_Cyc')) return 'It does not start a second time.';
    m.estop = 1; r.run(500); if (m.m1.v > 5) return 'The E-stop does not stop the conveyor.'; if (!sees(function () { return lit('LT_Amber'); }, 1200)) return 'The amber light does not flash with the E-stop in.'; if (!sees(function () { return lit('ST_Amber'); }, 1200)) return 'The amber section of the stack light does not flash with the E-stop in.';
    if (!sees(function () { return !lit('LT_Amber'); }, 1200)) return 'The amber light stays on solid. It should flash.';
    var held = 0; if (!sees(function () { held = lit('LT_Amber') ? held + 10 : 0; return held > 200; }, 2000)) return 'The amber light barely flickers. It should flash.';
    m.estop = 0; r.run(2800); if (m.m1.v > 5 || lit('LT_Green')) return 'It starts again by itself when the E-stop is pulled out.';
    /* Hit the E-stop halfway through a push. Nothing may finish the job by itself. */
    tap('PB_Start'); if (!sees(function () { return m.cyl > 0.3; }, 12000)) return 'It stops pushing parts after an E-stop.'; m.estop = 1; r.run(1200); if (m.cyl > 0.05) return 'The pusher stays out with the E-stop in.';
    m.estop = 0; if (sees(function () { return m.cyl > 0.05 || m.m1.v > 5 || Math.abs(m.axis.v) > 5; }, 2500)) return 'Something moves by itself when the E-stop is pulled out.';
    tap('PB_Start'); if (!sees(function () { return m.axis.on && m.axis.pos() > 390; }, 14000)) return 'The slide does not go again after an E-stop.';
    if (m.m1.ol || m.m2.ol) return 'An overload tripped.';
    /* Trip each overload while the cell runs. One that was taken out of the program to get going again has to be caught here. */
    var two = [['m1', 'conveyor'], ['m2', 'turntable']], k, w; function still() { return Math.abs(m.m1.v) < 5 && Math.abs(m.m2.v) < 5 && Math.abs(m.axis.v) < 5; }
    for (k = 0; k < 2; k++) {
      w = 'With the ' + two[k][1] + ' overload tripped, '; r.restart(); r.run(300); tap('PB_Start'); if (!sees(function () { return m.m1.v > 50 && m.m2.v > 100 && Math.abs(m.axis.v) > 50; }, 8000)) return 'It does not start again after a stop.';
      m[two[k][0]].ol = 1; r.run(1500); if (!still() || lit('LT_Green')) return w + 'the rest of the cell keeps running.';
      if (!sees(function () { return lit('LT_Amber'); }, 1200)) return w + 'the amber light does not flash.';
      tap('PB_Start'); r.run(2600); if (!still() || lit('LT_Green')) return w + 'Start still runs the cell.';
      m[two[k][0]].ol = 0; r.run(2800); if (!still() || lit('LT_Green')) return 'It starts again by itself when the overload is reset.';
    }
    return null;
  };

  /* ---------- logic faults: which rungs or tags change ---------- */
  function L(id, rungs, found, tags) { return { id: id, rungs: rungs || {}, tags: tags || {}, found: found }; }
  CELL.LOGIC = [

  ];
  CELL.breakLogic = function (f) {
    var p = CELL.program(), k;
    for (k in f.rungs) if (k === '+') p.rungs.push({ c: f.rungs[k][0], e: RO.parseRung(f.rungs[k][1]) }); else p.rungs[k].e = RO.parseRung(f.rungs[k]);
    p.tags.forEach(function (t) { if (t.n in f.tags) t.v = f.tags[t.n]; }); return p;
  };

  /* ---------- wiring ---------- */
  function sw(id, no, by, sym, name) { return { id: id, k: 'sw', no: no, by: by, sym: sym, name: name, short: id }; }
  function load(id, sym, r, name, o) { return Object.assign({ id: id, k: 'load', sym: sym, r: r, v: 24, name: name, short: id }, o); }
  function pin(tag) { return { id: 'I_' + tag, k: 'pin', sym: 'pin', r: 3300, v: 24, tag: tag, name: 'Input point for ' + tag, short: 'IN' + RO.IO.inputs.indexOf(tag) }; }
  function pout(tag) { return { id: 'O_' + tag, k: 'pout', sym: 'pout', by: tag, tag: tag, name: 'Output point for ' + tag, short: 'OUT' + RO.IO.outputs.indexOf(tag) }; }
  function eye(id, by, name) { return { id: id, k: 's3', sym: 's3', by: by, name: name, short: id }; }
  function inRow(note, dev, tag, page) { return { from: 'P1', to: '0V', page: page, tag: tag, note: note, e: [dev, pin(tag)] }; }
  function outRow(note, tag, ld, page, bus) { return { from: bus || 'P2', to: '0V', page: page, tag: tag, note: note, e: [pout(tag), ld] }; }
  function lamp(id, name, color) { return load(id, 'lamp', 240, name, { color: color }); }
  CELL.CIRCUIT = {
    id: 'cell', title: 'Trainer cell', sys: '24V DC controls, 120V AC motors', vmax: 120,
    sources: [{ id: 'PS1', v: 24, p: '+24V', n: '0V', name: '24 volt supply' }, { id: 'L1', v: 120, p: 'L1', n: 'N', name: '120 volt feed' }],
    act: {}, pages: ['Power', 'Buttons', 'Sensors', 'Lights', 'Outputs', 'Motors'],
    rows: [
      { from: '+24V', to: 'P1', page: 'Power', note: 'Feed for the inputs', e: [{ id: 'FU1', k: 'fuse', sym: 'fuse', amps: 2, name: 'Fuse FU1, inputs, 2 amp', short: 'FU1' }] },
      { from: '+24V', to: 'P2', page: 'Power', note: 'Feed for the lights', e: [{ id: 'FU2', k: 'fuse', sym: 'fuse', amps: 5, name: 'Fuse FU2, outputs, 5 amp', short: 'FU2' }] },
      { from: 'P2', to: 'P3', page: 'Power', note: 'Feed for things that move, through the E-stop', e: [sw('ES1A', 0, 'ES', 'estop', 'E-stop contact ES1A')] },
      inRow('Start button', sw('PB1', 1, 'PB_Start', 'pb', 'Start button PB1'), 'PB_Start', 'Buttons'),
      inRow('Stop button', sw('PB2', 0, 'PB_Stop', 'pb', 'Stop button PB2'), 'PB_Stop', 'Buttons'),
      inRow('E-stop string', sw('ES1B', 0, 'ES', 'estop', 'E-stop contact ES1B'), 'EStop_OK', 'Buttons'),
      inRow('Hand and Auto', sw('SS1', 1, 'SS_Auto', 'sel', 'Selector switch SS1'), 'SS_Auto', 'Buttons'),
      inRow('Blue button', sw('PB3', 1, 'PB_Blue', 'pb', 'Blue button PB3'), 'PB_Blue', 'Buttons'),
      inRow('Yellow button', sw('PB4', 1, 'PB_Yellow', 'pb', 'Yellow button PB4'), 'PB_Yellow', 'Buttons'),
      inRow('Photo eye', eye('PE1', 'PE_Part', 'Photo eye PE1'), 'PE_Part', 'Sensors'),
      inRow('Pusher back', sw('LS1', 1, 'LS_Ret', 'ls', 'Limit switch LS1'), 'LS_Ret', 'Sensors'),
      inRow('Pusher out', sw('LS2', 1, 'LS_Ext', 'ls', 'Limit switch LS2'), 'LS_Ext', 'Sensors'),
      inRow('Turntable prox', eye('PX1', 'PX_Index', 'Prox PX1'), 'PX_Index', 'Sensors'),
      inRow('Conveyor contactor', sw('M1X', 1, 'M1_Aux', 'con', 'Auxiliary contact M1X'), 'M1_Aux', 'Sensors'),
      inRow('Conveyor overload', sw('OL1', 0, 'OL1', 'ol', 'Overload contact OL1'), 'M1_OL_OK', 'Sensors'),
      inRow('Turntable overload', sw('OL2', 0, 'OL2', 'ol', 'Overload contact OL2'), 'M2_OL_OK', 'Sensors'),
      outRow('Green light', 'LT_Green', lamp('LG', 'Green light LG', 'green'), 'Lights'), outRow('Red light', 'LT_Red', lamp('LR', 'Red light LR', 'red'), 'Lights'),
      outRow('Amber light', 'LT_Amber', lamp('LA', 'Amber light LA', 'amber'), 'Lights'), outRow('Blue light', 'LT_Blue', lamp('LB', 'Blue light LB', 'blue'), 'Lights'), outRow('White light', 'LT_White', lamp('LW', 'White light LW', 'white'), 'Lights'),
      outRow('Stack light, red', 'ST_Red', lamp('SR', 'Stack light, red SR', 'red'), 'Lights'), outRow('Stack light, amber', 'ST_Amber', lamp('SA', 'Stack light, amber SA', 'amber'), 'Lights'), outRow('Stack light, green', 'ST_Green', lamp('SG', 'Stack light, green SG', 'green'), 'Lights'),
      outRow('Horn', 'Horn', load('HN', 'horn', 120, 'Horn HN'), 'Outputs'),
      outRow('Pusher air valve', 'SOL_Push', load('SV1', 'valve', 60, 'Air valve coil SV1'), 'Outputs', 'P3'),
      outRow('Conveyor contactor', 'M1_Run', load('M1', 'coil', 80, 'Contactor coil M1'), 'Outputs', 'P3'),
      outRow('Turntable forward', 'M2_Fwd', load('M2F', 'coil', 80, 'Contactor coil M2F'), 'Outputs', 'P3'), outRow('Turntable reverse', 'M2_Rev', load('M2R', 'coil', 80, 'Contactor coil M2R'), 'Outputs', 'P3'),
      { from: 'L1', to: 'N', page: 'Motors', note: 'Conveyor motor', e: [{ id: 'FU3', k: 'fuse', sym: 'fuse', amps: 10, name: 'Motor fuse FU3, 10 amp', short: 'FU3' }, sw('M1P', 1, 'M1_In', 'con', 'Contactor power contact M1P'), { id: 'OH1', k: 'heater', sym: 'heater', name: 'Overload heater OH1', short: 'OH1' }, load('MTR1', 'motor', 40, 'Conveyor motor MTR1', { v: 120 })] },
      { from: 'L1', to: 'N', page: 'Motors', note: 'Turntable motor. Simplified: a real reversing starter also swaps the motor leads', e: [{ id: 'FU4', k: 'fuse', sym: 'fuse', amps: 10, name: 'Motor fuse FU4, 10 amp', short: 'FU4' }, { br: [[sw('M2FP', 1, 'M2F_In', 'con', 'Forward power contact M2FP')], [sw('M2RP', 1, 'M2R_In', 'con', 'Reverse power contact M2RP')]] }, { id: 'OH2', k: 'heater', sym: 'heater', name: 'Overload heater OH2', short: 'OH2' }, load('MTR2', 'motor', 40, 'Turntable motor MTR2', { v: 120 })] }
    ]
  };
  var LOADS = {}; CELL.CIRCUIT.rows.forEach(function (r) { if (r.e[0].k === 'pout') LOADS[r.tag] = r.e[1].id; });
  CELL.LOADS = LOADS;

  /* Puts the circuit between the controller and the machine. */
  function Wiring(faults) { this.x = new RO.Circuit(CELL.CIRCUIT, faults); }
  Wiring.prototype = {
    reset: function () { var f = this.x.faults, had = this.x.blown; this.x.reset(); if (this.started) { this.x.faults = f; this.x.blown = had; } this.started = 1; },
    acts: function (d, m) {
      var a = this.x.act; ['PB_Start', 'SS_Auto', 'PB_Blue', 'PB_Yellow', 'PE_Part', 'LS_Ret', 'LS_Ext', 'PX_Index', 'M1_Aux'].forEach(function (k) { a[k] = d[k] ? 1 : 0; });
      a.PB_Stop = d.PB_Stop ? 0 : 1; a.ES = d.EStop_OK ? 0 : 1; a.OL1 = d.M1_OL_OK ? 0 : 1; a.OL2 = d.M2_OL_OK ? 0 : 1;
      if (m) { a.M1_In = m.m1.in; a.M2F_In = m.m2.f >= 30 ? 1 : 0; a.M2R_In = m.m2.r >= 30 ? 1 : 0; }
    },
    inputs: function (d) {
      this.acts(d); this.x.step(0); var o = {}, x = this.x;
      RO.IO.inputs.forEach(function (k) { var f = x.faults['I_' + k]; o[k] = !(f && f.dead) && x.across('I_' + k) > 12 ? 1 : 0; }); return o;
    },
    outputs: function (cmd, d, m, dt) {
      this.acts(d, m); for (var k in cmd) this.x.act[k] = cmd[k]; this.x.step(dt); var o = {};
      for (k in LOADS) o[k] = this.x.load(LOADS[k]) > 0.7 ? 1 : 0; return o;
    },
    motor: function (n) { return this.x.load('MTR' + n) > 0.7; }
  };
  RO.Wiring = Wiring;

  function H(id, faults, found, how) { return { id: id, faults: faults, found: found, how: how || '' }; }
  var w = function (a, b, f) { var o = {}; o['W:' + a + '>' + b] = f || { open: 1 }; return o; };
  CELL.WIRE = [
    H('sv1', { SV1: { open: 1 } }, 'The air valve coil SV1 was open. It had 24 volts across it and never shifted.')
  ];
  if (typeof module !== 'undefined') module.exports = RO;
})(typeof window !== 'undefined' ? window : globalThis);
