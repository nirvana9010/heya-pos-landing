import { useEffect, useRef, useState } from "react";
import "./App.css";
import { Clip, Showcase, Wordmark } from "./site";
import { useReveal } from "./hooks/use-reveal";
import {
  ABN,
  COMPANY,
  PHONE_LABEL,
  PHONE_LINK,
  WHATSAPP_LINK,
} from "./company";
import { LANGS, MAIN, MORE, UI } from "./whats-new-copy";
import CLIPS from "./whats-new-clips.json";

// The holiday update for every Heya salon (owner, 21 Dec 2026): what shipped
// in the past 30 days, each with a short clip from the demo salon and the
// steps to try it. Clips live in public/clips/whats-new/; the time each step
// starts in its clip is in whats-new-clips.json (written by the recorder),
// so the step being shown lights up and a tap on a step plays it.

const clipPath = (name) => `whats-new/${name}`;

/** English by default; ?lang=vi (for the email) or the reader's last choice. */
function useLang() {
  const [lang, setLang] = useState(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (UI[fromUrl]) return fromUrl;
    try {
      const saved = window.localStorage.getItem("heya-lang");
      if (UI[saved]) return saved;
    } catch {
      // storage blocked: stay on English
    }
    return "en";
  });
  useEffect(() => {
    document.documentElement.lang = LANGS.find((l) => l.id === lang).html;
    document.title = UI[lang].title;
    try {
      window.localStorage.setItem("heya-lang", lang);
    } catch {
      // storage blocked: the choice lasts until the page closes
    }
    const url = new URL(window.location.href);
    if (lang === "en") url.searchParams.delete("lang");
    else url.searchParams.set("lang", lang);
    window.history.replaceState(null, "", url);
  }, [lang]);
  return [lang, setLang];
}

