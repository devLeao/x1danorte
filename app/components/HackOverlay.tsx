"use client";

import { useEffect, useState } from "react";
import { SITE } from "../site";

// Pronunciamento: sábado, 02/01/2027, 19h (horário de Brasília).
// Antes disso o site fica "invadido"; depois, mostra a revelação da Liga X1 MG.
const REVEAL_AT = new Date("2027-01-02T19:00:00-03:00").getTime();
const DISMISS_KEY = "liga-x1-mg-revelacao-vista";

const ETAPAS = [
  { cidade: "Vespasiano", mes: "Março" },
  { cidade: "Santa Luzia", mes: "Abril" },
  { cidade: "Betim", mes: "Junho" },
  { cidade: "Venda Nova", mes: "Julho" },
  { cidade: "Belo Horizonte", mes: "Setembro" },
];

const TERMINAL = [
  "> conexão interceptada...",
  "> acesso não autorizado ao sistema X1 da Norte",
  "> sobrescrevendo arquivos de 2026",
  "> carregando 2027 ██████████ 100%",
];

function pad(n: number) {
  return String(Math.max(0, n)).padStart(2, "0");
}

export function HackOverlay() {
  const [now, setNow] = useState<number | null>(null);
  const [preview, setPreview] = useState<"hack" | "reveal" | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const [lines, setLines] = useState(0);

  useEffect(() => {
    const init = setTimeout(() => {
      const q = new URLSearchParams(window.location.search).get("preview");
      if (q === "hack" || q === "reveal") setPreview(q);
      try {
        if (sessionStorage.getItem(DISMISS_KEY)) setDismissed(true);
      } catch {}
      setNow(Date.now());
    }, 0);
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => {
      clearTimeout(init);
      clearInterval(t);
    };
  }, []);

  useEffect(() => {
    if (lines >= TERMINAL.length) return;
    const t = setTimeout(() => setLines((l) => l + 1), 700);
    return () => clearTimeout(t);
  }, [lines]);

  const revealed = preview ? preview === "reveal" : now !== null && now >= REVEAL_AT;
  const open = !(revealed && dismissed);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  const left = now === null ? null : Math.max(0, REVEAL_AT - now);
  const d = left === null ? null : Math.floor(left / 86400000);
  const h = left === null ? null : Math.floor((left % 86400000) / 3600000);
  const m = left === null ? null : Math.floor((left % 3600000) / 60000);
  const s = left === null ? null : Math.floor((left % 60000) / 1000);

  function entrar() {
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {}
    setDismissed(true);
  }

  return (
    <div className="hx-root" role="dialog" aria-modal="true" aria-label={revealed ? "Liga X1 MG" : "Pronunciamento oficial"}>
      <style>{CSS}</style>
      <div className="hx-scan" aria-hidden />
      <div className="hx-noise" aria-hidden />

      {!revealed ? (
        <div className="hx-wrap">
          <div className="hx-alert">⚠ SISTEMA INVADIDO</div>
          <h1 className="hx-glitch" data-text="X1 DA NORTE">X1 DA NORTE</h1>
          <div className="hx-term">
            {TERMINAL.slice(0, lines).map((l) => (
              <p key={l}>{l}</p>
            ))}
            {lines < TERMINAL.length && <p className="hx-cursor">_</p>}
          </div>
          <div className="hx-dot" aria-hidden />
          <p className="hx-big">ALGO GRANDE</p>
          <p className="hx-big hx-gold">ESTÁ CHEGANDO.</p>
          <p className="hx-label">PRONUNCIAMENTO OFICIAL EM</p>
          <div className="hx-count">
            {[
              [d, "DIAS"],
              [h, "HORAS"],
              [m, "MIN"],
              [s, "SEG"],
            ].map(([v, l]) => (
              <div key={l as string} className="hx-cell">
                <span>{v === null ? "--" : pad(v as number)}</span>
                <small>{l}</small>
              </div>
            ))}
          </div>
          <p className="hx-date">SÁBADO · 02.01 · 19H</p>
          <a className="hx-ig" href={SITE.instagram} target="_blank" rel="noopener noreferrer">
            Ative as notificações no @x1_danorte
          </a>
        </div>
      ) : (
        <div className="hx-wrap hx-reveal">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="hx-logo" src="/liga/logo-liga-x1-mg.png" alt="Liga X1 MG" width={340} height={340} />
          <p className="hx-label">APRESENTAMOS</p>
          <h1 className="hx-big hx-gold" style={{ fontSize: "clamp(48px,10vw,96px)" }}>LIGA X1 MG</h1>
          <p className="hx-sub">5 cidades · 3 sábados de mata-mata em cada · 8 classificados para o Super X1</p>
          <video className="hx-video" src="/liga/revelacao.mp4" poster="/liga/revelacao.jpg" controls playsInline muted autoPlay loop />
          <ul className="hx-etapas">
            {ETAPAS.map((e) => (
              <li key={e.cidade}>
                <small>{e.mes}</small>
                <span>{e.cidade}</span>
              </li>
            ))}
            <li className="hx-final">
              <small>Novembro</small>
              <span>Super X1</span>
            </li>
          </ul>
          <p className="hx-big" style={{ fontSize: "clamp(28px,6vw,48px)" }}>R$ 4.000 + CINTURÃO</p>
          <p className="hx-label" style={{ marginTop: 6 }}>INSCRIÇÕES EM BREVE</p>
          <div className="hx-actions">
            <a className="hx-btn hx-btn-gold" href={SITE.instagram} target="_blank" rel="noopener noreferrer">
              Seguir no Instagram
            </a>
            <button className="hx-btn" onClick={entrar}>
              Entrar no site
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const CSS = `
.hx-root{position:fixed;inset:0;z-index:1000;background:#050403;color:#fff;overflow-y:auto;font-family:var(--font-tag),system-ui,sans-serif}
.hx-scan{position:fixed;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(255,255,255,.035) 0 1px,transparent 1px 3px);mix-blend-mode:overlay}
.hx-noise{position:fixed;inset:-50%;pointer-events:none;opacity:.06;background-image:radial-gradient(#fff 1px,transparent 1px);background-size:3px 3px;animation:hxn .4s steps(4) infinite}
@keyframes hxn{0%{transform:translate(0,0)}25%{transform:translate(-2%,1%)}50%{transform:translate(1%,-2%)}75%{transform:translate(2%,2%)}}
.hx-wrap{position:relative;max-width:720px;margin:0 auto;min-height:100%;padding:48px 20px 64px;display:flex;flex-direction:column;align-items:center;text-align:center}
.hx-alert{font-family:var(--font-geist-mono),monospace;font-size:13px;letter-spacing:.3em;color:#ff4d4d;border:1px solid #ff4d4d;padding:6px 14px;animation:hxb 1s steps(2) infinite}
@keyframes hxb{50%{opacity:.25}}
.hx-glitch{position:relative;z-index:0;font-family:var(--font-display),Impact,sans-serif;font-size:clamp(56px,14vw,120px);line-height:1;margin:22px 0 10px;letter-spacing:.02em;color:#f2cf6e}
.hx-glitch::before,.hx-glitch::after{content:attr(data-text);position:absolute;inset:0;z-index:-1;opacity:.8}
.hx-glitch::before{color:#ff2e63;transform:translate(-3px,0);animation:hxg1 2.4s infinite steps(1)}
.hx-glitch::after{color:#08f7fe;transform:translate(3px,0);animation:hxg2 1.9s infinite steps(1)}
@keyframes hxg1{0%{clip-path:inset(0 0 0 0)}84%{clip-path:inset(10% 0 60% 0);transform:translate(-8px,0)}88%{clip-path:inset(55% 0 20% 0);transform:translate(6px,0)}92%{clip-path:inset(0 0 0 0);transform:translate(-3px,0)}}
@keyframes hxg2{0%{clip-path:inset(0 0 0 0)}72%{clip-path:inset(40% 0 35% 0);transform:translate(9px,0)}77%{clip-path:inset(75% 0 5% 0);transform:translate(-6px,0)}82%{clip-path:inset(0 0 0 0);transform:translate(3px,0)}}
.hx-term{font-family:var(--font-geist-mono),monospace;font-size:13px;color:#7CFC9A;text-align:left;min-height:96px;width:100%;max-width:440px;opacity:.85}
.hx-term p{margin:2px 0}
.hx-cursor{animation:hxb .8s steps(2) infinite}
.hx-dot{width:26px;height:26px;border-radius:50%;margin:34px 0 26px;background:radial-gradient(circle,#fff8dc 0,#f2cf6e 40%,#d9a93e 70%,transparent 100%);box-shadow:0 0 40px 18px rgba(242,207,110,.55),0 0 120px 50px rgba(217,169,62,.25);animation:hxp 1.6s ease-in-out infinite}
@keyframes hxp{0%,100%{transform:scale(1)}15%{transform:scale(1.5)}30%{transform:scale(1)}}
.hx-big{font-family:var(--font-display),Impact,sans-serif;font-size:clamp(40px,9vw,80px);line-height:1;margin:0;letter-spacing:.02em}
.hx-gold{background:linear-gradient(180deg,#fff3c4,#f2cf6e 40%,#d9a93e 75%,#a87920);-webkit-background-clip:text;background-clip:text;color:transparent}
.hx-label{font-size:13px;font-weight:700;letter-spacing:.32em;color:#f2cf6e;margin:30px 0 12px}
.hx-count{display:flex;gap:10px}
.hx-cell{min-width:72px;padding:12px 8px;border:1px solid rgba(217,169,62,.5);border-radius:12px;background:rgba(20,17,12,.8)}
.hx-cell span{display:block;font-family:var(--font-display),Impact,sans-serif;font-size:44px;line-height:1;color:#fff}
.hx-cell small{font-size:10px;letter-spacing:.2em;color:#a99f8c}
.hx-date{margin:18px 0 0;font-family:var(--font-display),Impact,sans-serif;font-size:26px;letter-spacing:.08em;color:#fff}
.hx-ig{margin-top:22px;font-size:14px;color:#cfc6b4;text-decoration:underline;text-underline-offset:4px}
.hx-logo{width:min(300px,70vw);height:auto;filter:drop-shadow(0 0 30px rgba(242,207,110,.35));animation:hxin 1s ease-out both}
@keyframes hxin{from{opacity:0;transform:scale(1.15)}to{opacity:1;transform:scale(1)}}
.hx-reveal .hx-label{margin-top:22px}
.hx-sub{color:#cfc6b4;font-size:15px;margin:12px 0 22px}
.hx-video{width:min(340px,86vw);border-radius:16px;border:1px solid rgba(217,169,62,.45);background:#000}
.hx-etapas{list-style:none;padding:0;margin:26px 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%;max-width:520px}
.hx-etapas li{border:1px solid rgba(217,169,62,.4);border-radius:12px;padding:10px 12px;background:rgba(20,17,12,.8);text-align:left}
.hx-etapas small{display:block;font-size:11px;letter-spacing:.2em;color:#f2cf6e;text-transform:uppercase}
.hx-etapas span{font-family:var(--font-display),Impact,sans-serif;font-size:26px}
.hx-etapas .hx-final{grid-column:1/-1;border-color:#f2cf6e;background:rgba(60,45,15,.6);text-align:center}
.hx-actions{display:flex;gap:12px;margin-top:26px;flex-wrap:wrap;justify-content:center}
.hx-btn{font-family:var(--font-display),Impact,sans-serif;font-size:22px;letter-spacing:.06em;padding:12px 26px;border-radius:999px;border:1px solid #d9a93e;color:#f2cf6e;background:transparent;cursor:pointer}
.hx-btn-gold{background:linear-gradient(180deg,#f2cf6e,#c8952f);color:#0a0907;border:none}
`;
