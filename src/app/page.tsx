"use client";

import { useEffect, useRef, useState } from "react";

type Obstacle = { lane: number; y: number; color: string; id: number };
type AudioEngine = { context: AudioContext; master: GainNode; engine: OscillatorNode; rain: AudioBufferSourceNode };

const LANES = [0, 1, 2];
const BIKE_COLORS = ["#ff5478", "#7c8cff", "#ffbf69", "#64e8d8"];
const CITY_COLORS = ["#18233d", "#22304d", "#2f3c61", "#13233b"];

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<AudioEngine | null>(null);
  const gameRef = useRef({ running: false, lane: 1, targetLane: 1, obstacles: [] as Obstacle[], score: 0, lives: 3, nitro: 100, boost: 0, lastSpawn: 0, lastTime: 0, id: 0, flash: 0, lightning: 0 });
  const [status, setStatus] = useState<"ready" | "racing" | "finished">("ready");
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [nitro, setNitro] = useState(100);
  const [muted, setMuted] = useState(false);

  function tone(frequency: number, duration: number, type: OscillatorType = "sine", volume = 0.06) {
    const audio = audioRef.current;
    if (!audio || muted) return;
    const oscillator = audio.context.createOscillator();
    const gain = audio.context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, audio.context.currentTime);
    gain.gain.setValueAtTime(volume, audio.context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audio.context.currentTime + duration);
    oscillator.connect(gain).connect(audio.master);
    oscillator.start();
    oscillator.stop(audio.context.currentTime + duration);
  }

  function setupAudio() {
    if (audioRef.current) {
      if (audioRef.current.context.state === "suspended") void audioRef.current.context.resume();
      return;
    }
    const context = new AudioContext();
    const master = context.createGain();
    master.gain.value = 0.22;
    master.connect(context.destination);
    const engine = context.createOscillator();
    const engineGain = context.createGain();
    engine.type = "sawtooth";
    engine.frequency.value = 72;
    engineGain.gain.value = 0.018;
    engine.connect(engineGain).connect(master);
    engine.start();
    const buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let index = 0; index < data.length; index += 1) data[index] = (Math.random() * 2 - 1) * 0.18;
    const rain = context.createBufferSource();
    const rainGain = context.createGain();
    rain.buffer = buffer;
    rain.loop = true;
    rainGain.gain.value = 0.035;
    rain.connect(rainGain).connect(master);
    rain.start();
    audioRef.current = { context, master, engine, rain };
  }

  function startRace() {
    setupAudio();
    tone(220, 0.16, "square", 0.09);
    window.setTimeout(() => tone(440, 0.18, "square", 0.07), 120);
    gameRef.current = { running: true, lane: 1, targetLane: 1, obstacles: [], score: 0, lives: 3, nitro: 100, boost: 0, lastSpawn: 0, lastTime: performance.now(), id: 0, flash: 0, lightning: 0 };
    setScore(0); setLives(3); setNitro(100); setStatus("racing");
  }

  function steer(direction: number) {
    const game = gameRef.current;
    if (!game.running) return;
    game.targetLane = Math.max(0, Math.min(2, game.targetLane + direction));
    tone(180 + game.targetLane * 65, 0.06, "triangle", 0.035);
  }

  function boost() {
    const game = gameRef.current;
    if (game.running && game.nitro > 8) {
      setupAudio();
      game.nitro = Math.max(0, game.nitro - 8);
      game.boost = 24;
      tone(90, 0.35, "sawtooth", 0.12);
      tone(280, 0.22, "square", 0.04);
    }
  }

  function toggleMute() {
    setupAudio();
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (audioRef.current) audioRef.current.master.gain.value = nextMuted ? 0 : 0.22;
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") { event.preventDefault(); steer(-1); }
      if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") { event.preventDefault(); steer(1); }
      if (event.code === "Space") { event.preventDefault(); boost(); }
      if (event.key === "Enter" && !gameRef.current.running) startRace();
      if (event.key.toLowerCase() === "m") toggleMute();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      audioRef.current?.context.close();
    };
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const ctx = context;
    const width = 960;
    const height = 560;
    const roadLeft = 178;
    const roadWidth = 604;
    const laneWidth = roadWidth / 3;
    const laneX = (lane: number) => roadLeft + laneWidth * lane + laneWidth / 2;
    const rain = Array.from({ length: 105 }, (_, index) => ({ x: (index * 83) % width, y: (index * 47) % height, speed: 5 + (index % 5), length: 7 + (index % 9) }));

    function drawBike(x: number, y: number, color: string, player = false) {
      ctx.save(); ctx.translate(x, y); ctx.shadowColor = color; ctx.shadowBlur = player ? 32 : 17;
      ctx.fillStyle = "#070c1a"; ctx.beginPath(); ctx.ellipse(0, -25, 7, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, 25, 7, 16, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = color; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(0, 23); ctx.moveTo(0, -9); ctx.lineTo(-13, 8); ctx.lineTo(0, 15); ctx.lineTo(13, 8); ctx.stroke();
      ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(0, -2, 13, 20, 0, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
      ctx.fillStyle = player ? "#d8fff9" : "#d9e5ff"; ctx.beginPath(); ctx.ellipse(0, -13, 7, 9, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = player ? "#ffffff" : "#ff6d89"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-10, -24); ctx.lineTo(10, -24); ctx.stroke(); ctx.fillStyle = player ? "#d8fff9" : "#ff506e"; ctx.fillRect(-5, 23, 10, 4); ctx.restore();
    }

    function drawCity(time: number) {
      ctx.fillStyle = "#0b1225"; ctx.fillRect(0, 0, width, height);
      for (let index = 0; index < 16; index += 1) {
        const buildingWidth = 26 + (index % 4) * 10;
        const buildingHeight = 80 + (index % 5) * 24;
        const x = index * 67 - 18;
        const y = 250 - buildingHeight;
        ctx.fillStyle = CITY_COLORS[index % CITY_COLORS.length]; ctx.fillRect(x, y, buildingWidth, buildingHeight);
        ctx.fillStyle = index % 3 === 0 ? "#ffcb6b" : "#5bc7db";
        for (let row = 0; row < 4; row += 1) for (let column = 0; column < 2; column += 1) if ((row + column + index) % 3 !== 0) ctx.fillRect(x + 7 + column * 11, y + 12 + row * 18, 4, 5);
      }
      ctx.fillStyle = "rgba(99, 234, 221, .12)"; ctx.fillRect(0, 224, width, 42);
      ctx.fillStyle = "#121d35"; ctx.fillRect(0, 250, width, 30);
      for (let index = 0; index < 12; index += 1) { ctx.fillStyle = index % 2 ? "#ff5478" : "#62ead9"; ctx.fillRect((index * 97 + time / 4) % (width + 120) - 80, 256, 22, 3); }
    }

    let animationId = 0;
    function draw(time: number) {
      const game = gameRef.current;
      const delta = Math.min(40, time - game.lastTime || 16); game.lastTime = time;
      const dt = delta / 16.67;
      drawCity(time);
      const gradient = ctx.createLinearGradient(0, 270, 0, height); gradient.addColorStop(0, "#202b49"); gradient.addColorStop(1, "#090d1c"); ctx.fillStyle = gradient; ctx.fillRect(roadLeft, 0, roadWidth, height);
      ctx.fillStyle = "#111b31"; ctx.fillRect(0, 280, roadLeft, height - 280); ctx.fillRect(roadLeft + roadWidth, 280, width - roadLeft - roadWidth, height - 280);
      const speed = 4 + Math.min(6, game.score / 800); const stripeOffset = (time / 3 * speed) % 96;
      for (const lane of [1, 2]) { ctx.fillStyle = "rgba(180, 222, 255, .58)"; for (let y = -96 + stripeOffset; y < height; y += 96) ctx.fillRect(roadLeft + laneWidth * lane - 2, y, 4, 52); }
      ctx.fillStyle = "#ff5478"; ctx.fillRect(roadLeft - 3, 0, 3, height); ctx.fillRect(roadLeft + roadWidth, 0, 3, height);
      ctx.fillStyle = "rgba(93, 232, 220, .18)"; ctx.fillRect(roadLeft + laneWidth * game.lane - 45, 455, 90, 5);

      if (game.running) {
        game.lane += (game.targetLane - game.lane) * .16 * dt; game.lastSpawn += delta;
        if (game.lastSpawn > Math.max(540, 1050 - game.score / 7)) { game.lastSpawn = 0; const openLanes = LANES.filter((lane) => !game.obstacles.some((obstacle) => obstacle.lane === lane && obstacle.y < 130)); const lane = openLanes[Math.floor(Math.random() * openLanes.length)] ?? 1; game.obstacles.push({ lane, y: -80, color: BIKE_COLORS[Math.floor(Math.random() * BIKE_COLORS.length)], id: game.id++ }); }
        const boostActive = game.boost > 0; game.boost = Math.max(0, game.boost - dt); const travel = speed * (boostActive ? 1.75 : 1) * dt;
        game.obstacles = game.obstacles.filter((obstacle) => { obstacle.y += travel; const collision = obstacle.y > 430 && obstacle.y < 515 && Math.abs(obstacle.lane - Math.round(game.lane)) < .45; if (collision) { game.lives -= 1; game.flash = 16; setLives(game.lives); tone(55, .35, "sawtooth", .16); return false; } return obstacle.y < 650; });
        game.score += delta * .045; game.nitro = Math.min(100, game.nitro + delta * .006); game.flash = Math.max(0, game.flash - dt); if (Math.random() < 0.0012) game.lightning = 10; game.lightning = Math.max(0, game.lightning - dt); setScore(Math.floor(game.score)); setNitro(Math.floor(game.nitro));
        if (game.lives <= 0) { game.running = false; setStatus("finished"); tone(120, .5, "triangle", .1); }
      }
      for (const obstacle of game.obstacles) drawBike(laneX(obstacle.lane), obstacle.y, obstacle.color);
      drawBike(laneX(game.lane), 480, "#ff5478", true);
      ctx.save(); ctx.strokeStyle = "rgba(150, 220, 255, .45)"; ctx.lineWidth = 1;
      for (const drop of rain) { drop.y = (drop.y + drop.speed * dt) % (height + 20); ctx.beginPath(); ctx.moveTo(drop.x, drop.y); ctx.lineTo(drop.x - 3, drop.y + drop.length); ctx.stroke(); } ctx.restore();
      if (game.lightning > 0) { ctx.fillStyle = `rgba(224, 244, 255, ${game.lightning / 18})`; ctx.fillRect(0, 0, width, height); }
      if (game.flash > 0) { ctx.fillStyle = `rgba(255, 63, 106, ${game.flash / 34})`; ctx.fillRect(0, 0, width, height); }
      if (game.running || status === "ready") animationId = requestAnimationFrame(draw);
    }
    animationId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animationId);
  }, [status]);

  return <main className="racing-shell">
    <header className="race-nav"><div className="race-brand"><span className="brand-flag">◈</span><span>NIGHTSHIFT<br /><b>SPRINT / 07</b></span></div><div className="race-live"><i /> LIVE TRACK / AFTER DARK</div><div className="race-weather">RAIN 82% <span /> T+ 02:41</div><button className="audio-toggle" type="button" onClick={toggleMute} aria-pressed={muted}>{muted ? "AUDIO OFF" : "AUDIO ON"} <span>◉</span></button></header>
    <section className="race-hero"><div><p className="race-kicker">CITY LOOP / NEON-07</p><h1>Own the<br /><em>night.</em></h1></div><p className="race-blurb">Wet asphalt. Electric skies. Keep your line through the rain and let the city blur at the edges.</p></section>
    <section className="race-layout"><article className="track-card"><div className="track-head"><div><span className="race-index">01</span><h2>Midnight circuit</h2></div><span className="track-state"><i /> {status === "racing" ? "RACING" : status === "finished" ? "RACE OVER" : "GRID READY"}</span></div><div className="canvas-wrap"><canvas ref={canvasRef} width="960" height="560" aria-label="Nightshift Sprint neon racing track" />{status !== "racing" && <div className="race-overlay"><span className="overlay-eyebrow">{status === "finished" ? "THE CITY WINS THIS ROUND" : "NIGHT SHIFT / 01"}</span><strong>{status === "finished" ? `${score.toLocaleString()} M` : "Ready to disappear?"}</strong>{status === "finished" && <p>Three impacts ends the run. The wet line is still out there.</p>}<button className="start-button" type="button" onClick={startRace}>{status === "finished" ? "Run it back" : "Start engine"}<span>↗</span></button></div>}</div><div className="track-instructions"><div><span className="control-chip">← A / D →</span><p>Change lanes</p></div><div><span className="control-chip">SPACE</span><p>Pulse boost</p></div><span className="mobile-hint">Tap the wheel controls below on mobile</span></div></article>
      <aside className="race-sidebar"><article className="race-card telemetry"><div className="race-card-head"><div><span className="race-index">02</span><h2>Telemetry</h2></div><span className="telemetry-live">● REC</span></div><div className="score-readout"><span>DISTANCE</span><strong>{String(score).padStart(5, "0")}</strong><small>M</small></div><div className="telemetry-row"><span>VELOCITY</span><b>{status === "racing" ? `${Math.min(140, 92 + Math.floor(score / 60))} KM/H` : "00 KM/H"}</b></div><div className="telemetry-row"><span>IMPACT TOLERANCE</span><b className="life-readout">{"●".repeat(lives)}<i>{"●".repeat(3 - lives)}</i></b></div></article><article className="race-card boost-card"><div className="race-card-head"><div><span className="race-index">03</span><h2>Pulse boost</h2></div><span>{nitro}%</span></div><div className="boost-bar"><span style={{ width: `${nitro}%` }} /></div><p>Recharge by staying clean. Tap or hold the ignition to surge.</p><button className="boost-button" type="button" onClick={boost} disabled={status !== "racing" || nitro < 8}>ACTIVATE BOOST <span>↯</span></button></article><article className="race-card philosophy"><span>✳</span><p>Rain is a mirror.<br /><em>Read the lights.</em></p><small>— DRIVER&apos;S NOTE 09</small></article></aside></section>
    <nav className="touch-controls" aria-label="Touch racing controls"><button type="button" onClick={() => steer(-1)} aria-label="Steer left">←</button><button type="button" onClick={() => steer(1)} aria-label="Steer right">→</button><button className="touch-boost" type="button" onClick={boost} aria-label="Activate boost">↯</button></nav>
    <footer className="race-footer"><span>NIGHTSHIFT SPRINT <b>v2.1.0</b></span><span>INPUT: KEYBOARD / TOUCH <i>●</i></span><span>NO BRAKES. NO BACKTRACKING.</span></footer>
  </main>;
}
