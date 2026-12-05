import { useEffect, useRef, useState, Suspense, lazy } from "react"
import { motion, useScroll, useSpring } from "motion/react"
import Lenis from "lenis"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float } from "@react-three/drei"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { animate, stagger } from "animejs"
import { Toaster, toast } from "sonner"
import { Drawer } from "vaul"
import {
  ArrowUpRight,
  ArrowRight,
  Mail,
  MapPin,
  ExternalLink,
  Globe,
  Cpu,
  Layers,
  FlaskConical,
  Droplets,
  Smartphone,
  Eye,
  Play,
  Sparkles,
  MoveUpRight,
} from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

// --- helpers ---
function cn(...c: (string | undefined | null | false)[]) {
  return c.filter(Boolean).join(" ")
}

// --- data imports ---
import { PROJECTS, type Project } from "./data/projects"
import { EXPERIENCE, type Experience } from "./data/experience"
import { SKILLS_CATEGORIES, type SkillCategory } from "./data/skills"
import { NOW_DATA, type NowItem } from "./data/now"

// --- helpers ---
function cn(...c: (string | undefined | null | false)[]) {
  return c.filter(Boolean).join(" ")
}

// --- Custom cursor dot ---
function CursorDot() {
  return (
    <motion.div
      className="fixed pointer-events-none z-[9999] w-3 h-3 rounded-full bg-accent mix-blend-difference shadow-[0_0_12px_rgba(201,162,39,0.6)]"
      style={{ x: -50, y: -50 }}
    />
  )
}

// --- 3D Hero Mesh ---
function HeroMesh() {
  const ref = useRef<THREE.Mesh>(null!)

  useFrame((state, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * 0.18
    ref.current.rotation.x += delta * 0.06
    ref.current.rotation.z += delta * 0.12
  })

  return (
    <Float speed={1.6} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={ref} scale={1.3}>
        <torusKnotGeometry args={[0.9, 0.24, 100, 20]} />
        <meshStandardMaterial
          color="#111110"
          wireframe
          transparent
          opacity={0.85}
          flatShading
        />
      </mesh>
      <pointLight position={[5, 5, 5]} intensity={0.6} color="#c9a227" />
      <ambientLight intensity={0.4} />
    </Float>
  )
}

// --- Reveal animation ---
function useMaskReveal() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const masks = root.querySelectorAll(".mask")
    if (!masks.length) return
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in")
          io.unobserve(e.target)
        }
      })
    }, { threshold: 0.12 })
    masks.forEach((m) => io.observe(m))
    return () => io.disconnect()
  }, [])

  return ref
}

function MaskLines({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className="mask block overflow-hidden" style={{ transitionDelay: `${delay}ms` }}>
      <span className="mask__inner block overflow-hidden will-change-transform">
        {children}
      </span>
    </span>
  )
}

// --- Magnetic hover ---
function Magnetic({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect()
      const x = ((e.clientX - r.left) / r.width - 0.5) * 8
      const y = ((e.clientY - r.top) / r.height - 0.5) * 8
      gsap.to(el, { x, y, duration: 0.45, ease: "power3.out" })
    }
    const onLeave = () => gsap.to(el, { x: 0, y: 0, duration: 0.55, ease: "power3.out" })
    el.addEventListener("mousemove", onMove)
    el.addEventListener("mouseleave", onLeave)
    return () => { el.removeEventListener("mousemove", onMove); el.removeEventListener("mouseleave", onLeave) }
  }, [])

  return <span ref={ref} className={cn("inline-flex will-change-transform", className)}>{children}</span>
}

