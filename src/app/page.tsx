"use client";

import { useEffect, useRef, useState } from "react";

type Obstacle = { lane: number; y: number; color: string; id: number };
const LANES = [0, 1, 2];
const COLORS = ["#e85d75", "#5271e5", "#f3b546"];

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef({ running: false, lane: 1, targetLane: 1, obstacles: [] as Obstacle[], score: 0, lives: 3, nitro: 100, boost: 0, lastSpawn: 0, lastTime: 0, id: 0, flash: 0 });
  const [status, setStatus] = useState<"ready" | "racing" | "finished">("ready");
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [nitro, setNitro] = useState(100);

  function startRace() {
    gameRef.current = { running: true, lane: 1, targetLane: 1, obstacles: [], score: 0, lives: 3, nitro: 100, boost: 0, lastSpawn: 0, lastTime: performance.now(), id: 0, flash: 0 };
    setScore(0); setLives(3); setNitro(100); setStatus("racing");
  }

  function steer(direction: number) {
    const game = gameRef.current;
    if (!game.running) return;
    game.targetLane = Math.max(0, Math.min(2, game.targetLane + direction));
  }

  function boost() {
    const game = gameRef.current;
    if (game.running && game.nitro > 8) {
      game.nitro = Math.max(0, game.nitro - 8);
      game.boost = 24;
    }
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") { event.preventDefault(); steer(-1); }
      if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") { event.preventDefault(); steer(1); }
      if (event.code === "Space") { event.preventDefault(); boost(); }
      if (event.key === "Enter" && !gameRef.current.running) startRace();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const ctx: CanvasRenderingContext2D = context;
    const width = 960;
    const height = 560;
    const roadLeft = 178;
    const roadWidth = 604;
    const laneWidth = roadWidth / 3;
    const laneX = (lane: number) => roadLeft + laneWidth * lane + laneWidth / 2;

    function drawBike(x: number, y: number, color: string, player = false) {
      ctx.save(); ctx.translate(x, y);
      ctx.shadowColor = color; ctx.shadowBlur = player ? 28 : 15;
      ctx.fillStyle = "#44333a"; ctx.beginPath(); ctx.ellipse(0, -25, 7, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, 25, 7, 16, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = color; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(0, 23); ctx.moveTo(0, -9); ctx.lineTo(-13, 8); ctx.lineTo(0, 15); ctx.lineTo(13, 8); ctx.stroke();
      ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(0, -2, 13, 20, 0, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0; ctx.fillStyle = player ? "#fff8c9" : "#f8e8d6"; ctx.beginPath(); ctx.ellipse(0, -13, 7, 9, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = player ? "#f6ffbd" : "#ffffff"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-10, -24); ctx.lineTo(10, -24); ctx.stroke();
      ctx.fillStyle = player ? "#fff8c9" : "#ff665d"; ctx.fillRect(-5, 23, 10, 4); ctx.restore();
    }
    let animationId = 0;
    function draw(time: number) {
      const game = gameRef.current;
      const delta = Math.min(40, time - game.lastTime || 16); game.lastTime = time;
      const dt = delta / 16.67;
      ctx.clearRect(0, 0, width, height);
      const bg = ctx.createLinearGradient(0, 0, 0, height); bg.addColorStop(0, "#f7cbb4"); bg.addColorStop(1, "#fbecc8"); ctx.fillStyle = bg; ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = "#e5b9a8"; ctx.fillRect(0, 0, roadLeft, height); ctx.fillRect(roadLeft + roadWidth, 0, width - roadLeft - roadWidth, height);
      ctx.fillStyle = "#5d5a78"; ctx.fillRect(roadLeft, 0, roadWidth, height);
      const speed = 4 + Math.min(6, game.score / 800);
      const stripeOffset = (time / 3 * speed) % 96;
      for (const lane of [1, 2]) { ctx.fillStyle = "#d6c9cf"; for (let y = -96 + stripeOffset; y < height; y += 96) ctx.fillRect(roadLeft + laneWidth * lane - 2, y, 4, 52); }
      ctx.fillStyle = "#ff6f61"; ctx.fillRect(roadLeft - 3, 0, 3, height); ctx.fillRect(roadLeft + roadWidth, 0, 3, height);
      ctx.fillStyle = "#4f74d9"; ctx.globalAlpha = .2; for (let i = 0; i < 14; i++) ctx.fillRect(80 + i * 67, 80 + ((i * 91 + time / 18) % 460), 2, 2); ctx.globalAlpha = 1;

      if (game.running) {
        game.lane += (game.targetLane - game.lane) * .16 * dt;
        game.lastSpawn += delta;
        if (game.lastSpawn > Math.max(540, 1050 - game.score / 7)) { game.lastSpawn = 0; const openLanes = LANES.filter((lane) => !game.obstacles.some((obstacle) => obstacle.lane === lane && obstacle.y < 130)); const lane = openLanes[Math.floor(Math.random() * openLanes.length)] ?? 1; game.obstacles.push({ lane, y: -80, color: COLORS[Math.floor(Math.random() * COLORS.length)], id: game.id++ }); }
        const boostActive = game.boost > 0;
        game.boost = Math.max(0, game.boost - dt);
        const travel = speed * (boostActive ? 1.75 : 1) * dt;
        game.obstacles = game.obstacles.filter((obstacle) => { obstacle.y += travel; const collision = obstacle.y > 430 && obstacle.y < 515 && Math.abs(obstacle.lane - Math.round(game.lane)) < .45; if (collision) { game.lives -= 1; game.flash = 16; setLives(game.lives); return false; } return obstacle.y < 650; });
        game.score += delta * .045; game.nitro = Math.min(100, game.nitro + delta * .006); game.flash = Math.max(0, game.flash - dt); setScore(Math.floor(game.score)); setNitro(Math.floor(game.nitro));
        if (game.lives <= 0) { game.running = false; setStatus("finished"); }
      }
      for (const obstacle of game.obstacles) drawBike(laneX(obstacle.lane), obstacle.y, obstacle.color);
      drawBike(laneX(game.lane), 480, "#ff6f61", true);
      if (game.flash > 0) { ctx.fillStyle = `rgba(255,90,75,${game.flash / 40})`; ctx.fillRect(0, 0, width, height); }
      if (game.running || status === "ready") animationId = requestAnimationFrame(draw);
    }
    animationId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animationId);
  }, [status]);

  return <main className="racing-shell">
    <header className="race-nav"><div className="race-brand"><span className="brand-flag">◈</span><span>SOLSTICE<br /><b>SPRINT / 07</b></span></div><div className="race-live"><i /> LIVE TRACK / SUNDAY RIDE</div><div className="race-weather">SUN 24° <span /> T+ 02:41</div></header>
    <section className="race-hero"><div><p className="race-kicker">COASTLINE CIRCUIT / AMALFI-07</p><h1>Chase the<br /><em>horizon.</em></h1></div><p className="race-blurb">Lean into the bends. Catch the sea breeze. This is a bright-weather sprint where every clean line buys you another mile.</p></section>
    <section className="race-layout"><article className="track-card"><div className="track-head"><div><span className="race-index">01</span><h2>Coastline sprint</h2></div><span className="track-state"><i /> {status === "racing" ? "RACING" : status === "finished" ? "RACE OVER" : "GRID READY"}</span></div><div className="canvas-wrap"><canvas ref={canvasRef} width="960" height="560" aria-label="Neon Apex racing track" />{status !== "racing" && <div className="race-overlay"><span className="overlay-eyebrow">{status === "finished" ? "THE CITY WINS THIS ROUND" : "NIGHT SHIFT / 01"}</span><strong>{status === "finished" ? `${score.toLocaleString()} M` : "Ready to disappear?"}</strong>{status === "finished" && <p>Three impacts ends the run. Your best line is still out there.</p>}<button className="start-button" type="button" onClick={startRace}>{status === "finished" ? "Run it back" : "Start engine"}<span>↗</span></button></div>}</div><div className="track-instructions"><div><span className="control-chip">← A / D →</span><p>Change lanes</p></div><div><span className="control-chip">SPACE</span><p>Pulse boost</p></div><span className="mobile-hint">Tap the wheel controls below on mobile</span></div></article>
      <aside className="race-sidebar"><article className="race-card telemetry"><div className="race-card-head"><div><span className="race-index">02</span><h2>Telemetry</h2></div><span className="telemetry-live">● REC</span></div><div className="score-readout"><span>DISTANCE</span><strong>{String(score).padStart(5, "0")}</strong><small>M</small></div><div className="telemetry-row"><span>VELOCITY</span><b>{status === "racing" ? `${Math.min(140, 92 + Math.floor(score / 60))} KM/H` : "00 KM/H"}</b></div><div className="telemetry-row"><span>IMPACT TOLERANCE</span><b className="life-readout">{"●".repeat(lives)}<i>{"●".repeat(3 - lives)}</i></b></div></article><article className="race-card boost-card"><div className="race-card-head"><div><span className="race-index">03</span><h2>Pulse boost</h2></div><span>{nitro}%</span></div><div className="boost-bar"><span style={{ width: `${nitro}%` }} /></div><p>Recharge by staying clean. Tap or hold the ignition to surge.</p><button className="boost-button" type="button" onClick={boost} disabled={status !== "racing" || nitro < 8}>ACTIVATE BOOST <span>↯</span></button></article><article className="race-card philosophy"><span>✳</span><p>Speed is a language.<br /><em>Read the gaps.</em></p><small>— DRIVER&apos;S NOTE 09</small></article></aside></section>
    <nav className="touch-controls" aria-label="Touch racing controls"><button type="button" onClick={() => steer(-1)} aria-label="Steer left">←</button><button type="button" onClick={() => steer(1)} aria-label="Steer right">→</button><button className="touch-boost" type="button" onClick={boost} aria-label="Activate boost">↯</button></nav>
    <footer className="race-footer"><span>SOLSTICE SPRINT <b>v2.0.1</b></span><span>INPUT: KEYBOARD / TOUCH <i>●</i></span><span>NO BRAKES. NO BACKTRACKING.</span></footer>
  </main>;
}
