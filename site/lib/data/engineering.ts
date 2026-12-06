import type { ArchiveProject, CaseStudy } from "./types"

export const engineeringCaseStudies: CaseStudy[] = [
  {
    slug: "neuroanatomy-sme-agent",
    kind: "engineering",
    visibility: "public",
    category: "nlp",
    title: "Neuroanatomy SME Agent",
    problem: "Answer neuroanatomy questions and generate quizzes grounded in textbooks, not in a model's memory.",
    methodLine: "Multi-granularity chunking, BioLORD embeddings, FAISS + BM25 hybrid retrieval, BGE rerank, tool-calling agent",
    statusLabel: "Project, Nov 2025",
    summary:
      "A retrieval-augmented system for neuroanatomy Q&A and quiz generation. It ingests medical textbooks, cleans and chunks them at three granularities, embeds them with a biomedical model, retrieves with hybrid vector + keyword search and optional reranking, and serves a chat and tools UI with document export.",
    seoDescription: "Retrieval-augmented neuroanatomy Q&A and quiz agent: hybrid FAISS/Elasticsearch search, BioLORD embeddings, BGE reranking.",
    meta: [
      { label: "Period", value: "Nov 2025" },
      { label: "Stack", value: "Python, PyTorch, HuggingFace, FAISS, Elasticsearch, FastAPI" },
      { label: "My role", value: "Retrieval pipeline, with contributions to the executor and interface" },
    ],
    sections: [
      {
        id: "problem",
        title: "Problem and motivation",
        paragraphs: [
          "General-purpose language models answer anatomy questions fluently but without citing a source. The goal was a subject-matter-expert assistant whose answers are retrieved from a curated textbook collection.",
        ],
      },
      { id: "role", title: "My role", paragraphs: ["A teammate and I built the agent. I developed the retrieval pipeline and contributed to the agent executor and chat interface."] },
      {
        id: "design",
        title: "System design",
        diagram: {
          caption: "Pipeline as described in the repository README; not an evaluated architecture.",
          steps: [
            { label: "Collection", note: "scan PDF/DOCX/PPTX/TXT/MD, write metadata" },
            { label: "Preprocessing", note: "parse, clean, sanitize, chunk 2048/512/128 with overlap, MinHash dedup, chunk graph" },
            { label: "Embeddings", note: "BioLORD-2023, nodes/edges JSONL" },
            { label: "Hybrid retrieval", note: "FAISS + optional Elasticsearch BM25, RRF fusion" },
            { label: "Rerank", note: "BGE cross-encoder (optional), MiniLM fallback" },
            { label: "Agent + UI", note: "FastAPI: chat, QA/quiz chains, admin; PDF/DOCX/PPTX export" },
          ],
        },
      },
      {
        id: "implementation",
        title: "Implementation",
        bullets: [
          "Chunk sizes (2048/512/128 tokens) and overlap (64) are configurable through environment variables.",
          "Search mode is switchable between vector, BM25 and hybrid; if Elasticsearch is down the app falls back to FAISS.",
          "Prompt-injection sanitization is applied across the ingestion pipeline.",
          "The language model is configurable at runtime; candidates listed in the README include MedGemma 4B, MediPhi and II-Medical-8B.",
        ],
      },
      {
        id: "evaluation",
        title: "Evaluation",
        paragraphs: [
          "The repository documents the system and includes demo recordings; it does not report quantitative retrieval or answer-quality metrics, so none are claimed here.",
        ],
      },
      {
        id: "tradeoffs",
        title: "Challenges and trade-offs",
        bullets: [
          "Three chunk granularities trade context breadth against precision, at the cost of three indexes to build and store.",
          "Hybrid search adds an Elasticsearch dependency; the FAISS fallback keeps the system usable without it.",
          "Ingestion parses, cleans, sanitises and MinHash-deduplicates the source documents before anything is embedded.",
        ],
      },
    ],
    artifacts: [
      { label: "GitHub", href: "https://github.com/raagavramki/Subject-Matter-Expert-Agentic-AI", kind: "code" },
    ],
    featuredOrder: 2,
  },
  {
    slug: "multilingual-slm",
    kind: "engineering",
    visibility: "public",
    category: "nlp",
    title: "Multilingual Small Language Model (English, Tamil, Mizo)",
    problem: "Build and pretrain a small language model that covers a low-resource language (Mizo) alongside English and Tamil.",
    methodLine: "3B-token corpus, 96k Unigram tokenizer, 140M-parameter Gemma3-style LM, LoRA fine-tuning",
    statusLabel: "Project, Sept 2025",
    summary:
      "An end-to-end small-model project: corpus construction and cleaning for three languages, a language-balanced Unigram tokenizer, pretraining of a ~140M-parameter Gemma3-style decoder on one H100, and two LoRA fine-tuning experiments. Perplexities are reported with their splits; qualitative samples show real failures.",
    seoDescription: "Pretraining a 140M-parameter multilingual small language model on English, Tamil and Mizo, with a custom Unigram tokenizer and LoRA fine-tuning.",
    meta: [
      { label: "Period", value: "Sept 2025" },
      { label: "Stack", value: "PyTorch, HuggingFace, PEFT/LoRA" },
      { label: "Compute", value: "1x H100, about 5.5 hours for the full run" },
      { label: "My role", value: "Sole developer, from corpus to fine-tuning" },
    ],
    sections: [
      {
        id: "problem",
        title: "Problem and motivation",
        paragraphs: [
          "Mizo is a low-resource language: it makes up about 2.3% of the corpus (68.7M of 3.01B tokens). The aim was a small model and tokenizer that do not simply drown it out.",
        ],
      },
      { id: "role", title: "My role", paragraphs: ["I built the project end to end: the three-language corpus and its cleaning and splitting, the tokenizer, the pretraining code and run, and both LoRA fine-tuning experiments."] },
      {
        id: "design",
        title: "System design",
        diagram: {
          caption: "Pipeline as described in the repository README.",
          steps: [
            { label: "Corpora", note: "English ~1.52B, Tamil ~1.42B, Mizo ~68.7M tokens" },
            { label: "Cleaning + split", note: "normalization, length filter, SHA-1 bucket split 98/1/1" },
            { label: "Tokenizer", note: "Unigram, 96k vocab, temperature-smoothed sampling" },
            { label: "Pretraining", note: "Gemma3-style, 12 layers, hidden 768, 50k steps" },
            { label: "LoRA SFT", note: "FAQ generation; synonym substitution" },
          ],
        },
      },
      {
        id: "implementation",
        title: "Implementation",
        bullets: [
          "Cleaning: Unicode normalization, digit normalization across languages, punctuation unification, length filtering, script filtering that preserves Tamil combining marks and Mizo diacritics.",
          "Deterministic splitting: SHA-1 of each line mapped to a 0-99 bucket (98/1/1), with minimum val/test sizes and a fixed shuffle seed.",
          "Tokenizer: Unigram with NFC normalization and Metaspace pre-tokenizer, sampled with p(L) proportional to |L|^alpha, alpha = 0.23, to protect Mizo.",
          "Model: 12 layers, hidden 768, 6 heads, MLP 2048, RoPE theta 1e6, sliding window and context 512, vocab 96k (~140M parameters).",
          "Training: AdamW (lr 2e-4, wd 0.1), cosine schedule with 2k warmup, effective batch 64 sequences x 512 tokens, 50k steps, bf16, language weights 0.5/0.35/0.15 (EN/TA/Mizo).",
        ],
      },
      {
        id: "evaluation",
        title: "Evaluation",
        table: {
          caption: "Perplexity from the project logs (best pretraining checkpoint, step 50,000).",
          head: ["Measure", "Value", "Split"],
          rows: [
            ["Pretraining perplexity", "2.74", "Training"],
            ["Average validation perplexity", "111.9 (from 1,865 at step 1,000)", "Validation"],
            ["Validation: English / Tamil / Mizo", "110.0 / 187.6 / 38.1", "Validation"],
            ["FAQ generation (LoRA)", "12.7", "Fine-tuning log, step 2,000"],
            ["Synonym substitution (LoRA)", "1.73", "Fine-tuning log, step 2,000"],
          ],
        },
        paragraphs: [
          "Across three pretraining runs, the checkpoint with the lowest validation perplexity was selected. Both LoRA tasks use rank 16, alpha 32, dropout 0.1, applied to attention and MLP layers, with the loss masked to the assistant response only.",
        ],
      },
      {
        id: "tradeoffs",
        title: "Challenges and trade-offs",
        bullets: [
          "Low-resource balance: Mizo is about 2.3% of the corpus, so tokenizer sampling uses a temperature (alpha = 0.23) and pretraining weights Mizo at 15% to keep it represented.",
          "Compute budget: one H100 for about 5.5 hours. At 64 sequences x 512 tokens x 50k steps, the run covers roughly half an epoch of the 3B-token corpus.",
          "Tamil has the highest validation perplexity of the three languages; its morphology produces longer token chains.",
          "Reproducibility: a SHA-1 line-bucket split keeps train/validation/test stable across rebuilds.",
        ],
      },
    ],
    artifacts: [{ label: "GitHub", href: "https://github.com/raagavramki/multilingual-slm", kind: "code" }],
    featuredOrder: 4,
  },
  {
    slug: "glioma-mri-pipeline",
    kind: "engineering",
    visibility: "public",
    category: "vision",
    title: "Glioma MRI Segmentation and Viewer Pipeline",
    problem: "Segment post-treatment glioma sub-regions in multi-sequence MRI and let clinicians inspect predictions in a standard viewer.",
    methodLine: "MONAI SwinUNETR on BraTS 2024, sliding-window inference, NIfTI to DICOM, Orthanc + OHIF, GCP/Vertex AI",
    statusLabel: "Research project, Cloud Ambassadors",
    summary:
      "At Hitbase I trained a model to outline tumour regions in brain MRI scans. To inspect its mistakes, I needed to see each predicted region on the slice it came from. I converted the scans and masks to DICOM and built a prototype for viewing them together.",
    seoDescription: "Glioma MRI segmentation with SwinUNETR on BraTS 2024 and a DICOM/PACS/OHIF visualization pipeline.",
    meta: [
      { label: "Context", value: "Hitbase at Cloud Ambassadors" },
      { label: "Period", value: "Nov 2025 – June 2026" },
      { label: "Data", value: "BraTS 2024 (open challenge data)" },
      { label: "My role", value: "Training stack, inference, DICOM conversion and viewer integration" },
    ],
    sections: [
      {
        id: "problem",
        title: "What happens to a mask after inference?",
        paragraphs: [
          "I had two questions at Hitbase. Which training choices would improve a model on post-treatment glioma scans? And once the model had labelled the voxels, how could I inspect those labels on the original scan?",
          "The second question turned into a geometry problem. A mask and a scan can have the same dimensions and still disagree about left and right. During the release audit we found mirrored masks and DICOM tags that described a different orientation from the pixels. Correcting those and adding a numerical alignment check became as important to the viewer as the model itself.",
        ],
      },
      { id: "role", title: "My role", paragraphs: ["This was a prototype built at Hitbase within Cloud Ambassadors, using only open BraTS data. I built the training and inference code, the NIfTI-to-DICOM conversion, and the connection to the PACS and viewer."] },
      {
        id: "design",
        title: "Two routes from a scan to an overlay",
        paragraphs: [
          "In the model pipeline, the four MR sequences enter Swin UNETR together. Sliding-window inference writes a labelled NIfTI mask in scan space.",
          "For PACS review, the bridge converts the scan to DICOM series and the masks to DICOM SEG. Orthanc serves them over DICOMweb to OHIF, where the reader can toggle regions across sequences. A second, lighter path uses FastAPI and SQLite to send axial slices and an overlay directly to a React viewer.",
        ],
        figures: [{ src: "/projects/mri-viewer.webp", width: 1650, height: 899, caption: "OHIF showing four sequences and the reference segmentation. Scan data: BraTS 2024, Synapse syn53708249 (CC BY-NC 4.0)." }],
      },
      {
        id: "implementation",
        title: "Implementation",
        bullets: [
          "Network: the MONAI implementation of Swin UNETR (Hatamizadeh et al.), feature size 48, four input channels and five output classes (background plus ET, SNFH, NETC and RC). The architecture is used as published; the work is the pipeline around it.",
          "Training: 128^3 patches, AdamW at 1e-4 with cosine decay, Dice + cross-entropy loss, batch 1-2 with 4-step gradient accumulation, up to 300 epochs with early stopping (patience 25), checkpointing and hardware-aware configuration.",
          "Metrics: Dice on labels present in a random validation crop. HD95 was sampled periodically on eight crops.",
          "Viewing: predictions are converted from NIfTI to DICOM, stored in Orthanc and displayed in OHIF, plus a React/TypeScript viewer with Cornerstone3D overlays.",
          "Deployment: containerised for Vertex AI on GCP.",
        ],
      },
      {
        id: "evaluation",
        title: "Evaluation",
        figures: [{ src: "/projects/mri-dice.webp", width: 1280, height: 672, caption: "Validation Dice by epoch, reconstructed from the three training logs." }, { src: "/projects/mri-loss.webp", width: 1280, height: 544, caption: "Training and validation loss over the recorded runs." }],
        table: {
          caption: "Mean validation Dice on BraTS 2024 data, from the training logs.",
          head: ["Run", "Best mean val Dice", "At epoch", "Early stop at"],
          rows: [
            ["Baseline", "0.660", "82", "107"],
            ["With data augmentation", "0.778", "74", "99"],
          ],
        },
        paragraphs: [
          "The augmented run reached 0.7775 mean crop Dice. Of 325 validation scans, 276 came from patients also represented in training. This limits what the curves tell us about new patients. We had no clinical partner to evaluate the viewer in practice, so the project ended at the prototype stage.",
        ],
      },
      {
        id: "tradeoffs",
        title: "Challenges and trade-offs",
        bullets: [
          "3D volumes are memory-heavy, which limits batch size to 1-2 and makes gradient accumulation necessary.",
          "HD95 on a subset of batches is cheaper but is not a full-validation figure.",
          "First-time DICOM conversion takes 30-60 seconds per patient.",
          "Augmentation and crop size changed together, so the difference between runs cannot be assigned to either change alone.",
        ],
      },
    ],
    artifacts: [{ label: "MRI project repository", href: "https://github.com/raagavramki/Hitbase-MRI", kind: "code" }],
    featuredOrder: 3,
  },
]

