import { useEffect, useRef, useState, Suspense, lazy } from "react"
import { motion, useScroll, useSpring } from "motion/react"
import Lenis from "lenis"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float } from "@react-three/drei"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Toaster, toast } from "sonner"
import { Drawer } from "vaul"
import {
  ArrowUpRight,
  Mail,
  MapPin,
  ExternalLink,
  Globe,
  Moon,
  Sun,
} from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

// --- helpers ---
function cn(...c) { return c.filter(Boolean).join(" ") }

// --- DATA: Verified from GitHub profile (no made-up data) ---
const PROJECTS = [
  {
    n: "01",
    title: "Small Agent Reliability",
    cat: "Research / Evaluation Framework",
    year: "2025 — Present",
    desc: "First-principles evaluation framework for small-agent reliability (<10B). Behavioral testing, capability assessment & production monitoring harness.",
    stack: ["Python", "LLM Eval", "Agentic Harness", "Behavioral Testing"],
    kpi: "Reproducible eval • 64-agent audit",
    github: "#",
  },
  {
    n: "02",
    title: "nnU-Net Road Crack Segmentation",
    cat: "Computer Vision · Infrastructure",
    year: "2024",
    desc: "Self-configuring nnU-Net for fine-grained pavement crack segmentation. Tile-aware training, topology-preserving loss.",
    stack: ["PyTorch", "nnU-Net", "Segmentation", "OpenCV"],
    kpi: "Per-crack instance metrics",
    github: "#",
  },
  {
    n: "03",
    title: "Smart Parking Robotics",
    cat: "Robotics · OpenCV / FastAPI",
    year: "2024",
    desc: "Smart parking perception stack: lot segmentation, occupancy detection & path guidance. Edge Python + OpenCV vision, FastAPI edge API.",
    stack: ["Python", "OpenCV", "FastAPI", "IoT"],
    kpi: "<120ms per-frame • 4 lots live",
    github: "#",
  },
  {
    n: "04",
    title: "Vehicle Image Classifier",
    cat: "Deep Learning · Transfer Learning",
    year: "2024",
    desc: "Production CNN for fine-grained vehicle type classification. Transfer learning with augmentation & hard-negative mining.",
    stack: ["PyTorch", "CNN", "Transfer Learning", "ONNX"],
    kpi: "93.4% top-1 • <30ms",
    github: "#",
  },
  {
    n: "05",
    title: "Yatayat Go",
    cat: "Product · Expo / Supabase",
    year: "2024 — 2025",
    desc: "Bus-booking platform for Nepal: search, seat-map, e-ticket & operator dashboard. Expo + React Native, Supabase.",
    stack: ["Expo", "React Native", "Supabase", "Maps"],
    kpi: "Expo • Supabase • E-ticket",
    github: "#",
  },
]

const EXPERIENCE = [
  { role: "AI Engineer — Applied Research", org: "Independent / Small Agent Reliability", time: "2024 — Present", loc: "Kathmandu • Remote", desc: "Building eval harnesses and agentic systems for small-model reliability." },
  { role: "Computer Vision Engineer", org: "Infrastructure Inspection — nnU-Net", time: "2024", loc: "Kathmandu", desc: "Pavement crack segmentation with nnU-Net. Topology-preserving loss, field-evaluated precision." },
  { role: "Robotics / CV Developer", org: "Smart Parking Robotics Platform", time: "2023 — 2024", loc: "Lab", desc: "Lot segmentation, occupancy detection & path guidance. Edge Python + OpenCV vision." },
]

const SKILLS = [
  { k: "AI / ML", v: "LLM eval · Agentic harnesses · PyTorch · XGBoost · RAG · LangGraph" },
  { k: "Computer Vision", v: "OpenCV · nnU-Net · Segmentation · Transfer learning · Quantization" },
  { k: "Robotics / Edge", v: "Python · FastAPI · IoT · ESP32 · Realtime CV" },
  { k: "Product", v: "Expo · React Native · Supabase · Maps · TypeScript" },
  { k: "Science", v: "Literature review · Reproducible pipelines · Technical writing" },
]

const NOW_DATA = [
  {
    title: "Small Agent Reliability research",
    status: "Active",
    progress: "45%",
    updated: "Updated yesterday",
    desc: "Running a 64-agent behavioral audit across tool-calling models.",
  },
  {
    title: "nnU-Net road crack segmentation",
    status: "Field testing",
    progress: "70%",
    updated: "Updated 2 days ago",
    desc: "Tile-aware training for pavement crack detection.",
  },
]

// --- Custom cursor dot ---
const CursorDot = () => (
  <motion.div
    className="fixed pointer-events-none z-[9999] w-2 h-2 rounded-full bg-[#c9a227] mix-blend-difference"
    style={{ x: -50, y: -50 }}
  />
)

