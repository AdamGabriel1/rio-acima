// O som da noite, feito na hora: motor de rabeta, grilos e água. Nada é baixado.
export function ligarSom() {
  const a = new AudioContext(), geral = a.createGain(); geral.gain.value = 0; geral.connect(a.destination); geral.gain.linearRampToValueAtTime(.5, a.currentTime + 1.5);
  const ruido = a.createBuffer(1, a.sampleRate * 3, a.sampleRate), d = ruido.getChannelData(0); let v = 0; for (let i = 0; i < d.length; i++) { v = v * .985 + (Math.random() * 2 - 1) * .1; d[i] = v; }
  const agua = a.createBufferSource(), ga = a.createGain(); agua.buffer = ruido; agua.loop = true; ga.gain.value = .22; agua.connect(ga).connect(geral); agua.start();
  // o motor são estalos graves: uma onda dente de serra bem lenta, abafada
  const motor = a.createOscillator(), filtro = a.createBiquadFilter(), gm = a.createGain(); motor.type = 'sawtooth'; motor.frequency.value = 11; filtro.type = 'lowpass'; filtro.frequency.value = 190; gm.gain.value = .12; motor.connect(filtro).connect(gm).connect(geral); motor.start();
  const grilos = a.createGain(); grilos.gain.value = .02; grilos.connect(geral); for (const [f, r] of [[4150, 17], [4720, 13.5]]) { const o = a.createOscillator(), m = a.createOscillator(), g = a.createGain(), mg = a.createGain(); o.frequency.value = f; m.type = 'square'; m.frequency.value = r; g.gain.value = .5; mg.gain.value = .5; m.connect(mg).connect(g.gain); o.connect(g).connect(grilos); o.start(); m.start(); }
  return {
    mover(vel, dia) { const t = a.currentTime; motor.frequency.setTargetAtTime(9 + Math.min(1, vel / 14) * 24, t, .25); gm.gain.setTargetAtTime(.1 + Math.min(1, vel / 14) * .3, t, .25); grilos.gain.setTargetAtTime(.02 * (1 - dia), t, .5); },
    passaro() { const t = a.currentTime; for (let i = 0; i < 3; i++) { const o = a.createOscillator(), g = a.createGain(), q = t + i * .17; o.frequency.setValueAtTime(1900 + i * 240, q); o.frequency.exponentialRampToValueAtTime(2900 - i * 160, q + .1); g.gain.setValueAtTime(.0001, q); g.gain.exponentialRampToValueAtTime(.07, q + .03); g.gain.exponentialRampToValueAtTime(.0001, q + .13); o.connect(g).connect(geral); o.start(q); o.stop(q + .15); } },
    calar(sim) { if (sim) a.suspend(); else a.resume(); },
  };
}
