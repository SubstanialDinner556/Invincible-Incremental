let ctx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let _volume = 1;

const VOLUME_KEY = "invincible_sfx_volume";
try {
  const stored = typeof localStorage !== "undefined" ? localStorage.getItem(VOLUME_KEY) : null;
  if (stored !== null) _volume = Math.max(0, Math.min(1, parseFloat(stored)));
} catch (_) {}

export function getSfxVolume(): number { return _volume; }

export function setSfxVolume(v: number) {
  _volume = Math.max(0, Math.min(1, v));
  try { localStorage.setItem(VOLUME_KEY, String(_volume)); } catch (_) {}
  if (masterGain) masterGain.gain.setValueAtTime(_volume, masterGain.context.currentTime);
}

function getDest(): AudioNode {
  const ac = getCtx();
  if (!masterGain || masterGain.context !== ac) {
    masterGain = ac.createGain();
    masterGain.gain.setValueAtTime(_volume, ac.currentTime);
    masterGain.connect(ac.destination);
  }
  return masterGain;
}

function getCtx(): AudioContext {
  if (!ctx || ctx.state === "closed") {
    ctx = new AudioContext();
    masterGain = null;
  }
  if (ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

if (typeof document !== "undefined") {
  document.addEventListener("pointerdown", () => {
    if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
  }, { once: false, passive: true });
  document.addEventListener("keydown", () => {
    if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
  }, { once: false, passive: true });
}

function osc(
  ac: AudioContext,
  type: OscillatorType,
  freq: number,
  gain: number,
  start: number,
  end: number,
  freqEnd?: number
) {
  try {
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, start);
    if (freqEnd !== undefined) o.frequency.exponentialRampToValueAtTime(freqEnd, end);
    g.gain.setValueAtTime(gain, start);
    g.gain.exponentialRampToValueAtTime(0.001, end);
    o.connect(g);
    g.connect(getDest());
    o.start(start);
    o.stop(end);
  } catch (_) {}
}

function noise(ac: AudioContext, gain: number, start: number, duration: number, lowFreq = 200, highFreq = 2000) {
  try {
    const bufSize = ac.sampleRate * duration;
    const buf = ac.createBuffer(1, bufSize, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1);
    const src = ac.createBufferSource();
    src.buffer = buf;
    const filter = ac.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = (lowFreq + highFreq) / 2;
    filter.Q.value = 0.5;
    const g = ac.createGain();
    g.gain.setValueAtTime(gain, start);
    g.gain.exponentialRampToValueAtTime(0.001, start + duration);
    src.connect(filter);
    filter.connect(g);
    g.connect(getDest());
    src.start(start);
    src.stop(start + duration);
  } catch (_) {}
}

export function playPunch() {
  const ac = getCtx();
  const t = ac.currentTime;
  osc(ac, "sine", 180, 0.6, t, t + 0.08, 60);
  noise(ac, 0.4, t, 0.12, 80, 400);
  osc(ac, "square", 90, 0.3, t + 0.04, t + 0.14, 40);
}

export function playHeavyPunch() {
  const ac = getCtx();
  const t = ac.currentTime;
  osc(ac, "sine", 140, 0.8, t, t + 0.12, 50);
  noise(ac, 0.6, t, 0.18, 60, 300);
  osc(ac, "square", 70, 0.4, t + 0.05, t + 0.2, 30);
}

export function playCrunch() {
  const ac = getCtx();
  const t = ac.currentTime;
  osc(ac, "sawtooth", 300, 0.5, t, t + 0.05, 80);
  noise(ac, 0.8, t, 0.15, 200, 3000);
  osc(ac, "sine", 100, 0.6, t + 0.02, t + 0.18, 30);
}

export function playWhoosh() {
  const ac = getCtx();
  const t = ac.currentTime;
  noise(ac, 0.5, t, 0.25, 800, 4000);
  osc(ac, "sine", 600, 0.3, t, t + 0.15, 200);
}

export function playRoar() {
  const ac = getCtx();
  const t = ac.currentTime;
  osc(ac, "sawtooth", 120, 0.7, t, t + 0.35, 60);
  osc(ac, "square", 80, 0.5, t, t + 0.4, 40);
  noise(ac, 0.3, t + 0.05, 0.35, 100, 600);
}

export function playBoom() {
  const ac = getCtx();
  const t = ac.currentTime;
  osc(ac, "sine", 80, 1.0, t, t + 0.5, 20);
  noise(ac, 0.9, t, 0.3, 40, 400);
  osc(ac, "square", 60, 0.5, t, t + 0.4, 15);
}

export function playExplosion() {
  const ac = getCtx();
  const t = ac.currentTime;
  noise(ac, 1.0, t, 0.6, 30, 2000);
  osc(ac, "sine", 60, 0.9, t, t + 0.7, 10);
  osc(ac, "sawtooth", 120, 0.7, t, t + 0.5, 20);
  osc(ac, "square", 40, 0.5, t + 0.1, t + 0.8, 10);
}

export function playChopSwish() {
  const ac = getCtx();
  const t = ac.currentTime;
  noise(ac, 0.6, t, 0.15, 1000, 8000);
  osc(ac, "sine", 300, 0.4, t, t + 0.08, 80);
  noise(ac, 0.8, t + 0.12, 0.2, 50, 300);
}

const SKILL_SFX: Record<string, () => void> = {
  basic_strike: playPunch,
  chop: playChopSwish,
  iron_fist: playHeavyPunch,
  indomitable_will: playRoar,
  viltrumite_strike: playHeavyPunch,
};

export function playSkillSfx(skillId: string) {
  try {
    const fn = SKILL_SFX[skillId];
    if (fn) fn();
  } catch (_) {}
}

export function playChopFinisherSfx() {
  try { playChopSwish(); } catch (_) {}
}

export function playEnemyHitSfx() {
  try { playPunch(); } catch (_) {}
}

let critPunchAudio: HTMLAudioElement | null = null;
let critBloodAudio: HTMLAudioElement | null = null;

export function playCritSfx() {
  try {
    if (!critPunchAudio) {
      critPunchAudio = new Audio(import.meta.env.BASE_URL + "crit-punch.mp3");
    }
    if (!critBloodAudio) {
      critBloodAudio = new Audio(import.meta.env.BASE_URL + "crit-blood.mp3");
    }
    critPunchAudio.volume = 0.9 * _volume;
    critPunchAudio.currentTime = 0;
    critPunchAudio.play().catch(() => {});
    setTimeout(() => {
      critBloodAudio!.volume = 0.85 * _volume;
      critBloodAudio!.currentTime = 0;
      critBloodAudio!.play().catch(() => {});
    }, 120);
  } catch (_) {}
}

export function playPlayerHurtSfx() {
  try {
    const ac = getCtx();
    const t = ac.currentTime;
    osc(ac, "sine", 220, 0.5, t, t + 0.06, 110);
    noise(ac, 0.35, t, 0.1, 120, 800);
    osc(ac, "square", 160, 0.25, t + 0.03, t + 0.12, 80);
  } catch (_) {}
}

let fatherDefianceAudio: HTMLAudioElement | null = null;
export function playFatherDefianceSfx() {
  try {
    if (!fatherDefianceAudio) {
      fatherDefianceAudio = new Audio("/father-defiance.mp3");
    }
    fatherDefianceAudio.volume = 0.85 * _volume;
    fatherDefianceAudio.currentTime = 0;
    fatherDefianceAudio.play().catch(() => {});
  } catch (_) {}
}

let conquestAudio: HTMLAudioElement | null = null;

export function playConquestVoiceLine() {
  try {
    if (!conquestAudio) {
      conquestAudio = new Audio(import.meta.env.BASE_URL + "conquest-stand-ready.mp3");
    }
    conquestAudio.volume = 0.85 * _volume;
    conquestAudio.currentTime = 0;
    conquestAudio.play().catch(() => {});
  } catch (_) {}
}

let thraggTauntAudio: HTMLAudioElement | null = null;
export function playThraggTauntSfx() {
  try {
    if (!thraggTauntAudio) {
      thraggTauntAudio = new Audio(import.meta.env.BASE_URL + "thragg-taunt.mp3");
    }
    thraggTauntAudio.volume = 0.95 * _volume;
    thraggTauntAudio.currentTime = 0;
    thraggTauntAudio.play().catch(() => {});
  } catch (_) {}
}

export function playUiClick() {
  try {
    const ac = getCtx();
    const t = ac.currentTime;
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(1200, t);
    o.frequency.exponentialRampToValueAtTime(800, t + 0.04);
    g.gain.setValueAtTime(0.08, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
    o.connect(g);
    g.connect(getDest());
    o.start(t);
    o.stop(t + 0.06);
  } catch (_) {}
}

export function playUiHover() {
  try {
    const ac = getCtx();
    const t = ac.currentTime;
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(900, t);
    g.gain.setValueAtTime(0.03, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.03);
    o.connect(g);
    g.connect(getDest());
    o.start(t);
    o.stop(t + 0.03);
  } catch (_) {}
}

export function playUiBack() {
  try {
    const ac = getCtx();
    const t = ac.currentTime;
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(600, t);
    o.frequency.exponentialRampToValueAtTime(400, t + 0.06);
    g.gain.setValueAtTime(0.07, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
    o.connect(g);
    g.connect(getDest());
    o.start(t);
    o.stop(t + 0.07);
  } catch (_) {}
}

export function playUiConfirm() {
  try {
    const ac = getCtx();
    const t = ac.currentTime;
    const o1 = ac.createOscillator();
    const g1 = ac.createGain();
    o1.type = "sine";
    o1.frequency.setValueAtTime(800, t);
    g1.gain.setValueAtTime(0.06, t);
    g1.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
    o1.connect(g1);
    g1.connect(getDest());
    o1.start(t);
    o1.stop(t + 0.06);
    const o2 = ac.createOscillator();
    const g2 = ac.createGain();
    o2.type = "sine";
    o2.frequency.setValueAtTime(1100, t + 0.06);
    g2.gain.setValueAtTime(0.06, t + 0.06);
    g2.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
    o2.connect(g2);
    g2.connect(getDest());
    o2.start(t + 0.06);
    o2.stop(t + 0.12);
  } catch (_) {}
}

export function playDialogueSfx(sfxId: string): Promise<void> {
  return new Promise((resolve) => {
    try {
      const audio = new Audio(import.meta.env.BASE_URL + sfxId + ".mp3");
      audio.volume = 0.9 * _volume;
      audio.addEventListener("ended", () => resolve());
      audio.addEventListener("error", () => resolve());
      audio.play().catch(() => resolve());
    } catch (_) {
      resolve();
    }
  });
}
