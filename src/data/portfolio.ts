/**
 * Single source of truth for all portfolio content.
 *
 * Text highlights: wrap phrases in [[double brackets]] to render them as orange-bold.
 * Inline links:   use [[link text|https://url]] to render a styled link with an external icon.
 * Plain bold:     use **text** to render as <strong>.
 *
 * Icons are stored as component references (not JSX).
 * Usage in a component:  const Icon = item.icon;  <Icon className="…" />
 */

import type { ComponentType } from "react";
import {
  Trophy, Award, Medal, Star,
  Network, Atom, Eye, Box,
  Code2, Brain, Server, Cloud,
  Mail,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { SiLeetcode, SiCodeforces, SiKaggle } from "react-icons/si";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type IconRef = ComponentType<any>;

// ─── Hero ────────────────────────────────────────────────────────────────────

export const hero = {
  greeting: "Hi. I am Utkarsh",
  surname: "Chaudhary",
  statusLabel: "Applied Scientist Intern at Amazon",
  sublines: [
    "Applied Scientist and AI-ML Engineer",
    "Engineering AI applications that impact at scale",
    "Developing at the intersection of product and research",
  ],
  bio: "I build intelligent systems focusing on reinforcement learning, quantitative finance, and multimodal AI. Currently an Applied Scientist Intern.",
  socials: [
    { label: "GitHub",     icon: FaGithub     as IconRef, url: "https://github.com/coder-utkarshchaudhary" },
    { label: "LinkedIn",   icon: FaLinkedin   as IconRef, url: "https://www.linkedin.com/in/utkarsh-chaudhary-732391239/" },
    { label: "LeetCode",   icon: SiLeetcode   as IconRef, url: "https://leetcode.com/u/utkarshC2005/" },
    { label: "Codeforces", icon: SiCodeforces as IconRef, url: "https://codeforces.com/profile/ballpointpen" },
    { label: "Kaggle",     icon: SiKaggle     as IconRef, url: "https://www.kaggle.com/utkarshchaudharycse" },
    { label: "Email",      icon: Mail         as IconRef, url: "mailto:chaudharyut007@gmail.com" },
  ],
};

// ─── About ───────────────────────────────────────────────────────────────────

export const about = {
  bio: [
    "I am an AI Engineer and Applied Scientist passionate about building intelligent, robust systems. My journey involves deep diving into complex mathematical models and translating them into scalable, production-ready applications.",
    "Currently, my core focus revolves around algorithmic trading, optimizing reinforcement learning pipelines, and multimodal agents. I am actively building PatternProof, an agentic system for detection and auditing of Dark Patterns as per the DPDP and CCPA Guidelines 2023. [[Check here|https://github.com/coder-utkarshchaudhary/patternproof-mvp]]",
    "My philosophy is simple: bridge the gap between state-of-the-art research and practical engineering. Whether it's fine-tuning LLMs or designing custom architectures, I aim for elegance and efficiency.",
  ],
  coreInterests: [
    "Computer Vision",
    "Data Science, Analysis and Visualisation",
    "Natural Language Processing and Agentic AI",
    "Quantitative Finance & Algorithmic Trading",
    "Reinforcement Learning",
    "Diffusion and Generative models",
    "Scalable Backend Architecture",
  ],
  learningGoals: [
    "Diffusion Models",
    "IaaC",
    "CUDA Programming",
    "Advanced Optimization Algorithms",
    "Stochastic Calculus",
    "Advanced Probability and Statistics",
    "Manifolds",
    "Variational Inference",
  ],
  education: [
    { degree: "B.Tech in Computer Science and Engineering", institution: "Delhi Technological University (DTU)", period: "2023 — 2027" },
    { degree: "Class 12", institution: "Vikas Bharati Public School", period: "2022 — 2023" },
    { degree: "Class 10", institution: "Vikas Bharati Public School", period: "2020 — 2021" },
  ],
};

// ─── Experience ───────────────────────────────────────────────────────────────

export const experiences = [
  {
    role: "Applied Science Intern",
    company: "Amazon",
    type: "Internship",
    date: "July 2026 – December 2026",
    location: "On Site · Gurugram, Haryana, India",
    bullets: [
      "Developing a [[mechanistic interpretability]] and [[mechanism discovery engine]] for Amazon Pay - Lendings models which serve a bifocal purpose of diagnostic tool along with a stepping stone to foundational payments model."
    ],
  },
  {
    role: "Applied AI-ML and Backend Engineer",
    company: "Wanderlust",
    type: "Freelance",
    date: "March 2025 – April 2026",
    location: "Hybrid · Tokyo, Japan",
    bullets: [
      "**DMM-CCG:** Engineered an agentic workflow powered by [[Gemini 3]] and [[GPT-4o]] for IP-safe poster generation. Applied IP masking and ControlNet conditioning; used critic-actor validation to [[reduce IP violations by 98%]] and raise critic precision to [[97%]]. Improved generation throughput by [[40%]] via token caching and [[automated 90% of manual generation]].",
      "**NHK Japan:** Engineered a realtime detection and analysis producer–consumer pipeline for soccer analytics. Fine-tuned YOLO models and combined YOLO, ByteTrack and AlphaPose; achieved [[22 FPS output]], [[97% detection accuracy]] and [[sub-3 second latency]]. Scaled to [[50K+ frames processed daily]].",
      "**Image Magic Japan:** Developed algorithms for colour counting, outpainting and upscaling of [[8K × 8K images]] using image tiling, caching and multiprocessing. Engineered high-performance APIs via GPU sharding, proxy servers and key-based jobs — achieving [[87% latency reduction]], [[96% performance increase]] and scaling concurrency to [[200+ req/min]] with [[<3% API fault rate]].",
      "**Nisshin Oillio:** Developed LSTM-based demand forecasting models with [[7.26% mean deviation]] on a dataset of [[1M rows]] and [[1,500 features]]. Applied feature selection, engineering, correlation analysis and transformations, [[improving predictive accuracy by 56% over ARIMA baselines]].",
      "**GMR:** Developed a LiDAR-to-mesh generation pipeline using DBSCAN for point-cloud segmentation and a weighted cloth-drop + surface-revolving algorithm inspired by Poisson approximations and Blender physics. Delivered [[98% geometric fidelity]] (Level of Design = 2.5) and [[2.3× faster reconstruction]] than prior systems.",
    ],
  },
  {
    role: "AI Engineer Intern",
    company: "Matiks",
    type: "Internship",
    date: "November 2024 – January 2025",
    location: "Remote · Bengaluru, India",
    bullets: [
      "Developed a pipeline to automate aptitude and quant question generation using multi-LLM pipelines.",
      "[[Reduced LLM hallucinations by 99%]] via validation and checks across the pipeline.",
      "[[Optimised the API latency to 30 sec]] for the pipeline. 10 concurrent generation processes handled.",
    ],
  },
];

// ─── Projects ─────────────────────────────────────────────────────────────────

export const projects = [
  {
    title: "Outsource AI",
    description:
      "An autonomous agentic AI powered virtual marketing department that runs in the cloud and manages all marketing needs for a growing business. Focus on the product while Outsource focuses on bringing it to your users. Outsource plans, executes and analyses campaigns across platforms to ensure a robust and always improving marketing team that you can trust.",
    tags: ["PydanticAI", "Ollama", "Gemini", "FastAPI", "Redis", "PlayWright", "Supabase", "Next.js"],
    github: "https://github.com/coder-utkarshchaudhary/outsource-ai-backend",
  },
  {
    title: "GTM Strategy Optimiser",
    description:
      "An RL environment that simulates Go-To-Market (GTM) strategy optimization for product launches. Agents learn to allocate marketing budgets, target customer segments, craft messaging, run experiments, and adjust pricing to maximize revenue under uncertainty.",
    tags: ["GPT", "OpenEnv", "FastAPI", "HuggingFace", "Docker"],
    github: "https://github.com/coder-utkarshchaudhary/gtm-strategy-optimiser",
  },
  {
    title: "Pattern Proof",
    description:
      "An automated dark-pattern audit platform that analyzes websites against the Mathur Taxonomy using static analysis, dynamic exploration, state-transition reasoning, network inspection, and evidence-backed reporting.",
    tags: ["PydanticAI", "Ollama", "Claude", "Ultralytics YOLO", "FastAPI", "Redis", "Kafka", "PlayWright", "BeautifulSoap", "Supabase", "Docker", "Docker-Compose"],
    github: "https://github.com/coder-utkarshchaudhary/pattern-proof",
  },
  {
    title: "VORTEX",
    description:
      "AI powered operational management system for ITBP to enhance national security via intelligent border surveillance, patrolling, threat detection and optimised AI-human communication via detailed report generation.",
    tags: ["Pytorch", "Pix2Pix Upsample GANs", "VAEs", "Ultralytics YOLO", "Optical Flow", "Ant Colony Optimisation", "Aerial Imaging"],
    github: "https://github.com/coder-utkarshchaudhary/VORTEX",
  },
  {
    title: "AdWise",
    description:
      "Customised implementation of Fine Grained Adaptive Bidding with Twin Delayed Deep Deterministic policy to maximise RoI for Demand Side Platforms. Developed an RL powered solution with heavy compute constraints like 5ms time and 512KB space.",
    tags: ["Reinforcement Learning", "Deep-Q RL", "Systems Engineering", "GBMs", "XGBoost", "Random Forests", "Feature Engineering"],
    github: "https://github.com/coder-utkarshchaudhary/An-RL-powered-optimisation-of-RTB-systems",
  },
  {
    title: "LunarSpectra",
    description:
      "A CNN and Variational Deep Embeddings ensemble powered system for mineral detection and identification on the lunar surface using hyperspectral images captured by ISRO's Chandrayaan-2 IIRS camera. Processes the relation between wavelength vs reflectance spectra across 256 channels and produces a 98% accurate mineral identity.",
    tags: ["Pytorch", "CNN", "VAEs", "Hyperspectral Images", "Astronomy"],
    github: "https://github.com/coder-utkarshchaudhary/LunarSpectra-Mineral-Clusters-and-Composition-Mapper",
  },
  {
    title: "CheckMeUp",
    description:
      "A token based appointment system for Indian clinics with admin dashboards, emergency case broadcast and token rescheduling, doctor availability checking, repeated appointments etc. CheckMeUp frees the minds of doctors from administrative hassle so that they can focus on saving lives. To be developed into a complete patient management system with record, prescription, diagnosis and prognosis management.",
    tags: ["Software Engineering", "Real Time systems", "Whatsapp API", "Telegram API", "FastAPI", "Supabase", "Redis", "Next.js"],
    github: "https://github.com/coder-utkarshchaudhary/checkmeup",
    wip: true,
  },
];

// ─── Research ─────────────────────────────────────────────────────────────────

export const researchTopics = [
  {
    title: "Reinforcement Learning",
    description: "Exploring sample-efficient algorithms, offline RL, and multi-agent coordination for complex environments.",
    icon: Network as IconRef,
    iconClass: "w-8 h-8",
    color: "from-orange-500 to-amber-500",
  },
  {
    title: "Diffusion Models",
    description: "Investigating controllable generation, latent space optimization, and accelerating inference for generative AI.",
    icon: Atom as IconRef,
    iconClass: "w-8 h-8",
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Computer Vision",
    description: "Developing robust architectures for object detection, segmentation, and feature extraction in resource-constrained settings.",
    icon: Eye as IconRef,
    iconClass: "w-8 h-8",
    color: "from-indigo-500 to-blue-500",
  },
  {
    title: "3D Vision",
    description: "Researching Neural Radiance Fields (NeRFs) and 3D Gaussian Splatting for high-fidelity spatial reconstruction.",
    icon: Box as IconRef,
    iconClass: "w-8 h-8",
    color: "from-fuchsia-500 to-purple-500",
  },
];

export const currentResearch = [
  {
    title: "Diffusion Purification of Hyperspectral Images using a specialised physics informed VAE",
    bullets: [
      "This approach targets the resolution of scientific hallucinations and sensor artifacts in hyperspectral astronomical data, specifically within the Chandrayaan-2 IIRS dataset.",
      "It introduces a dual-stream Physics-Informed Variational Autoencoder that structurally decouples spatial and spectral streams to preserve data integrity.",
      "The custom PI-VAE is paired with Latent Diffusion Models to mathematically project corrupted sensor data back onto valid, physically sound spectral manifolds. By leveraging diffusion purification, the system acts as an advanced, structurally novel denoising mechanism to correct saturation errors in lunar spectroscopy.",
    ],
    tags: ["Diffusion Models", "VAE", "Hyperspectral Images"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "SmolLDM - Distilled from SoTA zero-1-to-3 for efficient self-supervised learning and inference for 3D Scene Composition",
    bullets: [
      "This architecture addresses compute and VRAM bottlenecks in single-image 3D generation by engineering a highly compressed, efficient Latent Diffusion Model.",
      "The core training strategy involves distilling a frozen teacher model using synthetic datasets and aggressively benchmarking against models like Zero-1-to-3.",
      "It integrates Latent Consistency Models into the pipeline to drastically reduce the required inference steps, facilitating rapid 3D geometry hallucination. Advanced planned upgrades include incorporating constrained voxel fields and provable manifold isometry to guarantee robust out-of-distribution generalization.",
    ],
    tags: ["Diffusion Models", "Teacher-student distillation", "3D Vision"],
    color: "from-fuchsia-500 to-purple-500",
  },
];

// ─── Expertise ────────────────────────────────────────────────────────────────

export const expertise = [
  {
    title: "Programming Languages",
    icon: Code2 as IconRef,
    skills: ["Python", "Java", "C++", "TypeScript", "SQL"],
  },
  {
    title: "AI & ML",
    icon: Brain as IconRef,
    skills: [
      "PyTorch", "Scikit-Learn", "OpenCV", "LangGraph", "CrewAI",
      "Transformers & ViT", "Autoencoders", "Diffusion", "GANs", "VAEs",
      "LLMs", "RAGs", "Agents", "OpenAI Gym", "OpenEnv", "HuggingFace", "Neo4j",
    ],
  },
  {
    title: "Development",
    icon: Server as IconRef,
    skills: ["Tailwind CSS", "Next.js", "Node.js", "FastAPI", "MongoDB", "PostgreSQL", "Redis"],
  },
  {
    title: "DevOps",
    icon: Cloud as IconRef,
    skills: ["Docker", "Kubernetes", "Ansible", "Terraform", "Amazon Web Services", "Google Cloud Platform"],
  },
];

// ─── Awards ───────────────────────────────────────────────────────────────────

export const awards = [
  {
    title: "National Finalist",
    competition: "Scalar Meta X OpenEnv Hackathon",
    project: "Built GTM Strategy Optimiser",
    icon: Trophy as IconRef,
    iconClass: "w-8 h-8 text-yellow-500",
  },
  {
    title: "National Finalist",
    competition: "Economic Times AI Hackathon",
    project: "Built Outsource AI",
    icon: Trophy as IconRef,
    iconClass: "w-8 h-8 text-yellow-500",
  },
  {
    title: "AIR 85",
    competition: "Amazon ML Challenge 2025",
    project: "Machine Learning",
    icon: Medal as IconRef,
    iconClass: "w-8 h-8 text-blue-500",
  },
  {
    title: "National Winner",
    competition: "Bharatiya Antariksh Hackathon 2024 by ISRO",
    project: "Built LunarSpectra",
    icon: Award as IconRef,
    iconClass: "w-8 h-8 text-primary",
  },
  {
    title: "National Finalist",
    competition: "Smart India Hackathon 2024",
    project: "Built VORTEX",
    icon: Trophy as IconRef,
    iconClass: "w-8 h-8 text-yellow-500",
  },
  {
    title: "Winner",
    competition: "Adobe DevCraft at Invictus 2025 (DTU)",
    project: "Built RL-powered RTB Optimisation",
    icon: Award as IconRef,
    iconClass: "w-8 h-8 text-primary",
  },
  {
    title: "Winner",
    competition: "Promptify and CryptAI at Invictus 2024",
    project: "AI/Blockchain",
    icon: Award as IconRef,
    iconClass: "w-8 h-8 text-primary",
  },
  {
    title: "LeetCode Knight",
    competition: "Max Rating: 1995",
    project: "Top 2.64%",
    icon: Star as IconRef,
    iconClass: "w-8 h-8 text-purple-500",
  },
  {
    title: "Codeforces Pupil",
    competition: "Max Rating: 1271",
    project: "Targetting 2100+ Master",
    icon: Star as IconRef,
    iconClass: "w-8 h-8 text-green-500",
  },
];

// ─── Contact ─────────────────────────────────────────────────────────────────

export const contact = {
  email: "chaudharyut007@gmail.com",
  location: "Rohini, Delhi, India",
  statusLabel: "Busy",
  headline: "Let's build something extraordinary.",
  blurb: "Open to future full-time and freelance opportunities in AI/ML engineering. Whether you have a question or just want to say hi, I'll try my best to get back to you!",
};

// ─── Footer ──────────────────────────────────────────────────────────────────

export const footer = {
  name: "Utkarsh Chaudhary",
  tagline: "Applied AI Scientist and Backend Engineer",
};