// --- Marquee component ---
function Marquee() {
  return (
    <div className="mx-auto max-w-7xl border-x border-border/5 bg-black px-0 py-2.5 text-white overflow-hidden" aria-hidden>
      <div className="perspective-900 overflow-hidden mask-image-gradient">
        <div className="transform rotateX(-13deg) scale-105 transform-origin-center">
          <div className="flex gap-16 animate-marquee whitespace-nowrap will-change-transform px-6 py-4">
            <span className="flex items-baseline gap-4 font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-transparent bg-clip-text -webkit-text-stroke-[1px] text-white/26 whitespace-nowrap">Small Agent Reliability — Behavioral eval — {'<50%'} baseline</span><span className="opacity-40">·</span>
            <span className="mx-6">nnU-Net Road Crack — Topology-preserving</span><span className="opacity-40">·</span>
            <span className="mx-6">HEC-HMS Hanumante — Rainfall-runoff — NSE 0.82</span><span className="opacity-40">·</span>
            <span className="mx-6">Robotics — OpenCV / FastAPI — {'<120ms'}</span><span className="opacity-40">·</span>
            <span className="mx-6">Vehicle Classifier — 93.4% top-1</span><span className="opacity-40">·</span>
            <span className="mx-6">Yatayat Go — Expo + Supabase — Thimi Chowk corridor</span><span className="opacity-40">·</span>
          </div>
        </div>
      </div>
      <style>{`@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
    </div>
  )
}

export default function App() {
  const { scrollYProgress } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 260, damping: 30 })
  const [drawerProject, setDrawerProject] = useState<typeof PROJECTS[0] | null>(null)
  const [reduced, setReduced] = useState(false)
  const [mounted3d, setMounted3d] = useState(false)
  const [time, setTime] = useState("")
  const revealRoot = useMaskReveal()
  const statsRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)

  // Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, duration: 1.2 })
    function raf(time: number) { lenis.raf(time); requestAnimationFrame(raf) }
    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])

  // reduced motion
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(m.matches)
    const onChange = () => setReduced(m.matches)
    m.addEventListener("change", onChange)
    return () => m.removeEventListener("change", onChange)
  }, [])

  // defer 3d mount
  useEffect(() => {
    const cb = () => setMounted3d(true)
    if ("requestIdleCallback" in window) {
      const id = requestIdleCallback(cb, { timeout: 900 })
      return () => cancelIdleCallback(id)
    }
    const t = setTimeout(cb, 500)
    return () => clearTimeout(t)
  }, [])

  // Kathmandu live clock
  useEffect(() => {
    const update = () => {
      const now = new Date()
      const kathmanduTime = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kathmandu" }))
      setTime(kathmanduTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }))
    }
    update()
    const t = setInterval(update, 1000)
    return () => clearInterval(t)
  }, [])

  // loader anime stagger
  useEffect(() => {
    if (reduced) return
    try {
      animate({
        targets: ".loader-line",
        scaleX: [0, 1],
        duration: 700,
        delay: stagger(70),
        easing: "easeOutExpo",
      })
    } catch { /* non-blocking */ }
  }, [reduced])

  // GSAP reveals
  useEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.from(".hero-kicker span", { yPercent: 110, duration: 0.85, stagger: 0.06, ease: "power4.out", delay: 0.2 })
      if (statsRef.current) {
        gsap.from(statsRef.current.querySelectorAll(".stat-cell"), {
          y: 18, opacity: 0, duration: 0.7, stagger: 0.08, ease: "power3.out",
          scrollTrigger: { trigger: statsRef.current, start: "top 88%" }
        })
      }
      document.querySelectorAll(".section-reveal").forEach((el) => {
        gsap.from(el, {
          y: 30, opacity: 0, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true }
        })
      })
      gsap.to(".parallax-wordmark", {
        yPercent: -6, ease: "none",
        scrollTrigger: { trigger: ".parallax-wordmark", start: "top bottom", end: "bottom top", scrub: 0.6 }
      })
    })
    return () => ctx.revert()
  }, [reduced])

  // form
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [sending, setSending] = useState(false)
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Fill all fields.")
      return
    }
    setSending(true)
    setTimeout(() => {
      setSending(false)
      toast.success("Message queued — I'll reply within 24h.", { description: `${form.name} • ${form.email}` })
      setForm({ name: "", email: "", message: "" })
    }, 700)
  }

  // Accent colors for project cards
  const getAccentClass = (accent: string) => {
    const classes: Record<string, string> = {
      Rose: "bg-[rgba(225,29,72,0.10)] text-[#be123c] border-[#e11d48]/30",
      Slate: "bg-[#f4f4f2]/50 text-[#6b635a] border-[#111110]/10",
      Amber: "bg-[rgba(245,158,11,0.10)] text-[#b45309] border-[#f59e0b]/30",
      Emerald: "bg-[rgba(16,185,129,0.10)] text-[#059669] border-[#10b981]/30",
      Violet: "bg-[rgba(168,85,247,0.10)] text-[#a855f7] border-[#a855f7]/30",
      Cyan: "bg-[rgba(6,182,212,0.10)] text-[#0891b2] border-[#0891b2]/30",
      Orange: "bg-[rgba(249,115,22,0.10)] text-[#ea580c] border-[#f97316]/30",
      Pink: "bg-[rgba(236,72,153,0.10)] text-[#db2777] border-[#ec4899]/30",
      default: "bg-[#f4f4f2]/50 text-[#6b635a] border-[#111110]/10",
    }
    return classes[accent] || classes.default
  }

  return (
    <div className="min-h-dvh bg-bg text-ink antialiased selection:bg-accent/30">
      <CursorDot />

      {/* Smooth scroll wrapper */}
      <div className="overflow-x-hidden">
        {/* global styles */}
        <style>{`
          .mask.is-in .mask__inner{ transform: translateY(0) !important; }
          .mask__inner{ transition: transform 750ms cubic-bezier(0.16,1,0.3,1); }
          @media (prefers-reduced-motion: reduce){
            .mask__inner{ transform:none !important; transition:none !important; }
          }
          *:focus-visible{ outline: 2px solid var(--accent); outline-offset: 3px; border-radius: 4px; }
          button:active, a:active{ transform: scale(0.97); }
        `}</style>

        <Toaster position="top-right" richColors closeButton theme="light" />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-white">Skip to content</a>

        {/* progress bar */}
        <motion.div
          aria-hidden
          className="fixed left-0 top-0 z-[60] h-[2px] w-full origin-left bg-gradient-to-r from-accent via-amber-500 to-orange-500"
          style={{ scaleX: bar }}
        />

        {/* noise overlay */}
        <div aria-hidden className="pointer-events-none fixed inset-0 opacity-5 mix-blend-multiply noise-overlay" />

        {/* hero 3D stage (fixed, behind hero content) */}
        {mounted3d && (
          <div className="fixed inset-0 -z-10 pointer-events-none">
            <Canvas
              camera={{ position: [0, 0, 5], fov: 40 }}
              dpr={[1, 1.5]}
              gl={{ antialias: true, alpha: true }}
              style={{ position: "fixed", inset: 0, width: "100vw", height: "100vh", zIndex: -10 }}
            >
              <Suspense fallback={null}>
                <HeroMesh />
              </Suspense>
            </Canvas>
          </div>
        )}

        <div ref={revealRoot} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* NAV */}
          <header className="sticky top-0 z-40 border-b border-border/10 bg-bg/80 backdrop-blur-2xl supports-[backdrop-filter]:bg-white/80 shadow-sm">
            <nav aria-label="Primary" className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 py-3 sm:py-4">
              <a href="#" className="inline-flex items-center gap-3 rounded-full focus-visible:outline-offset-4" aria-label="Praansu Karmacharya — home">
                <span className="grid h-9 w-9 place-items-center rounded-full border border-accent/30 bg-accent font-mono text-xs font-bold tracking-widest uppercase">PK</span>
                <span className="hidden sm:block text-left leading-tight">
                  <span className="block font-mono text-xs font-bold tracking-widest uppercase text-ink">Praansu Karmacharya</span>
                  <span className="block font-mono text-xs tracking-widest uppercase text-muted">AI Engineer · Researcher · Kathmandu</span>
                </span>
              </a>
              <div className="hidden items-center gap-2 md:flex">
                <a href="#projects" className="rounded-full border border-border bg-white px-4.5 py-2.5 font-mono text-xs font-bold tracking-widest uppercase text-ink transition-all hover:border-accent hover:text-accent hover:shadow-[0_0_15px_rgba(201,162,39,0.2)]">Work</a>
                <a href="#approach" className="rounded-full border border-border bg-white px-4.5 py-2.5 font-mono text-xs font-bold tracking-widest uppercase text-ink transition-all hover:border-accent hover:text-accent hover:shadow-[0_0_15px_rgba(201,162,39,0.2)]">Approach</a>
                <a href="#lab" className="rounded-full border border-border bg-white px-4.5 py-2.5 font-mono text-xs font-bold tracking-widest uppercase text-ink transition-all hover:border-accent hover:text-accent hover:shadow-[0_0_15px_rgba(201,162,39,0.2)]">Lab</a>
                <a href="#now" className="rounded-full border border-border bg-white px-4.5 py-2.5 font-mono text-xs font-bold tracking-widest uppercase text-ink transition-all hover:border-accent hover:text-accent hover:shadow-[0_0_15px_rgba(201,162,39,0.2)]">Now</a>
                <Magnetic><a href="#contact" className="rounded-full bg-accent px-5 py-2.5 font-mono text-xs font-bold tracking-widest uppercase text-black transition-all hover:bg-accent-dim hover:shadow-[0_0_20px_rgba(201,162,39,0.4)] transform hover:-translate-y-1">Contact — Available</a></Magnetic>
              </div>

              <div className="flex items-center gap-2 md:hidden">
                <a href="#contact" className="rounded-full bg-accent px-4 py-2 font-mono text-xs font-bold tracking-widest uppercase text-black">Contact</a>
              </div>

              {/* Kathmandu clock */}
              <div className="hidden sm:flex items-center gap-3 px-4 py-1.5 rounded-full border border-border/10 bg-white font-mono text-xs font-bold tracking-widest uppercase text-muted shadow-sm">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" aria-hidden />
                <span className="text-slate-900">{time}</span>
                <span className="text-muted">UTC+5:45</span>
              </div>
            </nav>
          </header>

          {/* HERO */}
          <section ref={heroRef} aria-label="Intro" className="mx-auto pt-20 sm:pt-32 lg:pt-48 pb-16">
            <div className="grid grid-cols-12 gap-0 border-x border-border/10">
              {/* kicker */}
              <div className="hero-kicker col-span-12 flex flex-wrap items-center gap-2 border-b border-border/5 bg-surface/80 px-6 sm:px-6 py-3 sm:py-4">
                <span className="inline-flex items-center gap-2 border border-accent/20 bg-white px-3 py-1 font-mono text-xs font-bold tracking-widest uppercase text-accent"><span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden /> Systems that work</span>
                <span className="hidden sm:inline-flex items-center gap-2 border border-border/10 bg-white px-3 py-1 font-mono text-xs font-bold tracking-widest uppercase text-muted"><FlaskConical className="h-3 w-3" aria-hidden /> Eval-first</span>
                <span className="hidden lg:inline-flex items-center gap-2 border border-border/10 bg-white px-3 py-1 font-mono text-xs tracking-widest uppercase text-muted"><Cpu className="h-3 w-3" aria-hidden /> Edge · Realtime</span>
              </div>

              {/* left type */}
              <div className="col-span-12 lg:col-span-7 border-b lg:border-b-0 lg:border-r border-border/5 bg-surface/60 p-6 sm:p-8 lg:p-12">
                <p className="font-mono text-xs font-bold tracking-widest uppercase text-muted">Portfolio · 2026 &nbsp;┬╖&nbsp; #praansu-karmacharya</p>
                <h1 className="mt-5 font-serif text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
                  <MaskLines>Praansu</MaskLines>
                  <MaskLines delay={80}><span className="font-light tracking-tight">Karmacharya</span><span className="ml-2 align-super font-mono text-xs font-bold tracking-widest uppercase text-accent">— 2026</span></MaskLines>
                  <span className="mt-4 block h-[1px] w-full bg-accent shadow-[0_0_8px_rgba(201,162,39,0.4)]" aria-hidden />
                  <MaskLines delay={160}><span className="text-sm font-mono font-bold tracking-widest uppercase text-accent">AI Engineer · Agentic Systems · Vision · Hydrology</span></MaskLines>
                </h1>

                <p className="mt-7 max-w-[52ch] text-lg leading-7.5 text-gray-400 sm:text-lg">
                  I build reliable small-agent systems and ship vision & geospatial products that survive real-world noise — from <span className="font-medium text-accent">LLM eval harnesses</span> and <span className="font-medium text-accent">nnU-Net crack segmentation</span> to <span className="font-medium text-accent">HEC-HMS hydrology</span> and edge robotics.
                </p>

                <div className="mt-9 flex flex-wrap gap-3">
                  <Magnetic><a href="#projects" className="inline-flex items-center gap-2 bg-black px-7 py-4 font-mono text-xs font-bold tracking-widest uppercase text-white transition-all hover:bg-black hover:shadow-lg active:scale-95">View selected work <ArrowRight className="h-4 w-4" aria-hidden /></a></Magnetic>
                  <Magnetic><a href="mailto:hello@praansu.dev" className="inline-flex items-center gap-2 border border-border/20 bg-white px-7 py-4 font-mono text-xs font-bold tracking-widest uppercase text-black transition-all hover:border-accent hover:text-accent hover:shadow-md"><Mail className="h-4 w-4" aria-hidden /> hello@praansu.dev</a></Magnetic>
                  <a href="#contact" className="inline-flex items-center gap-1.5 border border-accent/30 bg-accent/10 px-5 py-4 font-mono text-xs font-bold tracking-widest uppercase text-accent hover:bg-accent/20 transition-colors">Available for research & product · Q2</a>
                </div>

                <dl className="mt-9 grid grid-cols-3 gap-4 border-t border-border/5 pt-7">
                  <div className="section-reveal">
                    <dt className="font-mono text-xs tracking-widest uppercase text-muted">Focus</dt>
                    <dd className="mt-2 font-mono text-sm font-medium leading-4">Small-agent reliability<br /><span className="text-muted">3-tier eval • &lt;50% baseline</span></dd>
                  </div>
                  <div className="section-reveal" style={{ transitionDelay: "100ms" }}>
                    <dt className="font-mono text-xs tracking-widest uppercase text-muted">Shipping</dt>
                    <dd className="mt-2 font-mono text-sm font-medium leading-4">CV · Hydrology · Robotics<br /><span className="text-muted">Field-tested</span></dd>
                  </div>
                  <div className="section-reveal" style={{ transitionDelay: "200ms" }}>
                    <dt className="font-mono text-xs tracking-widest uppercase text-muted">Product</dt>
                    <dd className="mt-2 font-mono text-sm font-medium leading-4">Yatayat Go<br /><span className="text-muted">Expo • Supabase</span></dd>
                  </div>
                </dl>
              </div>

              {/* right: 3D stage placeholder */}
              <div className="col-span-12 lg:col-span-5 bg-white p-3 sm:p-4 lg:p-5 relative">
                <div className="aspect-[4/3] w-full border border-border/5 bg-surface/90 animate-pulse" aria-hidden />
                {mounted3d && (
                  <div className="absolute inset-0 z-10 flex items-center justify-center">
                    <div className="relative w-[220px] h-[220px]">
                      <Canvas
                        camera={{ position: [0, 0, 4], fov: 40 }}
                        dpr={[1, 1.5]}
                        gl={{ antialias: true, alpha: true }}
                        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
                      >
                        <Suspense fallback={null}>
                          <HeroMesh />
                        </Suspense>
                      </Canvas>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* MARQUEE */}
          <Marquee />
        )}
      </div>
    </div>
  </div>
  )
}