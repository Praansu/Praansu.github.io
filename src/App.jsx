import { useEffect, useRef } from "react"
import { motion, useScroll, useSpring } from "motion/react"
import Lenis from "lenis"
import { ArrowUpRight, ArrowUp, Mail } from "lucide-react"

/* Line-mask reveal. The IntersectionObserver watches the untransformed
   .mask wrapper and adds .in; CSS transitions the inner span up.
   Never attach whileInView to the translated span itself. */
function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect() } }),
      { threshold: 0.25 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <span ref={ref} className={`mask ${className}`} style={{ "--d": `${delay}ms` }}>
      <span>{children}</span>
    </span>
  )
}

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
}

const WORK = [
  {
    n: "02",
    title: "nnU-Net Road Crack Segmentation",
    desc: "A one-click nnU-Net v2 package for road crack and pavement distress segmentation. Dataset preparation, training, prediction and result export, built for non-technical users.",
    stack: ["PyTorch", "nnU-Net v2", "OpenCV"],
    year: "2024",
    url: "https://github.com/Praansu/nnunet-road-cracks",
  },
  {
    n: "03",
    title: "AI Research Agent",
    desc: "A custom agent loop written from scratch. It routes between local documents in ChromaDB and web search by itself, streaming every tool call live.",
    stack: ["Python", "FastAPI", "ChromaDB", "SSE"],
    year: "2026",
    url: "https://github.com/Praansu/ai-research-agent",
  },
  {
    n: "04",
    title: "Vehicle Image Classifier",
    desc: "ResNet-18 classifying bus, car, motorcycle and truck over a 399-image set I labelled myself. Re-evaluating the released weights honestly put it at 50.4% overall, not the flattering number from the original split. Served behind FastAPI and containerized with Docker.",
    stack: ["PyTorch", "ResNet-18", "FastAPI", "Docker"],
    year: "2024",
    url: "https://github.com/Praansu/vehicle-image-classifier",
  },
  {
    n: "05",
    title: "ParkX",
    desc: "Smart parking across ESP32 hardware, a FastAPI backend and a dashboard, with test-mode payments and a test suite. Runs in simulator mode without hardware, and the demo is live.",
    stack: ["ESP32", "FastAPI", "Simulator", "Tests"],
    year: "2024",
    url: "https://github.com/Praansu/ParkX",
    demo: "https://parkx-rho.vercel.app",
  },
  {
    n: "06",
    title: "PDF Chat RAG",
    desc: "Upload a PDF and ask it questions. PyMuPDF extracts the text, sentence-transformers and ChromaDB retrieve the relevant parts, and answers stream back token by token.",
    stack: ["FastAPI", "ChromaDB", "PyMuPDF", "SSE"],
    year: "2026",
    url: "https://github.com/Praansu/pdf-chat-rag",
  },
  {
    n: "07",
    title: "Health Guard ML",
    desc: "Heart disease prediction with XGBoost and SHAP, so the model's reasoning can be inspected instead of trusted blindly. Still an honest work in progress.",
    stack: ["Python", "XGBoost", "SHAP"],
    year: "2026",
    url: "https://github.com/Praansu/health-guard-ml",
  },
  {
    n: "08",
    title: "Demand Predictor ML",
    desc: "Parking occupancy forecasting with synthetic data generation, lag and rolling feature engineering, and a Linear versus Random Forest versus XGBoost comparison.",
    stack: ["Python", "scikit-learn", "XGBoost"],
    year: "2025",
    url: "https://github.com/Praansu/demand-predictor-ml",
  },
  {
    n: "09",
    title: "Eco-Verda",
    desc: "A full stack eco commerce app built to learn Next.js properly. Auth, database cart, orders, product reviews with average ratings, an admin seller dashboard, and Stripe checkout running in demo mode. The demo is live; no real payment is taken.",
    stack: ["Next.js", "TypeScript", "Prisma", "Stripe"],
    year: "2025",
    url: "https://github.com/Praansu/eco-verda",
    demo: "https://eco-verda.vercel.app",
  },
]

