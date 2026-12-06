/**
 * The CV page's content, taken verbatim from the finalized CV (CMU_resume.tex, 6 Dec 2026),
 * which is the ground truth for every claim on the site. Edits are limited to US spelling,
 * en-dash ranges and month abbreviations. GPA and phone number stay off the web page.
 */

export type CvBlock = {
  heading?: string
  time?: string
  bullets: string[]
}

export type CvEntry = {
  title: string
  org: string
  time: string
  place?: string
  note?: string
  blocks: CvBlock[]
  links?: { label: string; href: string }[]
}

export const cvEducation = {
  institution: "International Institute of Information Technology, Hyderabad",
  degree: "B.Tech (Honors) in Electronics and Communication Engineering",
  time: "2022 – 2026",
  place: "Hyderabad, India",
  coursework:
    "Statistical Methods in AI, Computer Vision, Language Models and Agents, Introduction to Cognitive Science, Digital Image Processing, Real Analysis, Linear Algebra",
}

export const cvResearch: CvEntry[] = [
  {
    title: "Undergraduate Researcher",
    org: "Kohli Centre on Intelligent Systems, IIIT Hyderabad",
    time: "Jan 2025 – Present",
    note: "Advisor: Prof. Nimmi Rangaswamy",
    blocks: [
      {
        heading: "The Bricolage of Fitness Self-Tracking in Urban India",
        bullets: [
          "Conducted qualitative research on fitness self-tracking with 34 participants through interviews, gym observations and focus groups; designed and ran a follow-up focus group after CHI.",
          "Used inductive coding and affinity mapping to examine how participants combine digital tools, bodily judgment and social cues to adapt tracking around local diets, routines and environmental constraints.",
          "Co-developed the bricolage framing and design implications for interoperable tools, flexible tracking and user-controlled sharing. Co-authored and presented the CHI EA 2026 poster in Barcelona.",
          "Co-wrote an extended manuscript with Prof. Rangaswamy on how participants sustain fitness through interruptions and how some use generative AI to adapt workout and dietary plans.",
        ],
      },
      {
        heading: "Dating App Profile Curation and AI-Assisted Self-Presentation",
        bullets: [
          "Conducted five semi-structured interviews with urban Indian dating-app users on how they create and curate profiles, and how that work shapes their self-presentation, sense of agency and use of AI.",
        ],
      },
    ],
    links: [
      { label: "Read the case study", href: "/research/adaptive-fitness-tracking/" },
      { label: "CHI EA 2026 paper", href: "https://doi.org/10.1145/3772363.3798708" },
    ],
  },
]

export const cvWork: CvEntry[] = [
  {
    title: "Research Intern",
    org: "Synarchy Consulting",
    time: "May 2025 – Present",
    place: "Dubai, UAE",
    blocks: [
      {
        bullets: [
          "Normalized 100+ indicators from 50+ sources across 54 African countries, identified AI use cases, and co-wrote two sections of Young Africans and the AI Landscape (Mastercard Foundation, Nov 2026).",
          "Assessed GPU capacity and compute economics across Africa, benchmarked comparable institutions, and evaluated technical skilling pathways to inform AISCA’s sovereign compute and institutional strategy.",
          "Analyzed sector-specific AI applications, technical readiness and adoption requirements of private-sector firms and SMEs for the Dubai Chamber of Digital Economy’s AI Guide for Traditional Business.",
          "Built Claude Code and other agentic workflows, reusable AI skills and knowledge repositories for proposals, tender responses and research quality assurance, reducing proposal turnaround time from days to hours.",
        ],
      },
    ],
    links: [{ label: "About the report", href: "/work/synarchy/" }],
  },
  {
    title: "ML Research Engineer",
    org: "Cloud Ambassadors",
    time: "Dec 2024 – Jun 2026",
    place: "Dubai, UAE / Remote",
    note: "Hitbase (self-directed internal research)",
    blocks: [
      {
        heading: "Brain Tumor Segmentation and PACS",
        time: "Nov 2025 – Jun 2026",
        bullets: [
          "Trained a 62M-parameter MONAI Swin UNETR from scratch on BraTS 2024 glioma MRI data (1,621 labeled scans from 731 patients) using a single H100. Evaluated training configurations with varying augmentation and crop sizes.",
          "Built a research PACS prototype converting NIfTI scans and predicted masks to DICOM and DICOM SEG, enabling segmentation review alongside source MRI scans through Orthanc and OHIF.",
          "Developed a standalone React viewer with a FastAPI backend and SQLite database for axial MRI review with per-label segmentation overlays. Prototyped Cloud Run and Google Cloud Storage integration.",
        ],
      },
      {
        heading: "Protein Mutation-Effect Prediction",
        time: "May – Oct 2025",
        bullets: [
          "Explored protein language models for mutation-effect prediction on deep mutational scanning data; developed and trained a ProtBERT regression pipeline and investigated ESM-1b fine-tuning.",
        ],
      },
      {
        heading: "Client Projects",
        bullets: [
          "Automated training and inference for an XGBoost dynamic-pricing model on Kubeflow (Vertex AI, BigQuery), with an error-threshold and reviewer-approval gate for model promotion.",
          "Built audio and subtitle processing components for a regional-language dubbing pipeline.",
        ],
      },
    ],
    links: [{ label: "Read the MRI case study", href: "/projects/glioma-mri-pipeline/" }],
  },
]