export const archiveProjects: ArchiveProject[] = [
  { category: "nlp", meta: "NLP & Agents", title: "Neuroanatomy SME Agent", figure: { src: "/projects/sme-tools.webp", width: 1272, height: 998, caption: "The neuroanatomy agent’s Q&A and quiz tools, shown with their source passages." }, slug: "neuroanatomy-sme-agent", desc: "Retrieval-augmented neuroanatomy Q&A and quiz agent with hybrid search and reranking.", tags: ["HuggingFace", "PyTorch", "LangChain"], href: "https://github.com/raagavramki/Subject-Matter-Expert-Agentic-AI" },
  { category: "nlp", meta: "NLP & Agents", title: "Multilingual SLM", slug: "multilingual-slm", figure: { src: "/projects/slm-perplexity.webp", width: 640, height: 480, caption: "Average validation perplexity during pretraining." }, desc: "3B-token English/Tamil/Mizo corpus, 96k Unigram tokenizer, 140M-parameter Gemma3-style LM, LoRA fine-tuning.", tags: ["HuggingFace", "PyTorch", "LoRA"], href: "https://github.com/raagavramki/multilingual-slm" },
  { category: "vision", meta: "Computer Vision", title: "Vision Transformers from Scratch", figure: { src: "/projects/vit-attention.webp", width: 389, height: 411, caption: "CLS attention at the first transformer layer." }, desc: "ViT and Differential ViT on CIFAR-10: 83.69% (ViT) and 84.38% (DiffViT) after benchmarking 11 configurations; DINO attention maps.", tags: ["PyTorch", "Transformers", "CIFAR-10"], href: "https://github.com/raagavramki/vision-transformer" },
  { category: "vision", meta: "Computer Vision", title: "FCN Semantic Segmentation", figure: { src: "/projects/fcn-predictions.webp", width: 366, height: 1250, caption: "FCN-16s predictions alongside test images and reference masks." }, desc: "FCN-32/16/8 with VGG-16 backbone and bilinear upsampling; 83.3% test mIoU on a 13-class dataset with fine-tuned backbone.", tags: ["PyTorch", "VGG", "Segmentation"], href: "https://github.com/raagavramki/FCN" },
  { category: "ml", meta: "Machine Learning", title: "CNN-RNN OCR Pipeline", figure: { src: "/projects/ocr-mismatch.webp", width: 640, height: 480, caption: "A one-character reading error on the word Golgotha." }, desc: "CNN feature extractor with attention-equipped RNN; 99.1% character-level accuracy (ANCC) on word-level OCR.", tags: ["PyTorch", "OCR", "LSTM"], href: "https://github.com/raagavramki/OCR-CNN-RNN" },
  { category: "ml", meta: "Machine Learning", title: "MLP from Scratch", figure: { src: "/projects/mlp-pairplot.webp", width: 1054, height: 1023, caption: "Pairwise relationships between selected features in the classification dataset." }, desc: "MLP with customizable layers, activations and optimizers, built to develop intuition for gradient flow.", tags: ["NumPy", "PyTorch", "Wandb"], href: "https://github.com/raagavramki/MLP--from-scratch" },
  { category: "systems", meta: "Systems & Hardware", title: "Y86-64 Pipelined Processor", desc: "Pipelined Y86-64 processor with hazard detection, validated with waveform testbenches.", tags: ["Verilog", "Pipelining", "Testbenches"], href: "https://github.com/raagavramki/Y86-64-ISA-Processor" },
  { category: "systems", meta: "Systems & Hardware", title: "BPSK Modulation System", figure: { src: "/projects/bpsk-constellation.webp", width: 875, height: 402, caption: "Input and output constellations for rectangular and raised-cosine pulses." }, desc: "BPSK audio transmission over AWGN and noiseless channels with rectangular and raised-cosine pulse shaping.", tags: ["MATLAB", "DSP", "Communications"], href: "https://github.com/raagavramki/BPSK-Modulation" },
  { category: "systems", meta: "Systems & Hardware", title: "4-bit ALU Design", desc: "ALU from Verilog through gate-level NGSpice to transistor-level layout verified in MAGIC.", tags: ["Verilog", "NGSpice", "MAGIC"], href: "https://github.com/raagavramki/VLSI-Project" },
]
