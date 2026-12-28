/* RungOut: the 12 and 120 volt circuits. Copyright (c) 2026 BLAN Services, LLC. All rights reserved.
   test() runs the circuit the way an operator would and returns the first thing that is wrong, or null. */
(function (root) {
  'use strict';
  var RO = root.RO = root.RO || {};
  function sw(id, no, by, sym, name, short) { return { id: id, k: 'sw', no: no, by: by, sym: sym, name: name, short: short || id }; }
  function load(id, sym, r, v, name, o) { return Object.assign({ id: id, k: 'load', sym: sym, r: r, v: v, name: name, short: id }, o); }
  function fuse(id, amps, name) { return { id: id, k: 'fuse', sym: 'fuse', amps: amps, name: name, short: id }; }
  function on(c, id) { return c.load(id) > 0.85; }
  function off(c, id) { return c.load(id) < 0.15; }
  function set(c, o, ms) { Object.assign(c.act, o); c.run(ms || 200); }

  var TRUCK = {
    id: 'truck', title: '12 volt work light and horn', sys: '12V DC', vmax: 12,
    sources: [{ id: 'BAT', v: 12, p: '+12V', n: 'GND', name: 'Battery' }],
    act: { S1: 0, S2: 0 },
    ops: [{ id: 'S1', label: 'Light switch', kind: 'toggle' }, { id: 'S2', label: 'Horn button', kind: 'push' }],
    rows: [
      { from: '+12V', to: 'B1', note: 'Main feed', e: [fuse('F1', 10, 'Fuse F1, 10 amp')] },
      { from: 'B1', to: 'GND', note: 'Power light', e: [load('PL1', 'lamp', 60, 12, 'Power light PL1', { color: 'green' })] },
      { from: 'B1', to: 'GND', note: 'Work light', e: [sw('S1', 1, 'S1', 'sel', 'Light switch S1'), load('LP1', 'lamp', 6, 12, 'Work light LP1', { color: 'white' })] },
      { from: 'B1', to: 'GND', note: 'Horn relay', e: [sw('S2', 1, 'S2', 'pb', 'Horn button S2'), load('CR1', 'coil', 90, 12, 'Relay coil CR1', { relay: 1 })] },
      { from: '+12V', to: 'GND', note: 'Horn', e: [fuse('F2', 10, 'Fuse F2, 10 amp'), sw('CR1A', 1, 'CR1', 'con', 'Relay contact CR1'), load('HN1', 'horn', 2.4, 12, 'Horn HN1')] }
    ],
    should: ['The power light is on whenever the battery is connected.', 'The light switch turns the work light on and off.', 'The horn sounds while you hold the horn button. The button works a relay and the relay works the horn.'],
    test: function (c) {
      c.power = true; set(c, { S1: 0, S2: 0 });
      if (!on(c, 'PL1')) return 'The power light is not on.';
      if (!off(c, 'LP1')) return 'The work light is on with its switch off.';
      if (!off(c, 'HN1')) return 'The horn is sounding with nobody on the button.';
      set(c, { S1: 1 }); if (off(c, 'LP1')) return 'The work light does not come on.'; if (!on(c, 'LP1')) return 'The work light is dim.';
      set(c, { S1: 0, S2: 1 }); if (!on(c, 'HN1')) return 'The horn does not sound.';
      set(c, { S2: 0 }); if (!off(c, 'HN1')) return 'The horn does not stop.'; if (!off(c, 'LP1')) return 'The work light will not turn off.';
      return null;
    }
  };

  var STARTER = {
    id: 'starter', title: '120 volt motor starter', sys: '120V AC', vmax: 120, ac: true,
    sources: [{ id: 'L1', v: 120, p: 'L1', n: 'N', name: '120 volt feed' }],
    act: { PB1: 0, PB2: 0, OL: 0 },
    ops: [{ id: 'PB2', label: 'Start', kind: 'push', color: 'green' }, { id: 'PB1', label: 'Stop', kind: 'push', color: 'red' }],
    rows: [
      { from: 'L1', to: 'C1', note: 'Control feed', e: [fuse('FU1', 3, 'Control fuse FU1, 3 amp')] },
      { from: 'C1', to: 'N', note: 'Start and stop', e: [sw('PB1', 0, 'PB1', 'pb', 'Stop button PB1'), { br: [[sw('PB2', 1, 'PB2', 'pb', 'Start button PB2')], [sw('M1A', 1, 'M1', 'con', 'Seal-in contact M1A')]] }, load('M1', 'coil', 240, 120, 'Starter coil M1', { relay: 1 }), sw('OL1', 0, 'OL', 'ol', 'Overload contact OL1')] },
      { from: 'C1', to: 'N', note: 'Running light', e: [sw('M1B', 1, 'M1', 'con', 'Contact M1B'), load('PL1', 'lamp', 4800, 120, 'Green running light PL1', { color: 'green' })] },
      { from: 'C1', to: 'N', note: 'Stopped light', e: [sw('M1C', 0, 'M1', 'con', 'Contact M1C'), load('PL2', 'lamp', 4800, 120, 'Red stopped light PL2', { color: 'red' })] },
      { from: 'L1', to: 'N', note: 'Motor', e: [fuse('FU2', 15, 'Motor fuse FU2, 15 amp'), sw('M1P', 1, 'M1', 'con', 'Starter power contact M1P'), { id: 'OLH', k: 'heater', sym: 'heater', name: 'Overload heater OLH', short: 'OLH' }, load('MTR', 'motor', 20, 120, 'Motor MTR')] }
    ],
    should: ['Tap Start and the motor runs and keeps running after you let go.', 'Tap Stop and it stops and stays stopped.', 'Red light when stopped, green light when running.', 'The overload has not tripped, so its contact should be closed.'],
    test: function (c) {
      c.power = true; set(c, { PB1: 0, PB2: 0 });
      if (!off(c, 'MTR')) { return 'The motor is running and nobody pushed Start.'; }
      set(c, { PB1: 1 }); set(c, { PB1: 0 }); if (!off(c, 'MTR')) return 'The motor starts by itself when Stop is let go.';
      if (!on(c, 'PL2')) return 'The red light is not on with the motor stopped.';
      if (!off(c, 'PL1')) return 'The green light is on with the motor stopped.';
      set(c, { PB2: 1 }); if (off(c, 'MTR')) return c.coil.M1.on ? 'The starter pulls in but the motor does not run.' : 'The starter does not pull in when Start is pushed.';
      if (!on(c, 'PL1')) return 'The green light does not come on with the motor running.';
      if (!off(c, 'PL2')) return 'The red light stays on with the motor running.';
      set(c, { PB2: 0 }, 400); if (!on(c, 'MTR')) return 'The motor quits as soon as Start is let go.';
      set(c, { PB1: 1 }); if (!off(c, 'MTR')) return 'Stop does not stop the motor.';
      set(c, { PB1: 0 }); if (!off(c, 'MTR')) return 'The motor starts by itself when Stop is let go.';
      return null;
    }
  };

  RO.CIRCUITS = { truck: TRUCK, starter: STARTER };

  /* id, circuit, level, title, faults, what the operator says, hints, what it was */
  function c(id, spec, level, title, faults, op, hints, found) { return { id: id, kind: 'hw', spec: spec, level: level, title: title, faults: faults, op: op, hints: hints, found: found }; }
  var W = function (a, b) { return 'W:' + a + '>' + b; };
  RO.HW = [
    c('truck-dead', 'truck', 1, 'Everything went dead', { F1: { blown: 1 } }, 'Whole panel is dead. Battery was fine this morning.', ['Start at the supply. Do you have 12 volts at the battery side?', 'Put the black lead on ground and walk the red lead away from the battery until the voltage disappears.', 'A good fuse reads zero volts across it. This one reads 12.'], 'Fuse F1 was open. It had 12 volts on one side and nothing on the other.'),
    c('starter-seal', 'starter', 1, 'Runs only while I hold Start', { M1A: { stuck: 'open' } }, 'Motor runs while I hold the button and quits when I let go.', ['It starts, so the stop button, the coil and the overload are all good. What is supposed to take over from the Start button?', 'Hold Start so the starter pulls in, then look at the contact wired around the Start button.', 'Volts look the same here for a bad wire or a bad contact, because the Start button feeds both sides. Power off, ohm out the wire on each side. If both wires are good, that leaves the contact.'], 'The seal-in contact M1A was not closing, so nothing held the starter in once Start was let go.')
  ];
  if (typeof module !== 'undefined') module.exports = RO;
})(typeof window !== 'undefined' ? window : globalThis);
