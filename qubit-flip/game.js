(() => {
  "use strict";

  const SHARE_URL = "https://viperwick.github.io/quantum-university/qubit-flip/";
  const F_MIN = 4;
  const F_MAX = 8;
  const T_MIN = 1;
  const T_MAX = 60;
  const RABI_GHZ = 0.025; // Ω / 2π = 25 MHz
  const TWO_PI = Math.PI * 2;
  const OMEGA = TWO_PI * RABI_GHZ; // rad / ns
  const PI_NS = Math.PI / OMEGA; // 20 ns
  const PI2_NS = PI_NS / 2; // 10 ns

  const INTRO_KEY = "qubit-flip-intro-v1";

  const I18N = {
    zh: {
      appTitle: "調頻翻轉量子位元",
      tagline: "用微波把一顆箭頭翻轉",
      howto: "玩法說明",
      lvl1Name: "初試身手",
      lvl2Name: "盲測尋頻",
      lvl3Name: "疊加態挑戰",
      blochTitle: "量子位元（那顆箭頭）",
      blochHint: "拖曳可旋轉 · 光圈是目標",
      waveTitle: "微波脈衝波形",
      meterTitle: "頻率對準",
      p1Label: "翻到 1 的程度",
      fidLabel: "翻轉成功率",
      freqLabel: "頻率（推的節奏）",
      timeLabel: "脈衝長度（推多久）",
      freqAnalogy: "盪鞦韆要順著節奏推；收音機也要轉到對的台。節奏不對，箭頭只會晃一下又回來。",
      timeAnalogy: "推多久決定箭頭轉多少。太短轉不夠，太長會轉過頭又往回走。",
      fire: "發射微波脈衝",
      share: "分享成績",
      copied: "已複製！",
      nextLevel: "下一關",
      playAgain: "再玩一次",
      hit: "命中！",
      footer: "RF 工程師量子微波系列的互動實驗 · 用真實 Rabi 物理翻轉一個量子位元",
      feedbackIdle: "先對準頻率（節奏），再決定推多久，然後發射。",
      goal1: "把金色箭頭從頂端翻到底端。你是在用微波推一個量子位元，從 0 變成 1。",
      goal2: "這次沒有提示帶。先找到它喜歡的節奏，再把箭頭翻到底端。",
      goal3: "不要翻到底。把箭頭停在赤道——一半 0、一半 1，這就是疊加態。",
      success1: "成功長這樣：箭頭穩穩停在底部的光圈，翻轉成功率 ≥ 95%。",
      success2: "成功長這樣：還是把箭頭翻到底端的光圈（≥ 95%），只是頻率要你自己找。",
      success3: "成功長這樣：箭頭停在側面光圈，翻到 1 的程度約 50%。",
      rfNote:
        "停在赤道時，量子位元同時是 0 也是 1。真正寫入疊加態，靠的就是這種「只推一半」的微波脈衝。",
      kicker1: "第 1 關 · 把箭頭翻到底",
      kicker2: "第 2 關 · 自己找節奏",
      kicker3: "第 3 關 · 停在中間",
      win1Title: "箭頭翻到底了",
      win1Body: "節奏對了，推的時間也對，量子位元從 0 變成 1。下一關要拿掉提示帶。",
      win2Title: "找到隱藏的節奏",
      win2Body: "這就是實驗室在做的事：掃頻率、看誰有反應。接著試著只推一半。",
      win3Title: "疊加態就緒",
      win3Body: "箭頭停在赤道，0 與 1 各半。量子計算的第一步，常常就是這樣開始。",
      allClear: "三關全破",
      whyItMatters: "真正的量子電腦，就是用這種微波脈衝在做運算。",
      introKicker: "玩法只要三步",
      introTitle: "你在做什麼？",
      intro1: "量子位元像一顆會轉的箭頭：朝上是 0，朝下是 1。",
      intro2: "你要用微波「推」它翻過去，像推鞦韆一樣。",
      intro3: "你只有兩個旋鈕：頻率＝推的節奏要對上它；脈衝長度＝推多久。",
      introGo: "開始翻轉",
      guide1: "先找對頻率",
      guide2: "再調脈衝長度",
      guide3: "發射",
      signalLabel: "節奏對了嗎？",
      signalCold: "很冷，節奏差很遠",
      signalCool: "有點接近了",
      signalWarm: "很接近，微調就好",
      signalHot: "節奏對了！",
      engDetails: "工程師細節",
      shareText: (s) =>
        `【調頻翻轉量子位元】關卡 ${s.level}/3 · 最佳成功率 ${s.best.toFixed(1)}% · 發射 ${s.shots} 次\n${SHARE_URL}`,
      formula: (d) =>
        d.hidden
          ? `Ω_eff = sqrt(Ω² + Δ²)　Ω/2π = 25.0 MHz　Δ/2π = ???　t_π = 20 ns`
          : `Ω_eff = sqrt(Ω² + Δ²)　Ω/2π = 25.0 MHz　Δ/2π = ${d.deltaMHz} MHz　Ω_eff/2π = ${d.omegaEff} MHz`,
      waveMeta: (f, t) => `${f.toFixed(3)} GHz · ${t.toFixed(1)} ns`,
      meterHint: "金色帶 = 大概的節奏區",
      meterBlind: "點 = 每次發射翻到 1 的程度",
      firing: "微波正在推那顆箭頭…",
      goalMark: "目標",
      fbOff: (mhz, dir) =>
        `頻率差了 ${mhz} MHz，就像推鞦韆節奏不對，箭頭只轉了一點點。請把頻率往${dir}調。`,
      fbShort: "頻率對了！但推太短，箭頭還沒翻到位，把脈衝加長一點。",
      fbLong: "頻率對了！但推太久，箭頭轉過頭了，把脈衝縮短一點。",
      fbNear: "很接近了，微調頻率或脈衝長度再發射一次。",
      fbMinus: "停在中間了，可是走到另一側。把脈衝縮到大約 10 ns。",
      fbEqShort: "還沒到赤道。把脈衝加長一點，目標大約推一半（10 ns）。",
      fbEqLong: "轉過赤道了。縮短脈衝，目標大約 10 ns。",
      fbHit: (pct) => `翻成功了！成功率 ${pct}%`,
      dirUp: "上",
      dirDown: "下",
    },
    en: {
      appTitle: "Flip a Qubit",
      tagline: "Push an arrow with microwaves",
      howto: "How to play",
      lvl1Name: "First Flip",
      lvl2Name: "Blind Spectroscopy",
      lvl3Name: "Superposition",
      blochTitle: "The qubit (that arrow)",
      blochHint: "Drag to orbit · glow = goal",
      waveTitle: "Microwave pulse",
      meterTitle: "Tune the rhythm",
      p1Label: "How close to 1",
      fidLabel: "Flip success",
      freqLabel: "Frequency (the rhythm)",
      timeLabel: "Pulse length (how long you push)",
      freqAnalogy: "A swing only moves if you push on the beat; a radio only sings on the right station. Off-beat, the arrow twitches and falls back.",
      timeAnalogy: "How long you push sets how far the arrow turns. Too short: not enough. Too long: it overshoots and comes back.",
      fire: "Fire Pulse",
      share: "Share Result",
      copied: "Copied!",
      nextLevel: "Next level",
      playAgain: "Play again",
      hit: "Hit!",
      footer: "An interactive lab from the RF-engineer quantum microwave series — real Rabi physics, one qubit.",
      feedbackIdle: "Match the rhythm first, then choose how long to push, then fire.",
      goal1: "Flip the gold arrow from the top all the way to the bottom. You are pushing a qubit from 0 to 1 with microwaves.",
      goal2: "No hint band this time. Find the rhythm it likes, then flip the arrow to the bottom.",
      goal3: "Do not flip all the way. Park the arrow on the equator — half 0, half 1. That is superposition.",
      success1: "Success looks like: the arrow rests in the bottom glow, flip success ≥ 95%.",
      success2: "Success looks like: still the bottom glow (≥ 95%), but you must find the frequency yourself.",
      success3: "Success looks like: the arrow sits in the side glow, about 50% of the way to 1.",
      rfNote:
        "On the equator the qubit is 0 and 1 at once. Real hardware writes superposition with this half-push microwave pulse.",
      kicker1: "Level 1 · Flip it all the way",
      kicker2: "Level 2 · Find the rhythm",
      kicker3: "Level 3 · Stop in the middle",
      win1Title: "The arrow reached the bottom",
      win1Body: "Rhythm and push time both lined up — 0 became 1. Next level drops the hint band.",
      win2Title: "Hidden rhythm found",
      win2Body: "That is lab spectroscopy: sweep frequency, watch who answers. Next, push only halfway.",
      win3Title: "Superposition ready",
      win3Body: "The arrow sits on the equator, half 0 and half 1. Many quantum programs start right here.",
      allClear: "All three levels cleared",
      whyItMatters: "A real quantum computer computes with microwave pulses just like this.",
      introKicker: "Three short steps",
      introTitle: "What are you doing?",
      intro1: "A qubit is an arrow that can spin. Up is 0, down is 1.",
      intro2: "You push it over with a microwave burst — like pushing a swing.",
      intro3: "Two knobs only: frequency = matching its rhythm; pulse length = how long you push.",
      introGo: "Start flipping",
      guide1: "Match the frequency",
      guide2: "Set the pulse length",
      guide3: "Fire",
      signalLabel: "On the beat?",
      signalCold: "Cold — way off the beat",
      signalCool: "Warmer",
      signalWarm: "Almost — fine-tune",
      signalHot: "On the beat!",
      engDetails: "Engineer details",
      shareText: (s) =>
        `Flip a Qubit — level ${s.level}/3 · best success ${s.best.toFixed(1)}% · ${s.shots} shots\n${SHARE_URL}`,
      formula: (d) =>
        d.hidden
          ? `Ω_eff = sqrt(Ω² + Δ²)   Ω/2π = 25.0 MHz   Δ/2π = ???   t_π = 20 ns`
          : `Ω_eff = sqrt(Ω² + Δ²)   Ω/2π = 25.0 MHz   Δ/2π = ${d.deltaMHz} MHz   Ω_eff/2π = ${d.omegaEff} MHz`,
      waveMeta: (f, t) => `${f.toFixed(3)} GHz · ${t.toFixed(1)} ns`,
      meterHint: "Gold band = rough rhythm zone",
      meterBlind: "Dots = how far each shot flipped toward 1",
      firing: "Microwave is pushing the arrow…",
      goalMark: "goal",
      fbOff: (mhz, dir) =>
        `You are ${mhz} MHz off — like pushing a swing off-beat, so the arrow only twitched. Tune frequency ${dir}.`,
      fbShort: "Rhythm is right, but the push was too short. Lengthen the pulse.",
      fbLong: "Rhythm is right, but you pushed too long and the arrow overshot. Shorten the pulse.",
      fbNear: "Close. Nudge frequency or pulse length and fire again.",
      fbMinus: "You reached the middle, but the other side. Shorten toward about 10 ns.",
      fbEqShort: "Not on the equator yet. Lengthen toward a half-push (~10 ns).",
      fbEqLong: "You rotated past the equator. Shorten toward ~10 ns.",
      fbHit: (pct) => `Flipped! Success ${pct}%`,
      dirUp: "up",
      dirDown: "down",
    },
  };

  const els = {
    html: document.documentElement,
    title: document.querySelector("title"),
    langZh: document.getElementById("lang-zh"),
    langEn: document.getElementById("lang-en"),
    goalKicker: document.getElementById("goal-kicker"),
    goalCopy: document.getElementById("goal-copy"),
    p1: document.getElementById("p1-value"),
    fid: document.getElementById("fid-value"),
    waveMeta: document.getElementById("wave-meta"),
    meterMeta: document.getElementById("meter-meta"),
    formula: document.getElementById("formula-line"),
    feedback: document.getElementById("feedback"),
    feedbackTech: document.getElementById("feedback-tech"),
    goalSuccess: document.getElementById("goal-success"),
    guide: document.getElementById("guide"),
    guideSteps: [...document.querySelectorAll(".guide-step")],
    freqControl: document.getElementById("freq-control"),
    timeControl: document.getElementById("time-control"),
    fireControl: document.getElementById("fire-control"),
    signalFill: document.getElementById("signal-fill"),
    signalText: document.getElementById("signal-text"),
    intro: document.getElementById("intro-modal"),
    introDismiss: document.getElementById("intro-dismiss"),
    howto: document.getElementById("howto-btn"),
    winWhy: document.getElementById("win-why"),
    freqSlider: document.getElementById("freq-slider"),
    timeSlider: document.getElementById("time-slider"),
    freqValue: document.getElementById("freq-value"),
    timeValue: document.getElementById("time-value"),
    fire: document.getElementById("fire-btn"),
    share: document.getElementById("share-btn"),
    copied: document.getElementById("copied"),
    rfNote: document.getElementById("rf-note"),
    modal: document.getElementById("win-modal"),
    winTitle: document.getElementById("win-title"),
    winBody: document.getElementById("win-body"),
    next: document.getElementById("next-btn"),
    bloch: document.getElementById("bloch"),
    wave: document.getElementById("wave"),
    meter: document.getElementById("meter"),
    pills: [...document.querySelectorAll(".level-pill")],
  };

  const state = {
    lang: "zh",
    level: 1,
    unlocked: 1,
    cleared: { 1: false, 2: false, 3: false },
    fQubit: 5.37,
    fDrive: 6,
    tPulse: 12,
    bloch: { x: 0, y: 0, z: 1 },
    trail: [],
    spectrum: [],
    firing: false,
    pulsePhase: 0,
    shots: 0,
    bestFid: 0,
    lastFid: 0,
    lastP1: 0,
    l2Seeded: false,
    camYaw: 0.72,
    camPitch: 0.42,
    dragging: false,
    lastPtr: null,
    rumble: 0,
    anim: null,
    lastShotP1: 0,
    guideStep: 1,
  };

  function t(key) {
    return I18N[state.lang][key];
  }

  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }

  function round(v, d) {
    const p = 10 ** d;
    return Math.round(v * p) / p;
  }

  function physicsAt(fDrive, tPulse, fQubit) {
    const delta = TWO_PI * (fDrive - fQubit); // rad/ns
    const omegaEff = Math.sqrt(OMEGA * OMEGA + delta * delta);
    const phi = omegaEff * tPulse;
    const ux = 0;
    const uy = OMEGA / omegaEff;
    const uz = delta / omegaEff;
    // Drive along y: rotate |0⟩=(0,0,1) about û = (0, Ω, Δ)/Ω_eff
    const c = Math.cos(phi);
    const s = Math.sin(phi);
    const udot = uz;
    const x = ux * udot * (1 - c) + (uy * 1 - uz * 0) * s;
    const y = uy * udot * (1 - c) + (uz * 0 - ux * 1) * s;
    const z = c + uz * udot * (1 - c);
    const p1 = (1 - z) / 2;
    return {
      x,
      y,
      z,
      p1,
      delta,
      omegaEff,
      phi,
      deltaMHz: ((fDrive - fQubit) * 1000).toFixed(1),
      omegaEffMHz: ((omegaEff / TWO_PI) * 1000).toFixed(1),
    };
  }

  function targetFidelity(level, bloch, p1) {
    if (level === 3) {
      return 100 * (1 + bloch.x) / 2;
    }
    return 100 * p1;
  }

  function passed(level, bloch, p1) {
    if (level === 3) {
      return p1 >= 0.48 && p1 <= 0.52 && bloch.x >= 0.85;
    }
    return p1 >= 0.95;
  }

  function applyI18n() {
    const dict = I18N[state.lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (typeof dict[key] === "string") el.textContent = dict[key];
    });
    els.html.lang = state.lang === "zh" ? "zh-Hant" : "en";
    els.title.textContent =
      state.lang === "zh"
        ? "調頻翻轉量子位元 · Flip a Qubit"
        : "Flip a Qubit · Microwave Rabi";
    els.langZh.classList.toggle("is-active", state.lang === "zh");
    els.langEn.classList.toggle("is-active", state.lang === "en");
    els.copied.textContent = dict.copied;
    if (!els.modal.hidden) {
      els.next.textContent = state.level >= 3 ? t("playAgain") : t("nextLevel");
      els.winWhy.textContent = t("whyItMatters");
    }
    refreshCopy();
  }

  function refreshCopy() {
    els.goalKicker.textContent = t(`kicker${state.level}`);
    els.goalCopy.textContent = t(`goal${state.level}`);
    els.goalSuccess.textContent = t(`success${state.level}`);
    els.rfNote.hidden = state.level !== 3;
    if (state.level === 3) els.rfNote.textContent = t("rfNote");
    const phy = physicsAt(state.fDrive, state.tPulse, state.fQubit);
    els.formula.textContent = I18N[state.lang].formula({
      hidden: state.level === 2,
      deltaMHz: phy.deltaMHz,
      omegaEff: phy.omegaEffMHz,
    });
    els.waveMeta.textContent = I18N[state.lang].waveMeta(state.fDrive, state.tPulse);
    els.meterMeta.textContent =
      state.level === 1 ? t("meterHint") : state.level === 2 ? t("meterBlind") : "4.0–8.0 GHz";
    els.pills.forEach((pill) => {
      const n = Number(pill.dataset.level);
      pill.classList.toggle("is-active", n === state.level);
      pill.classList.toggle("is-locked", n > state.unlocked);
      pill.classList.toggle("is-cleared", state.cleared[n]);
      pill.disabled = n > state.unlocked;
    });
    updateGuide();
    updateSignal(phy);
  }

  function setFeedback(msg, kind, tech) {
    els.feedback.textContent = msg;
    els.feedbackTech.textContent = tech || "";
    els.feedback.classList.toggle("is-hit", kind === "hit");
    els.feedback.classList.toggle("is-warn", kind === "warn");
  }

  function absDeltaGHz() {
    return Math.abs(state.fDrive - state.fQubit);
  }

  function currentGuideStep() {
    if (state.level !== 1) return 0;
    const absD = absDeltaGHz();
    const absT = Math.abs(state.tPulse - PI_NS);
    if (absD > 0.04) return 1;
    if (absT > 3) return 2;
    return 3;
  }

  function updateGuide() {
    const step = currentGuideStep();
    state.guideStep = step;
    els.guide.hidden = state.level !== 1;
    els.guideSteps.forEach((el) => {
      const n = Number(el.dataset.step);
      el.classList.toggle("is-active", n === step);
      el.classList.toggle("is-done", step > 0 && n < step);
    });
    const focusFreq = state.level === 1 && step === 1;
    const focusTime = state.level === 1 && step === 2;
    const focusFire = state.level === 1 && step === 3;
    els.freqControl.classList.toggle("is-focus", focusFreq);
    els.timeControl.classList.toggle("is-focus", focusTime);
    els.fireControl.classList.toggle("is-focus", focusFire);
    els.freqControl.classList.toggle("is-dim", state.level === 1 && !focusFreq);
    els.timeControl.classList.toggle("is-dim", state.level === 1 && !focusTime);
    els.fireControl.classList.toggle("is-dim", state.level === 1 && !focusFire);
  }

  function signalLabelFor(deltaGHz) {
    if (deltaGHz > 0.15) return t("signalCold");
    if (deltaGHz > 0.05) return t("signalCool");
    if (deltaGHz > 0.02) return t("signalWarm");
    return t("signalHot");
  }

  function updateSignal(phy) {
    let closeness;
    if (state.level === 2) {
      const p = state.lastShotP1 || 0;
      closeness = state.shots ? Math.min(1, p) : 0.06;
      els.signalText.textContent = !state.shots
        ? t("signalCold")
        : p >= 0.8
          ? t("signalHot")
          : p >= 0.25
            ? t("signalWarm")
            : p >= 0.05
              ? t("signalCool")
              : t("signalCold");
    } else {
      const deltaGHz = Math.abs(phy.delta / TWO_PI);
      closeness = Math.exp(-deltaGHz / 0.12);
      els.signalText.textContent = signalLabelFor(deltaGHz);
    }
    els.signalFill.style.width = `${Math.max(6, closeness * 100)}%`;
  }

  function directionalHint(phy) {
    const absD = Math.abs(phy.delta / TWO_PI);
    const mhz = Math.abs(Number(phy.deltaMHz)).toFixed(0);
    const dir = phy.delta < 0 ? t("dirUp") : t("dirDown");
    const tech = `Δ/2π = ${phy.deltaMHz} MHz · t = ${state.tPulse.toFixed(1)} ns · P(|1⟩) = ${(phy.p1 * 100).toFixed(1)}%`;
    if (state.level === 3) {
      if (absD > 0.04) return { plain: I18N[state.lang].fbOff(mhz, dir), tech };
      if (phy.p1 >= 0.48 && phy.p1 <= 0.52 && phy.x < 0) return { plain: t("fbMinus"), tech };
      if (state.tPulse < PI2_NS - 1.5) return { plain: t("fbEqShort"), tech };
      if (state.tPulse > PI2_NS + 1.5) return { plain: t("fbEqLong"), tech };
      return { plain: t("fbNear"), tech };
    }
    if (absD > 0.03) return { plain: I18N[state.lang].fbOff(mhz, dir), tech };
    if (state.tPulse < PI_NS - 2) return { plain: t("fbShort"), tech };
    if (state.tPulse > PI_NS + 2) return { plain: t("fbLong"), tech };
    return { plain: t("fbNear"), tech };
  }

  function sizeCanvas(canvas, cssH) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth || canvas.parentElement.clientWidth;
    const h = cssH || canvas.clientHeight;
    const pw = Math.max(1, Math.round(w * dpr));
    const ph = Math.max(1, Math.round(h * dpr));
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw;
      canvas.height = ph;
    }
    return { ctx: canvas.getContext("2d"), dpr, w: pw, h: ph };
  }

  function project(x, y, z, yaw, pitch, r) {
    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);
    let x1 = x * cy - y * sy;
    let y1 = x * sy + y * cy;
    const y2 = y1 * cp - z * sp;
    const z2 = y1 * sp + z * cp;
    const depth = y2;
    const persp = 1 / (1.35 - depth * 0.28);
    return {
      x: x1 * r * persp,
      y: -z2 * r * persp,
      depth,
      persp,
    };
  }

  function drawArrow(ctx, a, b, color, width) {
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
    const ang = Math.atan2(b.y - a.y, b.x - a.x);
    const s = 9 * (b.persp || 1);
    ctx.beginPath();
    ctx.moveTo(b.x, b.y);
    ctx.lineTo(b.x - s * Math.cos(ang - 0.45), b.y - s * Math.sin(ang - 0.45));
    ctx.lineTo(b.x - s * Math.cos(ang + 0.45), b.y - s * Math.sin(ang + 0.45));
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  function drawBloch() {
    const cssH = Math.min(els.bloch.clientWidth, els.bloch.parentElement.clientHeight || 9999);
    const { ctx, w, h } = sizeCanvas(els.bloch, cssH || els.bloch.clientWidth);
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2;
    const cy = h / 2 + h * 0.02;
    const r = Math.min(w, h) * 0.36;
    const yaw = state.camYaw;
    const pitch = state.camPitch;

    const glow = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r * 1.35);
    glow.addColorStop(0, "rgba(79,209,232,0.10)");
    glow.addColorStop(1, "rgba(8,11,17,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 1.25, 0, TWO_PI);
    ctx.fill();

    function P(x, y, z) {
      const p = project(x, y, z, yaw, pitch, r);
      return { x: cx + p.x, y: cy + p.y, depth: p.depth, persp: p.persp };
    }

    const meridians = [];
    for (let i = 0; i < 8; i++) {
      const phi = (i / 8) * TWO_PI;
      const pts = [];
      for (let k = 0; k <= 48; k++) {
        const th = (k / 48) * Math.PI;
        pts.push(
          P(Math.sin(th) * Math.cos(phi), Math.sin(th) * Math.sin(phi), Math.cos(th))
        );
      }
      meridians.push(pts);
    }
    const parallels = [Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4].map((th) => {
      const pts = [];
      for (let k = 0; k <= 64; k++) {
        const phi = (k / 64) * TWO_PI;
        pts.push(
          P(Math.sin(th) * Math.cos(phi), Math.sin(th) * Math.sin(phi), Math.cos(th))
        );
      }
      return pts;
    });

    function strokePath(pts, color, width, back) {
      ctx.beginPath();
      let started = false;
      pts.forEach((p) => {
        const isBack = p.depth < -0.02;
        if (back !== isBack) {
          started = false;
          return;
        }
        if (!started) {
          ctx.moveTo(p.x, p.y);
          started = true;
        } else ctx.lineTo(p.x, p.y);
      });
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    }

    meridians.forEach((pts) => strokePath(pts, "rgba(79,209,232,0.18)", 1, true));
    parallels.forEach((pts, i) =>
      strokePath(pts, i === 1 ? "rgba(79,209,232,0.35)" : "rgba(79,209,232,0.16)", i === 1 ? 1.6 : 1, true)
    );

    const o = P(0, 0, 0);
    const zUp = P(0, 0, 1);
    const zDn = P(0, 0, -1);
    const xP = P(1, 0, 0);
    const xN = P(-1, 0, 0);
    const yP = P(0, 1, 0);
    const yN = P(0, -1, 0);
    const axisCol = "rgba(140, 190, 210, 0.55)";
    [zUp, zDn, xP, xN, yP, yN].forEach((p) => {
      ctx.beginPath();
      ctx.moveTo(o.x, o.y);
      ctx.lineTo(p.x, p.y);
      ctx.strokeStyle = axisCol;
      ctx.lineWidth = 1.15;
      ctx.stroke();
    });

    meridians.forEach((pts) => strokePath(pts, "rgba(79,209,232,0.42)", 1.2, false));
    parallels.forEach((pts, i) =>
      strokePath(
        pts,
        i === 1 ? "rgba(79,209,232,0.9)" : "rgba(79,209,232,0.34)",
        i === 1 ? 2.1 : 1.15,
        false
      )
    );

    const fs = Math.round(12 * (w / 360));
    ctx.font = `${fs}px "Segoe UI", "Noto Sans TC", sans-serif`;
    ctx.fillStyle = "#9fdff0";
    ctx.fillText("|0⟩", zUp.x + 6, zUp.y - 4);
    ctx.fillText("|1⟩", zDn.x + 6, zDn.y + 14);
    ctx.fillText("|+⟩", xP.x + 8, xP.y + 4);

    if (state.level === 3) {
      ctx.save();
      ctx.shadowColor = "#4fd1e8";
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.arc(xP.x, xP.y, 11 * xP.persp, 0, TWO_PI);
      ctx.strokeStyle = "#4fd1e8";
      ctx.lineWidth = 2.6;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(xP.x, xP.y, 4.5 * xP.persp, 0, TWO_PI);
      ctx.fillStyle = "#4fd1e8";
      ctx.fill();
      ctx.restore();
      ctx.fillStyle = "#4fd1e8";
      ctx.fillText(t("goalMark"), xP.x + 12, xP.y - 10);
    } else {
      ctx.save();
      ctx.shadowColor = "#ffce54";
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.arc(zDn.x, zDn.y, 12 * zDn.persp, 0, TWO_PI);
      ctx.strokeStyle = "#ffce54";
      ctx.lineWidth = 2.8;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(zDn.x, zDn.y, 4.8 * zDn.persp, 0, TWO_PI);
      ctx.fillStyle = "#ffce54";
      ctx.fill();
      ctx.restore();
      ctx.fillStyle = "#ffce54";
      ctx.fillText(t("goalMark"), zDn.x + 12, zDn.y + 4);
    }

    if (state.trail.length > 1) {
      ctx.beginPath();
      state.trail.forEach((q, i) => {
        const p = P(q.x, q.y, q.z);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.strokeStyle = "rgba(255,206,84,0.55)";
      ctx.lineWidth = 2.4;
      ctx.stroke();
    }

    const tip = P(state.bloch.x, state.bloch.y, state.bloch.z);
    const xy = P(state.bloch.x, state.bloch.y, 0);
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(tip.x, tip.y);
    ctx.lineTo(xy.x, xy.y);
    ctx.strokeStyle = "rgba(255,206,84,0.35)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.save();
    ctx.shadowColor = "#ffce54";
    ctx.shadowBlur = 22;
    drawArrow(ctx, o, tip, "#ffce54", 4);
    ctx.beginPath();
    ctx.arc(tip.x, tip.y, 6.2 * tip.persp, 0, TWO_PI);
    ctx.fillStyle = "#fff6d0";
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = "#ffce54";
    ctx.font = `bold ${fs}px "Segoe UI", "Noto Sans TC", sans-serif`;
    ctx.fillText("ψ", tip.x + 8, tip.y - 6);

    if (state.rumble > 0) {
      ctx.fillStyle = `rgba(255,206,84,${0.08 * state.rumble})`;
      ctx.fillRect(0, 0, w, h);
    }
  }

  function drawWave(progress) {
    const { ctx, w, h } = sizeCanvas(els.wave, els.wave.clientHeight || 92);
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(79,209,232,0.15)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();

    const cycles = 18 + (state.fDrive - 4) * 3;
    const envWidth = 0.22 + (state.tPulse / T_MAX) * 0.45;
    ctx.beginPath();
    for (let i = 0; i <= w; i++) {
      const u = i / w;
      const env = Math.exp(-Math.pow((u - 0.5) / (envWidth * 0.5), 6));
      const gate = progress <= 0 ? 0.22 : env * (progress >= 1 ? 1 : Math.min(1, progress * 1.4));
      const y = h / 2 - Math.sin(u * cycles * TWO_PI + state.pulsePhase) * (h * 0.36) * gate;
      if (i === 0) ctx.moveTo(i, y);
      else ctx.lineTo(i, y);
    }
    const burst = progress > 0 && progress < 1;
    ctx.strokeStyle = burst ? "#ffce54" : "#4fd1e8";
    ctx.shadowColor = burst ? "#ffce54" : "#4fd1e8";
    ctx.shadowBlur = burst ? 16 : 8;
    ctx.lineWidth = burst ? 2.2 : 1.5;
    ctx.stroke();
    ctx.shadowBlur = 0;

    if (burst) {
      const gx = w * (0.18 + 0.64 * progress);
      const g = ctx.createLinearGradient(gx - 20, 0, gx + 20, 0);
      g.addColorStop(0, "rgba(255,206,84,0)");
      g.addColorStop(0.5, "rgba(255,255,255,0.45)");
      g.addColorStop(1, "rgba(255,206,84,0)");
      ctx.fillStyle = g;
      ctx.fillRect(gx - 24, 0, 48, h);
    }
  }

  function drawMeter() {
    const { ctx, w, h } = sizeCanvas(els.meter, els.meter.clientHeight || 108);
    ctx.clearRect(0, 0, w, h);
    const pad = Math.round(w * 0.07);
    const y0 = h * 0.42;
    const xOf = (f) => pad + ((f - F_MIN) / (F_MAX - F_MIN)) * (w - pad * 2);

    ctx.strokeStyle = "rgba(79,209,232,0.35)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pad, y0);
    ctx.lineTo(w - pad, y0);
    ctx.stroke();

    ctx.fillStyle = "#8b9bb0";
    ctx.font = `${Math.max(10, Math.round(11 * (w / 420)))}px "Segoe UI", sans-serif`;
    for (let f = 4; f <= 8; f++) {
      const x = xOf(f);
      ctx.strokeStyle = "rgba(79,209,232,0.45)";
      ctx.beginPath();
      ctx.moveTo(x, y0 - 8);
      ctx.lineTo(x, y0 + 8);
      ctx.stroke();
      ctx.fillText(`${f}`, x - 8, y0 + 22);
    }

    if (state.level === 1) {
      const x1 = xOf(state.fQubit - 0.18);
      const x2 = xOf(state.fQubit + 0.18);
      ctx.fillStyle = "rgba(255,206,84,0.22)";
      ctx.fillRect(x1, y0 - 16, x2 - x1, 32);
      ctx.strokeStyle = "rgba(255,206,84,0.7)";
      ctx.strokeRect(x1, y0 - 16, x2 - x1, 32);
    }

    if (state.spectrum.length) {
      state.spectrum.forEach((pt) => {
        const x = xOf(pt.f);
        const y = y0 - 8 - pt.p1 * (h * 0.38);
        ctx.fillStyle = `rgba(79,209,232,${0.35 + pt.p1 * 0.65})`;
        ctx.beginPath();
        ctx.arc(x, y, 3.2, 0, TWO_PI);
        ctx.fill();
      });
    }

    const xN = xOf(state.fDrive);
    const coupling = 1 / (1 + Math.abs(state.fDrive - state.fQubit) / 0.08);
    ctx.shadowColor = state.level === 2 ? "#4fd1e8" : `rgba(79,209,232,${0.4 + coupling * 0.6})`;
    ctx.shadowBlur = 12;
    ctx.strokeStyle = "#4fd1e8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(xN, y0 - 28);
    ctx.lineTo(xN, y0 + 12);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(xN, y0 - 28);
    ctx.lineTo(xN - 6, y0 - 16);
    ctx.lineTo(xN + 6, y0 - 16);
    ctx.closePath();
    ctx.fillStyle = "#4fd1e8";
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.fillStyle = "#e8eef6";
    ctx.fillText(`${state.fDrive.toFixed(3)} GHz`, xN - 32, y0 - 34);

    if (state.level !== 2) {
      const barW = w - pad * 2;
      const closeness = Math.exp(-Math.abs(state.fDrive - state.fQubit) / 0.12);
      ctx.fillStyle = "rgba(255,206,84,0.12)";
      ctx.fillRect(pad, h * 0.78, barW, 8);
      ctx.fillStyle = "#ffce54";
      ctx.fillRect(pad, h * 0.78, barW * closeness, 8);
    }
  }

  function render(waveProgress) {
    drawBloch();
    drawWave(waveProgress || (state.firing ? 0.5 : 0));
    drawMeter();
  }

  function updateReadouts(phy) {
    const fid = targetFidelity(state.level, { x: phy.x, y: phy.y, z: phy.z }, phy.p1);
    els.p1.textContent = `${(phy.p1 * 100).toFixed(1)}%`;
    els.fid.textContent = `${fid.toFixed(1)}%`;
    state.lastP1 = phy.p1;
    state.lastFid = fid;
  }

  function setFreq(v) {
    state.fDrive = round(clamp(v, F_MIN, F_MAX), 3);
    els.freqSlider.value = String(state.fDrive);
    els.freqValue.textContent = state.fDrive.toFixed(3);
    refreshCopy();
    render();
  }

  function setTime(v) {
    state.tPulse = round(clamp(v, T_MIN, T_MAX), 1);
    els.timeSlider.value = String(state.tPulse);
    els.timeValue.textContent = state.tPulse.toFixed(1);
    refreshCopy();
    render();
  }

  function setupLevel(n, opts) {
    state.level = n;
    state.bloch = { x: 0, y: 0, z: 1 };
    state.trail = [];
    if (n === 1) {
      state.fQubit = 5.37;
      if (!opts || !opts.keepControls) {
        setFreq(6);
        setTime(12);
      }
      state.spectrum = [];
    } else if (n === 2) {
      if (!state.l2Seeded || (opts && opts.reroll)) {
        let f;
        do {
          f = round(4.5 + Math.random() * 3, 2);
        } while (Math.abs(f - 5.37) < 0.25);
        state.fQubit = f;
        state.l2Seeded = true;
      }
      state.spectrum = [];
    } else if (n === 3) {
      if (!state.cleared[2]) {
        state.fQubit = 6.18;
      }
      setTime(20);
    }
    state.lastShotP1 = 0;
    els.modal.hidden = true;
    setFeedback(t("feedbackIdle"), null, "");
    updateReadouts({ x: 0, y: 0, z: 1, p1: 0 });
    refreshCopy();
    render();
  }

  function animatePulse() {
    if (state.firing) return;
    state.firing = true;
    els.fire.disabled = true;
    setFeedback(t("firing"), null, "");
    state.shots += 1;
    state.trail = [];
    const target = physicsAt(state.fDrive, state.tPulse, state.fQubit);
    const duration = clamp(700 + state.tPulse * 18, 700, 1600);
    const t0 = performance.now();
    state.rumble = 1;

    function frame(now) {
      const u = clamp((now - t0) / duration, 0, 1);
      const ease = 1 - Math.pow(1 - u, 2);
      const phy = physicsAt(state.fDrive, state.tPulse * ease, state.fQubit);
      state.bloch = { x: phy.x, y: phy.y, z: phy.z };
      state.trail.push({ ...state.bloch });
      if (state.trail.length > 80) state.trail.shift();
      state.pulsePhase += 0.35;
      state.rumble = 1 - u;
      updateReadouts(phy);
      render(u);
      if (u < 1) {
        state.anim = requestAnimationFrame(frame);
      } else {
        finishPulse(target);
      }
    }
    state.anim = requestAnimationFrame(frame);
  }

  function finishPulse(phy) {
    state.firing = false;
    els.fire.disabled = false;
    state.bloch = { x: phy.x, y: phy.y, z: phy.z };
    state.spectrum.push({ f: state.fDrive, p1: phy.p1 });
    if (state.spectrum.length > 48) state.spectrum.shift();
    const fid = targetFidelity(state.level, state.bloch, phy.p1);
    state.lastFid = fid;
    state.lastP1 = phy.p1;
    state.lastShotP1 = phy.p1;
    if (fid > state.bestFid) state.bestFid = fid;
    updateReadouts(phy);
    updateGuide();
    updateSignal(phy);
    render(1);

    if (passed(state.level, state.bloch, phy.p1)) {
      setFeedback(I18N[state.lang].fbHit(fid.toFixed(1)), "hit", `P(|1⟩) = ${(phy.p1 * 100).toFixed(1)}%`);
      onLevelClear(fid);
    } else {
      const hint = directionalHint(phy);
      setFeedback(hint.plain, "warn", hint.tech);
    }
  }

  function onLevelClear(fid) {
    state.cleared[state.level] = true;
    if (state.unlocked < 3) state.unlocked = Math.max(state.unlocked, state.level + 1);
    refreshCopy();
    const last = state.level === 3;
    els.winTitle.textContent = last ? t("allClear") : t(`win${state.level}Title`);
    els.winBody.textContent = t(`win${state.level}Body`) + `  (${fid.toFixed(1)}%)`;
    els.winWhy.textContent = t("whyItMatters");
    els.next.textContent = last ? t("playAgain") : t("nextLevel");
    els.modal.hidden = false;
  }

  function isMobileShare() {
    return Boolean(
      navigator.userAgentData?.mobile ||
        /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)
    );
  }

  async function shareResult() {
    const text = I18N[state.lang].shareText({
      level: state.level,
      best: state.bestFid,
      shots: state.shots,
    });
    const payload = { title: t("appTitle"), text, url: SHARE_URL };
    if (typeof navigator.share === "function" && isMobileShare()) {
      try {
        await Promise.race([
          navigator.share(payload),
          new Promise((_, reject) =>
            setTimeout(() => reject(new Error("share-timeout")), 1200)
          ),
        ]);
        flashCopied();
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(`${text}`);
      flashCopied();
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      flashCopied();
    }
  }

  function showIntro() {
    els.intro.hidden = false;
  }

  function hideIntro(persist) {
    els.intro.hidden = true;
    if (persist) {
      try {
        localStorage.setItem(INTRO_KEY, "1");
      } catch {
        /* ignore */
      }
    }
  }

  function maybeShowIntro() {
    let seen = false;
    try {
      seen = localStorage.getItem(INTRO_KEY) === "1";
    } catch {
      seen = false;
    }
    els.intro.hidden = seen;
  }

  function flashCopied() {
    els.copied.hidden = false;
    els.copied.textContent = t("copied");
    clearTimeout(flashCopied._t);
    flashCopied._t = setTimeout(() => {
      els.copied.hidden = true;
    }, 1600);
  }

  function bind() {
    els.langZh.addEventListener("click", () => {
      state.lang = "zh";
      applyI18n();
    });
    els.langEn.addEventListener("click", () => {
      state.lang = "en";
      applyI18n();
    });
    els.freqSlider.addEventListener("input", (e) => setFreq(Number(e.target.value)));
    els.timeSlider.addEventListener("input", (e) => setTime(Number(e.target.value)));
    document.querySelectorAll("[data-step-freq]").forEach((btn) => {
      btn.addEventListener("click", () => setFreq(state.fDrive + Number(btn.dataset.stepFreq)));
    });
    document.querySelectorAll("[data-step-time]").forEach((btn) => {
      btn.addEventListener("click", () => setTime(state.tPulse + Number(btn.dataset.stepTime)));
    });
    els.howto.addEventListener("click", () => showIntro());
    els.introDismiss.addEventListener("click", () => hideIntro(true));
    els.intro.addEventListener("click", (e) => {
      if (e.target === els.intro) hideIntro(true);
    });
    els.fire.addEventListener("click", animatePulse);
    els.share.addEventListener("click", shareResult);
    els.modal.addEventListener("click", (e) => {
      if (e.target === els.modal) els.modal.hidden = true;
    });
    els.next.addEventListener("click", () => {
      if (state.level >= 3) {
        state.unlocked = Math.max(state.unlocked, 3);
        state.cleared = { 1: false, 2: false, 3: false };
        state.l2Seeded = false;
        setupLevel(1, { keepControls: false });
        return;
      }
      setupLevel(state.level + 1);
    });
    els.pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const n = Number(pill.dataset.level);
        if (n <= state.unlocked) setupLevel(n, { keepControls: true });
      });
    });

    const onPtr = (e) => {
      if (!state.dragging) return;
      const x = e.clientX ?? e.touches?.[0]?.clientX;
      const y = e.clientY ?? e.touches?.[0]?.clientY;
      if (x == null) return;
      const dx = x - state.lastPtr.x;
      const dy = y - state.lastPtr.y;
      state.camYaw += dx * 0.008;
      state.camPitch = clamp(state.camPitch + dy * 0.006, -0.2, 1.1);
      state.lastPtr = { x, y };
      drawBloch();
    };
    els.bloch.addEventListener("pointerdown", (e) => {
      state.dragging = true;
      state.lastPtr = { x: e.clientX, y: e.clientY };
      els.bloch.setPointerCapture(e.pointerId);
    });
    els.bloch.addEventListener("pointermove", onPtr);
    els.bloch.addEventListener("pointerup", () => {
      state.dragging = false;
    });
    window.addEventListener("resize", () => render());
  }

  bind();
  applyI18n();
  setupLevel(1);
  maybeShowIntro();
  window.addEventListener("load", () => render());

  window.__qubitFlip = {
    getState: () => ({
      lang: state.lang,
      level: state.level,
      unlocked: state.unlocked,
      fQubit: state.fQubit,
      fDrive: state.fDrive,
      tPulse: state.tPulse,
      bloch: { ...state.bloch },
      lastFid: state.lastFid,
      lastP1: state.lastP1,
      shots: state.shots,
      firing: state.firing,
      modalOpen: !els.modal.hidden,
      introOpen: !els.intro.hidden,
      guideStep: state.guideStep,
      feedback: els.feedback.textContent,
      feedbackTech: els.feedbackTech.textContent,
    }),
    showIntro,
    hideIntro: () => hideIntro(true),
    setLang: (lang) => {
      state.lang = lang === "en" ? "en" : "zh";
      applyI18n();
    },
    setDrive: setFreq,
    setPulse: setTime,
    fire: () =>
      new Promise((resolve) => {
        const done = () => {
          if (!state.firing) resolve(window.__qubitFlip.getState());
          else setTimeout(done, 40);
        };
        animatePulse();
        done();
      }),
    gotoLevel: (n) => setupLevel(n),
    unlockAll: () => {
      state.unlocked = 3;
      refreshCopy();
    },
    SHARE_URL,
  };
})();
