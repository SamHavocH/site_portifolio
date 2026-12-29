"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  cases,
  colTitles,
  heroMedia,
  labs,
  links,
  nodes,
  numbers,
  products,
  stack,
  ui,
  type Locale,
  type T,
} from "@/data/v2";
import { Ascii } from "ascii.rest/react";
import { torusKnot } from "ascii.rest/pieces";

const CHAVE_IDIOMA = "samuel-fersil-locale";

/* ---------- revelação no scroll ---------- */
function useRevelar() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-rv]");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
      { rootMargin: "0px 0px -12% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ---------- contador ---------- */
function Contador({ value, prefix = "", suffix = "", locale }: { value: number; prefix?: string; suffix?: string; locale: Locale }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      if (reduz) return setV(value);
      const t0 = performance.now();
      const dur = 1400;
      const passo = (t: number) => {
        const p = Math.min(1, (t - t0) / dur);
        setV(value * (1 - Math.pow(1 - p, 4)));
        if (p < 1) requestAnimationFrame(passo);
      };
      requestAnimationFrame(passo);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  const decimais = Number.isInteger(value) ? 0 : 1;
  const txt = new Intl.NumberFormat(locale, { minimumFractionDigits: decimais, maximumFractionDigits: decimais }).format(v);
  return <span ref={ref}>{prefix}{txt}{suffix}</span>;
}

/* ---------- diagrama de sistemas ---------- */
function Sistemas({ t }: { t: (x: T) => string }) {
  const caixa = useRef<HTMLDivElement>(null);
  const [linhas, setLinhas] = useState<{ a: string; b: string; d: string }[]>([]);
  const [foco, setFoco] = useState<string | null>(null);

  const medir = useCallback(() => {
    const raiz = caixa.current;
    if (!raiz) return;
    const r0 = raiz.getBoundingClientRect();
    const pos = (id: string) => raiz.querySelector<HTMLElement>(`[data-no="${id}"]`)?.getBoundingClientRect();
    const out: { a: string; b: string; d: string }[] = [];
    for (const n of nodes) {
      for (const alvo of n.links) {
        const a = pos(n.id);
        const b = pos(alvo);
        if (!a || !b) continue;
        const ida = (nodes.find((x) => x.id === alvo)?.col ?? 0) >= n.col;
        const x1 = (ida ? a.right : a.left) - r0.left;
        const y1 = a.top + a.height / 2 - r0.top;
        const x2 = (ida ? b.left : b.right) - r0.left;
        const y2 = b.top + b.height / 2 - r0.top;
        const mx = (x1 + x2) / 2;
        const d = x1 === x2 || Math.abs(x2 - x1) < 8
          ? `M${x1},${y1} C${x1 + 60},${y1} ${x2 + 60},${y2} ${x2},${y2}`
          : `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
        out.push({ a: n.id, b: alvo, d });
      }
    }
    setLinhas(out);
  }, []);

  useLayoutEffect(() => {
    medir();
    const ro = new ResizeObserver(medir);
    if (caixa.current) ro.observe(caixa.current);
    return () => ro.disconnect();
  }, [medir]);

  // vizinhança: tudo que o nó toca, nos dois sentidos, em cadeia
  const aceso = useMemo(() => {
    if (!foco) return null;
    const s = new Set<string>([foco]);
    let mudou = true;
    while (mudou) {
      mudou = false;
      for (const l of linhas) {
        if (s.has(l.a) && !s.has(l.b)) { s.add(l.b); mudou = true; }
      }
    }
    for (const l of linhas) if (l.b === foco) s.add(l.a);
    return s;
  }, [foco, linhas]);

  return (
    <div className="sis" ref={caixa} onMouseLeave={() => setFoco(null)}>
      <svg className="sis-fios" aria-hidden="true">
        {linhas.map((l) => {
          const on = aceso ? aceso.has(l.a) && aceso.has(l.b) : false;
          return <path key={`${l.a}-${l.b}`} d={l.d} className={on ? "on" : aceso ? "off" : ""} />;
        })}
      </svg>
      {[0, 1, 2].map((c) => (
        <div className="sis-col" key={c}>
          <p className="sis-tit">{String(c + 1).padStart(2, "0")} · {t(colTitles[c]!)}</p>
          {nodes.filter((n) => n.col === c).map((n) => (
            <button
              type="button"
              key={n.id}
              data-no={n.id}
              className={`sis-no ${aceso ? (aceso.has(n.id) ? "on" : "off") : ""}`}
              onMouseEnter={() => setFoco(n.id)}
              onFocus={() => setFoco(n.id)}
              onBlur={() => setFoco(null)}
            >
              {n.label}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

/* ---------- página ---------- */
export default function Portfolio() {
  const [locale, setLocale] = useState<Locale>("en-US");
  useEffect(() => {
    const salvo = localStorage.getItem(CHAVE_IDIOMA);
    if (salvo === "pt-BR" || salvo === "en-US") setLocale(salvo);
    else if (navigator.language?.toLowerCase().startsWith("pt")) setLocale("pt-BR");
  }, []);
  useEffect(() => {
    document.documentElement.lang = locale;
    localStorage.setItem(CHAVE_IDIOMA, locale);
  }, [locale]);
  const t = useCallback((x: T) => x[locale], [locale]);
  useRevelar();

  // barra de progresso + header que some ao descer
  useEffect(() => {
    let ultimo = 0;
    const f = () => {
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      h.style.setProperty("--p", String(p));
      document.body.classList.toggle("desceu", h.scrollTop > ultimo && h.scrollTop > 120);
      ultimo = h.scrollTop;
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  // bola magnética do contato
  const bola = useRef<HTMLAnchorElement>(null);
  const moverBola = (e: React.MouseEvent) => {
    const el = bola.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.25}px)`;
  };

  return (
    <>
      <div className="progresso" aria-hidden="true" />
      <header className="topo">
        <a href="#inicio" className="marca">samuel<span>.</span>fersil</a>
        <nav aria-label="Seções">
          <a href="#trabalho">{t(ui.nav.work)}</a>
          <a href="#sistemas">{t(ui.nav.systems)}</a>
          <a href="#labs">{t(ui.nav.labs)}</a>
          <a href="#contato">{t(ui.nav.contact)}</a>
          <button type="button" className="idioma" onClick={() => setLocale(locale === "en-US" ? "pt-BR" : "en-US")} aria-label="Language / Idioma">
            <span className={locale === "en-US" ? "on" : ""}>EN</span>/<span className={locale === "pt-BR" ? "on" : ""}>PT</span>
          </button>
        </nav>
      </header>

      <main>
        {/* ---------- hero ---------- */}
        <section className="hero" id="inicio">
          <p className="hero-papel" data-rv>{t(ui.hero.role)}</p>
          <h1 className="hero-tit" data-rv>
            <span className="mask"><span style={{ "--i": 0 } as React.CSSProperties}>{t(ui.hero.l1)}</span></span>
            <span className="mask"><span style={{ "--i": 1 } as React.CSSProperties}>{t(ui.hero.l2)}</span></span>
            <span className="mask"><em style={{ "--i": 2 } as React.CSSProperties}>{t(ui.hero.l3)}</em></span>
          </h1>
          <div className="hero-baixo">
            <p className="hero-sub" data-rv>{t(ui.hero.sub)}</p>
            <div className="hero-midia" data-rv aria-hidden={!heroMedia}>
              {heroMedia?.type === "ascii" ? (
                <Ascii piece={torusKnot} className="hero-ascii" />
              ) : heroMedia?.type === "video" ? (
                <video src={(heroMedia as { src: string }).src} autoPlay muted loop playsInline />
              ) : heroMedia?.type === "image" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={(heroMedia as { src: string }).src} alt="" />
              ) : (
                <span>{t(ui.hero.slot)}</span>
              )}
            </div>
          </div>
          <div className="hero-pe">
            <span>{t(ui.hero.where)}</span>
            <a href="#numeros" className="rolar">{t(ui.hero.scroll)} ↓</a>
          </div>
        </section>

        {/* ---------- faixa de stack ---------- */}
        <div className="faixa" aria-label="Stack">
          <div className="faixa-trilho">
            {[...stack, ...stack].map((s, i) => <span key={i}>{s}</span>)}
          </div>
        </div>

        {/* ---------- números ---------- */}
        <section className="numeros" id="numeros">
          <p className="rotulo" data-rv>{t(ui.numbers.eyebrow)}</p>
          <div className="numeros-grade">
            {numbers.map((n, i) => (
              <div className="num" key={i} data-rv style={{ "--i": i % 3 } as React.CSSProperties}>
                <b><Contador value={n.value} prefix={n.prefix} suffix={n.suffix} locale={locale} /></b>
                <span>{t(n.label)}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- trabalhos ---------- */}
        <section className="casos" id="trabalho">
          <p className="rotulo claro" data-rv>{t(ui.cases.eyebrow)}</p>
          {cases.map((c, i) => (
            <article className="caso" key={c.id}>
              <div className="caso-lado">
                <p className="caso-num">{String(i + 1).padStart(2, "0")} / {String(cases.length).padStart(2, "0")}</p>
                <h2 className="caso-nome">{c.name}</h2>
                <p className="caso-kicker">{t(c.kicker)}</p>
                <ul className="caso-stack">{c.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                {c.href ? <a className="link" href={c.href} target="_blank" rel="noopener">{t(ui.cases.visit)} {c.name} ↗</a> : null}
              </div>
              <div className="caso-corpo">
                <div data-rv>
                  <p className="caso-rot">{t(ui.cases.problem)}</p>
                  <p className="caso-txt">{t(c.problem)}</p>
                </div>
                <div data-rv>
                  <p className="caso-rot">{t(ui.cases.build)}</p>
                  <p className="caso-txt">{t(c.build)}</p>
                </div>
                <div data-rv>
                  <p className="caso-rot">{t(ui.cases.proof)}</p>
                  <ul className="caso-prova">{c.proof.map((p, j) => <li key={j}>{t(p)}</li>)}</ul>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* ---------- sistemas ---------- */}
        <section className="sistemas" id="sistemas">
          <p className="rotulo" data-rv>{t(ui.systems.eyebrow)}</p>
          <h2 className="tit-secao" data-rv>{t(ui.systems.title)}</h2>
          <p className="dica" data-rv>{t(ui.systems.hint)}</p>
          <Sistemas t={t} />
        </section>

        {/* ---------- índice de produtos ---------- */}
        <section className="indice">
          <p className="rotulo" data-rv>{t(ui.index.eyebrow)}</p>
          <ol>
            {products.map((p, i) => (
              <li key={p.name} data-rv>
                <a href={p.href} target="_blank" rel="noopener">
                  <span className="i-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="i-nome">{p.name}</span>
                  <span className="i-what">{t(p.what)}</span>
                  <span className="i-seta" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- labs ---------- */}
        <section className="labs" id="labs">
          <p className="rotulo" data-rv>{t(ui.labs.eyebrow)}</p>
          <h2 className="tit-secao" data-rv>{t(ui.labs.title)}</h2>
          <div className="labs-grade">
            {labs.map((l, i) => (
              <a key={l.name} href={l.href} target="_blank" rel="noopener" className="lab" data-rv style={{ "--i": i % 4 } as React.CSSProperties}>
                <span className="lab-nome">{l.name}</span>
                <span className="lab-what">{t(l.what)}</span>
                <span className="lab-tags">{l.tags.join(" · ")}</span>
              </a>
            ))}
          </div>
        </section>

        {/* ---------- profundidade ---------- */}
        <section className="fundo">
          <div className="lfs" data-rv>
            <p className="rotulo">{t(ui.depth.eyebrow)}</p>
            <h2 className="tit-secao">{t(ui.depth.title)}</h2>
            <p className="corpo">{t(ui.depth.copy)}</p>
          </div>
          <pre className="term" data-rv aria-hidden="true">{`$ make -j$(nproc) && make modules_install
  INSTALL /lib/modules/6.x/kernel
$ grub-install /dev/sda
Installation finished. No error reported.
$ systemctl --version
systemd 25x (+PAM +AUDIT +SELINUX …)
[  OK  ] Reached target Multi-User System.`}</pre>
        </section>

        {/* ---------- sobre ---------- */}
        <section className="sobre">
          <figure className="foto" data-rv>
            <picture>
              <source srcSet="/samuel.avif" type="image/avif" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/samuel-recorte.webp" alt="Samuel Fersil" width={1214} height={1360} loading="lazy" />
            </picture>
          </figure>
          <div className="trajeto" data-rv>
            <p className="rotulo">{t(ui.path.eyebrow)}</p>
            <h2 className="tit-secao">Samuel Fersil</h2>
            <ol>{ui.path.items.map((it, i) => <li key={i}>{t(it)}</li>)}</ol>
          </div>
        </section>

        {/* ---------- contato ---------- */}
        <section className="contato" id="contato" onMouseMove={moverBola} onMouseLeave={() => bola.current && (bola.current.style.transform = "")}>
          <h2 className="contato-tit" data-rv>
            <span className="mask"><span>{t(ui.contact.l1)}</span></span>
            <span className="mask"><em>{t(ui.contact.l2)}</em></span>
          </h2>
          <p className="corpo" data-rv>{t(ui.contact.copy)}</p>
          <div className="contato-acoes">
            <a ref={bola} className="bola" href={`mailto:${links.email}`}>{t(ui.contact.ball)}</a>
            <div className="contato-links">
              <a href={links.github} target="_blank" rel="noopener">GitHub ↗</a>
              <a href={links.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
              <a href={links.silfi} target="_blank" rel="noopener">Silfi-Tech ↗</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="rodape">
        <p>© 2026 Samuel Fersil · SamHavocH</p>
        <p className="rodape-marca" aria-hidden="true">fersil<span>.</span></p>
      </footer>
    </>
  );
}