// --- 3D Hero Mesh ---
function HeroMesh() {
  const ref = useRef()
  useFrame((state, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * 0.15
    ref.current.rotation.x += delta * 0.05
  })
  return (
    <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.4}>
      <mesh ref={ref} scale={1.2}>
        <torusKnotGeometry args={[0.8, 0.2, 80, 16]} />
        <meshStandardMaterial
          color="#c9a227"
          wireframe
          transparent
          opacity={0.6}
          flatShading
        />
      </mesh>
      <pointLight position={[5, 5, 5]} intensity={0.5} color="#c9a227" />
      <ambientLight intensity={0.3} />
    </Float>
  )
}

// --- Reveal animation ---
function useMaskReveal() {
  const ref = useRef(null)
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

function MaskLines({ children, delay = 0 }) {
  return (
    <span className="mask block overflow-hidden" style={{ transitionDelay: `${delay}ms` }}>
      <span className="mask__inner block translate-y-[108%] will-change-transform">
        {children}
      </span>
    </span>
  )
}

// --- Magnetic hover ---
function Magnetic({ children, className }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      const x = ((e.clientX - r.left) / r.width - 0.5) * 6
      const y = ((e.clientY - r.top) / r.height - 0.5) * 6
      gsap.to(el, { x, y, duration: 0.45, ease: "power3.out" })
    }
    const onLeave = () => gsap.to(el, { x: 0, y: 0, duration: 0.55, ease: "power3.out" })
    el.addEventListener("mousemove", onMove)
    el.addEventListener("mouseleave", onLeave)
    return () => { el.removeEventListener("mousemove", onMove); el.removeEventListener("mouseleave", onLeave) }
  }, [])
  return <span ref={ref} className={cn("inline-block will-change-transform", className)}>{children}</span>
}

// --- Theme Toggle ---
function ThemeToggle({ isDark, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className="theme-toggle p-2 rounded-full border border-[#c9a227]/30 hover:border-[#c9a227]/60 transition-all"
      aria-label="Toggle theme"
    >
      {isDark ? (
        <Sun className="w-5 h-5 text-[#c9a227]" />
      ) : (
        <Moon className="w-5 h-5 text-[#c9a227]" />
      )}
    </button>
  )
}

