'use client'

/* VISIONA vivant (2026-12-21) — demande Prophete : robot mignon ultra
   réaliste (style image fournie), « capable de quitter la carte, de marcher
   dans ma page et d'y retourner, te souhaiter la bienvenue quand tu
   rentres », yeux qui suivent, montre le bouton déblocage.
   Technique 100 % gratuite et légère, aucune librairie :
   - robot 3D détouré (fond transparent) dans sa carte, respiration,
     balancement, pupilles qui suivent le doigt / la souris et le scroll ;
   - à l'arrivée sur la page : bulle de bienvenue, puis il QUITTE la carte,
     marche sur la page (pas sautillants, ombre, page qui défile avec lui)
     jusqu'au bouton « Payer en crypto · VISIONA », le montre avec une
     bulle et un halo doré, puis MARCHE EN RETOUR dans sa carte ;
   - toucher le robot relance la promenade vers le bouton ;
   - prefers-reduced-motion respecté : pas de promenade, bulle + halo. */

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import type { Locale } from '@/lib/i18n'
import { getAppScrollTop, appScrollTo, onAppScroll } from '@/lib/app-scroll'

const LABEL = {
  fr: {
    welcome: 'Bonjour ! Je suis VISIONA, je te montre ton accès.',
    point: 'Débloque ton accès ici',
    back: 'Je reste là si tu as besoin de moi.',
    alt: 'VISIONA, petit robot Super Agent IA avec couronne dorée et ballon lumineux',
    hint: 'Touche VISIONA, il te montre le bouton',
    chips: ['Analyse fiable', 'Surebet', 'Meilleurs pronostics', 'Combinés préparés'],
  },
  en: {
    welcome: 'Hello! I am VISIONA, let me show you your access.',
    point: 'Unlock your access here',
    back: 'I will be right here if you need me.',
    alt: 'VISIONA, cute AI Super Agent robot with golden crown and glowing football',
    hint: 'Tap VISIONA, he shows you the button',
    chips: ['Reliable analysis', 'Surebet', 'Best predictions', 'Combos prepared'],
  },
  ar: {
    welcome: 'مرحباً بك! أنا VISIONA، سأريك كيفية الوصول.',
    point: 'فعّل وصولك من هنا',
    back: 'سأبقى هنا إذا احتجتني.',
    alt: 'VISIONA، روبوت صغير بتاج ذهبي وكرة مضيئة',
    hint: 'المس VISIONA ليريك الزر',
    chips: ['تحليل موثوق', 'Surebet', 'أفضل التوقعات', 'تركيبات جاهزة'],
  },
} satisfies Record<Locale, { welcome: string; point: string; back: string; alt: string; hint: string; chips: string[] }>

type Phase = 'home' | 'welcome' | 'to-cta' | 'pointing' | 'back-home' | 'settled'

