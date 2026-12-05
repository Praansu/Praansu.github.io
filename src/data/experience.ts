export interface Experience {
  role: string;
  org: string;
  time: string;
  loc: string;
  desc: string;
}

export const EXPERIENCE = [
  {
    role: "AI Engineer — Applied Research",
    org: "Independent / Small Agent Reliability",
    time: "2024 — Present",
    loc: "Kathmandu • Remote",
    desc: "Building eval harnesses and agentic systems for small-model reliability. Front-load evaluation, ship second. 64-agent behavioral audit framework.",
  },
  {
    role: "Computer Vision Engineer",
    org: "Infrastructure Inspection — nnU-Net",
    time: "2024",
    loc: "Kathmandu",
    desc: "Pavement crack segmentation with nnU-Net v2. Topology-preserving loss, field-evaluated precision for municipal road survey. One-click package for non-technical users.",
  },
  {
    role: "Hydrology Analyst — HEC-HMS",
    org: "Hanumante River Basin Study",
    time: "2023 — 2024",
    loc: "Kathmandu Valley",
    desc: "Rainfall-runoff modelling of the Hanumante basin. Land-use & soil maps, design-storm simulation, flood-frequency analysis. Calibrated NSE > 0.82.",
  },
  {
    role: "Robotics / CV Developer",
    org: "Smart Parking Robotics Platform",
    time: "2023 — 2024",
    loc: "Lab",
    desc: "Lot segmentation, occupancy detection & path guidance. Edge Python + OpenCV vision, FastAPI edge API, IoT actuation loop. <120ms per-frame.",
  },
  {
    role: "Full-Stack Developer",
    org: "Yatayat Go",
    time: "2024 — 2025",
    loc: "Kathmandu",
    desc: "Bus-booking platform for Nepal: search, seat-map, e-ticket & operator dashboard. Expo + React Native, Supabase (auth/realtime), Thimi Chowk corridor launch.",
  },
] as const;

export type Experience = typeof EXPERIENCE[number];