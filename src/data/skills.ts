export interface SkillCategory {
  category: string;
  skills: string[];
}

export const SKILLS_CATEGORIES = [
  {
    category: "AI / ML",
    skills: [
      "LLM Evaluation",
      "Agentic Harnesses",
      "PyTorch",
      "XGBoost",
      "RAG Systems",
      "LangGraph",
      "Agentic Harnesses",
      "Behavioral Testing",
    ],
  },
  {
    category: "Computer Vision",
    skills: [
      "OpenCV",
      "nnU-Net",
      "Segmentation",
      "Transfer Learning",
      "Quantization",
      "ONNX Export",
    ],
  },
  {
    category: "Hydrology & Geospatial",
    skills: [
      "HEC-HMS",
      "HEC-RAS",
      "GIS / QGIS",
      "Rainfall-Runoff Modeling",
      "Flood Frequency Analysis",
      "Flood Frequency Analysis",
    ],
  },
  {
    category: "Robotics / Edge",
    skills: [
      "Python",
      "FastAPI",
      "IoT / ESP32",
      "Realtime CV",
      "OpenCV",
      "FastAPI",
    ],
  },
  {
    category: "Product & Mobile",
    skills: [
      "Expo / React Native",
      "Supabase",
      "Maps / Mapbox",
      "TypeScript",
      "Supabase Auth/Realtime",
    ],
  },
  {
    category: "Research & Science",
    skills: [
      "Literature Review",
      "Reproducible Pipelines",
      "Technical Writing",
      "Statistical Analysis",
      "Experimental Design",
    ],
  },
] as const;

export type SkillCategory = typeof SKILLS_CATEGORIES[number];