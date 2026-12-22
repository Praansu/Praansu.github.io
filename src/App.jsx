import { useEffect, useState } from "react"
import { motion, useScroll, useSpring } from "motion/react"
import Lenis from "lenis"
import { ArrowUpRight, ArrowUp, Mail, MapPin } from "lucide-react"

// All entries below are taken from Praansu's own GitHub profile and repo
// descriptions (github.com/Praansu). Nothing invented: no fake metrics,
// no projects that don't exist as repos.

const PROJECTS = [
  {
    n: "01",
    title: "Small Agent Reliability",
    cat: "Research · Agent evaluation",
    year: "2025 — Present",
    desc: "Testing whether 3B–9B open-source models can actually work as agents. Fourteen tasks, documented failures — where small models break, and why.",
    stack: ["Python", "LLM eval", "Tool-calling"],
    url: "https://github.com/Praansu/small-agent-reliability",
  },
  {
    n: "02",
    title: "nnU-Net Road Crack Segmentation",
    cat: "Computer vision · Infrastructure",
    year: "2024",
    desc: "A one-click nnU-Net v2 package for road crack and pavement distress segmentation — dataset preparation, training, prediction and result export. Built for non-technical users.",
    stack: ["PyTorch", "nnU-Net v2", "Segmentation"],
    url: "https://github.com/Praansu/nnunet-road-cracks",
  },
  {
    n: "03",
    title: "AI Research Agent",
    cat: "AI agent · RAG",
    year: "2026",
    desc: "A custom agent loop written from scratch. It routes between local documents (ChromaDB) and web search by itself, streaming every tool call live.",
    stack: ["Python", "FastAPI", "ChromaDB", "SSE"],
    url: "https://github.com/Praansu/ai-research-agent",
  },
  {
    n: "04",
    title: "Vehicle Image Classifier",
    cat: "Computer vision · PyTorch",
    year: "2024",
    desc: "PyTorch ResNet-18 sorting bus, car, bike and truck at around 90% on a 400-image set I labelled myself. Served behind FastAPI and containerized with Docker.",
    stack: ["PyTorch", "ResNet-18", "FastAPI", "Docker"],
    url: "https://github.com/Praansu/vehicle-image-classifier",
  },
  {
    n: "05",
    title: "ParkX — smart parking",
    cat: "IoT · Edge · FastAPI",
    year: "2024",
    desc: "Smart parking across ESP32, FastAPI and a dashboard, with a local Ollama chatbot (Groq fallback) guardrailed to parking questions only.",
    stack: ["ESP32", "FastAPI", "Ollama", "Groq"],
    url: "https://github.com/Praansu/ParkX",
  },
  {
    n: "06",
    title: "PDF Chat RAG",
    cat: "RAG · Document QA",
    year: "2026",
    desc: "Upload a PDF and ask it questions; answers stream back token by token. Document management built in after re-uploading the same file ten times.",
    stack: ["FastAPI", "ChromaDB", "PyMuPDF"],
    url: "https://github.com/Praansu/pdf-chat-rag",
  },
  {
    n: "07",
    title: "Health Guard ML",
    cat: "Healthcare ML · Explainability",
    year: "2026",
    desc: "Heart-disease prediction with XGBoost and SHAP, so the model's reasoning can be inspected instead of trusted blindly. Still an honest work in progress.",
    stack: ["Python", "XGBoost", "SHAP"],
    url: "https://github.com/Praansu/health-guard-ml",
  },
  {
    n: "08",
    title: "Demand Predictor ML",
    cat: "Time-series forecasting",
    year: "2025",
    desc: "Parking-occupancy forecasting: synthetic data generation, lag / rolling / cyclical feature engineering, and a Linear vs Random Forest vs XGBoost comparison with EDA.",
    stack: ["Python", "scikit-learn", "XGBoost"],
    url: "https://github.com/Praansu/demand-predictor-ml",
  },
]

const EXPERIENCE = [
  {
    role: "AI Developer Intern",
    org: "Aviyaan Tech",
    time: "2026 — Present",
    loc: "Kathmandu",
    desc: "Working on ensemble methods for traffic-count estimation and road-damage segmentation.",
  },
  {
    role: "BSc Computing with AI",
    org: "Islington College",
    time: "2025 — 2028",
    loc: "Kathmandu",
    desc: "Computer science degree with a focus on artificial intelligence. Class of 2028.",
  },
  {
    role: "Independent builder",
    org: "Self-taught, 2024 — Present",
    loc: "Kathmandu",
    desc: "Taught myself deep learning from scratch and kept building — training loops, pipelines, and the products around them — until something worked.",
  },
]

const SKILLS = [
  { k: "Machine learning", v: "PyTorch, XGBoost, scikit-learn, SHAP" },
  { k: "Agents & RAG", v: "Tool-calling, ChromaDB, FastAPI, streaming (SSE)" },
  { k: "Computer vision", v: "OpenCV, nnU-Net, transfer learning" },
  { k: "Shipping it", v: "Docker, ESP32 edge devices, Next.js, TypeScript, Prisma" },
  { k: "Data work", v: "Pandas, NumPy, QGIS batch spatial extraction" },
  { k: "Currently", v: "Small-model agent reliability research" },
]

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
}