/** "Tap **Send reply**" → Tap <strong>Send reply</strong> (app button names). */
function Rich({ text }) {
  return text
    .split("**")
    .map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

/** Which step the clip is on, and how far through that step (0 to 1). */
function useStepClock(name, count) {
  const times = CLIPS[name]?.steps;
  const duration = CLIPS[name]?.duration;
  const video = useRef(null);
  const [now, setNow] = useState(0);
  const ready = Array.isArray(times) && times.length === count;
  let active = -1;
  let progress = 0;
  if (ready) {
    times.forEach((t, i) => {
      if (now >= t - 0.05) active = i;
    });
    if (active >= 0) {
      const end = times[active + 1] ?? duration;
      progress = Math.min(1, (now - times[active]) / (end - times[active]));
    }
  }
  const seek = (i) => {
    const v = video.current;
    if (!v || !ready) return;
    v.currentTime = times[i] + 0.01;
    v.play().catch(() => {});
    setNow(times[i]);
  };
  return {
    video,
    onTimeUpdate: (e) => setNow(e.currentTarget.currentTime),
    active,
    progress,
    seek: ready ? seek : null,
  };
}

function Steps({ steps, clock, t }) {
  return (
    <ol className="wn-steps">
      {steps.map((step, i) => {
        const on = clock.active === i;
        const body = (
          <>
            <span className="wn-step-num" aria-hidden="true">
              {i + 1}
            </span>
            <span className="wn-step-text">
              <Rich text={step} />
            </span>
            {on ? (
              <span
                className="wn-step-bar"
                style={{ transform: `scaleX(${clock.progress})` }}
                aria-hidden="true"
              />
            ) : null}
          </>
        );
        return (
          <li key={i} className={on ? "is-on" : undefined}>
            {clock.seek ? (
              <button
                type="button"
                onClick={() => clock.seek(i)}
                aria-label={`${t.playStep(i + 1)}: ${step.replaceAll("**", "")}`}
              >
                {body}
              </button>
            ) : (
              <div>{body}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

function Extra({ extra, lang, t }) {
  const copy = extra[lang];
  const clock = useStepClock(extra.clip, copy.steps.length);
  return (
    <div className="wn-extra">
      <h3>{copy.title}</h3>
      <div className="device">
        <Clip
          name={clipPath(extra.clip)}
          label={copy.label}
          videoRef={clock.video}
          onTimeUpdate={clock.onTimeUpdate}
        />
      </div>
      <p className="wn-how">{t.howTo}</p>
      <Steps steps={copy.steps} clock={clock} t={t} />
    </div>
  );
}

function Feature({ feature, number, flip, lang, t }) {
  const copy = feature[lang];
  const clock = useStepClock(feature.clip, copy.steps.length);
  return (
    <Showcase
      id={feature.id}
      eyebrow={
        <>
          <span className="wn-num">{String(number).padStart(2, "0")}</span>
          {copy.eyebrow}
        </>
      }
      title={copy.title}
      text={copy.text}
      flip={flip}
      clip={{
        name: clipPath(feature.clip),
        label: copy.label,
        videoRef: clock.video,
        onTimeUpdate: clock.onTimeUpdate,
      }}
    >
      <p className="wn-how">{t.howTo}</p>
      <Steps steps={copy.steps} clock={clock} t={t} />
      {feature.extra ? <Extra extra={feature.extra} lang={lang} t={t} /> : null}
    </Showcase>
  );
}

function LangToggle({ lang, setLang, t }) {
  return (
    <div className="wn-lang" role="group" aria-label={t.language}>
      {LANGS.map((l) => (
        <button
          key={l.id}
          type="button"
          lang={l.html}
          aria-pressed={lang === l.id}
          onClick={() => setLang(l.id)}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}

/** Baubles on strings and a few twinkles: the holiday card look. */
function Decor() {
  const baubles = [
    { x: 40, len: 70, r: 22, fill: "#f2b7ae", delay: 0 },
    { x: 120, len: 140, r: 30, fill: "#e9b949", delay: -1.2 },
    { x: 205, len: 46, r: 18, fill: "#fffaf2", delay: -0.6 },
    { x: 280, len: 110, r: 26, fill: "#7fc8b4", delay: -2 },
    { x: 350, len: 60, r: 16, fill: "#e9b949", delay: -1.6 },
  ];
  const stars = [
    { x: 70, y: 210, s: 12, d: 0 },
    { x: 330, y: 200, s: 9, d: -1.3 },
    { x: 180, y: 250, s: 7, d: -0.7 },
    { x: 250, y: 30, s: 8, d: -2.1 },
  ];
  return (
    <svg
      className="wn-decor"
      viewBox="0 0 400 290"
      aria-hidden="true"
      focusable="false"
    >
      {baubles.map((b) => (
        <g
          key={b.x}
          className="wn-sway"
          style={{
            transformOrigin: `${b.x}px 0px`,
            animationDelay: `${b.delay}s`,
          }}
        >
          <line
            x1={b.x}
            y1="0"
            x2={b.x}
            y2={b.len}
            stroke="#f7e7c6"
            strokeOpacity=".55"
            strokeWidth="1.5"
          />
          <rect
            x={b.x - 5}
            y={b.len - 2}
            width="10"
            height="8"
            rx="2"
            fill="#d9a441"
          />
          <circle cx={b.x} cy={b.len + 6 + b.r} r={b.r} fill={b.fill} />
          <circle
            cx={b.x - b.r * 0.35}
            cy={b.len + 6 + b.r * 0.6}
            r={b.r * 0.28}
            fill="#fff"
            opacity=".45"
          />
        </g>
      ))}
      {stars.map((s) => (
        <path
          key={s.x}
          className="wn-twinkle"
          style={{ animationDelay: `${s.d}s` }}
          transform={`translate(${s.x} ${s.y}) scale(${s.s / 10})`}
          d="M0-10C1 -3 3-1 10 0 3 1 1 3 0 10-1 3-3 1-10 0-3-1-1-3 0-10Z"
          fill="#f7d98b"
        />
      ))}
    </svg>
  );
}

function WhatsNew() {
  useReveal();
  const [lang, setLang] = useLang();
  const t = UI[lang];
  const all = [...MAIN, ...MORE];

  return (
    <>
      <header className="site-header wrap">
        <a href="/" className="brand-link" aria-label="Heya home">
          <Wordmark />
        </a>
        <div className="wn-header-end">
          <LangToggle lang={lang} setLang={setLang} t={t} />
          <a className="text-link wn-back" href="/">
            {t.back}
          </a>
        </div>
      </header>

      <main>
        <section className="wn-hero">
          <div className="wrap wn-hero-inner">
            <div className="wn-hero-text">
              <p className="wn-hero-eyebrow">{t.eyebrow}</p>
              <h1>
                {t.heading[0]} <span>{t.heading[1]}</span>
              </h1>
              <p className="wn-hero-intro">{t.intro}</p>
              <p className="wn-signoff">{t.signoff}</p>
            </div>
            <Decor />
          </div>
          <div className="wrap wn-unwrap">
            <p>{t.unwrap(all.length)}</p>
            <nav className="wn-tags" aria-label={t.unwrap(all.length)}>
              {all.map((f, i) => (
                <a key={f.id} href={`#${f.id}`}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {f[lang].eyebrow}
                </a>
              ))}
            </nav>
          </div>
        </section>

        <section className="features-section wrap wn-features">
          {MAIN.map((f, i) => (
            <Feature
              key={f.id}
              feature={f}
              number={i + 1}
              flip={i % 2 === 1}
              lang={lang}
              t={t}
            />
          ))}
        </section>

        <section className="features-section wrap wn-features">
          <div className="wn-more-head">
            <h2 className="section-heading">{t.alsoNew}</h2>
            <p className="section-copy">{t.alsoNewText}</p>
          </div>
          {MORE.map((f, i) => (
            <Feature
              key={f.id}
              feature={f}
              number={MAIN.length + i + 1}
              flip={i % 2 === 1}
              lang={lang}
              t={t}
            />
          ))}
        </section>

        <section className="wn-help wrap" data-reveal>
          <h2 className="section-heading">{t.helpHeading}</h2>
          <p className="section-copy">{t.helpText}</p>
          <p className="wn-hours">{t.hours}</p>
          <div className="wn-help-actions">
            <a className="button" href={WHATSAPP_LINK}>
              {t.whatsapp}
            </a>
            <a className="button secondary" href={PHONE_LINK}>
              {t.call(PHONE_LABEL)}
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer wrap">
        <a href="/" aria-label="Heya home">
          <Wordmark />
        </a>
        <div className="footer-links">
          <span>
            © {new Date().getFullYear()} {COMPANY}, trading as Heya POS. ABN{" "}
            {ABN}. Proudly Australian-owned and operated.
          </span>
          <a href="/">{t.home}</a>
          <a href="/privacy">{t.privacy}</a>
          <a href={PHONE_LINK}>{t.call(PHONE_LABEL)}</a>
        </div>
      </footer>
    </>
  );
}

export default WhatsNew;
