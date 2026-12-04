export class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private sfx: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private lastZap = 0;
  private lastArc = 0;
  private lastBoom = 0;
  private lastImpact = 0;
  private lastFoot = 0;
  private flyLevel = 0;
  private flyOn = false;
  private flyStop = 0;
  private rumbleGain: GainNode | null = null;
  private rumbleSources: AudioScheduledSourceNode[] = [];
  private rumbleOn = false;
  private jetLevel = 0;
  private jetOn = false;
  private jetStop = 0;
  private jetGain: GainNode | null = null;
  private jetSources: AudioScheduledSourceNode[] = [];
  private flyGain: GainNode | null = null;
  private flySources: AudioScheduledSourceNode[] = [];
  private powerLevel = 0;
  private powerOn = false;
  private powerStop = 0;
  private powerGain: GainNode | null = null;
  private powerSources: AudioScheduledSourceNode[] = [];
  private flameLevel = 0;
  private flameOn = false;
  private flameStop = 0;
  private flameGain: GainNode | null = null;
  private flameSources: AudioScheduledSourceNode[] = [];
  private arkOn = false;
  private arkGain: GainNode | null = null;
  private arkSources: AudioScheduledSourceNode[] = [];
  private weatherKind = "";
  private weatherOn = false;
  private weatherGain: GainNode | null = null;
  private weatherSources: AudioScheduledSourceNode[] = [];
  private weatherNoise: AudioBuffer | null = null;
  private lastStormCrack = 0;
  private lastArkCrack = 0;
  private lastScream = 0;
  private sonicBuffer: AudioBuffer | null = null;
  private sonicLoading: Promise<AudioBuffer | null> | null = null;
  private sonicSrc: AudioBufferSourceNode | null = null;
  private landBuffer: AudioBuffer | null = null;
  private landLoading: Promise<AudioBuffer | null> | null = null;
  private goldBuffer: AudioBuffer | null = null;
  private goldLoading: Promise<AudioBuffer | null> | null = null;
  private goldSrc: AudioBufferSourceNode | null = null;
  private pushBuffer: AudioBuffer | null = null;
  private pushLoading: Promise<AudioBuffer | null> | null = null;
  private pushSrc: AudioBufferSourceNode | null = null;
  private fireBuffer: AudioBuffer | null = null;
  private fireLoading: Promise<AudioBuffer | null> | null = null;
  private fireSrc: AudioBufferSourceNode | null = null;
  private kiCut: (() => void) | null = null;
  private boltBuffer: AudioBuffer | null = null;
  private boltLoading: Promise<AudioBuffer | null> | null = null;
  private boltSrc: AudioBufferSourceNode | null = null;
  muted = false;
  private signature: HTMLAudioElement | null = null;
  private rest: HTMLAudioElement[] = [];
  private sigGain: GainNode | null = null;
  private restGain: GainNode[] = [];
  private loot: GainNode | null = null;
  private index = 0;
  private order: number[] = [0];
  private readonly rotation: string[] = [
    "/music/track-2.mp3",
    "/music/track-3.mp3",
    "/music/track-4.mp3",
    "/music/track-5.mp3",
    "/music/track-6.mp3",
    "/music/track-7.mp3",
  ];
  private musicLevel = 1;
  private musicTarget = 1;
  private musicEase = 3.6;
  private musicUser = 1;
  private readonly musicTrim = 0.18;
  private readonly playMusic = 0.175;
  private sfxLevel = 1;
  private lootLevel = 1;
  private cueScale = 1;
  private scoreStarted = false;
  private gameScore = false;
  private wired = false;
  private soloMark = "";
  private playAttempt = 0;
  private parked = false;
  private sawPage = false;
  private humGain: GainNode | null = null;
  private humDry: GainNode | null = null;
  private humWet: GainNode | null = null;
  private humVerb: ConvolverNode | null = null;
  private humSources: AudioScheduledSourceNode[] = [];
  private humTimer = 0;

  unlock() {
    if (!this.ctx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new Ctx({ latencyHint: "interactive" });
      this.master = this.ctx.createGain();
      this.sfx = this.ctx.createGain();
      this.loot = this.ctx.createGain();
      this.sfx.gain.value = this.sfxLevel;
      this.loot.gain.value = this.lootLevel;
      this.master.gain.value = this.muted ? 0 : 1;
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -10;
      comp.knee.value = 8;
      comp.ratio.value = 1.7;
      comp.attack.value = 0.001;
      comp.release.value = 0.12;
      const delay = this.ctx.createDelay();
      delay.delayTime.value = 0.02;
      const damp = this.ctx.createBiquadFilter();
      damp.type = "lowpass";
      damp.frequency.value = 6800;
      const feedback = this.ctx.createGain();
      feedback.gain.value = 0.1;
      const wet = this.ctx.createGain();
      wet.gain.value = 0.12;
      this.sfx.connect(comp);
      this.sfx.connect(delay);
      this.loot.connect(comp);
      this.loot.connect(delay);
      delay.connect(damp);
      damp.connect(feedback);
      feedback.connect(delay);
      damp.connect(wet);
      wet.connect(comp);
      comp.connect(this.master);
      this.master.connect(this.ctx.destination);
      const kick = this.ctx.createBuffer(1, 1, this.ctx.sampleRate);
      const boot = this.ctx.createBufferSource();
      boot.buffer = kick;
      boot.connect(this.ctx.destination);
      boot.start(0);
      const n = this.ctx.createBuffer(1, this.ctx.sampleRate * 1.4, this.ctx.sampleRate);
      const data = n.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      this.noise = n;
    }
    if (this.ctx.state === "suspended" && !this.parked) void this.ctx.resume();
    this.ensureElements();
    this.wireGraph();
    this.watchPage();
    this.armLanding();
    this.armGold();
    this.armPush();
    this.armBolt();
  }

  resume() {
    if (this.parked || (typeof document !== "undefined" && document.hidden)) return;
    if (this.ctx && this.ctx.state === "suspended") void this.ctx.resume();
    if (!this.scoreStarted) return;
    this.solo();
    const song = this.tracks()[this.index];
    if (song && song.paused && !song.ended) void song.play();
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (!this.signature) this.ensureElements();
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(muted ? 0 : 1, this.ctx.currentTime, 0.03);
    }
    this.applyMute();
    if (muted) {
      this.stopFly();
      this.stopJet();
      this.stopRumble();
      this.stopFlame();
      this.stopPower();
      this.stopArkStorm();
      this.stopWeather();
    }
    if (!muted) this.solo();
  }

  setSfx(level: number) {
    this.sfxLevel = Math.max(0, Math.min(1, level));
    if (this.sfx && this.ctx) this.sfx.gain.setTargetAtTime(this.sfxLevel, this.ctx.currentTime, 0.03);
  }

  setMusic(level: number) {
    this.musicUser = Math.max(0, Math.min(1, level));
    if (this.ctx) {
      this.ensureElements();
      this.wireGraph();
    }
    this.solo();
  }

  setLoot(level: number) {
    this.lootLevel = Math.max(0, Math.min(1, level));
    if (this.loot && this.ctx) this.loot.gain.setTargetAtTime(this.lootLevel, this.ctx.currentTime, 0.03);
  }

  private applyMute() {
    for (const song of this.tracks()) {
      song.muted = this.muted;
      if (this.muted) song.volume = 0;
    }
    const root = document.getElementById("astra-signature");
    if (root instanceof HTMLAudioElement) {
      root.muted = this.muted;
      if (this.muted) root.volume = 0;
    }
  }

  private ensureElements() {
    if (this.signature) return;
    const bare = () => {
      const audio = new Audio();
      audio.preload = "none";
      audio.volume = 1;
      audio.setAttribute("playsinline", "true");
      return audio;
    };
    const existing = document.getElementById("astra-signature");
    this.signature = existing instanceof HTMLAudioElement ? existing : bare();
    if (!this.signature.src.includes("/music/signature.mp3")) {
      this.signature.preload = "auto";
      this.signature.src = "/music/signature.mp3?v=full";
    }
    this.signature.loop = true;
    this.signature.volume = this.musicTrim;
    this.signature.muted = this.muted;
    this.signature.dataset.engine = "1";
    this.signature.setAttribute("playsinline", "true");
    this.watchPage();
    if (!this.signature.isConnected) document.body.appendChild(this.signature);
    this.rest = this.rotation.map(() => {
      const song = bare();
      song.muted = this.muted;
      song.loop = false;
      if (!song.isConnected) document.body.appendChild(song);
      return song;
    });
    this.deal();
    this.warmAhead();
    this.tracks().forEach((song, i) => {
      song.addEventListener("ended", () => {
        if (i !== this.index) return;
        this.cutToNext();
      });
    });
  }

  private srcFor(i: number) {
    if (i <= 0) return "/music/signature.mp3?v=full";
    return this.rotation[i - 1] || "";
  }

  private warmIndex(i: number) {
    const song = this.tracks()[i];
    const src = this.srcFor(i);
    if (!song || !src) return;
    const path = src.split("?")[0] ?? src;
    const have = song.getAttribute("src") || "";
    if (have.includes(path)) {
      if (song.preload === "none") song.preload = "auto";
      return;
    }
    song.preload = "auto";
    song.src = src;
  }

  /** Menu keeps the signature theme only. A game buffers the song that is playing and the one after it. */
  private warmAhead() {
    this.warmIndex(this.index);
    if (!this.gameScore) return;
    const at = this.order.indexOf(this.index);
    const nextAt = at < 0 ? 0 : at + 1;
    const next = nextAt >= this.order.length ? this.order[0] : this.order[nextAt];
    if (next != null && next !== this.index) this.warmIndex(next);
  }

  private shuffled(slots: number[]) {
    const list = slots.slice();
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const hold = list[i] ?? i;
      list[i] = list[j] ?? j;
      list[j] = hold;
    }
    return list;
  }

  private tracks() {
    return [this.signature, ...this.rest].filter((song): song is HTMLAudioElement => !!song);
  }

  private trackSix() {
    const at = this.rotation.indexOf("/music/track-6.mp3");
    return at < 0 ? 1 : at + 1;
  }

  private gameSlots() {
    return this.rest.map((_, i) => i + 1);
  }

  private deal() {
    const rest = this.gameSlots();
    this.order = [0, ...this.shuffled(rest)];
    this.index = 0;
    if (this.signature) this.signature.loop = true;
  }

  private dealNewGame() {
    const six = this.trackSix();
    const others = this.shuffled(this.gameSlots().filter((i) => i !== six));
    this.order = [six, ...others];
    this.index = six;
    this.gameScore = true;
    if (this.signature) this.signature.loop = false;
    this.warmAhead();
  }

  private dealLoadedGame() {
    const slots = this.gameSlots();
    this.order = slots.length ? this.shuffled(slots) : [this.trackSix()];
    this.index = this.order[0] ?? this.trackSix();
    this.gameScore = true;
    if (this.signature) this.signature.loop = false;
    this.warmAhead();
  }

  private solo() {
    const amount = this.muted ? 0 : this.musicLevel * this.musicUser * this.musicTrim;
    const mark = `${this.index}|${this.muted ? 1 : 0}|${this.wired ? 1 : 0}|${amount.toFixed(3)}`;
    if (mark === this.soloMark) return;
    this.soloMark = mark;
    const songs = this.tracks();
    const gains = [this.sigGain, ...this.restGain];
    songs.forEach((song, i) => {
      if (this.muted) {
        song.muted = true;
        if (this.wired && gains[i]) gains[i]!.gain.value = 0;
        else song.volume = 0;
        return;
      }
      song.muted = false;
      const on = i === this.index;
      if (!on) {
        if (!song.paused) song.pause();
        if (this.wired && gains[i]) gains[i]!.gain.value = 0;
        else song.volume = 0;
        return;
      }
      if (this.wired && gains[i]) {
        song.volume = 1;
        gains[i]!.gain.value = amount;
      } else song.volume = amount;
    });
  }

  private cutToNext() {
    const songs = this.tracks();
    if (!songs.length) return;
    const prev = songs[this.index];
    if (prev && !prev.paused) prev.pause();
    const at = this.order.indexOf(this.index);
    let nextAt = at < 0 ? 0 : at + 1;
    if (nextAt >= this.order.length) {
      if (this.gameScore) {
        const slots = this.gameSlots();
        this.order = slots.length ? this.shuffled(slots) : [this.trackSix()];
      }
      nextAt = 0;
    }
    this.index = this.order[nextAt] ?? 1;
    if (this.gameScore && this.index === 0) this.index = this.order.find((i) => i > 0) ?? this.trackSix();
    this.warmAhead();
    const next = songs[this.index];
    if (!next) return;
    try { next.currentTime = 0; } catch { /* not ready yet */ }
    if (this.muted) next.muted = true;
    void next.play().catch(() => {});
    this.solo();
  }

  private wireGraph() {
    if (this.wired || !this.ctx || !this.master || !this.signature || this.rest.length !== this.rotation.length) return;
    try {
      this.sigGain = this.ctx.createGain();
      this.sigGain.connect(this.master);
      this.ctx.createMediaElementSource(this.signature).connect(this.sigGain);
      this.restGain = this.rest.map((song) => {
        const gain = this.ctx!.createGain();
        gain.connect(this.master!);
        this.ctx!.createMediaElementSource(song).connect(gain);
        return gain;
      });
      this.wired = true;
      this.soloMark = "";
      this.solo();
    } catch {
      this.wired = true;
      this.sigGain = null;
      this.restGain = [];
      this.soloMark = "";
    }
  }

  private playCurrent() {
    if (this.parked || (typeof document !== "undefined" && document.hidden)) return;
    this.warmAhead();
    const song = this.tracks()[this.index];
    if (!song) return;
    if (!song.paused && !song.ended) return;
    if (song.ended) song.currentTime = 0;
    void song.play().then(() => {
      this.scoreStarted = true;
    }).catch(() => {});
  }

  startScore(force = false) {
    this.ensureElements();
    if (!this.gameScore) {
      if (this.index !== 0) this.index = 0;
      if (this.signature) this.signature.loop = true;
    } else if (this.index === 0) {
      this.index = this.order.find((i) => i > 0) ?? this.trackSix();
    }
    this.warmAhead();
    const song = this.tracks()[this.index];
    if (!song) return;
    if (!this.gameScore) this.musicTarget = 1;
    if (!song.paused && !song.ended) {
      this.scoreStarted = true;
      this.solo();
      return;
    }
    const now = performance.now();
    if (!force && now - this.playAttempt < 500) return;
    this.playAttempt = now;
    this.playCurrent();
  }

  settleScore() {
    this.ensureElements();
    this.unlock();
    if (this.ctx && this.ctx.state === "suspended") void this.ctx.resume();
    this.wireGraph();
    this.warmAhead();
    this.musicTarget = this.playMusic;
    if (this.musicLevel > this.playMusic) this.musicEase = 4.2;
    this.scoreStarted = true;
    this.playCurrent();
    this.solo();
  }

  private armGameTrack() {
    for (const song of this.tracks()) {
      try {
        song.pause();
        song.currentTime = 0;
      } catch {
        /* not seekable yet */
      }
    }
    this.musicTarget = this.playMusic;
    if (this.musicLevel > this.playMusic) this.musicEase = 4.2;
    this.scoreStarted = true;
    this.playAttempt = performance.now();
    this.playCurrent();
    this.solo();
  }

  beginPlayScore() {
    this.ensureElements();
    this.unlock();
    if (this.ctx && this.ctx.state === "suspended") void this.ctx.resume();
    this.wireGraph();
    this.dealNewGame();
    this.armGameTrack();
  }

  beginLoadedScore() {
    this.ensureElements();
    this.unlock();
    if (this.ctx && this.ctx.state === "suspended") void this.ctx.resume();
    this.wireGraph();
    this.dealLoadedGame();
    this.armGameTrack();
  }

  easeGame() {
    this.ensureElements();
    this.unlock();
    if (this.ctx && this.ctx.state === "suspended") void this.ctx.resume();
    this.wireGraph();
    if (this.musicTarget > this.playMusic + 0.02) this.musicEase = 4.2;
    this.musicTarget = this.playMusic;
    const song = this.tracks()[this.index];
    const silent = !song || song.paused || song.ended || this.index === 0;
    if (this.gameScore && silent) {
      if (this.index === 0 || !song) this.index = this.order.find((i) => i > 0) ?? this.trackSix();
      this.scoreStarted = true;
      this.playCurrent();
    } else if (!this.scoreStarted && this.gameScore) {
      this.scoreStarted = true;
      this.playCurrent();
    }
    this.solo();
  }

  hush() {
    this.musicTarget = 0;
    this.musicLevel = 0;
    this.stopFly();
    this.stopRumble();
    this.stopFlame();
    this.stopPower();
    this.solo();
    for (const song of this.tracks()) {
      try { song.pause(); } catch { /* not ready */ }
    }
  }

  fadeInScore() {
    this.beginPlayScore();
    this.musicLevel = 0;
    this.musicEase = 8;
    this.solo();
  }

  startHum() {
    this.unlock();
    this.stopHum();
    if (!this.ctx || !this.sfx || this.muted) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.58, now + 0.35);
    const lfo = ctx.createOscillator();
    const lfoDepth = ctx.createGain();
    lfo.frequency.value = 0.16;
    lfoDepth.gain.value = 0.028;
    lfo.connect(lfoDepth);
    lfoDepth.connect(gain.gain);
    lfo.start();
    const dry = ctx.createGain();
    dry.gain.value = 0.72;
    const wet = ctx.createGain();
    wet.gain.value = 1.15;
    const verb = this.ensureVerb();
    gain.connect(dry);
    dry.connect(this.sfx);
    gain.connect(verb);
    verb.connect(wet);
    wet.connect(this.sfx);
    const sources: AudioScheduledSourceNode[] = [lfo];
    const add = (freq: number, type: OscillatorType, level: number) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      g.gain.value = level;
      osc.connect(g);
      g.connect(gain);
      osc.start();
      sources.push(osc);
    };
    add(23, "sine", 0.72);
    add(32, "sine", 0.9);
    add(46, "sine", 0.42);
    add(64, "sine", 0.12);
    if (this.noise) {
      const air = ctx.createBufferSource();
      const filter = ctx.createBiquadFilter();
      const airGain = ctx.createGain();
      air.buffer = this.noise;
      air.loop = true;
      filter.type = "lowpass";
      filter.frequency.value = 64;
      filter.Q.value = 0.4;
      airGain.gain.value = 0.14;
      air.connect(filter);
      filter.connect(airGain);
      airGain.connect(gain);
      air.start();
      sources.push(air);
    }
    this.humGain = gain;
    this.humDry = dry;
    this.humWet = wet;
    this.humSources = sources;
  }

  releaseHum() {
    if (!this.ctx || !this.humGain) return;
    const now = this.ctx.currentTime;
    const gain = this.humGain;
    const dry = this.humDry;
    const wet = this.humWet;
    const sources = this.humSources;
    this.humGain = null;
    this.humDry = null;
    this.humWet = null;
    this.humSources = [];
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(Math.max(0.0001, gain.gain.value), now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    for (const source of sources) {
      try { source.stop(now + 0.32); } catch { /* already stopped */ }
    }
    if (this.humTimer) window.clearTimeout(this.humTimer);
    this.humTimer = window.setTimeout(() => {
      this.humTimer = 0;
      try { gain.disconnect(); } catch { /* already disconnected */ }
      try { dry?.disconnect(); } catch { /* already disconnected */ }
      try { wet?.disconnect(); } catch { /* already disconnected */ }
      try { this.humVerb?.disconnect(); } catch { /* already disconnected */ }
    }, 4200);
  }

  stopHum() {
    if (this.humTimer) {
      window.clearTimeout(this.humTimer);
      this.humTimer = 0;
    }
    const gain = this.humGain;
    const sources = this.humSources;
    const dry = this.humDry;
    const wet = this.humWet;
    this.humGain = null;
    this.humDry = null;
    this.humWet = null;
    this.humSources = [];
    if (gain) gain.gain.value = 0;
    for (const source of sources) {
      try { source.stop(); } catch { /* already stopped */ }
    }
    try { gain?.disconnect(); } catch { /* already disconnected */ }
    try { dry?.disconnect(); } catch { /* already disconnected */ }
    try { wet?.disconnect(); } catch { /* already disconnected */ }
    try { this.humVerb?.disconnect(); } catch { /* already disconnected */ }
  }

  private ensureVerb() {
    if (this.humVerb && this.humVerb.context === this.ctx) return this.humVerb;
    const ctx = this.ctx!;
    const seconds = 3.6;
    const length = Math.floor(ctx.sampleRate * seconds);
    const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const t = i / length;
        const env = (1 - t) ** 2.2 * Math.exp(-t * 2.6);
        data[i] = (Math.random() * 2 - 1) * env * (ch === 0 ? 1 : 0.86);
      }
    }
    const verb = ctx.createConvolver();
    verb.buffer = impulse;
    verb.normalize = true;
    this.humVerb = verb;
    return verb;
  }

  tick(dt: number, _threat = false) {
    if (!this.scoreStarted || this.parked) return;
    const step = Math.min(0.05, Math.max(0, dt));
    this.musicLevel += (this.musicTarget - this.musicLevel) * (1 - Math.exp(-step / this.musicEase));
    if (this.musicLevel > 0.98) this.musicEase = 3.6;
    const songs = this.tracks();
    const song = songs[this.index];
    if (song && song.ended) this.cutToNext();
    else this.solo();
  }

  private watchPage() {
    if (this.sawPage || typeof document === "undefined") return;
    this.sawPage = true;
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) this.park();
      else this.unpark();
    });
    window.addEventListener("pagehide", () => this.park());
  }

  private park() {
    this.parked = true;
    this.ensureElements();
    for (const song of this.tracks()) {
      try { song.pause(); } catch { /* element not ready */ }
    }
    if (this.ctx && this.ctx.state === "running") void this.ctx.suspend();
  }

  private unpark() {
    this.parked = false;
    if (typeof document !== "undefined" && document.hidden) return;
    if (this.ctx && this.ctx.state === "suspended") void this.ctx.resume();
    if (this.scoreStarted && !this.muted) this.playCurrent();
    this.solo();
  }

  private tone(freq: number, dur: number, type: OscillatorType, gain: number, slide = 0, when = 0, bus: GainNode | null = null) {
    const dest = bus ?? this.sfx;
    if (!this.ctx || !dest || this.muted) return;
    const t = this.ctx.currentTime + when;
    const o = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    filter.type = "lowpass";
    filter.Q.value = 0.7;
    filter.frequency.setValueAtTime(Math.min(9800, Math.max(480, freq * 7)), t);
    filter.frequency.exponentialRampToValueAtTime(Math.max(180, freq * 1.8), t + dur);
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(28, freq + slide), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + Math.min(0.005, dur * 0.2));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(filter);
    filter.connect(g);
    g.connect(dest);
    o.start(t);
    o.stop(t + dur + 0.04);
    if (gain > 0.025 && dur > 0.05) {
      const h = this.ctx.createOscillator();
      const hg = this.ctx.createGain();
      h.type = "sine";
      h.frequency.setValueAtTime(freq * 2, t);
      if (slide) h.frequency.exponentialRampToValueAtTime(Math.max(40, (freq + slide) * 2), t + dur);
      hg.gain.setValueAtTime(0.0001, t);
      hg.gain.exponentialRampToValueAtTime(gain * 0.22, t + 0.016);
      hg.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.8);
      h.connect(hg);
      hg.connect(dest);
      h.start(t);
      h.stop(t + dur + 0.04);
    }
  }

  private noiseSweep(dur: number, gain: number, fromHz: number, toHz: number, q: number, type: BiquadFilterType, when = 0, bus: GainNode | null = null) {
    const dest = bus ?? this.sfx;
    if (!this.ctx || !dest || !this.noise || this.muted) return;
    const t = this.ctx.currentTime + when;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const filter = this.ctx.createBiquadFilter();
    filter.type = type;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(Math.max(40, fromHz), t);
    filter.frequency.exponentialRampToValueAtTime(Math.max(40, toHz), t + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + Math.min(0.004, dur * 0.15));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(dest);
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  private blaster(heavy: boolean) {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    if (now - this.lastZap < (heavy ? 0.11 : 0.055)) return;
    this.lastZap = now;
    if (heavy) {
      this.tone(156, 0.26, "sawtooth", 0.24, -96);
      this.tone(92, 0.3, "sine", 0.4, -38);
      this.tone(62, 0.2, "triangle", 0.16, -16);
      this.noiseSweep(0.18, 0.14, 460, 96, 0.7, "lowpass");
      return;
    }
    this.tone(198, 0.13, "sawtooth", 0.2, -118);
    this.tone(124, 0.15, "sine", 0.32, -58);
    this.noiseSweep(0.09, 0.1, 420, 130, 0.9, "lowpass");
  }

  private arc() {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    if (now - this.lastArc < 0.05) return;
    this.lastArc = now;
    this.tone(142, 0.11, "sawtooth", 0.16, -74);
    this.tone(84, 0.13, "sine", 0.22, -28);
    this.noiseSweep(0.07, 0.08, 360, 110, 0.8, "lowpass");
  }

  private explode(star: boolean) {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    if (now - this.lastBoom < 0.16) return;
    this.lastBoom = now;
    const dur = star ? 1.15 : 0.62;
    this.tone(star ? 90 : 140, dur, "sine", star ? 0.42 : 0.3, star ? -36 : -50);
    this.tone(star ? 240 : 320, dur * 0.35, "triangle", star ? 0.16 : 0.11, -80);
    this.tone(star ? 680 : 860, 0.05, "square", star ? 0.1 : 0.07, -360);
    this.noiseSweep(dur, star ? 0.28 : 0.18, star ? 2800 : 2200, 110, 0.9, "lowpass");
    this.noiseSweep(0.12, star ? 0.16 : 0.1, 4600, 700, 1.6, "highpass");
  }

  private sealShut() {
    if (!this.ctx || !this.sfx || !this.noise || this.muted) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const dur = 6;
    const bus = ctx.createGain();
    bus.gain.setValueAtTime(0.0001, t);
    bus.gain.exponentialRampToValueAtTime(1.15, t + 0.06);
    bus.gain.setValueAtTime(1.15, t + dur - 0.55);
    bus.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    bus.connect(this.sfx);
    const seconds = 2.8;
    const length = Math.floor(ctx.sampleRate * seconds);
    const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const u = i / length;
        data[i] = (Math.random() * 2 - 1) * (1 - u) ** 1.35 * Math.exp(-u * 1.45) * (ch === 0 ? 1 : 0.86);
      }
    }
    const verb = ctx.createConvolver();
    verb.buffer = impulse;
    verb.normalize = true;
    const send = ctx.createGain();
    send.gain.value = 1.35;
    bus.connect(send);
    send.connect(verb);
    verb.connect(this.sfx);
    this.tone(26, dur, "sine", 0.95, -8, 0, bus);
    this.tone(17, dur, "sine", 0.82, -5, 0, bus);
    this.tone(40, dur * 0.92, "sine", 0.46, -16, 0, bus);
    this.tone(52, 1.5, "triangle", 0.22, -24, 0, bus);
    this.noiseSweep(dur, 0.62, 96, 28, 0.4, "lowpass", 0, bus);
    [0.2, 1.35, 2.7, 4.05, 5.25].forEach((when, i) => {
      this.tone(34 - i * 2, 0.95, "sine", 0.72, -14, when, bus);
      this.noiseSweep(0.75, 0.38, 160, 28, 0.42, "lowpass", when, bus);
    });
  }

  private seal() {
    if (!this.ctx || !this.sfx || !this.noise || this.muted) return;
    this.tone(46, 4.8, "sine", 0.78, -28);
    this.tone(30, 5.2, "sine", 0.62, -16);
    this.tone(18, 5.6, "sine", 0.4, -6);
    this.tone(70, 1.6, "triangle", 0.14, -48);
    this.noiseSweep(3.6, 0.42, 180, 26, 0.35, "lowpass");
    this.noiseSweep(0.55, 0.24, 900, 60, 1.5, "lowpass");
  }

  private hole() {
    if (!this.ctx || !this.sfx || !this.noise || this.muted) return;
    const t = this.ctx.currentTime;
    this.tone(48, 3.2, "sine", 0.46, -30);
    this.tone(72, 2.6, "triangle", 0.18, -36);
    this.tone(96, 1.8, "sawtooth", 0.05, -60);
    this.tone(36, 3.2, "sine", 0.28, -12);
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.Q.value = 0.7;
    filter.frequency.setValueAtTime(420, t);
    filter.frequency.exponentialRampToValueAtTime(40, t + 3);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.32, t + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 3.1);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.sfx);
    src.start(t);
    src.stop(t + 3.15);
    this.noiseSweep(0.9, 0.12, 2800, 180, 1.2, "highpass", 0.35);
  }

  private gammaBurst() {
    if (!this.ctx || !this.sfx || !this.noise || this.muted) return;
    const t = this.ctx.currentTime;
    const dur = 7;
    this.tone(32, dur, "sine", 0.62, -4);
    this.tone(46, 6.4, "sine", 0.4, -16);
    this.tone(24, dur, "triangle", 0.22, 4);
    [0, 0.72, 1.7, 3.35, 5.05].forEach((when, i) => {
      this.tone(54 - i * 4, 1.35, "sine", 0.48, -22, when);
      this.tone(88 - i * 6, 0.55, "sawtooth", 0.1, -40, when);
      this.noiseSweep(1.15, 0.3, 520, 42, 0.55, "lowpass", when);
    });
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    const low = this.ctx.createBiquadFilter();
    low.type = "lowpass";
    low.Q.value = 0.55;
    low.frequency.setValueAtTime(160, t);
    low.frequency.linearRampToValueAtTime(70, t + 1.6);
    low.frequency.linearRampToValueAtTime(240, t + 3.1);
    low.frequency.linearRampToValueAtTime(48, t + dur);
    const howl = this.ctx.createBiquadFilter();
    howl.type = "bandpass";
    howl.Q.value = 0.8;
    howl.frequency.setValueAtTime(110, t);
    howl.frequency.linearRampToValueAtTime(180, t + 2.2);
    howl.frequency.linearRampToValueAtTime(64, t + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.46, t + 0.28);
    g.gain.linearRampToValueAtTime(0.34, t + 1.8);
    g.gain.linearRampToValueAtTime(0.52, t + 3.3);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const howlGain = this.ctx.createGain();
    howlGain.gain.value = 0.28;
    src.connect(low);
    low.connect(g);
    src.connect(howl);
    howl.connect(howlGain);
    howlGain.connect(g);
    g.connect(this.sfx);
    src.start(t);
    src.stop(t + dur + 0.05);
    this.tone(60, 2.8, "sawtooth", 0.09, 50, 0.15);
    this.tone(40, 4.2, "sine", 0.36, -12, 2.4);
    this.noiseSweep(5.6, 0.16, 260, 40, 0.7, "lowpass", 0.5);
  }

  private burnOut() {
    this.tone(196, 1.3, "sine", 0.1, -90);
    this.tone(98, 1.6, "triangle", 0.08, -30);
    this.noiseSweep(1.3, 0.1, 700, 70, 0.7, "lowpass");
  }

  private clink(when: number, freq: number) {
    if (!this.ctx || !this.sfx || this.muted) return;
    const t = this.ctx.currentTime + when;
    const o = this.ctx.createOscillator();
    const hp = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    o.type = "square";
    o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(400, freq * 0.62), t + 0.045);
    hp.type = "highpass";
    hp.frequency.value = 1400;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.2, t + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
    o.connect(hp);
    hp.connect(g);
    g.connect(this.sfx);
    o.start(t);
    o.stop(t + 0.08);
    const ring = this.ctx.createOscillator();
    const rg = this.ctx.createGain();
    ring.type = "triangle";
    ring.frequency.setValueAtTime(freq * 2.41, t);
    ring.frequency.exponentialRampToValueAtTime(freq * 1.7, t + 0.04);
    rg.gain.setValueAtTime(0.07, t);
    rg.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    ring.connect(rg);
    rg.connect(this.sfx);
    ring.start(t);
    ring.stop(t + 0.06);
    this.noiseSweep(0.018, 0.09, 7200, 2400, 3.2, "highpass", when);
  }

  private out(bus: AudioNode) {
    if (!this.ctx || this.cueScale >= 0.999) return bus;
    const trim = this.ctx.createGain();
    trim.gain.value = this.cueScale;
    trim.connect(bus);
    return trim;
  }

  private goldChime() {
    const bus = this.out(this.loot ?? this.sfx!);
    if (!this.ctx || !bus || this.muted) return;
    const t = this.ctx.currentTime;
    const body = this.ctx.createOscillator();
    const sub = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    const sg = this.ctx.createGain();
    const f = this.ctx.createBiquadFilter();
    body.type = "sine";
    sub.type = "sine";
    body.frequency.setValueAtTime(110, t);
    sub.frequency.setValueAtTime(55, t);
    f.type = "lowpass";
    f.frequency.setValueAtTime(280, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.17, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
    sg.gain.setValueAtTime(0.0001, t);
    sg.gain.exponentialRampToValueAtTime(0.14, t + 0.04);
    sg.gain.exponentialRampToValueAtTime(0.0001, t + 0.48);
    body.connect(f);
    f.connect(g);
    g.connect(bus);
    sub.connect(sg);
    sg.connect(bus);
    body.start(t);
    sub.start(t);
    body.stop(t + 0.46);
    sub.stop(t + 0.5);
  }

  private shine() {
    const bus = this.out(this.loot ?? this.sfx!);
    if (!this.ctx || !bus || this.muted) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(1254, t);
    o.frequency.exponentialRampToValueAtTime(3762, t + 0.38);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.094, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
    o.connect(g);
    g.connect(bus);
    o.start(t);
    o.stop(t + 0.44);
    [0, 0.07, 0.14, 0.22].forEach((when, i) => {
      this.tone(1870 + i * 267, 0.09, "sine", 0.047, 320, when, bus);
    });
    this.tone(175, 0.28, "sine", 0.06, -18, 0, bus);
    this.noiseSweep(0.2, 0.03, 2800, 6400, 0.7, "lowpass", 0.04, bus);
  }

  private techno() {
    const bus = this.out(this.loot ?? this.sfx!);
    if (!this.ctx || !bus || this.muted) return;
    const t0 = this.ctx.currentTime;
    const notes = [139, 176, 210];
    notes.forEach((freq, i) => {
      const t = t0 + i * 0.07;
      const o = this.ctx!.createOscillator();
      const sub = this.ctx!.createOscillator();
      const g = this.ctx!.createGain();
      const sg = this.ctx!.createGain();
      const f = this.ctx!.createBiquadFilter();
      o.type = "triangle";
      sub.type = "sine";
      o.frequency.setValueAtTime(freq, t);
      o.frequency.exponentialRampToValueAtTime(freq * 1.04, t + 0.08);
      sub.frequency.setValueAtTime(freq / 2, t);
      f.type = "lowpass";
      f.frequency.setValueAtTime(520, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.153, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      sg.gain.setValueAtTime(0.0001, t);
      sg.gain.exponentialRampToValueAtTime(0.085, t + 0.02);
      sg.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      o.connect(f);
      f.connect(g);
      g.connect(bus);
      sub.connect(sg);
      sg.connect(bus);
      o.start(t);
      sub.start(t);
      o.stop(t + 0.18);
      sub.stop(t + 0.2);
    });
  }

  private gemChime() {
    this.tone(1680, 0.07, "sine", 0.14, 240);
    this.tone(2320, 0.05, "triangle", 0.07, 140);
  }

  private he3Cell() {
    this.tone(260, 0.12, "sine", 0.16, 40);
    this.tone(520, 0.06, "triangle", 0.06, 30);
    this.noiseSweep(0.08, 0.06, 1400, 360, 1.2, "bandpass");
  }

  private impact() {
    if (!this.ctx || !this.sfx || !this.noise || this.muted) return;
    const t = this.ctx.currentTime;
    if (t - this.lastImpact < 0.09) return;
    this.lastImpact = t;
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 1;
    bus.connect(this.sfx);

    const sub = ctx.createOscillator();
    const sg = ctx.createGain();
    sub.type = "sine";
    sub.frequency.setValueAtTime(74, t);
    sub.frequency.exponentialRampToValueAtTime(32, t + 0.22);
    sg.gain.setValueAtTime(0.0001, t);
    sg.gain.exponentialRampToValueAtTime(0.5, t + 0.008);
    sg.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
    sub.connect(sg);
    sg.connect(bus);
    sub.start(t);
    sub.stop(t + 0.28);

    const body = ctx.createOscillator();
    const bg = ctx.createGain();
    body.type = "sine";
    body.frequency.setValueAtTime(44, t);
    body.frequency.exponentialRampToValueAtTime(26, t + 0.28);
    bg.gain.setValueAtTime(0.0001, t);
    bg.gain.exponentialRampToValueAtTime(0.28, t + 0.012);
    bg.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    body.connect(bg);
    bg.connect(bus);
    body.start(t);
    body.stop(t + 0.32);

    const air = ctx.createBufferSource();
    const lp = ctx.createBiquadFilter();
    const ng = ctx.createGain();
    air.buffer = this.noise;
    lp.type = "lowpass";
    lp.Q.value = 0.55;
    lp.frequency.setValueAtTime(240, t);
    lp.frequency.exponentialRampToValueAtTime(64, t + 0.18);
    ng.gain.setValueAtTime(0.0001, t);
    ng.gain.exponentialRampToValueAtTime(0.36, t + 0.005);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
    air.connect(lp);
    lp.connect(ng);
    ng.connect(bus);
    air.start(t);
    air.stop(t + 0.22);

    const click = ctx.createBufferSource();
    const bp = ctx.createBiquadFilter();
    const cg = ctx.createGain();
    click.buffer = this.noise;
    bp.type = "lowpass";
    bp.frequency.value = 420;
    bp.Q.value = 0.4;
    cg.gain.setValueAtTime(0.0001, t);
    cg.gain.exponentialRampToValueAtTime(0.16, t + 0.002);
    cg.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
    click.connect(bp);
    bp.connect(cg);
    cg.connect(bus);
    click.start(t);
    click.stop(t + 0.05);

    const damp = ctx.createBiquadFilter();
    damp.type = "lowpass";
    damp.frequency.value = 780;
    const wet = ctx.createGain();
    wet.gain.value = 0.72;
    damp.connect(wet);
    wet.connect(this.sfx);
    const taps = [0.042, 0.074, 0.116, 0.162];
    const levels = [0.34, 0.22, 0.13, 0.07];
    for (let i = 0; i < taps.length; i++) {
      const delay = ctx.createDelay();
      const tap = ctx.createGain();
      delay.delayTime.value = taps[i]!;
      tap.gain.value = levels[i]!;
      bus.connect(delay);
      delay.connect(tap);
      tap.connect(damp);
    }
  }

  foot(material = "grass", step = 0) {
    if (!this.ctx || !this.sfx || !this.noise || this.muted) return;
    if (material === "water") return;
    const t = this.ctx.currentTime;
    if (t - this.lastFoot < 0.09) return;
    this.lastFoot = t;
    const ctx = this.ctx;
    const mats: Record<string, { noise: number; q: number; ng: number; thump: number; tg: number; dur: number; ring: number }> = {
      grass: { noise: 150, q: 0.55, ng: 0.04, thump: 58, tg: 0.018, dur: 0.09, ring: 0 },
      moss: { noise: 120, q: 0.45, ng: 0.046, thump: 48, tg: 0.02, dur: 0.11, ring: 0 },
      soil: { noise: 100, q: 0.4, ng: 0.05, thump: 46, tg: 0.024, dur: 0.1, ring: 0 },
      sand: { noise: 280, q: 0.35, ng: 0.055, thump: 64, tg: 0.01, dur: 0.055, ring: 0 },
      gravel: { noise: 360, q: 1.3, ng: 0.048, thump: 96, tg: 0.016, dur: 0.045, ring: 0 },
      stone: { noise: 480, q: 1.6, ng: 0.032, thump: 118, tg: 0.028, dur: 0.04, ring: 0 },
      cut: { noise: 760, q: 2.4, ng: 0.026, thump: 168, tg: 0.03, dur: 0.038, ring: 0 },
      wood: { noise: 240, q: 1.15, ng: 0.028, thump: 150, tg: 0.034, dur: 0.085, ring: 0.12 },
      metal: { noise: 1600, q: 5, ng: 0.02, thump: 240, tg: 0.016, dur: 0.06, ring: 0.35 },
      deck: { noise: 2100, q: 7, ng: 0.016, thump: 310, tg: 0.014, dur: 0.09, ring: 0.5 },
      crystal: { noise: 2400, q: 9, ng: 0.014, thump: 920, tg: 0.012, dur: 0.11, ring: 0.7 },
    };
    const m = mats[material] || mats.grass;
    const side = step % 2 ? 0.94 : 1;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = m.noise * side;
    bp.Q.value = m.q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(m.ng, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + m.dur);
    src.connect(bp);
    bp.connect(g);
    g.connect(this.sfx);
    src.start(t);
    src.stop(t + m.dur + 0.02);
    const thump = ctx.createOscillator();
    const tg = ctx.createGain();
    thump.type = material === "metal" || material === "deck" || material === "crystal" ? "sine" : "triangle";
    thump.frequency.setValueAtTime(m.thump * side, t);
    if (m.ring > 0) thump.frequency.exponentialRampToValueAtTime(Math.max(40, m.thump * side * (1 - m.ring * 0.35)), t + m.dur);
    tg.gain.setValueAtTime(0.0001, t);
    tg.gain.exponentialRampToValueAtTime(m.tg, t + 0.005);
    tg.gain.exponentialRampToValueAtTime(0.0001, t + m.dur);
    thump.connect(tg);
    tg.connect(this.sfx);
    thump.start(t);
    thump.stop(t + m.dur + 0.02);
  }

  setFly(level: number) {
    const next = Math.max(0, Math.min(1, level));
    this.flyLevel = next;
    if (next > 0.02) {
      if (this.flyStop) {
        window.clearTimeout(this.flyStop);
        this.flyStop = 0;
      }
      this.startFly();
    }
    if (this.flyGain && this.ctx) {
      this.flyGain.gain.setTargetAtTime(Math.max(0.0001, next * 0.008), this.ctx.currentTime, next > 0.02 ? 0.34 : 0.26);
    }
    if (next <= 0.02 && this.flyOn) {
      if (this.flyStop) window.clearTimeout(this.flyStop);
      this.flyStop = window.setTimeout(() => {
        this.flyStop = 0;
        if (this.flyLevel <= 0.02) this.stopFly();
      }, 560);
    }
  }

  private attackVerb: ConvolverNode | null = null;

  private ensureAttackVerb() {
    if (this.attackVerb && this.ctx && this.attackVerb.context === this.ctx) return this.attackVerb;
    if (!this.ctx || !this.sfx) return null;
    const ctx = this.ctx;
    const seconds = 1.85;
    const length = Math.floor(ctx.sampleRate * seconds);
    const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const t = i / length;
        const env = (1 - t) ** 2.2 * Math.exp(-t * 2.8);
        data[i] = (Math.random() * 2 - 1) * env * (ch === 0 ? 1 : 0.84);
      }
    }
    const verb = ctx.createConvolver();
    verb.buffer = impulse;
    verb.normalize = true;
    verb.connect(this.sfx);
    this.attackVerb = verb;
    return verb;
  }

  private attackTail() {
    if (!this.ctx || !this.sfx) return null;
    const verb = this.ensureAttackVerb();
    if (!verb) return null;
    const bus = this.ctx.createGain();
    bus.gain.value = 1;
    bus.connect(this.sfx);
    const send = this.ctx.createGain();
    send.gain.value = 0.72;
    bus.connect(send);
    send.connect(verb);
    return bus;
  }

  private ringBed(gain: GainNode | null, sources: AudioScheduledSourceNode[], seconds = 1.75) {
    if (!gain || !this.ctx || !this.sfx) {
      this.hushBed(gain, sources);
      return;
    }
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const verb = this.ensureAttackVerb();
    try { gain.disconnect(); } catch { /* already off the dry bus */ }
    const dry = ctx.createGain();
    dry.gain.setValueAtTime(1, now);
    dry.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
    gain.connect(dry);
    dry.connect(this.sfx);
    const send = ctx.createGain();
    send.gain.setValueAtTime(0.9, now);
    send.gain.exponentialRampToValueAtTime(0.0001, now + seconds);
    gain.connect(send);
    if (verb) send.connect(verb);
    window.setTimeout(() => {
      this.hushBed(gain, sources);
      try { dry.disconnect(); } catch { /* already quiet */ }
      try { send.disconnect(); } catch { /* already quiet */ }
    }, seconds * 1000 + 90);
  }

  private hushBed(gain: GainNode | null, sources: AudioScheduledSourceNode[]) {
    const now = this.ctx ? this.ctx.currentTime : 0;
    for (const source of sources) {
      try { source.disconnect(); } catch { /* already quiet */ }
      try { source.stop(now); } catch { /* already stopped */ }
    }
    if (!gain) return;
    try {
      if (this.ctx) {
        gain.gain.cancelScheduledValues(now);
        gain.gain.setValueAtTime(0.0001, now);
      }
      gain.disconnect();
    } catch { /* already quiet */ }
  }

  setPower(level: number, quiet = false) {
    const next = Math.max(0, Math.min(1, level));
    this.powerLevel = next;
    if (next <= 0.02) {
      this.stopPower();
      return;
    }
    if (this.powerStop) {
      window.clearTimeout(this.powerStop);
      this.powerStop = 0;
    }
    this.startPower();
    if (this.powerGain && this.ctx) {
      const now = this.ctx.currentTime;
      const vol = (0.46 + next * 0.62) * (quiet ? 0.5 : 1);
      this.powerGain.gain.setTargetAtTime(vol, now, 0.1);
      const osc = this.powerSources[0];
      if (osc && "frequency" in osc) {
        (osc as OscillatorNode).frequency.setTargetAtTime(28 + next * 18, now, 0.28);
      }
      const body = this.powerSources[2];
      if (body && "frequency" in body) {
        (body as OscillatorNode).frequency.setTargetAtTime(18 + next * 10, now, 0.28);
      }
    }
  }

  private startPower() {
    if (this.powerOn || this.muted) return;
    this.unlock();
    if (!this.ctx || !this.sfx || !this.noise) return;
    this.powerOn = true;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.connect(this.sfx);
    const tone = ctx.createOscillator();
    const toneGain = ctx.createGain();
    tone.type = "sine";
    tone.frequency.value = 32;
    toneGain.gain.value = 0.85;
    tone.connect(toneGain);
    toneGain.connect(gain);
    tone.start();
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = "sine";
    sub.frequency.value = 20;
    subGain.gain.value = 0.7;
    sub.connect(subGain);
    subGain.connect(gain);
    sub.start();
    const air = ctx.createBufferSource();
    const bp = ctx.createBiquadFilter();
    const airGain = ctx.createGain();
    air.buffer = this.noise;
    air.loop = true;
    bp.type = "lowpass";
    bp.frequency.value = 110;
    bp.Q.value = 0.6;
    airGain.gain.value = 0.42;
    air.connect(bp);
    bp.connect(airGain);
    airGain.connect(gain);
    air.start();
    const wind = ctx.createGain();
    wind.gain.setValueAtTime(0.16, now);
    const gust = ctx.createOscillator();
    const gustDepth = ctx.createGain();
    gust.frequency.value = 0.46;
    gustDepth.gain.value = 0.08;
    gust.connect(gustDepth);
    gustDepth.connect(wind.gain);
    gust.start();
    const flutter = ctx.createOscillator();
    const flutterDepth = ctx.createGain();
    flutter.frequency.value = 2.8;
    flutterDepth.gain.value = 0.025;
    flutter.connect(flutterDepth);
    flutterDepth.connect(wind.gain);
    flutter.start();
    const rush = ctx.createBufferSource();
    const rushFilter = ctx.createBiquadFilter();
    const rushGain = ctx.createGain();
    rush.buffer = this.noise;
    rush.loop = true;
    rushFilter.type = "bandpass";
    rushFilter.frequency.value = 760;
    rushFilter.Q.value = 0.42;
    rushGain.gain.value = 0.28;
    rush.connect(rushFilter);
    rushFilter.connect(rushGain);
    rushGain.connect(wind);
    rush.start();
    const sweep = ctx.createOscillator();
    const sweepDepth = ctx.createGain();
    sweep.frequency.value = 0.31;
    sweepDepth.gain.value = 320;
    sweep.connect(sweepDepth);
    sweepDepth.connect(rushFilter.frequency);
    sweep.start();
    const wash = ctx.createBufferSource();
    const washFilter = ctx.createBiquadFilter();
    const washGain = ctx.createGain();
    wash.buffer = this.noise;
    wash.loop = true;
    washFilter.type = "lowpass";
    washFilter.frequency.value = 380;
    washFilter.Q.value = 0.35;
    washGain.gain.value = 0.18;
    wash.connect(washFilter);
    washFilter.connect(washGain);
    washGain.connect(wind);
    wash.start();
    wind.connect(gain);
    this.powerGain = gain;
    this.powerSources = [tone, air, sub, gust, flutter, rush, sweep, wash];
  }

  private stopPower() {
    if (this.powerStop) {
      window.clearTimeout(this.powerStop);
      this.powerStop = 0;
    }
    if (!this.powerOn && !this.powerGain) return;
    this.powerOn = false;
    const gain = this.powerGain;
    const sources = this.powerSources;
    this.powerGain = null;
    this.powerSources = [];
    this.hushBed(gain, sources);
  }

  private surge() {
    this.tone(196, 0.18, "sine", 0.055, 70);
    this.tone(392, 0.12, "triangle", 0.028, 30);
    this.noiseSweep(0.16, 0.035, 900, 220, 0.8, "lowpass");
  }

  private chargePip(step: number) {
    const freq = step <= 1 ? 74 : step === 2 ? 92 : 118;
    this.tone(freq, 0.24, "sine", step === 3 ? 0.46 : 0.34, 18);
    this.tone(freq * 0.5, 0.3, "sine", 0.26, 8);
    this.noiseSweep(0.14, 0.16, 640, 160, 0.55, "lowpass");
  }

  private shockPush() {
    this.tone(42, 0.7, "sine", 0.62, -22);
    this.tone(78, 0.42, "triangle", 0.28, -30);
    this.noiseSweep(0.55, 0.48, 180, 720, 0.45, "bandpass");
    this.noiseSweep(0.28, 0.32, 1400, 180, 0.7, "lowpass");
  }

  private shockKi() {
    this.tone(64, 0.48, "sine", 0.5, -24);
    this.tone(220, 0.32, "sawtooth", 0.26, 180);
    this.tone(440, 0.16, "square", 0.12, -160);
    this.noiseSweep(0.22, 0.34, 2400, 420, 1.4, "bandpass");
    this.noiseSweep(0.4, 0.28, 900, 90, 0.6, "lowpass");
  }

  private shockFire() {
    this.campfire(0.62, 0.92);
  }

  private pushBlast(heavy: boolean) {
    if (heavy) {
      this.chargedPush();
      return;
    }
    this.tone(96, 0.18, "sine", 0.4, -36);
    this.noiseSweep(0.22, 0.52, 240, 1500, 0.7, "bandpass");
    this.noiseSweep(0.1, 0.26, 900, 260, 0.8, "lowpass");
  }

  private armPush() {
    if (!this.ctx || this.pushBuffer || this.pushLoading) return;
    const ctx = this.ctx;
    this.pushLoading = fetch("/sfx/charged-push.mp3")
      .then((res) => res.arrayBuffer())
      .then((buf) => ctx.decodeAudioData(buf))
      .then((audio) => {
        this.pushBuffer = audio;
        return audio;
      })
      .catch(() => {
        this.pushLoading = null;
        return null;
      });
  }

  private chargedPush() {
    if (!this.ctx || !this.sfx || this.muted) return;
    const ctx = this.ctx;
    const start = (buffer: AudioBuffer) => {
      if (!this.sfx) return;
      if (this.pushSrc) {
        try { this.pushSrc.stop(); } catch { /* already finished */ }
        this.pushSrc = null;
      }
      const src = ctx.createBufferSource();
      const gain = ctx.createGain();
      src.buffer = buffer;
      const peak = 0.84;
      const span = 2.9;
      const offset = Math.min(peak, Math.max(0, buffer.duration - 0.12));
      const when = ctx.currentTime;
      gain.gain.setValueAtTime(0, when);
      gain.gain.linearRampToValueAtTime(0.6, when + 0.012);
      src.connect(gain);
      gain.connect(this.sfx);
      src.onended = () => {
        if (this.pushSrc === src) this.pushSrc = null;
      };
      src.start(when, offset, Math.min(span, Math.max(0.05, buffer.duration - offset)));
      this.pushSrc = src;
    };
    if (this.pushBuffer) {
      start(this.pushBuffer);
      return;
    }
    this.armPush();
    void this.pushLoading?.then((audio) => {
      if (audio) start(audio);
    });
  }

  private kiBlast(beam: boolean) {
    if (!this.ctx || !this.sfx || !this.noise || this.muted) return;
    if (this.kiCut) {
      this.kiCut();
      this.kiCut = null;
    }
    const ctx = this.ctx;
    const t0 = ctx.currentTime;
    const bus = ctx.createGain();
    const tail = this.attackTail();
    bus.connect(tail ?? this.sfx);
    const live: AudioScheduledSourceNode[] = [];
    const track = (node: AudioScheduledSourceNode) => {
      live.push(node);
      return node;
    };
    this.kiCut = () => {
      const now = ctx.currentTime;
      try {
        bus.gain.cancelScheduledValues(now);
        bus.gain.setValueAtTime(Math.max(0.0001, bus.gain.value), now);
        bus.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
      } catch { /* node already gone */ }
      for (const node of live) {
        try { node.stop(now + 0.06); } catch { /* already stopped */ }
      }
    };
    const voice = (type: OscillatorType, freq: number, dur: number, gain: number, slide: number, when: number, flutter = 0) => {
      const t = t0 + when;
      const o = track(ctx.createOscillator());
      const g = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = flutter > 0 ? "bandpass" : "lowpass";
      filter.Q.value = flutter > 0 ? 3.4 : 0.7;
      filter.frequency.setValueAtTime(flutter > 0 ? freq * 2.2 : Math.min(9000, freq * 6), t);
      if (slide) filter.frequency.exponentialRampToValueAtTime(Math.max(80, (freq + slide) * (flutter > 0 ? 1.7 : 1.6)), t + dur);
      o.type = type;
      o.frequency.setValueAtTime(Math.max(28, freq), t);
      if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(28, freq + slide), t + dur);
      if (flutter > 0) {
        const lfo = track(ctx.createOscillator());
        const depth = ctx.createGain();
        lfo.frequency.value = flutter;
        depth.gain.value = Math.abs(freq) * 0.045;
        lfo.connect(depth);
        depth.connect(o.frequency);
        lfo.start(t);
        lfo.stop(t + dur + 0.05);
      }
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gain, t + Math.min(0.03, dur * 0.18));
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(filter);
      filter.connect(g);
      g.connect(bus);
      o.start(t);
      o.stop(t + dur + 0.05);
    };
    const air = (dur: number, gain: number, fromHz: number, toHz: number, q: number, type: BiquadFilterType, when: number) => {
      const t = t0 + when;
      const src = track(ctx.createBufferSource());
      src.buffer = this.noise;
      const filter = ctx.createBiquadFilter();
      filter.type = type;
      filter.Q.value = q;
      filter.frequency.setValueAtTime(Math.max(40, fromHz), t);
      filter.frequency.exponentialRampToValueAtTime(Math.max(40, toHz), t + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gain, t + Math.min(0.02, dur * 0.2));
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(filter);
      filter.connect(g);
      g.connect(bus);
      src.start(t);
      src.stop(t + dur + 0.04);
    };
    if (!beam) {
      const dur = 0.36;
      bus.gain.setValueAtTime(0.0001, t0);
      bus.gain.exponentialRampToValueAtTime(1, t0 + 0.012);
      bus.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      voice("sine", 118, 0.28, 0.4, -62, 0);
      voice("sawtooth", 340, 0.22, 0.18, -180, 0, 11);
      voice("sine", 860, 0.1, 0.1, 420, 0);
      air(0.08, 0.22, 4200, 1400, 1.2, "highpass", 0);
      air(0.3, 0.32, 2100, 280, 1.4, "bandpass", 0.02);
      return;
    }
    const dur = 1.12;
    bus.gain.setValueAtTime(0.0001, t0);
    bus.gain.exponentialRampToValueAtTime(1, t0 + 0.04);
    bus.gain.setValueAtTime(1, t0 + 0.78);
    bus.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    voice("sawtooth", 220, 0.1, 0.16, 640, 0, 14);
    air(0.09, 0.2, 500, 2400, 0.8, "bandpass", 0);
    voice("sine", 58, 0.96, 0.46, -22, 0.06);
    voice("sine", 29, 0.96, 0.28, -8, 0.06);
    voice("sawtooth", 460, 0.9, 0.16, -180, 0.07, 6.5);
    voice("square", 228, 0.84, 0.07, -70, 0.08, 6.5);
    voice("sine", 1480, 0.45, 0.06, -700, 0.08);
    air(0.07, 0.26, 3600, 700, 0.6, "highpass", 0.05);
    air(0.92, 0.3, 1600, 220, 0.85, "bandpass", 0.06);
    air(0.34, 0.16, 700, 70, 0.5, "lowpass", 0.74);
  }

  private campfire(dur: number, body: number) {
    this.tone(42, dur, "sine", body * 0.72, -12);
    this.tone(27, dur * 0.92, "sine", body * 0.48, -6);
    this.noiseSweep(dur, body * 0.9, 220, 64, 0.4, "lowpass");
    this.noiseSweep(dur * 0.86, body * 0.42, 480, 150, 0.55, "bandpass");
    this.noiseSweep(0.07, body * 0.2, 900, 420, 0.7, "bandpass", dur * 0.22);
    this.noiseSweep(0.05, body * 0.14, 1100, 520, 0.8, "bandpass", dur * 0.48);
  }

  private fireBall() {
    if (!this.ctx || !this.sfx || this.muted) return;
    const ctx = this.ctx;
    const start = (buffer: AudioBuffer) => {
      if (!this.sfx) return;
      if (this.fireSrc) {
        try { this.fireSrc.stop(); } catch { /* already finished */ }
        this.fireSrc = null;
      }
      const src = ctx.createBufferSource();
      const gain = ctx.createGain();
      src.buffer = buffer;
      const peak = 0.664;
      const offset = Math.min(peak, Math.max(0, buffer.duration - 0.2));
      const when = ctx.currentTime;
      const hold = Math.min(1.15, Math.max(0.2, buffer.duration - offset));
      gain.gain.setValueAtTime(0.9, when);
      gain.gain.setValueAtTime(0.9, when + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, when + hold);
      src.connect(gain);
      gain.connect(this.sfx);
      src.onended = () => {
        if (this.fireSrc === src) this.fireSrc = null;
      };
      src.start(when, offset, hold);
      this.fireSrc = src;
    };
    if (this.fireBuffer) {
      start(this.fireBuffer);
      return;
    }
    this.armFireball();
    void this.fireLoading?.then((audio) => {
      if (audio) start(audio);
      else this.campfire(0.5, 0.78);
    });
  }

  private armFireball() {
    if (!this.ctx || this.fireBuffer || this.fireLoading) return;
    const ctx = this.ctx;
    this.fireLoading = fetch("/sfx/fireball.mp3")
      .then((res) => res.arrayBuffer())
      .then((buf) => ctx.decodeAudioData(buf))
      .then((audio) => {
        this.fireBuffer = audio;
        return audio;
      })
      .catch(() => {
        this.fireLoading = null;
        return null;
      });
  }

  private flameIgnite() {
    const bus = this.attackTail();
    this.tone(42, 0.26, "sine", 0.45, -12, 0, bus);
    this.tone(27, 0.24, "sine", 0.3, -6, 0, bus);
    this.noiseSweep(0.26, 0.56, 220, 64, 0.4, "lowpass", 0, bus);
    this.noiseSweep(0.22, 0.26, 480, 150, 0.55, "bandpass", 0, bus);
  }

  private iceBolt() {
    this.tone(740, 0.1, "sine", 0.32, 280);
    this.tone(1480, 0.08, "triangle", 0.14, 120);
    this.noiseSweep(0.14, 0.2, 2800, 700, 0.7, "highpass");
  }

  private iceLance() {
    const bus = this.attackTail();
    this.tone(196, 0.36, "sine", 0.42, -70, 0, bus);
    this.tone(620, 0.24, "triangle", 0.22, 160, 0, bus);
    this.noiseSweep(0.32, 0.3, 1600, 420, 0.55, "bandpass", 0, bus);
    this.noiseSweep(0.16, 0.16, 3400, 900, 1.1, "highpass", 0, bus);
  }

  private shockIce() {
    this.tone(160, 0.5, "sine", 0.46, -40);
    this.tone(480, 0.32, "triangle", 0.24, 90);
    this.noiseSweep(0.4, 0.28, 2200, 500, 0.5, "bandpass");
  }

  setFlame(level: number) {
    const next = Math.max(0, Math.min(1, level));
    this.flameLevel = next;
    if (next <= 0.02) {
      this.stopFlame();
      return;
    }
    if (this.flameStop) {
      window.clearTimeout(this.flameStop);
      this.flameStop = 0;
    }
    this.startFlame();
    if (this.flameGain && this.ctx) {
      this.flameGain.gain.setTargetAtTime(0.62 + next * 0.38, this.ctx.currentTime, 0.05);
    }
  }

  private startFlame() {
    if (this.flameOn || this.muted) return;
    this.unlock();
    if (!this.ctx || !this.sfx || !this.noise) return;
    this.flameOn = true;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.connect(this.sfx);
    const sources: AudioScheduledSourceNode[] = [];
    const addNoise = (type: BiquadFilterType, freq: number, q: number, level: number) => {
      const src = ctx.createBufferSource();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();
      src.buffer = this.noise;
      src.loop = true;
      filter.type = type;
      filter.frequency.value = freq;
      filter.Q.value = q;
      g.gain.value = level;
      src.connect(filter);
      filter.connect(g);
      g.connect(gain);
      src.start();
      sources.push(src);
      return filter;
    };
    const roar = addNoise("lowpass", 170, 0.5, 1);
    addNoise("bandpass", 320, 0.42, 0.5);
    const crackle = addNoise("highpass", 640, 0.35, 0.09);
    const body = ctx.createOscillator();
    const bodyGain = ctx.createGain();
    body.type = "sine";
    body.frequency.value = 40;
    bodyGain.gain.value = 0.7;
    body.connect(bodyGain);
    bodyGain.connect(gain);
    body.start();
    sources.push(body);
    const lick = ctx.createOscillator();
    const lickDepth = ctx.createGain();
    lick.frequency.value = 2.6;
    lickDepth.gain.value = 36;
    lick.connect(lickDepth);
    lickDepth.connect(roar.frequency);
    lick.start();
    sources.push(lick);
    const spit = ctx.createOscillator();
    const spitDepth = ctx.createGain();
    spit.frequency.value = 4.4;
    spitDepth.gain.value = 0.06;
    spit.connect(spitDepth);
    spitDepth.connect(gain.gain);
    spit.start();
    sources.push(spit);
    const flutter = ctx.createOscillator();
    const flutterDepth = ctx.createGain();
    flutter.frequency.value = 6.5;
    flutterDepth.gain.value = 70;
    flutter.connect(flutterDepth);
    flutterDepth.connect(crackle.frequency);
    flutter.start();
    sources.push(flutter);
    this.flameGain = gain;
    this.flameSources = sources;
  }

  private stopFlame() {
    if (this.flameStop) {
      window.clearTimeout(this.flameStop);
      this.flameStop = 0;
    }
    if (!this.flameOn && !this.flameGain) return;
    this.flameOn = false;
    const gain = this.flameGain;
    const sources = this.flameSources;
    this.flameGain = null;
    this.flameSources = [];
    this.ringBed(gain, sources, 1.8);
  }

  rumble(power: number, loud: boolean | "land" | "quake" = false) {
    const amount = Math.max(0, Math.min(1, power));
    if (amount <= 0.02) {
      this.stopRumble();
      return;
    }
    this.startRumble();
    if (this.rumbleGain && this.ctx) {
      const scale = loud === "land" ? 2.2 : loud === "quake" ? 1.05 : loud ? 0.62 : 0.2;
      this.rumbleGain.gain.setTargetAtTime(amount * scale, this.ctx.currentTime, 0.05);
    }
  }

  private startRumble() {
    if (this.rumbleOn || this.muted) return;
    this.unlock();
    if (!this.ctx || !this.sfx || !this.noise) return;
    this.rumbleOn = true;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.connect(this.sfx);
    const sources: AudioScheduledSourceNode[] = [];
    const add = (freq: number, type: OscillatorType, level: number) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      g.gain.value = level;
      osc.connect(g);
      g.connect(gain);
      osc.start();
      sources.push(osc);
    };
    add(28, "sine", 0.85);
    add(41, "sine", 0.35);
    add(17, "sine", 0.45);
    const air = ctx.createBufferSource();
    const lp = ctx.createBiquadFilter();
    const ag = ctx.createGain();
    air.buffer = this.noise;
    air.loop = true;
    lp.type = "lowpass";
    lp.frequency.value = 90;
    ag.gain.value = 0.35;
    air.connect(lp);
    lp.connect(ag);
    ag.connect(gain);
    air.start();
    sources.push(air);
    const lfo = ctx.createOscillator();
    const depth = ctx.createGain();
    lfo.frequency.value = 6.5;
    depth.gain.value = 0.04;
    lfo.connect(depth);
    depth.connect(gain.gain);
    lfo.start();
    sources.push(lfo);
    this.rumbleGain = gain;
    this.rumbleSources = sources;
  }

  private stopRumble() {
    if (!this.rumbleOn && !this.rumbleGain) return;
    this.rumbleOn = false;
    const gain = this.rumbleGain;
    const sources = this.rumbleSources;
    this.rumbleGain = null;
    this.rumbleSources = [];
    this.hushBed(gain, sources);
  }

  jet(level: number) {
    const next = Math.max(0, Math.min(1, level));
    this.jetLevel = next;
    if (next > 0.02) {
      if (this.jetStop) {
        window.clearTimeout(this.jetStop);
        this.jetStop = 0;
      }
      this.startJet();
    }
    if (this.jetGain && this.ctx) {
      this.jetGain.gain.setTargetAtTime(Math.max(0.0001, next * 0.95), this.ctx.currentTime, 0.08);
    }
    if (next <= 0.02 && this.jetOn) {
      if (this.jetStop) window.clearTimeout(this.jetStop);
      this.jetStop = window.setTimeout(() => {
        this.jetStop = 0;
        if (this.jetLevel <= 0.02) this.stopJet();
      }, 180);
    }
  }

  private armLanding() {
    if (!this.ctx || this.landBuffer || this.landLoading) return;
    const ctx = this.ctx;
    this.landLoading = fetch("/sfx/landing-air.mp3")
      .then((res) => res.arrayBuffer())
      .then((buf) => ctx.decodeAudioData(buf))
      .then((audio) => {
        this.landBuffer = audio;
        if (this.jetLevel > 0.02 && !this.jetOn) this.playLanding(audio);
        return audio;
      })
      .catch(() => {
        this.landLoading = null;
        return null;
      });
  }

  private playLanding(buffer: AudioBuffer) {
    if (this.jetOn || this.muted || this.jetLevel <= 0.02 || !this.ctx || !this.sfx) return;
    this.jetOn = true;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(Math.max(0.0001, this.jetLevel * 0.95), now);
    gain.connect(this.sfx);
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.connect(gain);
    src.start();
    this.jetGain = gain;
    this.jetSources = [src];
  }

  private startJet() {
    if (this.jetOn || this.muted) return;
    this.unlock();
    if (!this.ctx || !this.sfx) return;
    if (this.landBuffer) {
      this.playLanding(this.landBuffer);
      return;
    }
    this.armLanding();
  }

  private landHit() {
    if (!this.ctx || !this.sfx || !this.noise || this.muted) return;
    const t = this.ctx.currentTime;
    if (t - this.lastImpact < 0.09) return;
    this.lastImpact = t;
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 1;
    bus.connect(this.sfx);

    const sub = ctx.createOscillator();
    const sg = ctx.createGain();
    sub.type = "sine";
    sub.frequency.setValueAtTime(58, t);
    sub.frequency.exponentialRampToValueAtTime(24, t + 0.34);
    sg.gain.setValueAtTime(0.0001, t);
    sg.gain.exponentialRampToValueAtTime(1.15, t + 0.008);
    sg.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
    sub.connect(sg);
    sg.connect(bus);
    sub.start(t);
    sub.stop(t + 0.44);

    const body = ctx.createOscillator();
    const bg = ctx.createGain();
    body.type = "sine";
    body.frequency.setValueAtTime(36, t);
    body.frequency.exponentialRampToValueAtTime(18, t + 0.4);
    bg.gain.setValueAtTime(0.0001, t);
    bg.gain.exponentialRampToValueAtTime(0.78, t + 0.012);
    bg.gain.exponentialRampToValueAtTime(0.0001, t + 0.48);
    body.connect(bg);
    bg.connect(bus);
    body.start(t);
    body.stop(t + 0.5);

    const air = ctx.createBufferSource();
    const lp = ctx.createBiquadFilter();
    const ng = ctx.createGain();
    air.buffer = this.noise;
    lp.type = "lowpass";
    lp.Q.value = 0.5;
    lp.frequency.setValueAtTime(180, t);
    lp.frequency.exponentialRampToValueAtTime(42, t + 0.26);
    ng.gain.setValueAtTime(0.0001, t);
    ng.gain.exponentialRampToValueAtTime(0.92, t + 0.006);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
    air.connect(lp);
    lp.connect(ng);
    ng.connect(bus);
    air.start(t);
    air.stop(t + 0.36);

    const click = ctx.createBufferSource();
    const bp = ctx.createBiquadFilter();
    const cg = ctx.createGain();
    click.buffer = this.noise;
    bp.type = "lowpass";
    bp.frequency.value = 320;
    bp.Q.value = 0.35;
    cg.gain.setValueAtTime(0.0001, t);
    cg.gain.exponentialRampToValueAtTime(0.42, t + 0.002);
    cg.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
    click.connect(bp);
    bp.connect(cg);
    cg.connect(bus);
    click.start(t);
    click.stop(t + 0.07);
  }

  private stopJet() {
    if (!this.jetOn && !this.jetGain) return;
    this.jetOn = false;
    const gain = this.jetGain;
    const sources = this.jetSources;
    this.jetGain = null;
    this.jetSources = [];
    this.hushBed(gain, sources);
  }

  private startFly() {
    if (this.flyOn || this.muted) return;
    this.unlock();
    if (!this.ctx || !this.sfx || !this.noise) return;
    this.flyOn = true;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.connect(this.sfx);
    const air = ctx.createBufferSource();
    const bp = ctx.createBiquadFilter();
    const airGain = ctx.createGain();
    air.buffer = this.noise;
    air.loop = true;
    bp.type = "bandpass";
    bp.frequency.value = 480;
    bp.Q.value = 0.55;
    airGain.gain.value = 0.22;
    air.connect(bp);
    bp.connect(airGain);
    airGain.connect(gain);
    air.start();
    const tone = ctx.createOscillator();
    const toneGain = ctx.createGain();
    tone.type = "sine";
    tone.frequency.value = 92;
    toneGain.gain.value = 0.05;
    tone.connect(toneGain);
    toneGain.connect(gain);
    tone.start();
    this.flyGain = gain;
    this.flySources = [air, tone];
  }

  private stopFly() {
    if (!this.flyOn && !this.flyGain) return;
    this.flyOn = false;
    const gain = this.flyGain;
    const sources = this.flySources;
    this.flyGain = null;
    this.flySources = [];
    if (this.ctx && gain) {
      const now = this.ctx.currentTime;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(Math.max(0.0001, gain.gain.value), now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
      for (const source of sources) {
        try { source.stop(now + 0.22); } catch { /* already stopped */ }
      }
      window.setTimeout(() => {
        try { gain.disconnect(); } catch { /* already disconnected */ }
      }, 280);
      return;
    }
    for (const source of sources) {
      try { source.stop(); } catch { /* already stopped */ }
    }
    try { gain?.disconnect(); } catch { /* already disconnected */ }
  }

  arkStorm(level: number) {
    if (this.muted || level <= 0.02) {
      this.stopArkStorm();
      return;
    }
    this.startArkStorm();
    if (!this.ctx || !this.sfx) return;
    const now = this.ctx.currentTime;
    if (now - this.lastStormCrack >= 0.34) {
      this.lastStormCrack = now;
      this.stormCrack();
    }
  }

  private startArkStorm() {
    if (this.arkOn || this.muted) return;
    this.unlock();
    if (!this.ctx || !this.sfx || !this.noise) return;
    this.arkOn = true;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(1.45, now + 0.08);
    gain.connect(this.sfx);
    const sources: AudioScheduledSourceNode[] = [];
    const roar = ctx.createBufferSource();
    const roarFilter = ctx.createBiquadFilter();
    const roarGain = ctx.createGain();
    roar.buffer = this.noise;
    roar.loop = true;
    roarFilter.type = "lowpass";
    roarFilter.frequency.value = 220;
    roarFilter.Q.value = 0.7;
    roarGain.gain.value = 0.95;
    roar.connect(roarFilter);
    roarFilter.connect(roarGain);
    roarGain.connect(gain);
    roar.start();
    sources.push(roar);
    const hiss = ctx.createBufferSource();
    const hissFilter = ctx.createBiquadFilter();
    const hissGain = ctx.createGain();
    hiss.buffer = this.noise;
    hiss.loop = true;
    hissFilter.type = "bandpass";
    hissFilter.frequency.value = 1400;
    hissFilter.Q.value = 0.55;
    hissGain.gain.value = 0.28;
    hiss.connect(hissFilter);
    hissFilter.connect(hissGain);
    hissGain.connect(gain);
    hiss.start();
    sources.push(hiss);
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = "sine";
    sub.frequency.value = 32;
    subGain.gain.value = 0.72;
    sub.connect(subGain);
    subGain.connect(gain);
    sub.start();
    sources.push(sub);
    const low = ctx.createOscillator();
    const lowGain = ctx.createGain();
    low.type = "sawtooth";
    low.frequency.value = 54;
    lowGain.gain.value = 0.16;
    const lowFilter = ctx.createBiquadFilter();
    lowFilter.type = "lowpass";
    lowFilter.frequency.value = 180;
    low.connect(lowFilter);
    lowFilter.connect(lowGain);
    lowGain.connect(gain);
    low.start();
    sources.push(low);
    const lfo = ctx.createOscillator();
    const depth = ctx.createGain();
    lfo.frequency.value = 7.5;
    depth.gain.value = 90;
    lfo.connect(depth);
    depth.connect(roarFilter.frequency);
    lfo.start();
    sources.push(lfo);
    this.arkGain = gain;
    this.arkSources = sources;
  }

  private stopArkStorm() {
    if (!this.arkOn && !this.arkGain) return;
    this.arkOn = false;
    const gain = this.arkGain;
    const sources = this.arkSources;
    this.arkGain = null;
    this.arkSources = [];
    this.hushBed(gain, sources);
  }

  weather(kind: string) {
    const next = kind === "rain" || kind === "snow" || kind === "leaves" ? kind : "";
    if (!next || this.muted || this.parked) {
      this.stopWeather();
      return;
    }
    if (this.weatherOn && this.weatherKind === next) return;
    if (this.weatherKind !== next) this.stopWeather();
    this.weatherKind = next;
    this.startWeather();
  }

  private ensureWeatherNoise() {
    if (!this.ctx) return null;
    if (this.weatherNoise && this.weatherNoise.sampleRate === this.ctx.sampleRate) return this.weatherNoise;
    const seconds = 6;
    const n = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * seconds), this.ctx.sampleRate);
    const data = n.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    this.weatherNoise = n;
    return n;
  }

  private startWeather() {
    if (this.weatherOn || this.muted || this.parked) return;
    this.unlock();
    if (!this.ctx || !this.sfx || !this.weatherKind) return;
    const noise = this.ensureWeatherNoise();
    if (!noise) return;
    const ctx = this.ctx;
    const kind = this.weatherKind;
    const now = ctx.currentTime;
    const peak = kind === "rain" ? 0.008 : kind === "snow" ? 0.005 : 0.009;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + 0.7);
    gain.connect(this.sfx);
    const sources: AudioScheduledSourceNode[] = [];
    const layer = (type: BiquadFilterType, freq: number, q: number, level: number) => {
      const src = ctx.createBufferSource();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();
      src.buffer = noise;
      src.loop = true;
      filter.type = type;
      filter.frequency.value = freq;
      filter.Q.value = q;
      g.gain.value = level;
      src.connect(filter);
      filter.connect(g);
      g.connect(gain);
      src.start();
      sources.push(src);
      return g;
    };
    if (kind === "rain") {
      layer("highpass", 1500, 0.45, 0.62);
      layer("bandpass", 2600, 0.5, 0.28);
      const lfo = ctx.createOscillator();
      const depth = ctx.createGain();
      lfo.frequency.value = 0.11;
      depth.gain.value = peak * 0.2;
      lfo.connect(depth);
      depth.connect(gain.gain);
      lfo.start();
      sources.push(lfo);
    } else if (kind === "snow") {
      layer("lowpass", 420, 0.35, 0.85);
      layer("lowpass", 160, 0.4, 0.22);
      const lfo = ctx.createOscillator();
      const depth = ctx.createGain();
      lfo.frequency.value = 0.06;
      depth.gain.value = peak * 0.28;
      lfo.connect(depth);
      depth.connect(gain.gain);
      lfo.start();
      sources.push(lfo);
    } else {
      const rustle = layer("bandpass", 1800, 0.7, 0.16);
      layer("highpass", 2200, 0.4, 0.18);
      const lfo = ctx.createOscillator();
      const depth = ctx.createGain();
      lfo.frequency.value = 0.17;
      depth.gain.value = 0.4;
      lfo.connect(depth);
      depth.connect(rustle.gain);
      lfo.start();
      sources.push(lfo);
      const slow = ctx.createOscillator();
      const slowDepth = ctx.createGain();
      slow.frequency.value = 0.07;
      slowDepth.gain.value = 0.2;
      slow.connect(slowDepth);
      slowDepth.connect(rustle.gain);
      slow.start();
      sources.push(slow);
    }
    this.weatherOn = true;
    this.weatherGain = gain;
    this.weatherSources = sources;
  }

  private stopWeather() {
    if (!this.weatherOn && !this.weatherGain) return;
    this.weatherOn = false;
    this.weatherKind = "";
    const gain = this.weatherGain;
    const sources = this.weatherSources;
    this.weatherGain = null;
    this.weatherSources = [];
    if (this.ctx && gain) {
      const now = this.ctx.currentTime;
      try {
        gain.gain.cancelScheduledValues(now);
        gain.gain.setValueAtTime(Math.max(0.0001, gain.gain.value), now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      } catch { /* already quiet */ }
      window.setTimeout(() => {
        for (const source of sources) {
          try { source.stop(); } catch { /* already stopped */ }
        }
        try { gain.disconnect(); } catch { /* already quiet */ }
      }, 520);
      return;
    }
    this.hushBed(gain, sources);
  }

  private stormCrack() {
    if (!this.ctx || !this.sfx || this.muted) return;
    this.tone(78, 0.22, "sawtooth", 0.42, -40);
    this.tone(42, 0.48, "sine", 0.62, -12);
    this.noiseSweep(0.2, 0.7, 5200, 90, 0.55, "lowpass");
    this.noiseSweep(0.08, 0.38, 6400, 900, 1.3, "highpass");
  }

  private armBolt() {
    if (!this.ctx || this.boltBuffer || this.boltLoading) return;
    const ctx = this.ctx;
    this.boltLoading = fetch("/sfx/lightning-strike.mp3")
      .then((res) => res.arrayBuffer())
      .then((buf) => ctx.decodeAudioData(buf))
      .then((audio) => {
        this.boltBuffer = audio;
        return audio;
      })
      .catch(() => {
        this.boltLoading = null;
        return null;
      });
  }

  private strikeBolt() {
    if (!this.ctx || !this.sfx || this.muted) return;
    const now = this.ctx.currentTime;
    if (now - this.lastArkCrack < 0.18) return;
    this.lastArkCrack = now;
    const ctx = this.ctx;
    const start = (buffer: AudioBuffer) => {
      if (!this.sfx) return;
      if (this.boltSrc) {
        try { this.boltSrc.stop(); } catch { /* already finished */ }
        this.boltSrc = null;
      }
      const src = ctx.createBufferSource();
      const gain = ctx.createGain();
      src.buffer = buffer;
      const peak = 0.3;
      const span = 3;
      const offset = Math.min(peak, Math.max(0, buffer.duration - 0.2));
      const when = ctx.currentTime;
      gain.gain.setValueAtTime(0, when);
      gain.gain.linearRampToValueAtTime(0.6, when + 0.008);
      src.connect(gain);
      gain.connect(this.sfx);
      src.onended = () => {
        if (this.boltSrc === src) this.boltSrc = null;
      };
      src.start(when, offset, Math.min(span, Math.max(0.05, buffer.duration - offset)));
      this.boltSrc = src;
    };
    if (this.boltBuffer) {
      start(this.boltBuffer);
      return;
    }
    this.armBolt();
    void this.boltLoading?.then((audio) => {
      if (audio) start(audio);
    });
  }

  private arkCrack() {
    if (!this.ctx || !this.sfx || !this.noise || this.muted) return;
    const now = this.ctx.currentTime;
    if (now - this.lastArkCrack < 0.18) return;
    this.lastArkCrack = now;
    const ctx = this.ctx;
    const dest = this.sfx;
    const snap = (when: number, dur: number, level: number, hp: number) => {
      const src = ctx.createBufferSource();
      src.buffer = this.noise;
      const filter = ctx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.value = hp;
      filter.Q.value = 0.45;
      const g = ctx.createGain();
      const t = now + when;
      g.gain.setValueAtTime(level, t);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0001, level * 0.15), t + dur * 0.22);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(filter);
      filter.connect(g);
      g.connect(dest);
      src.start(t);
      src.stop(t + dur + 0.02);
    };
    snap(0, 0.028, 1.05, 2400);
    snap(0.007, 0.05, 0.62, 1100);
    snap(0.034, 0.04, 0.28, 1800);
    snap(0.07, 0.03, 0.16, 2600);
    const rumble = ctx.createBufferSource();
    rumble.buffer = this.noise;
    const low = ctx.createBiquadFilter();
    low.type = "lowpass";
    low.frequency.setValueAtTime(220, now);
    low.frequency.exponentialRampToValueAtTime(55, now + 0.7);
    const body = ctx.createBiquadFilter();
    body.type = "peaking";
    body.frequency.value = 78;
    body.Q.value = 0.8;
    body.gain.value = 7;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.72, now + 0.018);
    g.gain.exponentialRampToValueAtTime(0.28, now + 0.22);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);
    rumble.connect(low);
    low.connect(body);
    body.connect(g);
    g.connect(dest);
    rumble.start(now);
    rumble.stop(now + 1.2);
  }

  private scream() {
    if (!this.ctx || !this.sfx || this.muted) return;
    const now = this.ctx.currentTime;
    if (now - this.lastScream < 0.45) return;
    this.lastScream = now;
    this.tone(460, 0.1, "sawtooth", 0.2, 180);
    this.tone(640, 0.2, "sawtooth", 0.16, -280, 0.09);
    this.tone(310, 0.22, "triangle", 0.08, -90, 0.12);
    this.noiseSweep(0.09, 0.2, 3400, 700, 1.1, "highpass");
  }

  private armGold() {
    if (!this.ctx || this.goldBuffer || this.goldLoading) return;
    const ctx = this.ctx;
    this.goldLoading = fetch("/sfx/gold-loot.mp3")
      .then((res) => res.arrayBuffer())
      .then((buf) => ctx.decodeAudioData(buf))
      .then((audio) => {
        this.goldBuffer = audio;
        return audio;
      })
      .catch(() => {
        this.goldLoading = null;
        return null;
      });
  }

  private goldLoot() {
    if (!this.ctx || !this.sfx || this.muted) return;
    const ctx = this.ctx;
    const level = 0.9 * this.cueScale;
    const dest = this.sfx;
    const start = (buffer: AudioBuffer) => {
      if (!dest) return;
      if (this.goldSrc) {
        try { this.goldSrc.stop(); } catch { /* already finished */ }
        this.goldSrc = null;
      }
      const src = ctx.createBufferSource();
      const gain = ctx.createGain();
      src.buffer = buffer;
      gain.gain.value = level;
      src.connect(gain);
      gain.connect(dest);
      src.onended = () => {
        if (this.goldSrc === src) this.goldSrc = null;
      };
      src.start();
      this.goldSrc = src;
    };
    if (this.goldBuffer) {
      start(this.goldBuffer);
      return;
    }
    this.armGold();
    void this.goldLoading?.then((audio) => {
      if (audio) start(audio);
    });
  }

  private armSonic() {
    if (!this.ctx || this.sonicBuffer || this.sonicLoading) return;
    const ctx = this.ctx;
    this.sonicLoading = fetch("/sfx/sonic-boom.mp3")
      .then((res) => res.arrayBuffer())
      .then((buf) => ctx.decodeAudioData(buf))
      .then((audio) => {
        this.sonicBuffer = audio;
        return audio;
      })
      .catch(() => {
        this.sonicLoading = null;
        return null;
      });
  }

  private sonicBoom(level = 0.35) {
    if (!this.ctx || !this.sfx || this.muted) return;
    const ctx = this.ctx;
    const start = (buffer: AudioBuffer) => {
      if (!this.sfx) return;
      if (this.sonicSrc) {
        try { this.sonicSrc.stop(); } catch { /* already finished */ }
        this.sonicSrc = null;
      }
      const src = ctx.createBufferSource();
      const gain = ctx.createGain();
      src.buffer = buffer;
      src.playbackRate.value = 0.86;
      gain.gain.value = level;
      src.connect(gain);
      gain.connect(this.sfx);
      src.onended = () => {
        if (this.sonicSrc === src) this.sonicSrc = null;
      };
      const peak = 2.22;
      const offset = Math.min(peak, Math.max(0, buffer.duration - 0.08));
      src.start(0, offset);
      this.sonicSrc = src;
    };
    if (this.sonicBuffer) {
      start(this.sonicBuffer);
      return;
    }
    this.armSonic();
    void this.sonicLoading?.then((audio) => {
      if (audio) start(audio);
    });
  }

  play(type: string, scale = 1) {
    this.cueScale = scale;
    if (type === "hum") {
      this.startHum();
      return;
    }
    if (type === "hum-off") {
      this.releaseHum();
      return;
    }
    if (type === "sonic-arm") {
      this.armSonic();
      return;
    }
    if (!this.ctx || this.muted) return;
    if (this.ctx.state === "suspended") void this.ctx.resume();
    if (type === "absorb" || type === "ascend") {
      this.tone(320, 0.12, "sine", 0.28, 140);
      this.tone(480, 0.08, "triangle", 0.12, 80);
    } else if (type === "capture") this.captureBass(); else if (type === "fling") this.tone(360, 0.07, "sine", 0.14, -180);
    else if (type === "collide") this.impact();
    else if (type === "life") {
      this.tone(560, 0.06, "sine", 0.14, 50);
      this.tone(840, 0.07, "triangle", 0.08, 40, 0.04);
    } else if (type === "ships") this.tone(420, 0.08, "triangle", 0.12, 100);
    else if (type === "shot") this.blaster(false);
    else if (type === "beam") this.blaster(true);
    else if (type === "zap") this.arc();
    else if (type === "ark-crack") this.arkCrack();
    else if (type === "ark-bolt" || type === "lightning") this.strikeBolt();
    else if (type === "scream") this.scream();
    else if (type === "sonic") this.sonicBoom(0.128);
    else if (type === "sonic-pod") this.sonicBoom(0.35);
    else if (type === "land-hit") this.landHit();
    else if (type === "boom" || type === "dead") this.explode(type === "dead");
    else if (type === "hole") this.hole();
    else if (type === "seal") this.seal();
    else if (type === "seal-shut") this.sealShut();
    else if (type === "gamma") this.gammaBurst();
    else if (type === "burn") this.burnOut();
    else if (type === "gold-loot") this.goldLoot();
    else if (type === "gold" || type === "coins") this.goldChime();
    else if (type === "gem" || type === "shine") this.shine();
    else if (type === "he3" || type === "techno") this.techno();
    else if (type === "surge") this.surge();
    else if (type === "charge1") this.chargePip(1);
    else if (type === "charge2") this.chargePip(2);
    else if (type === "charge3") this.chargePip(3);
    else if (type === "shock" || type === "shock-push") this.shockPush();
    else if (type === "shock-ki") this.shockKi();
    else if (type === "shock-fire") this.shockFire();
    else if (type === "push") this.pushBlast(false);
    else if (type === "push-heavy") this.pushBlast(true);
    else if (type === "ki") this.kiBlast(false);
    else if (type === "ki-beam") this.kiBlast(true);
    else if (type === "fire") this.fireBall();
    else if (type === "flame") this.flameIgnite();
    else if (type === "ice") this.iceBolt();
    else if (type === "ice-beam") this.iceLance();
    else if (type === "shock-ice") this.shockIce();
    else if (type === "mint") this.mintBloom();
    else if (type === "launch") this.launchChime();
    else if (type === "invasion") this.invasionAlert();
    else if (type === "upgrade") this.upgradeChime();
    else if (type === "level-up") this.levelUpSting();
    else if (type === "level") this.levelBass();
  }

  private levelBass() {
    if (!this.ctx || !this.sfx || this.muted) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const bus = this.sfx;
    const sub = ctx.createOscillator();
    const subFilter = ctx.createBiquadFilter();
    const subGain = ctx.createGain();
    sub.type = "sine";
    sub.frequency.setValueAtTime(72, t);
    sub.frequency.exponentialRampToValueAtTime(36, t + 0.38);
    sub.frequency.exponentialRampToValueAtTime(28, t + 1.15);
    subFilter.type = "lowpass";
    subFilter.frequency.setValueAtTime(160, t);
    subFilter.frequency.exponentialRampToValueAtTime(70, t + 1.1);
    subGain.gain.setValueAtTime(0.0001, t);
    subGain.gain.exponentialRampToValueAtTime(0.92, t + 0.016);
    subGain.gain.exponentialRampToValueAtTime(0.48, t + 0.16);
    subGain.gain.exponentialRampToValueAtTime(0.0001, t + 1.28);
    sub.connect(subFilter);
    subFilter.connect(subGain);
    subGain.connect(bus);
    sub.start(t);
    sub.stop(t + 1.32);
    const knock = ctx.createOscillator();
    const knockGain = ctx.createGain();
    knock.type = "sine";
    knock.frequency.setValueAtTime(118, t);
    knock.frequency.exponentialRampToValueAtTime(54, t + 0.22);
    knockGain.gain.setValueAtTime(0.0001, t);
    knockGain.gain.exponentialRampToValueAtTime(0.46, t + 0.008);
    knockGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
    knock.connect(knockGain);
    knockGain.connect(bus);
    knock.start(t);
    knock.stop(t + 0.38);
    this.noiseSweep(0.11, 0.26, 240, 46, 0.7, "lowpass");
    this.tone(82.41, 0.7, "sine", 0.08, -6, 0.03);
    this.tone(164.81, 0.42, "sine", 0.035, -4, 0.05);
  }

  private captureBass() {
    if (!this.ctx || !this.sfx || this.muted) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const bus = this.sfx;
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = "sine";
    sub.frequency.setValueAtTime(96, t);
    sub.frequency.exponentialRampToValueAtTime(34, t + 0.18);
    subGain.gain.setValueAtTime(0.0001, t);
    subGain.gain.exponentialRampToValueAtTime(0.13, t + 0.008);
    subGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    sub.connect(subGain);
    subGain.connect(bus);
    sub.start(t);
    sub.stop(t + 0.34);
    const knock = ctx.createOscillator();
    const knockGain = ctx.createGain();
    knock.type = "sine";
    knock.frequency.setValueAtTime(148, t);
    knock.frequency.exponentialRampToValueAtTime(48, t + 0.07);
    knockGain.gain.setValueAtTime(0.0001, t);
    knockGain.gain.exponentialRampToValueAtTime(0.07, t + 0.004);
    knockGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
    knock.connect(knockGain);
    knockGain.connect(bus);
    knock.start(t);
    knock.stop(t + 0.13);
    this.noiseSweep(0.045, 0.026, 160, 36, 0.85, "lowpass");
  }

  private launchChime() {
    const bus = this.sfx;
    if (!this.ctx || !bus || this.muted) return;
    this.tone(110, 0.62, "sine", 0.2, 8, 0, bus);
    this.tone(220, 0.78, "sine", 0.14, 4, 0.012, bus);
    this.tone(277.18, 0.7, "sine", 0.09, 3, 0.04, bus);
    this.tone(329.63, 0.64, "triangle", 0.07, 2, 0.07, bus);
    this.tone(659.25, 0.36, "sine", 0.06, 12, 0.02, bus);
    this.tone(1318, 0.16, "sine", 0.035, 20, 0.015, bus);
    this.noiseSweep(0.42, 0.04, 280, 2200, 0.55, "lowpass", 0, bus);
  }

  private invasionAlert() {
    const bus = this.sfx;
    if (!this.ctx || !bus || this.muted) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const dur = 1.08;
    const wail = (shift: number, level: number) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(210 + shift, t);
      osc.frequency.exponentialRampToValueAtTime(640 + shift, t + 0.62);
      osc.frequency.exponentialRampToValueAtTime(280 + shift, t + dur);
      filter.type = "bandpass";
      filter.Q.value = 5.5;
      filter.frequency.setValueAtTime(280, t);
      filter.frequency.exponentialRampToValueAtTime(1280, t + 0.62);
      filter.frequency.exponentialRampToValueAtTime(520, t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(level, t + 0.06);
      g.gain.setValueAtTime(level * 0.85, t + dur - 0.14);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      const lfo = ctx.createOscillator();
      const depth = ctx.createGain();
      lfo.type = "sine";
      lfo.frequency.setValueAtTime(6.4, t);
      depth.gain.value = level * 0.62;
      lfo.connect(depth);
      depth.connect(g.gain);
      osc.connect(filter);
      filter.connect(g);
      g.connect(bus);
      osc.start(t);
      lfo.start(t);
      osc.stop(t + dur + 0.02);
      lfo.stop(t + dur + 0.02);
    };
    wail(0, 0.042);
    wail(9, 0.03);
    this.tone(58, dur, "sine", 0.045, 14, 0, bus);
    this.noiseSweep(dur * 0.9, 0.02, 160, 720, 0.8, "bandpass", 0.02, bus);
  }

  private levelUpSting() {
    const bus = this.sfx;
    if (!this.ctx || !bus || this.muted) return;
    this.tone(98, 0.22, "sine", 0.12, -18, 0, bus);
    this.noiseSweep(0.18, 0.04, 220, 2400, 0.7, "bandpass", 0, bus);
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      this.tone(freq, 0.42, "sine", 0.09, 8, 0.05 + i * 0.045, bus);
      this.tone(freq * 2, 0.16, "triangle", 0.03, 12, 0.08 + i * 0.045, bus);
    });
    this.tone(1568, 0.7, "sine", 0.04, 4, 0.22, bus);
  }

  private upgradeChime() {
    const bus = this.sfx;
    if (!this.ctx || !bus || this.muted) return;
    this.tone(73.42, 0.34, "sine", 0.16, -22, 0, bus);
    const notes = [392, 493.88, 587.33, 783.99];
    notes.forEach((freq, i) => {
      this.tone(freq, 0.38, "sine", 0.08, 6, i * 0.06, bus);
      this.tone(freq * 2, 0.18, "triangle", 0.028, 10, i * 0.06 + 0.02, bus);
    });
    this.noiseSweep(0.32, 0.028, 480, 3400, 0.55, "highpass", 0.04, bus);
  }

  private mintBloom() {
    const bus = this.loot ?? this.sfx;
    if (!this.ctx || !bus || this.muted) return;
    const notes = [82.41, 110, 130.81, 164.81, 196, 246.94];
    notes.forEach((freq, i) => {
      this.tone(freq, 1.15, "sine", 0.07, freq * 0.012, i * 0.028, bus);
    });
    this.tone(55, 1.2, "sine", 0.1, -2, 0, bus);
    this.tone(98, 0.9, "triangle", 0.04, 3, 0.06, bus);
    this.noiseSweep(0.4, 0.018, 160, 640, 0.7, "lowpass", 0.02, bus);
  }
}