export type CvProject = { title: string; stack: string; time: string; href: string; bullets: string[] }

export const cvProjects: CvProject[] = [
  {
    title: "Neuroanatomy Subject Matter Expert Agent",
    stack: "Hugging Face, PyTorch, LangChain",
    time: "Nov 2025",
    href: "/projects/neuroanatomy-sme-agent/",
    bullets: [
      "Built a neuroanatomy subject-matter expert agent with separate question-answering and quiz-generation capabilities, using multi-format document ingestion, multi-granularity chunk graphs, BioLORD embeddings, and hybrid search with reranking.",
      "Implemented a custom agent executor on LangChain components for multi-turn chat and exposed retrieval, quiz generation, and PDF/DOCX/PPTX export through a FastAPI chat interface and tool pages.",
    ],
  },
  {
    title: "Multilingual Small Language Model",
    stack: "Hugging Face, PyTorch",
    time: "Sep 2025",
    href: "/projects/multilingual-slm/",
    bullets: [
      "Curated a 3B-token English, Tamil and Mizo corpus and trained a Unigram tokenizer with a 96K-token vocabulary on 450M sampled tokens using temperature smoothing to increase Mizo representation.",
      "Pretrained a 140M-parameter model for 50K steps, reducing mean validation perplexity from 1,865 at 1K steps to 112, with final scores of 110 (English), 188 (Tamil) and 38 (Mizo).",
      "Fine-tuned the model using rank-16 LoRA for FAQ generation and context-aware synonym substitution, reaching training perplexities of 12.66 and 1.73, respectively.",
    ],
  },
  {
    title: "Vision Transformers",
    stack: "PyTorch",
    time: "Apr 2025",
    href: "https://github.com/raagavramki/vision-transformer",
    bullets: [
      "Implemented ViT and Differential ViT from scratch and benchmarked 11 architecture and augmentation configurations on CIFAR-10, reaching 83.69% (ViT) and 84.38% (DiffViT) test accuracy.",
      "Analyzed how patch size and positional embeddings affected learned representations using DINO attention maps and attention-rollout visualizations.",
    ],
  },
  {
    title: "Fully Convolutional Networks for Semantic Segmentation",
    stack: "PyTorch",
    time: "Apr 2025",
    href: "https://github.com/raagavramki/FCN",
    bullets: [
      "Implemented FCN-32s, FCN-16s and FCN-8s with VGG-16 backbones for 13-class semantic segmentation, improving FCN-8s test mIoU from 78.56% to 83.32% through backbone fine-tuning.",
    ],
  },
  {
    title: "Multi-Layer Perceptron (MLP) from Scratch",
    stack: "Python, NumPy",
    time: "Sep 2024",
    href: "https://github.com/raagavramki/MLP--from-scratch",
    bullets: [
      "Built configurable MLPs in NumPy with backpropagation, gradient checking, and batch, mini-batch and stochastic gradient descent; applied them to classification and regression with Weights & Biases sweeps.",
    ],
  },
]

export const cvLeadership: CvEntry[] = [
  {
    title: "Program Committee Member",
    org: "SportsHCI 2026 (ACM In-Cooperation conference on HCI and sports)",
    time: "2026",
    place: "Saarbrücken, Germany",
    blocks: [
      {
        bullets: [
          "Evaluated a research submission for methodological rigor, technical clarity and qualitative analysis, and participated in program committee deliberations.",
        ],
      },
    ],
  },
  {
    title: "Teaching Assistant, Ethics in Research",
    org: "IIIT Hyderabad",
    time: "Feb – May 2026",
    place: "Hyderabad, India",
    blocks: [{ bullets: ["Designed exam questions, graded student submissions, and assisted with course coordination."] }],
  },
  {
    title: "President",
    org: "Debate Club, IIIT Hyderabad",
    time: "Oct 2023 – Nov 2025",
    place: "Hyderabad, India",
    blocks: [
      {
        bullets: [
          "Grew the club to 50+ active members, organized internal MUN and debate tournaments, led weekly training sessions, and competed alongside members at NALSAR and NLSIU.",
        ],
      },
    ],
  },
]

export const cvSkills = [
  {
    label: "Research methods",
    items: "Semi-structured interviews, focus groups, field observation, inductive coding, affinity mapping, literature synthesis",
  },
  {
    label: "Technical",
    items:
      "Python, C/C++, MATLAB, PyTorch, MONAI, Hugging Face, FastAPI, React, Docker, Google Cloud (Vertex AI, BigQuery, Cloud Run), Kubeflow, DICOM (Orthanc, OHIF), Git",
  },
]