export default function VisionaLive({ lang, onPointToCta }: { lang: Locale; onPointToCta: () => void }) {
  const stageRef = useRef<HTMLDivElement>(null)
  const robotRef = useRef<HTMLDivElement>(null)
  const walkerRef = useRef<HTMLDivElement>(null)
  const [phase, setPhase] = useState<Phase>('home')
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false)
  const [bubble, setBubble] = useState('')
  const busyRef = useRef(false)
  const timersRef = useRef<number[]>([])
  const t = LABEL[lang]

  const later = useCallback((fn: () => void, ms: number) => {
    timersRef.current.push(window.setTimeout(fn, ms))
  }, [])

  /* Pupilles : suivent le doigt / la souris partout, et le scroll. */
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let tx = 0, ty = 0.1, x = 0, y = 0.1
    let raf = 0, running = false, visible = false, lastPointer = 0
    const apply = () => {
      stage.style.setProperty('--vx', x.toFixed(3))
      stage.style.setProperty('--vy', y.toFixed(3))
      walkerRef.current?.style.setProperty('--vx', x.toFixed(3))
      walkerRef.current?.style.setProperty('--vy', y.toFixed(3))
    }
    const tick = () => {
      x += (tx - x) * 0.1
      y += (ty - y) * 0.1
      apply()
      if (Math.abs(tx - x) > 0.002 || Math.abs(ty - y) > 0.002) raf = requestAnimationFrame(tick)
      else running = false
    }
    const wake = () => { if (!running && visible) { running = true; raf = requestAnimationFrame(tick) } }
    const gaze = (cx: number, cy: number) => {
      const r = stage.getBoundingClientRect()
      tx = Math.max(-1, Math.min(1, (cx - (r.left + r.width / 2)) / (window.innerWidth * 0.5)))
      ty = Math.max(-1, Math.min(1, (cy - (r.top + r.height * 0.3)) / (window.innerHeight * 0.5)))
      lastPointer = Date.now()
      wake()
    }
    const onPointer = (e: PointerEvent) => gaze(e.clientX, e.clientY)
    const onScroll = () => {
      if (Date.now() - lastPointer < 1400) return
      const r = stage.getBoundingClientRect()
      ty = Math.max(-1, Math.min(1, ((r.top + r.height / 2 - window.innerHeight / 2) / (window.innerHeight / 2)) * 0.9))
      tx *= 0.6
      wake()
    }
    const io = new IntersectionObserver((es) => { visible = es[0]?.isIntersecting ?? false; if (visible) { onScroll(); wake() } }, { threshold: 0.2 })
    io.observe(stage)
    window.addEventListener('pointermove', onPointer, { passive: true })
    window.addEventListener('pointerdown', onPointer, { passive: true })
    const offScroll = onAppScroll(onScroll)
    apply()
    return () => {
      io.disconnect()
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('pointerdown', onPointer)
      offScroll()
      cancelAnimationFrame(raf)
    }
  }, [])

  const findCta = useCallback((): HTMLElement | null => {
    const btns = Array.from(document.querySelectorAll<HTMLElement>('.vip-plans__button'))
    return btns.find((b) => /VISIONA/i.test(b.textContent || '')) || null
  }, [])

  /* Marche d'un point écran à un autre, page défilant en douceur avec lui. */
  const walk = useCallback((from: { x: number; y: number }, to: { x: number; y: number }, scrollToY: number, dur: number, flip: boolean) => {
    return new Promise<void>((resolve) => {
      const walker = walkerRef.current
      if (!walker) { resolve(); return }
      walker.style.opacity = '1'
      const startScroll = getAppScrollTop()
      const t0 = performance.now()
      const ease = (p: number) => p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2
      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / dur)
        const e = ease(p)
        // Petit arc latéral : il marche sur le côté de la page, pas en ligne droite.
        const arc = Math.sin(p * Math.PI) * (flip ? -26 : 26)
        const x = from.x + (to.x - from.x) * e + arc
        const y = from.y + (to.y - from.y) * e
        walker.style.transform = `translate(${x}px, ${y}px) scaleX(${flip ? -1 : 1})`
        if (Math.abs(scrollToY - startScroll) > 4) appScrollTo(startScroll + (scrollToY - startScroll) * e)
        if (p < 1) requestAnimationFrame(step)
        else resolve()
      }
      requestAnimationFrame(step)
    })
  }, [])

  const promenade = useCallback(async (withWelcome: boolean) => {
    const stage = stageRef.current
    const robot = robotRef.current
    const walker = walkerRef.current
    if (!stage || !robot || !walker || busyRef.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setBubble(t.point)
      onPointToCta()
      later(() => setBubble(''), 2600)
      return
    }
    busyRef.current = true
    try {
      if (withWelcome) {
        setPhase('welcome')
        setBubble(t.welcome)
        await new Promise((r) => later(() => r(null), 2400))
      }
      const cta = findCta()
      if (!cta) { setBubble(''); return }
      const rr = robot.getBoundingClientRect()
      const start = { x: rr.left + rr.width / 2 - 46, y: rr.top }
      // Il sort de la carte et marche jusqu'au bouton.
      setPhase('to-cta')
      setBubble('')
      const ctaDocY = cta.getBoundingClientRect().top + getAppScrollTop()
      const targetScroll = Math.max(0, ctaDocY - window.innerHeight * 0.66)
      const endY = ctaDocY - targetScroll - 128
      const endX = Math.min(window.innerWidth - 104, Math.max(8, cta.getBoundingClientRect().left + 14))
      await walk(start, { x: endX, y: endY }, targetScroll, 2100, false)
      setPhase('pointing')
      setBubble(t.point)
      cta.classList.add('vip-plans__button--shown')
      await new Promise((r) => later(() => r(null), 2300))
      cta.classList.remove('vip-plans__button--shown')
      // Il marche en retour dans sa carte.
      setPhase('back-home')
      setBubble('')
      const stageDocY = stage.getBoundingClientRect().top + getAppScrollTop()
      const homeScroll = Math.max(0, stageDocY - window.innerHeight * 0.3)
      const homeY = stageDocY - homeScroll + 8
      const homeX = window.innerWidth / 2 - 46
      await walk({ x: endX, y: endY }, { x: homeX, y: homeY }, homeScroll, 1900, true)
      walker.style.opacity = '0'
      setPhase('settled')
      setBubble(t.back)
      later(() => { setBubble(''); setPhase('home') }, 2400)
    } finally {
      busyRef.current = false
    }
  }, [findCta, later, onPointToCta, t, walk])

  /* Bienvenue à l'arrivée : dès que la carte VISIONA est visible. */
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    let done = false
    const io = new IntersectionObserver((es) => {
      if (!done && es[0]?.isIntersecting) {
        done = true
        io.disconnect()
        later(() => { void promenade(true) }, 650)
      }
    }, { threshold: 0.35 })
    io.observe(stage)
    const timers = timersRef.current
    return () => { io.disconnect(); timers.forEach((id) => window.clearTimeout(id)) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const away = phase === 'to-cta' || phase === 'pointing' || phase === 'back-home'

  const robotFace = (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="visiona-bot__img" src="/visiona-robot.svg" alt={t.alt} width="720" height="1016" draggable={false} />
      <span className="visiona-bot__pupil visiona-bot__pupil--l" aria-hidden="true" />
      <span className="visiona-bot__pupil visiona-bot__pupil--r" aria-hidden="true" />
    </>
  )

  return (
    <div ref={stageRef} className={`visiona-live phase-${phase}`}>
      <span className="visiona-live__horizon" aria-hidden="true" />
      {t.chips.map((c, i) => (
        <span key={c} className={`visiona-live__chip visiona-live__chip--${i}`} aria-hidden="true">{c}</span>
      ))}
      <div
        ref={robotRef}
        className={`visiona-bot${away ? ' is-away' : ''}${phase === 'welcome' ? ' is-waving' : ''}`}
        role="button"
        tabIndex={0}
        aria-label={t.hint}
        onClick={() => { void promenade(false) }}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); void promenade(false) } }}
      >
        {robotFace}
        <span className="visiona-bot__shadow" aria-hidden="true" />
      </div>
      {bubble && !away ? <p className="visiona-live__bubble" role="status">{bubble}</p> : null}

      {/* Le marcheur : rendu hors de la carte (portail body), il traverse
          vraiment toute la page sans être rogné par la carte. */}
      {mounted ? createPortal(
      <div ref={walkerRef} className={`visiona-walker${away ? ' is-walking' : ''}`} aria-hidden="true">
        <div className="visiona-bot visiona-bot--walker">{robotFace}</div>
        {phase === 'pointing' && bubble ? <p className="visiona-walker__bubble">{bubble}</p> : null}
        <span className="visiona-walker__shadow" />
      </div>, document.body) : null}

      <style jsx>{`
        .visiona-live{position:relative;margin:10px 0 12px;border-radius:16px;overflow:hidden;background:radial-gradient(460px 260px at calc(50% + var(--vx,0)*8%) 12%,rgba(80,165,240,.26),transparent 62%),radial-gradient(340px 180px at 50% 108%,rgba(255,190,80,.14),transparent 65%),linear-gradient(180deg,#0e1a34 0%,#0a1428 55%,#060d1c 100%);border:1px solid rgba(255,209,102,.30);min-height:284px;display:flex;align-items:flex-end;justify-content:center}
        .visiona-live__horizon{position:absolute;left:6%;right:6%;bottom:26px;height:74px;border-radius:50%;background:radial-gradient(ellipse at center,rgba(90,190,255,.20),rgba(90,190,255,.05) 55%,transparent 72%);transform:translate(calc(var(--vx,0)*-10px),calc(var(--vy,0)*-4px));pointer-events:none}
        .visiona-live__chip{position:absolute;padding:6px 10px;border-radius:999px;background:rgba(10,24,48,.82);border:1px solid rgba(120,205,255,.38);color:#cfeaff;font-size:.62rem;font-weight:800;letter-spacing:.02em;box-shadow:0 10px 24px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.14);pointer-events:none;animation:visiona-chip-float 5.6s ease-in-out infinite;z-index:2}
        .visiona-live__chip--0{top:96px;inset-inline-start:12px;transform:translate(calc(var(--vx,0)*7px),calc(var(--vy,0)*5px))}
        .visiona-live__chip--1{top:132px;inset-inline-start:18px;animation-delay:-1.4s;transform:translate(calc(var(--vx,0)*10px),calc(var(--vy,0)*7px))}
        .visiona-live__chip--2{top:96px;inset-inline-end:12px;animation-delay:-2.6s;transform:translate(calc(var(--vx,0)*-7px),calc(var(--vy,0)*5px))}
        .visiona-live__chip--3{top:132px;inset-inline-end:18px;animation-delay:-3.8s;transform:translate(calc(var(--vx,0)*-10px),calc(var(--vy,0)*7px))}
        @keyframes visiona-chip-float{0%,100%{margin-top:0}50%{margin-top:-6px}}
        @media(max-width:420px){.visiona-live__chip{font-size:.56rem;padding:5px 8px}.visiona-live__chip--1,.visiona-live__chip--3{display:none}}
        .visiona-bot{position:relative;width:150px;cursor:pointer;-webkit-tap-highlight-color:transparent;outline:none;animation:visiona-idle 3.4s ease-in-out infinite;transition:opacity .45s ease,transform .45s ease}
        .visiona-bot:focus-visible{filter:drop-shadow(0 0 10px rgba(255,209,102,.8))}
        .visiona-bot.is-away{opacity:.12;transform:scale(.92);pointer-events:none}
        .visiona-bot.is-waving{animation:visiona-wave .9s ease-in-out 3}
        .visiona-bot__img{display:block;width:100%;height:auto;user-select:none;filter:drop-shadow(0 14px 22px rgba(0,0,0,.5))}
        .visiona-bot__pupil{position:absolute;width:4.6%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 38% 34%,#fff 0 22%,#123 30%,#000 70%);transform:translate(calc(-50% + var(--vx,0)*5px),calc(-50% + var(--vy,0)*4px));pointer-events:none}
        .visiona-bot__pupil--l{left:36.7%;top:22.4%}
        .visiona-bot__pupil--r{left:61.9%;top:20.9%}
        .visiona-bot__shadow{display:block;width:62%;height:12px;margin:-8px auto 10px;border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,.55),transparent 70%)}
        @keyframes visiona-idle{0%,100%{transform:translateY(0) rotate(-.6deg)}50%{transform:translateY(-7px) rotate(.6deg)}}
        @keyframes visiona-wave{0%,100%{transform:rotate(0)}25%{transform:rotate(-3.2deg) translateY(-4px)}75%{transform:rotate(3.2deg) translateY(-4px)}}
        .visiona-live__bubble{position:absolute;top:12px;inset-inline-start:50%;transform:translateX(-50%);max-width:88%;margin:0;padding:9px 14px;border-radius:14px;background:#fff;color:#10203c !important;font-size:.78rem;font-weight:800;line-height:1.35;text-align:center;box-shadow:0 12px 28px rgba(0,0,0,.45);animation:visiona-bubble-in .35s ease both;z-index:3}
        [dir="rtl"] .visiona-live__bubble{transform:translateX(50%)}
        .visiona-live__bubble::after{content:"";position:absolute;left:50%;bottom:-7px;width:14px;height:14px;background:#fff;transform:translateX(-50%) rotate(45deg);border-radius:3px}
        @keyframes visiona-bubble-in{from{opacity:0;translate:0 -8px}to{opacity:1;translate:0 0}}
        /* Marcheur sur la page */
        .visiona-walker{position:fixed;left:0;top:0;width:92px;z-index:9998;pointer-events:none;opacity:0;will-change:transform}
        .visiona-bot--walker{width:92px;cursor:default;animation:none}
        .visiona-walker.is-walking .visiona-bot--walker{animation:visiona-steps .34s ease-in-out infinite alternate}
        @keyframes visiona-steps{from{transform:translateY(0) rotate(-2.6deg)}to{transform:translateY(-11px) rotate(2.6deg)}}
        .visiona-walker__shadow{display:block;width:64%;height:10px;margin:-4px auto 0;border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,.6),transparent 70%)}
        .visiona-walker.is-walking .visiona-walker__shadow{animation:visiona-shadow .34s ease-in-out infinite alternate}
        @keyframes visiona-shadow{from{transform:scaleX(1);opacity:.9}to{transform:scaleX(.72);opacity:.55}}
        .visiona-walker__bubble{position:absolute;bottom:calc(100% + 8px);left:50%;transform:translateX(-50%);width:max-content;max-width:200px;margin:0;padding:8px 12px;border-radius:12px;background:linear-gradient(135deg,#ffd166,#f5a623);color:#2a1a02 !important;font-size:.74rem;font-weight:900;text-align:center;box-shadow:0 12px 26px rgba(245,166,35,.45);animation:visiona-bubble-in .3s ease both}
        @media(prefers-reduced-motion:reduce){
          .visiona-bot{animation:none}
          .visiona-walker{display:none}
        }
      `}</style>
    </div>
  )
}