export default function App() {
  const { scrollYProgress } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 260, damping: 30 })
  const [time, setTime] = useState("")

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const lenis = new Lenis({ lerp: 0.09, duration: 1.1 })
    let rafId
    const raf = (t) => { lenis.raf(t); rafId = requestAnimationFrame(raf) }
    rafId = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(rafId); lenis.destroy() }
  }, [])

  useEffect(() => {
    const update = () => {
      const now = new Date()
      const ktm = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kathmandu" }))
      setTime(ktm.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }))
    }
    update()
    const t = setInterval(update, 30000)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="min-h-dvh bg-[#f5f2ec] text-[#16150f] antialiased">
      <motion.div aria-hidden className="fixed left-0 top-0 z-50 h-[2px] w-full origin-left bg-[#9a3412]" style={{ scaleX: bar }} />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[#16150f] focus:px-4 focus:py-2 focus:text-[#f5f2ec]">
        Skip to content
      </a>

      {/* NAV */}
      <header className="sticky top-0 z-40 border-b border-[#ddd6c7] bg-[#f5f2ec]/85 backdrop-blur-md">
        <nav aria-label="Primary" className="mx-auto flex max-w-[880px] items-center justify-between px-6 py-4 sm:px-8">
          <a href="#" className="flex items-center gap-3" aria-label="Praansu Karmacharya — home">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#16150f] font-mono text-[11px] font-bold tracking-widest text-[#f5f2ec]">PK</span>
            <span className="leading-tight">
              <span className="block font-mono text-[11px] font-bold uppercase tracking-[0.18em]">Praansu Karmacharya</span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#7a7568]">Kathmandu, Nepal{time ? ` · ${time} NPT` : ""}</span>
            </span>
          </a>
          <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em]">
            <a href="#work" className="hidden rounded-full px-3 py-2 text-[#3d3a31] transition-colors hover:text-[#9a3412] sm:block">Work</a>
            <a href="#background" className="hidden rounded-full px-3 py-2 text-[#3d3a31] transition-colors hover:text-[#9a3412] sm:block">Background</a>
            <a href="#contact" className="rounded-full bg-[#16150f] px-4 py-2 text-[#f5f2ec] transition-colors hover:bg-[#9a3412]">Contact</a>
          </div>
        </nav>
      </header>

      <main id="main" className="mx-auto max-w-[880px] px-6 sm:px-8">
        {/* HERO */}
        <motion.section aria-label="Introduction" className="pb-16 pt-16 sm:pt-24" {...fadeUp}>
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#9a3412]">Portfolio · 2026</p>
          <h1 className="mt-4 font-[Instrument_Serif] text-[52px] leading-[0.95] tracking-[-0.02em] sm:text-[76px]">
            Praansu<br />Karmacharya
          </h1>
          <p className="mt-6 max-w-[54ch] text-[17px] leading-7 text-[#3d3a31]">
            I build ML models and the products around them. BSc Computing with AI student at
            Islington College (class of 2028) and AI developer intern at Aviyaan Tech — PyTorch
            training loops, RAG pipelines, agent tool-calling, and the FastAPI and Next.js layers
            that ship them.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#work" className="inline-flex items-center gap-2 bg-[#16150f] px-6 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#f5f2ec] transition-colors hover:bg-[#9a3412]">
              See the work <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
            <a href="https://github.com/Praansu" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-[#16150f]/25 px-6 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] transition-colors hover:border-[#9a3412] hover:text-[#9a3412]">
              GitHub <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
            <a href="mailto:praansu12@gmail.com" className="inline-flex items-center gap-2 px-2 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#3d3a31] transition-colors hover:text-[#9a3412]">
              <Mail className="h-4 w-4" aria-hidden /> praansu12@gmail.com
            </a>
          </div>
        </motion.section>

        {/* WORK */}
        <motion.section id="work" aria-label="Selected work" className="border-t border-[#ddd6c7] py-14" {...fadeUp}>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#9a3412]">Selected work</p>
              <h2 className="mt-2 font-[Instrument_Serif] text-[34px] leading-none sm:text-[42px]">Eight projects, all on GitHub</h2>
            </div>
            <p className="max-w-[34ch] font-mono text-[11px] leading-5 text-[#7a7568]">
              Real repos, real code. Start with the newest push — that&apos;s usually where the honest story is.
            </p>
          </div>

          <ol className="mt-10 divide-y divide-[#ddd6c7] border-y border-[#ddd6c7]">
            {PROJECTS.map((p) => (
              <li key={p.n}>
                <a href={p.url} target="_blank" rel="noreferrer" className="project-row group grid grid-cols-12 items-start gap-x-4 gap-y-2 px-2 py-6 sm:px-4" aria-label={`${p.title} on GitHub (opens in new tab)`}>
                  <span className="col-span-2 font-mono text-[11px] font-bold tracking-[0.14em] text-[#9a3412] sm:col-span-1">{p.n}</span>
                  <span className="col-span-10 sm:col-span-7">
                    <span className="block font-[Instrument_Serif] text-[22px] leading-tight sm:text-[25px]">
                      {p.title}
                      <ArrowUpRight className="ml-1 inline h-4 w-4 align-baseline text-[#7a7568] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#9a3412]" aria-hidden />
                    </span>
                    <span className="mt-1.5 block max-w-[58ch] text-[14px] leading-6 text-[#3d3a31]">{p.desc}</span>
                    <span className="mt-3 flex flex-wrap gap-1.5">
                      {p.stack.map((s) => (
                        <span key={s} className="border border-[#16150f]/15 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#3d3a31]">{s}</span>
                      ))}
                    </span>
                  </span>
                  <span className="col-span-10 col-start-3 sm:col-span-4 sm:col-start-9 sm:text-right">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#7a7568]">{p.cat}</span>
                    <span className="mt-1 block font-mono text-[11px] uppercase tracking-[0.12em] text-[#7a7568]">{p.year}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#7a7568]">
            Most compact repos live at <a href="https://github.com/Praansu?tab=repositories" target="_blank" rel="noreferrer" className="underline decoration-[#9a3412]/50 underline-offset-4 hover:text-[#9a3412]">github.com/Praansu</a> — including the labelling tool and the Next.js store I built to learn the stack properly.
          </p>
        </motion.section>

        {/* BACKGROUND */}
        <motion.section id="background" aria-label="Background and skills" className="grid grid-cols-12 gap-x-8 gap-y-12 border-t border-[#ddd6c7] py-14" {...fadeUp}>
          <div className="col-span-12 lg:col-span-6">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#9a3412]">Background</p>
            <h2 className="mt-2 font-[Instrument_Serif] text-[32px] leading-tight">Work, study, and<br />everything between</h2>
            <ol className="mt-8 divide-y divide-[#ddd6c7] border-y border-[#ddd6c7]">
              {EXPERIENCE.map((e) => (
                <li key={e.role} className="py-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7a7568]">{e.time} · {e.loc}</p>
                  <p className="mt-1.5 font-[Instrument_Serif] text-[20px] leading-tight">{e.role}</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#9a3412]">{e.org}</p>
                  <p className="mt-2 max-w-[52ch] text-[14px] leading-6 text-[#3d3a31]">{e.desc}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#9a3412]">Skills</p>
            <h2 className="mt-2 font-[Instrument_Serif] text-[32px] leading-tight">What I actually use</h2>
            <dl className="mt-8 grid grid-cols-1 gap-px border border-[#ddd6c7] bg-[#ddd6c7] sm:grid-cols-2">
              {SKILLS.map((s) => (
                <div key={s.k} className="bg-[#f5f2ec] p-5">
                  <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#16150f]">{s.k}</dt>
                  <dd className="mt-2 text-[13px] leading-6 text-[#3d3a31]">{s.v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 max-w-[52ch] text-[14px] leading-6 text-[#3d3a31]">
              My approach is simple: reproduce before explaining, measure before claiming,
              and write down what failed — not just what worked.
            </p>
          </div>
        </motion.section>

        {/* CONTACT */}
        <motion.section id="contact" aria-label="Contact" className="border-t border-[#ddd6c7] py-14" {...fadeUp}>
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#9a3412]">Contact</p>
          <h2 className="mt-2 font-[Instrument_Serif] text-[36px] leading-tight sm:text-[44px]">Let&apos;s talk.</h2>
          <p className="mt-4 max-w-[54ch] text-[15px] leading-7 text-[#3d3a31]">
            Internships, collaborations, or a good argument about small-model evaluation —
            email is fastest. I&apos;m in Kathmandu (UTC+5:45) and reply within a day.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[12px] uppercase tracking-[0.1em]">
            <a href="mailto:praansu12@gmail.com" className="inline-flex items-center gap-2 underline decoration-[#9a3412]/50 underline-offset-4 transition-colors hover:text-[#9a3412]">
              <Mail className="h-4 w-4" aria-hidden /> praansu12@gmail.com
            </a>
            <a href="https://www.linkedin.com/in/praansu-karmacharya-694944368" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 underline decoration-[#9a3412]/50 underline-offset-4 transition-colors hover:text-[#9a3412]">
              LinkedIn <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
            <a href="https://github.com/Praansu" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 underline decoration-[#9a3412]/50 underline-offset-4 transition-colors hover:text-[#9a3412]">
              @Praansu <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
            <span className="inline-flex items-center gap-2 text-[#7a7568]">
              <MapPin className="h-4 w-4" aria-hidden /> Kathmandu, Nepal
            </span>
          </div>
        </motion.section>

        {/* FOOTER */}
        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[#ddd6c7] py-8 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7a7568]">
          <span>© 2026 Praansu Karmacharya</span>
          <span className="hidden sm:inline">Built with React · Source on GitHub</span>
          <a href="#" className="inline-flex items-center gap-1.5 transition-colors hover:text-[#9a3412]" aria-label="Back to top">
            Top <ArrowUp className="h-3.5 w-3.5" aria-hidden />
          </a>
        </footer>
      </main>
    </div>
  )
}