const BACKGROUND = [
  {
    role: "BSc Computing with AI",
    org: "Islington College, class of 2028",
    time: "2025 to 2028",
    desc: "Computer science degree with a focus on artificial intelligence.",
  },
  {
    role: "Independent builder",
    org: "Self-taught",
    time: "2024 to present",
    desc: "Taught myself deep learning from scratch and kept building until something worked.",
  },
]

const CAPABILITIES = [
  {
    t: "Training models",
    d: "PyTorch training loops, transfer learning and segmentation with nnU-Net. XGBoost and SHAP when the model has to explain itself.",
  },
  {
    t: "Agents and retrieval",
    d: "Custom agent loops, tool-calling, RAG over ChromaDB, and streamed responses with SSE. Small-model reliability is my current research thread.",
  },
  {
    t: "Shipping them",
    d: "FastAPI services, Docker, ESP32 edge hardware, and the Next.js layers in front. A model nobody can run is a notebook, not a product.",
  },
]

export default function App() {
  const { scrollYProgress } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 260, damping: 30 })

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const lenis = new Lenis({ lerp: 0.09, duration: 1.1 })
    let rafId
    const raf = (t) => { lenis.raf(t); rafId = requestAnimationFrame(raf) }
    rafId = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(rafId); lenis.destroy() }
  }, [])

  return (
    <div className="min-h-dvh bg-[#0b0b0a] text-[#ece7dd] antialiased">
      <motion.div aria-hidden className="fixed left-0 top-0 z-50 h-[2px] w-full origin-left bg-[#c8a24a]" style={{ scaleX: bar }} />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[#ece7dd] focus:px-4 focus:py-2 focus:text-[#0b0b0a]">
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-[rgba(236,231,221,0.13)] bg-[#0b0b0a]/85 backdrop-blur-md">
        <nav aria-label="Primary" className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-6 lg:px-10">
          <a href="#" className="flex items-center gap-3" aria-label="Praansu Karmacharya, home">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#ece7dd] font-mono text-[11px] font-bold tracking-widest text-[#0b0b0a]">PK</span>
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em]">Praansu Karmacharya</span>
          </a>
          <div className="flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em]">
            <a href="#work" className="hidden rounded-full px-3 py-2 text-[#a39d90] transition-colors hover:text-[#ece7dd] sm:block">Work</a>
            <a href="#background" className="hidden rounded-full px-3 py-2 text-[#a39d90] transition-colors hover:text-[#ece7dd] sm:block">Background</a>
            <a href="#contact" className="rounded-full bg-[#ece7dd] px-4 py-2 text-[#0b0b0a] transition-colors hover:bg-[#c8a24a]">Contact</a>
          </div>
        </nav>
      </header>

      <main id="main" className="mx-auto max-w-[1240px] px-6 lg:px-10">
        {/* HERO */}
        <section aria-label="Introduction" className="grid grid-cols-12 gap-x-8 pb-20 pt-16 sm:pt-20">
          <div className="col-span-12 lg:col-span-8">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#c8a24a]">AI developer · Kathmandu</p>
            <h1 className="mt-5 text-[54px] font-semibold leading-[0.98] tracking-[-0.035em] sm:text-[84px] lg:text-[104px]">
              <Reveal>Praansu</Reveal>
              <Reveal delay={110}>Karmacharya<span className="text-[#c8a24a]">.</span></Reveal>
            </h1>
            <motion.p className="mt-6 max-w-[46ch] text-[17px] leading-7 text-[#a39d90]" {...fadeUp}>
              CS student at Islington College and independent builder. I build ML models, RAG systems and agents, then ship them behind APIs people can use.
            </motion.p>
            <motion.div className="mt-9 flex flex-wrap gap-3" {...fadeUp}>
              <a href="#work" className="inline-flex items-center gap-2 rounded-full bg-[#ece7dd] px-6 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0b0b0a] transition-colors hover:bg-[#c8a24a]">
                View work <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
              <a href="https://github.com/Praansu" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[rgba(236,231,221,0.25)] px-6 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] transition-colors hover:border-[#c8a24a] hover:text-[#c8a24a]">
                GitHub <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </motion.div>
          </div>
          <motion.dl className="col-span-12 mt-14 grid grid-cols-2 gap-x-6 gap-y-7 self-end lg:col-span-4 lg:mt-0 lg:grid-cols-1" {...fadeUp}>
            {[
              ["Role", "Independent ML/AI builder"],
              ["Studying", "BSc Computing with AI, Islington College"],
              ["Focus", "Small-model agents, RAG, computer vision"],
              ["Based", "Kathmandu, Nepal (UTC+5:45)"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#6f6a5f]">{k}</dt>
                <dd className="mt-1.5 text-[14px] leading-6 text-[#ece7dd]">{v}</dd>
              </div>
            ))}
          </motion.dl>
        </section>

        {/* FLAGSHIP */}
        <motion.section aria-label="Featured project" className="relative overflow-hidden border-t border-[rgba(236,231,221,0.13)] py-16 sm:py-20" {...fadeUp}>
          <span aria-hidden className="ghost-num pointer-events-none absolute -right-2 top-2 text-[150px] font-bold leading-none sm:text-[210px]">01</span>
          <div className="relative max-w-[720px]">
            <h2 className="text-[34px] font-semibold leading-[1.05] tracking-[-0.02em] sm:text-[48px]">Small Agent Reliability</h2>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#c8a24a]">Research · Agent evaluation · 2025 to present</p>
            <p className="mt-6 max-w-[62ch] text-[16px] leading-7 text-[#a39d90]">
              Can models with 3B to 9B parameters actually work as agents? I built an evaluation
              framework around that question: forty-five tasks, behavioral probes instead of vanity
              accuracy, and every failure written down with the conditions that caused it. It is the
              project I point to first, because it shows how I work: reproduce first, explain second.
              The harness now ships as sar-eval, an installable CLI (v0.2.0) with tests and CI:
              list tasks, run the documented subset, render comparison tables.
            </p>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6f6a5f]">Python · LLM evaluation · Tool-calling · CI · MIT licensed</p>
            <a href="https://github.com/Praansu/small-agent-reliability" target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full border border-[rgba(236,231,221,0.25)] px-6 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] transition-colors hover:border-[#c8a24a] hover:text-[#c8a24a]">
              View the research <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </motion.section>

        {/* WORK */}
        <section id="work" aria-label="Selected work" className="border-t border-[rgba(236,231,221,0.13)] py-16 sm:py-20">
          <motion.div className="flex flex-wrap items-end justify-between gap-4" {...fadeUp}>
            <h2 className="text-[34px] font-semibold leading-none tracking-[-0.02em] sm:text-[44px]">Selected work</h2>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6f6a5f]">8 more projects · all public on GitHub</p>
          </motion.div>

          <ol className="mt-10 border-t border-[rgba(236,231,221,0.13)]">
            {WORK.map((p) => (
              <motion.li key={p.n} {...fadeUp}>
                <div className="work-row group grid grid-cols-12 items-start gap-x-4 gap-y-2 border-b border-[rgba(236,231,221,0.13)] px-2 py-7 sm:px-4">
                  <span className="col-span-2 pt-2 font-mono text-[11px] font-bold tracking-[0.16em] text-[#c8a24a] sm:col-span-1">{p.n}</span>
                  <a href={p.url} target="_blank" rel="noreferrer" className="col-span-10 sm:col-span-7" aria-label={`${p.title} on GitHub, opens in new tab`}>
                    <span className="row-title block text-[24px] font-semibold leading-tight tracking-[-0.01em] sm:text-[30px]">{p.title}</span>
                    <span className="mt-2 block max-w-[60ch] text-[14px] leading-6 text-[#a39d90]">{p.desc}</span>
                    <span className="mt-3 block font-mono text-[10px] uppercase tracking-[0.12em] text-[#6f6a5f]">{p.stack.join(" · ")}</span>
                  </a>
                  <span className="col-span-8 col-start-3 flex flex-wrap items-center gap-x-4 gap-y-2 sm:col-span-4 sm:col-start-9 sm:justify-end">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6f6a5f]">{p.year}</span>
                    <a href={p.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#a39d90] transition-colors hover:text-[#c8a24a]" aria-label={`${p.title} on GitHub, opens in new tab`}>
                      GitHub <ArrowUpRight className="row-arrow h-4 w-4" aria-hidden />
                    </a>
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#c8a24a] transition-colors hover:text-[#ece7dd]" aria-label={`${p.title} live demo, opens in new tab`}>
                        Live demo <ArrowUpRight className="h-4 w-4" aria-hidden />
                      </a>
                    )}
                  </span>
                </div>
              </motion.li>
            ))}
          </ol>
        </section>

        {/* BACKGROUND */}
        <section id="background" aria-label="Background" className="grid grid-cols-12 gap-x-10 gap-y-14 border-t border-[rgba(236,231,221,0.13)] py-16 sm:py-20">
          <motion.div className="col-span-12 lg:col-span-6" {...fadeUp}>
            <h2 className="text-[30px] font-semibold leading-tight tracking-[-0.01em] sm:text-[38px]">Background</h2>
            <ol className="mt-8 border-t border-[rgba(236,231,221,0.13)]">
              {BACKGROUND.map((b) => (
                <li key={b.role} className="border-b border-[rgba(236,231,221,0.13)] py-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6f6a5f]">{b.time}</p>
                  <p className="mt-2 text-[20px] font-semibold leading-tight">{b.role}</p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#c8a24a]">{b.org}</p>
                  <p className="mt-2.5 max-w-[50ch] text-[14px] leading-6 text-[#a39d90]">{b.desc}</p>
                </li>
              ))}
            </ol>
          </motion.div>
          <motion.div className="col-span-12 lg:col-span-6" {...fadeUp}>
            <h2 className="text-[30px] font-semibold leading-tight tracking-[-0.01em] sm:text-[38px]">What I do</h2>
            <div className="mt-8 border-t border-[rgba(236,231,221,0.13)]">
              {CAPABILITIES.map((c) => (
                <div key={c.t} className="border-b border-[rgba(236,231,221,0.13)] py-6">
                  <p className="text-[17px] font-semibold">{c.t}</p>
                  <p className="mt-2 max-w-[52ch] text-[14px] leading-6 text-[#a39d90]">{c.d}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 max-w-[52ch] text-[14px] leading-6 text-[#a39d90]">
              Stack, in practice: Python, PyTorch, XGBoost, scikit-learn, SHAP, ChromaDB,
              FastAPI, Docker, ESP32, Next.js, TypeScript, Prisma, Pandas, QGIS.
            </p>
          </motion.div>
        </section>

        {/* CONTACT */}
        <motion.section id="contact" aria-label="Contact" className="border-t border-[rgba(236,231,221,0.13)] py-16 sm:py-20" {...fadeUp}>
          <h2 className="max-w-[20ch] text-[32px] font-semibold leading-[1.12] tracking-[-0.01em] sm:text-[44px]">
            Have a role, a project, or a hard evaluation problem?
          </h2>
          <p className="mt-5 max-w-[54ch] text-[15px] leading-7 text-[#a39d90]">
            Email is fastest. I am in Kathmandu and reply within a day.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
            <a href="mailto:praansu12@gmail.com" className="inline-flex items-center gap-2 text-[18px] font-semibold underline decoration-[#c8a24a] decoration-2 underline-offset-8 transition-colors hover:text-[#c8a24a]">
              <Mail className="h-5 w-5" aria-hidden /> praansu12@gmail.com
            </a>
            <a href="https://www.linkedin.com/in/praansu-karmacharya-694944368" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#a39d90] transition-colors hover:text-[#c8a24a]">
              LinkedIn <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
            <a href="https://github.com/Praansu" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#a39d90] transition-colors hover:text-[#c8a24a]">
              GitHub <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>
        </motion.section>

        <footer className="border-t border-[rgba(236,231,221,0.13)] pb-10 pt-8">
          <p aria-hidden className="select-none text-[15vw] font-bold leading-[0.85] tracking-[-0.03em] text-[rgba(236,231,221,0.07)] lg:text-[170px]">PRAANSU</p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6f6a5f]">
            <span>© 2027 Praansu Karmacharya</span>
            <span className="hidden sm:inline">Kathmandu · React · Source on GitHub</span>
            <a href="#" className="inline-flex items-center gap-1.5 transition-colors hover:text-[#c8a24a]" aria-label="Back to top">
              Top <ArrowUp className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>
        </footer>
      </main>
    </div>
  )
}
