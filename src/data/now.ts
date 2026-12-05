export interface NowItem {
  title: string;
  status: string;
  progress: string;
  updated: string;
  desc: string;
}

export const NOW_DATA = [
  {
    title: "Small Agent Reliability research",
    status: "Active",
    progress: "45%",
    updated: "Updated yesterday",
    desc: "Running a 64-agent behavioral audit across tool-calling models. Building the eval harness that keeps agents honest under distribution shift.",
  },
  {
    title: "nnU-Net road crack segmentation",
    status: "Field testing",
    progress: "70%",
    updated: "Updated 2 days ago",
    desc: "Tile-aware training for pavement crack detection. Calibrating topology-preserving loss for municipal survey deployment.",
  },
  {
    title: "Hanumante hydrology model",
    status: "Calibration",
    progress: "80%",
    updated: "Updated last week",
    desc: "HEC-HMS rainfall-runoff modeling for Kathmandu Valley. Design-storm simulation & flood-frequency analysis underway.",
  },
  {
    title: "AI Research Agent",
    status: "Active development",
    progress: "60%",
    updated: "Updated today",
    desc: "Custom agent loop with autonomous tool selection between local RAG and web search. Streaming responses with tool-calling.",
  },
  {
    title: "nnU-Net road crack v2",
    status: "Field testing",
    progress: "75%",
    updated: "Updated 3 days ago",
    desc: "One-click nnU-Net v2 package for municipal survey. Tile-aware training & topology-preserving loss.",
  },
  {
    title: "Hanumante hydrology model",
    status: "Calibration",
    progress: "85%",
    updated: "Updated last week",
    desc: "HEC-HMS rainfall-runoff modeling for Kathmandu Valley. Design-storm simulation & flood-frequency analysis underway.",
  },
] as const;

export type NowItem = typeof NOW_DATA[number];