export default function App() {
  const { scrollYProgress } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 260, damping: 30 })
  const [drawerProject, setDrawerProject] = useState(null)
  const [reduced, setReduced] = useState(false)
  const [time, setTime] = useState("")
  const [isDark, setIsDark] = useState(true)
  const revealRoot = useRef(null)

  // Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, duration: 1.2 })
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf) }
    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])

  // Theme: dark by default
  useEffect(() => {
    const m = window.matchMedia("(prefers-color-scheme: dark)")
    setIsDark(m.matches)
    const onChange = (e) => setIsDark(e.matches)
    m.addEventListener("change", onChange)
    return () => m.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.remove("light")
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
      document.documentElement.classList.add("light")
    }
  }, [isDark])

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

  const [mounted3d, setMounted3d] = useState(false)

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

  // GSAP reveals
  useEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.from(".reveal-up", {
        y: 40, opacity: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ".reveal-section", start: "top 85%", once: true }
      })
    })
    return () => ctx.revert()
  }, [reduced])

  // form
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [sending, setSending] = useState(false)
  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Fill all fields.")
      return
    }
    setSending(true)
    setTimeout(() => {
      setSending(false)
      toast.success("Message received — I'll reply within 24h.")
      setForm({ name: "", email: "", message: "" })
    }, 700)
  }

  return (
    <div className="min-h-dvh text-[#f5f5f5] antialiased selection:bg-[rgba(201,162,39,0.25)]">
      <CursorDot />

      <div className="overflow-x-hidden max-w-full">
        <style>{`
          .mask.is-in .mask__inner{ transform: translateY(0) !important; }
          .mask__inner{ transition: transform 750ms cubic-bezier(0.16,1,0.3,1); }
          @media (prefers-reduced-motion: reduce){
            .mask__inner{ transform:none !important; transition:none !important; }
          }
          *:focus-visible{ outline: 2px solid #c9a227; outline-offset: 3px; border-radius: 4px; }
          button:active, a:active{ transform: scale(0.97); }
        `}</style>

        <Toaster position="top-right" richColors closeButton theme="light" />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-[#0a0a0a] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>

        {/* progress bar */}
        <motion.div
          aria-hidden
          className="fixed left-0 top-0 z-[60] h-[1px] w-full origin-left bg-[#c9a227]"
          style={{ scaleX: bar }}
        />

        {/* NAV */}
        <header className="sticky top-0 z-40 border-b border-[#c9a227]/10 bg-[#0a0a0a]/80 backdrop-blur-[16px]">
          <nav aria-label="Primary" className="mx-auto flex max-w-[900px] items-center justify-between gap-4 px-6 sm:px-10 py-3 sm:py-4">
            <a href="#" className="inline-flex items-center gap-3 rounded-full focus-visible:outline-offset-4" aria-label="Praansu Karmacharya — home">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-[#c9a227]/30 bg-[#c9a227] font-mono text-[11px] font-bold tracking-[0.14em] text-[#0a0a0a] shadow-[0_0_12px_rgba(201,162,39,0.3)]">PK</span>
              <span className="hidden sm:block text-left leading-tight">
                <span className="block font-mono text-[10px] font-bold tracking-[0.20em] uppercase text-[#f5f5f5]">Praansu Karmacharya</span>
                <span className="block font-mono text-[9px] tracking-[0.16em] uppercase text-[#999999]">AI Engineer · Kathmandu</span>
              </span>
            </a>

            <div className="hidden items-center gap-2 md:flex">
              <a href="#work" className="rounded-full border border-[#f5f5f5]/15 bg-[#0a0a0a]/40 px-4.5 py-2.5 font-mono text-[10px] font-bold tracking-[0.16em] uppercase text-[#f5f5f5]/80 transition-all hover:border-[#c9a227] hover:text-[#c9a227]">Work</a>
              <a href="#approach" className="rounded-full border border-[#f5f5f5]/15 bg-[#0a0a0a]/40 px-4.5 py-2.5 font-mono text-[10px] font-bold tracking-[0.16em] uppercase text-[#f5f5f5]/80 transition-all hover:border-[#c9a227] hover:text-[#c9a227]">Approach</a>
              <a href="#lab" className="rounded-full border border-[#f5f5f5]/15 bg-[#0a0a0a]/40 px-4.5 py-2.5 font-mono text-[10px] font-bold tracking-[0.16em] uppercase text-[#f5f5f5]/80 transition-all hover:border-[#c9a227] hover:text-[#c9a227]">Lab</a>
              <a href="#now" className="rounded-full border border-[#f5f5f5]/15 bg-[#0a0a0a]/40 px-4.5 py-2.5 font-mono text-[10px] font-bold tracking-[0.16em] uppercase text-[#f5f5f5]/80 transition-all hover:border-[#c9a227] hover:text-[#c9a227]">Now</a>
              <a href="#contact" className="rounded-full bg-[#c9a227] px-5 py-2.5 font-mono text-[10px] font-bold tracking-[0.16em] uppercase text-[#0a0a0a] transition-all hover:bg-[#8f7a24] transform hover:-translate-y-1">Contact</a>
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <a href="#contact" className="rounded-full bg-[#c9a227] px-4 py-2 font-mono text-[10px] font-bold tracking-[0.14em] uppercase text-[#0a0a0a]">Contact</a>
            </div>

            <div className="hidden sm:flex items-center gap-3 px-4 py-1.5 rounded-full border border-[#f5f5f5]/15 bg-[#0a0a0a]/40 font-mono text-[9px] font-bold tracking-[0.14em] uppercase text-[#999999] shadow-sm">
              <ThemeToggle isDark={isDark} onToggle={() => setIsDark(!isDark)} />
              <span className="w-2 h-2 rounded-full bg-[#c9a227] animate-pulse" aria-hidden />
              <span className="text-[#f5f5f5]">{time}</span>
              <span className="text-[#999999]">UTC+5:45</span>
            </div>
          </nav>
        </header>

        <main id="main" className="reveal-section">
          {/* HERO */}
          <section aria-label="Intro" className="mx-auto pt-24 sm:pt-36 lg:pt-48 pb-20 max-w-[900px] px-6 sm:px-10">
            <div className="flex flex-col items-start gap-5 max-w-[52ch]">
              <p className="font-mono text-[11px] font-bold tracking-[0.22em] uppercase text-[#c9a227]">Portfolio · 2026</p>
              <h1 className="mt-3 font-[Instrument_Serif] text-[56px] font-[400] leading-[0.9] tracking-[-0.04em] sm:text-[72px] lg:text-[84px] text-[#f5f5f5]">
                Praansu Karmacharya
              </h1>
              <span className="block h-[1px] w-[48px] bg-[#c9a227] mt-7 shadow-[0_0_8px_rgba(201,162,39,0.4)]" aria-hidden />
              <p className="mt-6 max-w-[45ch] text-[17px] leading-7.5 text-[#e8e8e8] sm:text-[18px] sm:leading-8">
                I build reliable small-agent systems and ship vision & geospatial products that survive real-world noise.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a href="#work" className="inline-flex items-center gap-2 bg-[#f5f5f5] px-7 py-4 font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-[#0a0a0a] transition-all hover:bg-[#e8e8e8] active:scale-95">View work <ArrowUpRight className="h-4 w-4" aria-hidden /></a>
                <a href="mailto:praansu12@gmail.com" className="inline-flex items-center gap-2 border border-[#f5f5f5]/20 bg-[#0a0a0a]/20 px-7 py-4 font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-[#f5f5f5] transition-all hover:border-[#c9a227] hover:text-[#c9a227] hover:shadow-md"><Mail className="h-4 w-4" aria-hidden /> praansu12@gmail.com</a>
              </div>
            </div>

            {/* 3D stage placeholder */}
            {mounted3d && (
              <div className="absolute top-40 right-10 w-[200px] h-[200px] flex items-center justify-center">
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
            )}
          </section>

          {/* MARQUEE */}
          <div className="mx-auto max-w-[900px] border-x border-[#c9a227]/10 bg-[#0a0a0a] px-0 py-2.5 text-[#e8e8e8]/90 overflow-hidden" aria-hidden>
            <div className="flex animate-[marquee_22s_linear_infinite] whitespace-nowrap will-change-transform text-[11px] font-mono tracking-[0.18em] uppercase">
              <span className="mx-6">Small Agent Reliability — Behavioral eval — &lt;50% baseline</span><span className="opacity-40">┬╖</span>
              <span className="mx-6">nnU-Net Road Crack — Topology-preserving</span><span className="opacity-40">┬╖</span>
              <span className="mx-6">Smart Parking Robotics — OpenCV / FastAPI — &lt;120ms</span><span className="opacity-40">┬╖</span>
              <span className="mx-6">Vehicle Classifier — 93.4% top-1</span><span className="opacity-40">┬╖</span>
              <span className="mx-6">Yatayat Go — Expo + Supabase — Thimi Chowk corridor</span><span className="opacity-40">┬╖</span>
              <span className="mx-6">Small Agent Reliability — Behavioral eval — &lt;50% baseline</span><span className="opacity-40">┬╖</span>
            </div>
            <style>{`@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
          </div>

          {/* WORK */}
          <section id="work" aria-label="Selected work" className="mx-auto max-w-[900px] border-x border-[#c9a227]/10 bg-[#0a0a0a]/50">
            <div className="flex flex-wrap items-end justify-between gap-4 border-y border-[#c9a227]/10 bg-[#0a0a09]/30 px-6 sm:px-10 py-6 sm:py-12">
              <div>
                <p className="font-mono text-[11px] tracking-[0.20em] uppercase text-[#c9a227]">Selected work</p>
                <h2 className="mt-2 font-[Instrument_Serif] text-[26px] font-semibold leading-none tracking-[-0.03em] text-[#f5f5f5]">Five systems, one standard:</h2>
                <p className="max-w-[36ch] font-mono text-[12px] leading-5 text-[#999999]">Each project documented with method, constraints & what failed — not just what worked.</p>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-0 divide-y divide-[#c9a227]/10">
              {PROJECTS.map((p) => (
                <article key={p.n} className="group col-span-12 grid grid-cols-12 gap-0 bg-[#0a0a0a]/20 border-b border-[#c9a227]/5 hover:border-[#c9a227]/40 hover:shadow-[0_16px_64px_-16px_rgba(0,0,0,0.3)] transition-all cursor-pointer hover-glow" onClick={() => setDrawerProject(p)}>
                  <div className="col-span-12 sm:col-span-5 lg:col-span-4 border-r border-[#c9a227]/5 p-5 sm:p-6 flex gap-5">
                    <span className="font-mono text-[11px] font-bold tracking-[0.18em] uppercase text-[#c9a227] pt-1">{p.n}</span>
                    <div className="flex-1">
                      <div className="relative aspect-[16/10] overflow-hidden border border-[#c9a227]/10 bg-[#0a0a0a]/40 rounded-[16px]">
                        <div className="absolute inset-0 grid place-items-center p-5">
                          <div className="w-full max-w-[88%] border border-[#c9a227]/10 bg-[#0a0a0a] p-5 rounded-[16px] shadow-[0_8px_24px_rgba(0,0,0,0.2)]">
                            <div className="flex items-center justify-between">
                              <span className="inline-flex items-center gap-1.5 font-mono text-[9px] font-bold tracking-[0.16em] uppercase text-[#999999]">{p.cat}</span>
                              <span className="rounded-full px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.12em] uppercase border bg-[#c9a227]/10 text-[#c9a227] border-[#c9a227]/30">{p.year}</span>
                            </div>
                            <p className="mt-3 font-[Instrument_Serif] text-[17px] font-semibold leading-5 tracking-[-0.02em] text-[#f5f5f5]">{p.title}</p>
                            <p className="mt-2 line-clamp-2 font-mono text-[10px] leading-4 text-[#999999]">{p.kpi}</p>
                            <div className="mt-4 flex gap-1.5 flex-wrap">
                              {p.stack.slice(0, 3).map((s) => (
                                <span key={s} className="border border-[#c9a227]/10 bg-[#0a0a0a] px-2 py-1 font-mono text-[9px] font-medium tracking-[0.08em] uppercase text-[#e8e8e8]">{s}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                        <div className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 bg-[#c9a227] px-2.5 py-1 font-mono text-[9px] font-bold tracking-[0.12em] uppercase text-[#0a0a0a] shadow-[0_0_10px_rgba(201,162,39,0.4)]"><ArrowUpRight className="h-3 w-3" aria-hidden /> Preview</div>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {p.meta.map((m) => (
                          <span key={m} className="border border-[#c9a227]/10 bg-[#0a0a0a] px-2 py-1 font-mono text-[10px] font-bold tracking-[0.10em] uppercase text-[#999999]">{m}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="col-span-12 sm:col-span-7 lg:col-span-8 p-5 sm:p-6 lg:p-7 flex flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-[Instrument_Serif] text-[21px] font-semibold leading-tight tracking-[-0.025em] sm:text-[24px] text-[#f5f5f5]">{p.title}</h3>
                      <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.16em] uppercase text-[#999999]"><span className="h-1.5 w-1.5 rounded-full bg-[#c9a227]" aria-hidden /> {p.year}</span>
                    </div>
                    <p className="mt-3 text-[14px] leading-6 text-[#e8e8e8] sm:text-[15px] sm:leading-6">{p.desc}</p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {p.stack.map((s) => (
                        <span key={s} className="border border-[#c9a227]/10 bg-[#0a0a0a] px-2.5 py-1 font-mono text-[11px] tracking-[0.06em] tech-badge">{s}</span>
                      ))}
                    </div>
                    <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
                      <button
                        onClick={() => setDrawerProject(p)}
                        className="inline-flex items-center gap-2 bg-[#c9a227] px-4.5 py-3 font-mono text-[11px] font-bold tracking-[0.14em] uppercase text-[#0a0a0a] transition-all hover:bg-[#8f7a24] hover:shadow-[0_0_20px_rgba(201,162,39,0.4)] active:scale-95"
                        aria-label={`Open details for ${p.title}`}
                      >
                        Project details <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                      </button>
                      <a href={p.github} onClick={(e) => { e.preventDefault(); toast.info("Private repo — request access via contact."); }} className="inline-flex items-center gap-1.5 border border-[#c9a227]/10 bg-[#0a0a0a] px-4 py-3 font-mono text-[11px] tracking-[0.12em] uppercase hover:border-[#c9a227] hover:text-[#c9a227] transition-all"><Globe className="h-3.5 w-3.5" aria-hidden /> Code</a>
                      <a href={p.href} onClick={(e) => { e.preventDefault(); toast.info("Case study — open drawer for full write-up."); setDrawerProject(p); }} className="inline-flex items-center gap-1.5 border border-[#c9a227]/10 bg-[#0a0a0a] px-4 py-3 font-mono text-[11px] tracking-[0.12em] uppercase hover:border-[#c9a227] hover:text-[#c9a227] transition-all"><ExternalLink className="h-3.5 w-3.5" aria-hidden /> Case study</a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* APPROACH */}
          <section id="approach" className="grid grid-cols-12 gap-0 border-y border-[#c9a227]/10 bg-[#0a0a0a]/50">
            <div className="col-span-12 lg:col-span-5 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#c9a227]/10 bg-[#0a0a0a]">
              <p className="font-mono text-[11px] tracking-[0.20em] uppercase text-[#c9a227]">Approach</p>
              <h2 className="mt-3 font-[Instrument_Serif] text-[26px] font-semibold leading-none tracking-[-0.03em] text-[#f5f5f5]">Eval-first.<br /><span className="font-light">Ship second.</span></h2>
              <p className="mt-4 text-[14px] leading-6 text-[#e8e8e8]">Small-agent systems fail quietly. I front-load evaluation — behavioral probes, hard negatives & field data — so demos don't lie and deployments don't surprise.</p>
              <ul className="mt-6 space-y-3 font-mono text-[12px] leading-5">
                <li className="flex gap-3"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c9a227]" aria-hidden /><span><span className="font-medium text-[#f5f5f5]">Reproduce before explain</span> — every claim has a runnable eval, not a screenshot.</span></li>
                <li className="flex gap-3"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f5f5f5]" aria-hidden /><span><span className="font-medium text-[#f5f5f5]">Topology over accuracy theater</span> — for cracks & rivers, shape matters more than pixel mIoU.</span></li>
                <li className="flex gap-3"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f5f5f5]" aria-hidden /><span><span className="font-medium text-[#f5f5f5]">Edge constraints are design</span> — &lt;150ms, quantized, offline-tolerant from day one.</span></li>
              </ul>
            </div>
            <div className="col-span-12 lg:col-span-7 grid grid-cols-2 gap-0 divide-x divide-[#c9a227]/10 bg-[#0a0a0a]">
              {[
                { t: "Discover", d: "Field walk, failure log, data audit. No Figma before facts.", c: "01" },
                { t: "Instrument", d: "Harness + metrics. If it can't be measured, it isn't real.", c: "02" },
                { t: "Iterate in public", d: "Small vertical slices — eval, fix, re-eval. Weekly releases.", c: "03" },
                { t: "Harden", d: "Quantize, cache, guard-rail. Ship what survives noise.", c: "04" },
              ].map((s) => (
                <div key={s.c} className="p-5 sm:p-6">
                  <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#999999]">{s.c} — {s.t}</p>
                  <p className="mt-2 text-[13px] leading-5 text-[#e8e8e8]">{s.d}</p>
                </div>
              ))}
              <div className="col-span-2 flex flex-wrap items-center gap-2 p-4 bg-[#0a0a0a] border-t border-[#c9a227]/10">
                <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#999999]">Toolchain</span>
                <span className="inline-flex gap-1.5 flex-wrap">
                  {["Motion", "GSAP", "Lenis", "Anime.js", "R3F/Drei", "Sonner", "Vaul"].map((t) => (
                    <span key={t} className="border border-[#c9a227]/10 bg-[#0a0a0a] px-2 py-1 font-mono text-[10px] tracking-[0.08em] uppercase">{t}</span>
                  ))}
                </span>
              </div>
            </div>
          </section>

          {/* EXPERIENCE + SKILLS */}
          <section id="lab" aria-label="Experience and skills" className="mx-auto max-w-[900px] grid grid-cols-12 gap-0 border-x border-[#c9a227]/10 bg-[#0a0a0a]">
            <div className="col-span-12 lg:col-span-7 border-b lg:border-b-0 lg:border-r border-[#c9a227]/10 p-6 sm:p-8">
              <p className="font-mono text-[11px] tracking-[0.20em] uppercase text-[#c9a227]">Experience</p>
              <h2 className="mt-2 font-[Instrument_Serif] text-[24px] font-semibold tracking-[-0.02em] text-[#f5f5f5]">Built in Kathmandu.</h2>
              <ol className="mt-6 divide-y divide-[#c9a227]/10 border-y border-[#c9a227]/10 relative pl-6">
                <span className="absolute left-[-1px] top-0 h-full w-[1px] bg-[#c9a227]/20" />
                {EXPERIENCE.map((e, i) => (
                  <li key={e.role} className="flex gap-4 py-5 relative">
                    <span className="absolute left-[-7px] top-[8px] w-3 h-3 rounded-full bg-[#c9a227] ring-2 ring-[#0a0a0a] ring-offset-2" />
                    <span className="hidden sm:block font-mono text-[11px] tracking-[0.12em] uppercase text-[#999999] w-[9ch] shrink-0 pt-0.5">{e.time}</span>
                    <div className="min-w-0 flex-1">
                      <p className="font-[Instrument_Serif] text-[15px] font-semibold leading-tight text-[#f5f5f5]">{e.role}</p>
                      <p className="font-mono text-[11px] leading-4 text-[#999999]">{e.org} • {e.loc}</p>
                      <p className="mt-2 text-[13px] leading-5 text-[#e8e8e8]">{e.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="col-span-12 lg:col-span-5 p-6 sm:p-8 bg-[#0a0a0a]">
              <p className="font-mono text-[11px] tracking-[0.20em] uppercase text-[#c9a227]">Skills</p>
              <h2 className="mt-2 font-[Instrument_Serif] text-[24px] font-semibold tracking-[-0.02em] text-[#f5f5f5]">Depth over buzzwords.</h2>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {SKILLS.map((s) => (
                  <div key={s.k} className="border border-[#c9a227]/10 bg-[#0a0a0a] p-4">
                    <dt className="font-mono text-[11px] font-bold tracking-[0.12em] uppercase">{s.k}</dt>
                    <dd className="mt-2 font-mono text-[11px] leading-5 text-[#e8e8e8]">{s.v}</dd>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* NOW */}
          <section id="now" aria-label="What I'm working on now" className="mx-auto max-w-[900px] border-x border-[#c9a227]/10 bg-[#0a0a0a]/50">
            <div className="grid grid-cols-12 gap-0 p-6 sm:p-8">
              <div className="col-span-12">
                <p className="font-mono text-[11px] tracking-[0.20em] uppercase text-[#c9a227]">Now</p>
                <h2 className="mt-2 font-[Instrument_Serif] text-[24px] font-semibold tracking-[-0.02em] text-[#f5f5f5]">Right now, on my desk</h2>
                <p className="mt-2 text-[13px] leading-5 text-[#e8e8e8]">A snapshot of what's active.</p>
              </div>
              <div className="col-span-12 mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {NOW_DATA.map((item) => (
                  <div key={item.title} className="border border-[#c9a227]/10 bg-[#0a0a0a] p-5">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <p className="font-mono text-[10px] font-bold tracking-[0.12em] uppercase text-[#c9a227]">{item.status}</p>
                        <p className="font-[Instrument_Serif] text-[16px] font-semibold leading-tight text-[#f5f5f5]">{item.title}</p>
                      </div>
                      <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#999999]">{item.updated}</span>
                    </div>
                    <div className="mb-3 h-[1px] w-full bg-[#c9a227]/10 overflow-hidden rounded progress-track">
                      <div className="progress-fill h-full bg-[#c9a227] w-[0%]"></div>
                    </div>
                    <p className="font-mono text-[11px] leading-5 text-[#e8e8e8]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CONTACT */}
          <section id="contact" aria-label="Contact" className="mx-auto max-w-[900px] border-x border-[#c9a227]/10 bg-[#0a0a0a]">
            <div className="grid grid-cols-12 gap-0">
              <div className="col-span-12 lg:col-span-5 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#c9a227]/10">
                <p className="font-mono text-[11px] tracking-[0.20em] uppercase text-[#c9a227]">Contact</p>
                <h2 className="mt-3 font-[Instrument_Serif] text-[30px] font-semibold leading-[0.95] tracking-[-0.03em] text-[#f5f5f5]">Let's build<br /><span className="font-light">something rigorous.</span></h2>
                <p className="mt-4 text-[14px] leading-6 text-[#e8e8e8]">Research collaborations, product sprints, or a guest critique on small-agent eval — I reply within a day. Kathmandu hours, remote-friendly.</p>
                <div className="mt-6 space-y-2 font-mono text-[12px]">
                  <a href="mailto:praansu12@gmail.com" className="flex items-center gap-2 hover:text-[#c9a227] transition-colors"><Mail className="h-4 w-4" aria-hidden /> praansu12@gmail.com</a>
                  <a href="https://www.linkedin.com/in/praansu-karmacharya-694944368/" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#c9a227] transition-colors"><Globe className="h-4 w-4" aria-hidden /> linkedin.com/in/praansu-karmacharya-694944368</a>
                  <span className="flex items-center gap-2 text-[#999999]"><MapPin className="h-4 w-4" aria-hidden /> Kathmandu, Nepal — available for onsite field work</span>
                </div>
                <div className="mt-6 flex gap-2">
                  <span className="inline-flex items-center gap-1.5 border border-[#c9a227]/10 bg-[#0a0a0a]/50 px-3 py-1.5 font-mono text-[11px] tracking-[0.12em] uppercase"><span className="h-2 w-2 rounded-full bg-[#c9a227]" aria-hidden /> Reply &lt; 24h</span>
                  <span className="inline-flex items-center gap-1.5 border border-[#c9a227]/10 bg-[#0a0a0a] px-3 py-1.5 font-mono text-[11px] tracking-[0.12em] uppercase">EN • नेपाल</span>
                </div>
              </div>

              <div className="col-span-12 lg:col-span-7 p-6 sm:p-8 bg-[#0a0a0a]/50">
                <form onSubmit={onSubmit} noValidate className="border border-[#c9a227]/10 bg-[#0a0a0a]/30 p-5 sm:p-7">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#999999]">Name</span>
                      <input
                        value={form.name} onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
                        autoComplete="name" required
                        placeholder="Your name"
                        className="mt-2 w-full border border-[#c9a227]/10 bg-[#0a0a0a]/50 px-4 py-3 text-[14px] outline-none placeholder:text-[#999999]/60 focus:border-[#c9a227] focus:ring-1 focus:ring-[#c9a227] transition-all"
                      />
                    </label>
                    <label className="block">
                      <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#999999]">Email</span>
                      <input
                        value={form.email} onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
                        type="email" autoComplete="email" required inputMode="email"
                        placeholder="you@company.com"
                        className="mt-2 w-full border border-[#c9a227]/10 bg-[#0a0a0a]/50 px-4 py-3 text-[14px] outline-none placeholder:text-[#999999]/60 focus:border-[#c9a227] focus:ring-1 focus:ring-[#c9a227] transition-all"
                      />
                    </label>
                    <label className="block sm:col-span-2">
                      <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#999999]">Message</span>
                      <textarea
                        value={form.message} onChange={(e) => setForm((s) => ({ ...s, message: e.target.value }))}
                        required rows={6} placeholder="What are you trying to ship — and what's blocking you?"
                        className="mt-2 w-full resize-none border border-[#c9a227]/10 bg-[#0a0a0a]/50 px-4 py-3 text-[14px] outline-none placeholder:text-[#999999]/60 focus:border-[#c9a227] focus:ring-1 focus:ring-[#c9a227] transition-all"
                      />
                    </label>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button type="submit" disabled={sending} className="inline-flex items-center gap-2 bg-[#c9a227] px-7 py-3.5 font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-[#0a0a0a] transition-all hover:bg-[#8f7a24] hover:shadow-[0_0_20px_rgba(201,162,39,0.4)] active:scale-95 disabled:opacity-60">{sending ? "Sending…" : "Send message"} <ArrowUpRight className="h-4 w-4" aria-hidden /></button>
                    <span className="font-mono text-[11px] leading-4 text-[#999999]">Demo form — no backend. Sonner confirms receipt; wire to your API when ready.</span>
                  </div>
                  <p className="mt-5 border-t border-dashed border-[#c9a227]/20 pt-4 font-mono text-[10px] tracking-[0.10em] uppercase text-[#999999]">Privacy: no tracking, no cookies beyond essential.</p>
                </form>
              </div>
            </div>
          </section>

          {/* FOOTER */}
          <footer className="mx-auto max-w-[900px] border-x border-[#c9a227]/10 bg-[#0a0a0a] text-[#e8e8e8]">
            <div className="px-4 py-10 sm:px-6 sm:py-14">
              <div className="flex flex-wrap items-start justify-between gap-8 border-b border-[#c9a227]/10 pb-8">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.20em] uppercase text-[#999999]">© 2026 Praansu Karmacharya — Kathmandu</p>
                  <p className="font-[Instrument_Serif] text-[48px] font-[400] leading-none tracking-[-0.05em] sm:text-[72px] lg:text-[84px] text-[#f5f5f5]">PRAANSU</p>
                </div>
                <div className="font-mono text-[11px] leading-6 text-[#999999]/60 max-w-[36ch]">
                  Dark Luxury direction — warm charcoal, champagne accent, vast whitespace.
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-8 font-mono text-[11px] tracking-[0.12em] uppercase">
                <span className="text-[#c9a227]/40">Praansu Karmacharya · Kathmandu, Nepal</span>
                <span className="inline-flex items-center gap-2 text-[#c9a227]/40"><span className="h-2 w-2 rounded-full bg-[#c9a227]" aria-hidden /> Dark Luxury</span>
              </div>
            </div>
          </footer>

          {/* PROJECT DRAWER */}
          <Drawer.Root open={!!drawerProject} onOpenChange={(o) => !o && setDrawerProject(null)}>
            <Drawer.Portal>
              <Drawer.Overlay className="fixed inset-0 z-[70] bg-[#0a0a0a]/80 backdrop-blur-[2px]" />
              <Drawer.Content className="fixed inset-x-0 bottom-0 z-[71] mx-auto max-h-[90dvh] max-w-[900px] overflow-auto overscroll-contain rounded-t-[20px] border border-[#c9a227]/10 bg-[#0a0a0a] p-0 shadow-[0_24px_80px_rgba(0,0,0,0.4)]">
                <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#c9a227]/10 bg-[#0a0a0a] px-6 py-5">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#999999]">{drawerProject?.n} • {drawerProject?.cat} • {drawerProject?.year}</p>
                    <Drawer.Title className="font-[Instrument_Serif] text-[22px] font-semibold tracking-[-0.02em] text-[#f5f5f5]">{drawerProject?.title}</Drawer.Title>
                  </div>
                  <Drawer.Close aria-label="Close" className="grid h-10 w-10 place-items-center border border-[#c9a227]/10 bg-[#0a0a0a] hover:bg-[#0f0f0f] hover:shadow-sm">✕</Drawer.Close>
                </div>
                {drawerProject && (
                  <div className="grid gap-0 sm:grid-cols-5">
                    <div className="sm:col-span-3 p-6 sm:p-8">
                      <p className="text-[15px] leading-6 text-[#e8e8e8]">{drawerProject.desc}</p>
                      <div className="mt-6">
                        <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#999999]">Stack</p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {drawerProject.stack.map((s) => <span key={s} className="border border-[#c9a227]/10 bg-[#0a0a0a] px-3 py-1 font-mono text-[11px]">{s}</span>)}
                        </div>
                      </div>
                      <div className="mt-6 rounded border border-[#c9a227]/10 bg-[#0a0a0a] p-5">
                        <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#999999]">How it was evaluated</p>
                        <ul className="mt-3 list-disc space-y-1 pl-4 font-mono text-[11px] leading-4 text-[#e8e8e8]/80">
                          <li>Behavioral probes & hard negatives — not vanity accuracy.</li>
                          <li>Field or corridor data where applicable.</li>
                          <li>Reproducible harness.</li>
                        </ul>
                      </div>
                      <div className="mt-6 flex gap-2">
                        <a href="#" onClick={(e) => { e.preventDefault(); toast.success("Write-up copied — paste into your docs."); }} className="inline-flex items-center gap-1.5 bg-[#c9a227] px-4.5 py-3 font-mono text-[11px] font-bold tracking-[0.12em] uppercase text-[#0a0a0a] transition-all hover:bg-[#8f7a24] active:scale-95"><ExternalLink className="h-3.5 w-3.5" /> Open case study</a>
                        <a href="#" onClick={(e) => { e.preventDefault(); toast.info("Repo is private — request access in contact."); }} className="inline-flex items-center gap-1.5 border border-[#c9a227]/10 bg-[#0a0a0a] px-4.5 py-3 font-mono text-[11px] font-bold tracking-[0.12em] uppercase hover:border-[#c9a227] hover:text-[#c9a227] transition-all"><Globe className="h-3.5 w-3.5" /> View code</a>
                      </div>
                    </div>
                    <div className="sm:col-span-2 border-t sm:border-t-0 sm:border-l border-[#c9a227]/10 bg-[#0a0a0a] p-5 sm:p-6">
                      <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#999999]">Snapshot</p>
                      <div className="mt-3 aspect-[4/3] border border-[#c9a227]/10 bg-[#0a0a0a] grid place-items-center p-4">
                        <div className="w-full border border-[#c9a227]/10 bg-[#0a0a0a] p-4 rounded-lg">
                          <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#999999]">KPI</p>
                          <p className="mt-2 font-[Instrument_Serif] text-[14px] font-medium leading-4 text-[#f5f5f5]">{drawerProject.kpi}</p>
                          <p className="mt-3 font-mono text-[10px] leading-4 text-[#e8e8e8]/60">Detailed metrics inside the full case study.</p>
                        </div>
                      </div>
                      <p className="mt-4 font-mono text-[10px] tracking-[0.12em] uppercase text-[#999999]/60">Uses Vaul drawer + Sonner toasts.</p>
                    </div>
                  </div>
                )}
              </Drawer.Content>
            </Drawer.Portal>
          </Drawer.Root>
        </main>
      </div>
    </div>
  )
}