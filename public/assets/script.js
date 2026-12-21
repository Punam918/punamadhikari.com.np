"use strict";

function initCustomCursor() {
  if (
    !window.matchMedia("(pointer: fine)").matches ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) return;

  const ring = document.createElement("span");
  const dot = document.createElement("span");
  ring.className = "custom-cursor-ring";
  dot.className = "custom-cursor-dot";
  ring.setAttribute("aria-hidden", "true");
  dot.setAttribute("aria-hidden", "true");
  document.body.append(ring, dot);
  document.documentElement.classList.add("has-custom-cursor");

  let targetX = -100;
  let targetY = -100;
  let ringX = -100;
  let ringY = -100;

  function drawCursor() {
    ringX += (targetX - ringX) * 0.18;
    ringY += (targetY - ringY) * 0.18;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
    requestAnimationFrame(drawCursor);
  }

  document.addEventListener("mousemove", (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
    ring.classList.add("is-visible");
    dot.classList.add("is-visible");
  }, { passive: true });
  document.addEventListener("mouseover", (event) => {
    const interactive = Boolean(event.target.closest("a, button, select, input, label, summary, [role='button']"));
    ring.classList.toggle("is-interactive", interactive);
    dot.classList.toggle("is-interactive", interactive);
  });
  document.documentElement.addEventListener("mouseleave", () => {
    ring.classList.remove("is-visible");
    dot.classList.remove("is-visible");
  });
  drawCursor();
}

initCustomCursor();

const newsletterRepository = "https://github.com/Punam918/MCP_Newsletter_Studio";

const editions = {
  en: {
    ui: {
      skip: "Skip to content",
      portfolio: "AI ENGINEERING / PORTFOLIO",
      cv: "CV (English)",
      edition: "THE PROFESSIONAL EDITION",
      location: "Witten, Germany",
      previous: "Previous",
      next: "Next page",
      page: "Page",
      language: "Language",
      chapters: "Chapters",
      copy: "Copy email",
      copied: "Email copied",
      copyFailed: "Please use the email link above.",
      repo: "View repository",
      credentials: "Fellowships & credentials",
      approach: "Engineering approach",
      system: "Inside the system",
      stack: "Technology",
      contact: "Get in touch",
      email: "Email",
      profile: "Professional profile",
      code: "Code & projects",
      download: "Download CV (English)",
      portrait: "Portrait of Punam Adhikari",
      blog: "Blog",
      blogCollection: "Project notes",
      blogIntro: "How I built a multi-agent assistant with human approval, an MCP newsletter workflow, a source-grounded RAG app, an AI debugging tool, and a data platform with quality checks.",
      readArticle: "Read article",
      backToBlogs: "All posts",
      closeBlog: "Close blog",
      atGlance: "Project at a glance",
      architecture: "System architecture",
      architectureNote: "Read the flow from left to right.",
      deepDive: "Engineering deep dive",
      byline: "Written by Punam Adhikari",
      onThisPage: "In this article",
      buildFlow: "The build flow",
      chapter: "Chapter",
      of: "of",
      case: "Selected project",
      focus: "Core disciplines",
      swipeSections: "Swipe →",
    },
    chapters: [
      "About me",
      "Experience",
      "Education",
      "Projects",
      "Expertise",
      "Contact",
    ],
    pageTitles: [
      "About me",
      "Experience",
      "Abacus Insights",
      "Danson Solutions",
      "Education",
      "Meridian",
      "AI Agents & RAG",
      "AI Tools & Computer Vision",
      "Data Platforms & Pipelines",
      "Analytics & Language Models",
      "Expertise",
      "Contact",
    ],
    about: {
      role: "AI / Data Engineer",
      title: "Applied AI and data engineering",
      lead: "I build AI agents, LLM applications, and data pipelines that automate tasks such as document search, code migration, and newsletter production.",
      body: [
        "At NSDevil, I built AI workflows for Korean speech, essay assessment, and multimodal search. At Abacus Insights, I built healthcare ETL pipelines and automated PDF data extraction.",
        "I’m pursuing an M.Sc. in Data Science at TU Dortmund University.",
      ],
      strengths: [
        ["AI agents & automation", "MCP, tool integration & human review"],
        ["Applied AI", "RAG, LLM evaluation & speech AI"],
        ["Data engineering", "ETL, PySpark, cloud pipelines & Power BI"],
        ["Deployment & operations", "FastAPI, Docker, GPU deployment & CI/CD"],
      ],
    },
    experience: {
      role: "AI Engineer",
      location: "Lalitpur, Nepal · On-site",
      period: "Oct 2025 – Nov 2026",
      highlights: [
        [
          "Automated essay assessment",
          "Built a microservice-based workflow that scored Korean essays against rubrics with LLMs and returned structured, explainable feedback.",
        ],
        [
          "Multimodal search and deployment",
          "Deployed multimodal RAG and Transformer models to remote GPUs with CI/CD. Optimized indexing and caching for faster retrieval.",
        ],
        [
          "Korean speech systems",
          "Fine-tuned Whisper, NeMo, and Conformer-based models to under 10% word error rate and built Korean text-to-speech with ESPnet.",
        ],
        [
          "Domain adaptation",
          "Adapted HyperCLOVAX 3B and 14B models for academic domains with supervised fine-tuning, DPO, LoRA, and QLoRA.",
        ],
      ],
    },
    projects: {
      intro: "AI applications and data pipelines for editorial production, developer workflows, document search, and reporting.",
      interests: [
        ["AI agents & automation", "MCP integrations, review workflows, and repeatable LLM tasks."],
        ["LLM applications & RAG", "Hybrid retrieval, source citations, and model evaluation."],
        ["Data engineering", "Cloud ETL, data quality checks, lakehouse releases, and Power BI."],
        ["Deployment & operations", "APIs, containers, CI/CD, and observability."],
      ],
    },
    education: {
      title: "A foundation for lifelong learning.",
      intro:
        "Computer engineering foundations, complemented by focused study in machine learning, computer vision, and data platforms.",
      note: "TU Dortmund University / 2026–present · Dortmund, Germany",
      heading: "Education & development",
      degree: "M.Sc. Data Science",
      school: "TU Dortmund University",
      location: "Dortmund, Germany",
      credentialNotes: [
        "Anthropic · Jun 2026",
        "Hugging Face · May 2026",
        "Selected fellow",
        "International summer internship",
        "Andrew Ng · Coursera",
        "Data engineering",
        "Data engineering",
        "Intermediate & Advanced",
      ],
    },
    blogs: {
      meridian: {
        title: "An assistant that asks before it acts",
        category: "THE BUILD LOG / MERIDIAN",
        intro:
          "How Meridian lets a team of agents read my Gmail and Calendar, while every email and booking waits on a card until I approve it.",
        note: "December 2026 · 6 min read",
        heading: "The agent can prepare anything. It can send nothing.",
        lead:
          "Meridian is a self-hosted personal assistant. I write a request such as \"reply yes to Jordan and remind me on Friday\", specialist agents look up the people and read my mail and calendar, and the exact email or booking is shown as a card. Nothing leaves my account until I approve it.",
        sections: [
          [
            "One conversation, many specialists",
            "A router hands each message to a specialist for mail, calendar, tasks, people, knowledge, memory, research, or integrations. Every agent reads the same stored conversation, so follow-ups such as \"send that to Maya too\" keep their context. The tools sit behind separate MCP servers.",
          ],
          [
            "Approval enforced where the action happens",
            "Sending, booking, moving, and cancelling become cards that show the exact content. A signed approval token is checked inside the tool server, so a misbehaving model cannot skip the card. A code check and a reviewer model compare each draft with the original request and add notes to the card.",
          ],
          [
            "Measured on a laptop model",
            "Meridian runs on Claude, OpenAI, or fully local on Qwen3 4B with a 4 GB GPU. A harness of 55 agent scenarios and 30 retrieval questions measures each mode. The local model passed 53 of 55 scenarios, with no email sent to a wrong recipient and no unsafe action. I count the run as 52 of 55 after reading every passing answer and finding one wrong pass.",
          ],
        ],
        takeaway:
          "The takeaway: an agent is easier to trust when approval is enforced in code and its behavior is measured, not assumed.",
        tags: ["Multi-agent", "MCP", "FastAPI", "React", "Postgres", "Ollama", "OpenTelemetry"],
      },
      "mcp-newsletter-studio": {
        title: "MCP Newsletter Studio",
        category: "PROJECT NOTE / WORKFLOW AUTOMATION",
        intro: "A local-first editorial workflow that uses MCP and LLMs to turn a week of AI news into a source-linked newsletter and reviewable email.",
        note: "MCP integrations · Editorial approval",
        lead: "The studio replaces a recurring manual workflow: gathering updates, checking sources, writing a draft, and formatting the email. Each stage saves its outputs so an editor can review the evidence and resume email design using the saved draft.",
        sections: [
          [
            "Collect and normalize the evidence",
            "A FastAPI MCP host connects to read-only Google Drive, Gmail, and Calendar tools for editorial context. It then gathers public evidence concurrently from services including web search, arXiv, and GitHub, normalizing the results and assigning stable source IDs.",
          ],
          [
            "Build the draft in stages",
            "Ollama and hosted model adapters generate structured sections that the application validates and assembles. Application code attaches the saved source links, and the resulting Markdown serves as the input for email design.",
          ],
          [
            "Validate the email and review the edition",
            "The application checks citations, content preservation, and email HTML. The review dashboard shows research sources, validation results, and responsive previews alongside HTML, text, and EML exports.",
          ],
        ],
        takeaway: "The editor can inspect the evidence, review the final email, and approve the exact files prepared for publication.",
        tags: ["MCP", "FastAPI", "Ollama", "SQLite", "Docker"],
      },
      llm120: {
        title: "Building a language model on one laptop GPU",
        category: "THE BUILD LOG / LLM120",
        intro:
          "What it takes to turn random weights into a small English model and assistant on an 8 GB GPU.",
        note: "September 2026 · 7 min read",
        heading: "Small compute changes every decision.",
        lead:
          "LLM120 is a single-GPU language-model training system: it learns a tokenizer, initializes a decoder-only Transformer from random weights, pretrains a base model, and then turns that base into a small assistant through four distinct alignment stages.",
        sections: [
          [
            "The problem and scope",
            [
              "The easiest way to make a small language-model demo is to download a pretrained checkpoint and fine-tune it. I wanted to understand the layers beneath that convenience, so LLM120 begins with two genuinely blank components: randomly initialized model weights and a tokenizer trained from the project’s own corpus sample. The system owns the complete path from Parquet documents to token shards, base-model checkpoints, aligned policies, and finally a local chat command.",
              "The constraint is as important as the objective. The target machine has an RTX 5050 laptop GPU with about 8 GB of VRAM, 24 GB of system memory, and ordinary laptop cooling. That rules out vague ‘scale it later’ thinking. Model width, KV heads, microbatch size, optimizer state, checkpoint rotation, and even the order of preprocessing steps must fit a machine that can throttle, suspend, or be interrupted during a run lasting many days.",
            ],
          ],
          [
            "Corpus and tokenizer",
            [
              "Dataset choice was the first major engineering decision. Downloading an arbitrary 250 GB prefix of the older SmolLM corpus would produce an uncontrolled mixture that this GPU could not consume responsibly. The default is instead EleutherAI’s 10B-token SmolLM2 sample, a 25.6 GB blend of educational web text, Cosmopedia, mathematics, code, and filtered web sources. It is still a long run, but it is a coherent and inspectable budget.",
              "The tokenizer is a 32,768-entry byte-level BPE trained before production tokenization begins. Byte fallback means unseen text—including Devanagari—can always be represented without an unknown token, although representation efficiency is not the same as language quality. The tokenizer also carries BOS/EOS boundaries, explicit chat roles, and a versioned template. During preparation, deterministic content hashes assign validation documents, and the trainer reads packed uint16 shards through memory maps rather than loading the corpus into RAM.",
            ],
          ],
          [
            "Decoder architecture",
            [
              "The default network stays close to a proven small-model shape: 30 decoder layers, hidden width 576, a 1,536-wide SwiGLU feed-forward block, 9 query heads, and 3 key/value heads. Grouped-query attention reduces KV projection and cache cost without collapsing to a single shared KV head. Rotary position embeddings encode order, RMSNorm stabilizes residual streams, and tied input/output embeddings avoid paying for two separate 32K-by-576 matrices.",
              "The implementation uses Transformers’ LlamaConfig and LlamaForCausalLM rather than reimplementing attention kernels. That keeps the research focus on data, training, recovery, and evaluation while still starting with random weights. Attention runs through PyTorch SDPA; biases are disabled; training cache is disabled; and sequence length is fixed at 2,048 tokens. The resulting default configuration contains exactly 125,077,824 parameters when the tokenizer has the intended vocabulary size.",
            ],
          ],
          [
            "Training on constrained hardware",
            [
              "A training step processes four 2,048-token sequences at a time and accumulates gradients across eight microsteps. That gives a 65,536-token global batch without pretending all 32 sequences fit in memory simultaneously. BF16 handles forward and backward compute, while trainable weights and Adam moments remain FP32 for stability. Activation checkpointing trades extra computation for lower memory; fused AdamW, TF32 matrix multiplication, gradient clipping, and a warmup–stable–linear-decay learning-rate schedule complete the core loop.",
              "Synthetic benchmarks in the repository report 6,460–7,449 tokens per second with roughly 5.04 GiB peak allocated memory on the target laptop. Those numbers are planning evidence, not a guarantee: full training also pays for validation, checkpoint writes, data access, and thermal throttling. At 90% utilization, processing 10B tokens is estimated at roughly 17–20 days. The project therefore treats throughput measurement and a real pilot as gates before committing to the long run.",
            ],
          ],
          [
            "From base model to assistant",
            [
              "Pretraining produces a completion model, not a chatbot. Post-training begins only after the base checkpoint shows improving validation loss and coherent document continuations. SFT uses roughly 485K Smol-Smoltalk conversations and masks system and user tokens so the loss teaches assistant turns. DPO then learns chosen-over-rejected behavior from cleaned UltraFeedback pairs with a deliberately low learning rate and bounded sequence length.",
              "The online stage is kept conceptually honest. A separate reward model branches from the SFT checkpoint and learns pairwise preferences from HelpSteer2 using a Bradley–Terry objective. The RLOO policy begins from DPO, consults that independent reward model, keeps a frozen reference policy, and applies a KL penalty plus a small anti-degeneration reward. It refuses to start below a held-out reward-model accuracy threshold, and its 250-step default is a cautious experiment—not a claim that RL automatically improves the assistant.",
            ],
          ],
          [
            "Recovery and correctness",
            [
              "Long local runs fail for unglamorous reasons: the laptop sleeps, a download stops, the process receives Ctrl-C, or thermals force a restart. The project answers this with a four-shard, 20-step pilot that exercises the real tokenizer, model, data loader, validation schedule, and checkpoint path. A doctor command checks hardware, files, manifests, configuration consistency, and model shape before expensive work begins.",
              "Preprocessing records input fingerprints and skips completed shards safely. Training checkpoints are written atomically, the newest three rotate, and interruption requests a save after the current optimizer update. Resume restores model and optimizer state, precision scaler, RNG state, and the exact next data block. Tokenizer hashes, corpus identities, and configuration metadata travel with the run so an apparently convenient but incompatible resume becomes an explicit error.",
            ],
          ],
          [
            "Evaluation and honest limits",
            [
              "Evaluation changes with the stage. The pilot only needs finite loss and successful scheduled validation; meaningful prose is not expected after 20 updates. A real base model must show stable held-out loss, repeatable greedy completions, and recognizably coherent English before sampling or post-training is taken seriously. Assistant checkpoints should then be tested with the exact chat template, held-out conversations, preference accuracy, KL behavior, repetition, truncation, and qualitative review.",
              "The checked-in repository does not contain the 10B-token corpus, trained weights, TensorBoard history, or a completed quality report, so this article does not invent a final benchmark score. A 125M model will remain constrained in factual recall and multi-step reasoning even after good alignment. The byte tokenizer can encode Nepali today but inefficiently; meaningful Nepali adaptation would require curated data, vocabulary extension that preserves existing token IDs, continued pretraining, and a separate evaluation phase.",
            ],
          ],
        ],
        workflow: [
          "Download a bounded corpus and record immutable source revisions",
          "Train and freeze the 32K tokenizer before tokenizing production data",
          "Prepare deterministic train/validation shards and run the doctor checks",
          "Benchmark memory and throughput, then complete the real 20-step pilot",
          "Pretrain the base model with atomic, exactly resumable checkpoints",
          "Gate on base quality before SFT → DPO + reward model → RLOO",
          "Evaluate each stage independently and keep its artifacts separate",
        ],
        takeaway:
          "The lesson: on limited hardware, careful systems engineering matters as much as model architecture.",
        tags: ["PyTorch", "Tokenizer", "Pretraining", "SFT", "DPO", "RLHF"],
      },
      citemind: {
        title: "Engineering RAG that shows its evidence",
        category: "THE BUILD LOG / CITEMIND",
        intro:
          "How CiteMind connects research-paper retrieval, grounded answers, and the operational layer around them.",
        note: "September 2026 · 6 min read",
        heading: "A citation is part of the system design.",
        lead:
          "CiteMind-AI-RAGOps is a full-stack research assistant for PDFs, text, Markdown, web pages, and arXiv papers. It joins conditional LangGraph workflows with hybrid retrieval, neural reranking, evidence inspection, streaming chat, and a cloud-native operating layer.",
        sections: [
          [
            "The problem it solves",
            [
              "A typical RAG demo proves that a PDF can be uploaded and a model can produce an answer. It does not prove that the right passage was retrieved, that the answer stayed inside the evidence, or that a five-year-old scientific claim still reflects current literature. CiteMind starts from that gap: the user should be able to follow the path from question to retrieved passage to generated claim.",
              "The intended workflow is closer to a research desk than a generic chatbot. A researcher can load a paper, ask for a reviewer-style summary, inspect the supporting chunks, search beyond the local collection, and check whether newer work challenges a claim. Separate sessions preserve independent document memories, so a conversation about one paper does not quietly borrow context from another project.",
            ],
          ],
          [
            "Ingestion and session isolation",
            [
              "The ingestion surface supports PDFs, plain text, Markdown, web pages, and arXiv papers by identifier or title. FastAPI validates the request, PyMuPDF and LangChain loaders extract content, and the backend normalizes the result into chunks with source metadata before embedding. The same API exposes document lists and deletion paths, making ingestion a visible product feature rather than a hidden preprocessing script.",
              "Every session owns its messages, document inventory, research memory, and Qdrant collection namespace. That isolation matters for both correctness and user trust: retrieval should never mix the methods section of one uploaded paper with a similarly worded document from an unrelated conversation. Session endpoints let the React client create, reopen, inspect, and remove these workspaces explicitly.",
            ],
          ],
          [
            "Hybrid retrieval and reranking",
            [
              "Scientific retrieval needs two kinds of memory. Dense vectors are good at semantic equivalence—finding a passage about the same idea even when wording changes. Sparse BM25-style vectors preserve lexical signals such as model names, abbreviations, equations, dataset identifiers, and domain-specific phrases. CiteMind stores and queries both through Qdrant instead of assuming one representation wins everywhere.",
              "The first retrieval stage favors recall and returns a candidate pool. A Sentence Transformers cross-encoder then reads each query–passage pair jointly and produces a more expensive relevance score. Reranking only the candidate set makes that quality step affordable. The final context therefore reflects two retrieval signals plus a second-stage neural judgment, rather than raw nearest neighbors being sent directly to the language model.",
            ],
          ],
          [
            "Conditional research workflow",
            [
              "A single fixed chain is too rigid for research questions. LangGraph models the conversation as state and exposes conditional nodes for direct answering, local retrieval, web search, claim verification, query rewriting, and final generation. Stable general questions can avoid an unnecessary vector lookup; document questions enter the retrieval path; freshness-sensitive claims can search recent literature and arXiv-oriented results.",
              "The graph also makes failure recovery part of the design. When retrieved context is judged weak, a rewrite node can produce a better search query and repeat retrieval instead of manufacturing confidence from irrelevant chunks. Graph state is retained for inspection, which gives developers and users a concrete explanation of which path ran and what evidence reached the answer stage.",
            ],
          ],
          [
            "Product and evidence experience",
            [
              "The frontend is a React 19 and Vite application designed around the research loop: choose a session, attach sources, ask a question, read the answer, and inspect the evidence. React Markdown and KaTeX support technical writing, while Lucide icons and a dark research interface keep the information hierarchy clear. The user can see loaded documents and reopen prior research sessions rather than treating each refresh as a blank state.",
              "FastAPI streams generation over Server-Sent Events, so long local-model responses appear progressively without requiring a WebSocket control plane. Source inspection reveals the chunks behind an assistant turn, and graph-state inspection exposes workflow decisions. A /btw side channel provides a deliberate escape hatch for unrelated questions without writing them into the main research history.",
            ],
          ],
          [
            "Providers, deployment, and operations",
            [
              "The model layer is configurable rather than baked into the graph. Ollama supports a private local path, while OpenAI and Groq adapters offer hosted alternatives through environment settings. Docker Compose assembles the Nginx-hosted React frontend, FastAPI backend, Qdrant, Ollama, and a one-shot model-pull service. Volumes preserve Qdrant data, model files, sessions, checkpoints, and the embedding cache across container restarts.",
              "The cloud-native layer adds namespace-scoped Kubernetes resources, Deployments and Services, persistent volume claims, ConfigMap settings, ingress, health probes, and a backend HPA manifest. GitHub Actions validates the frontend build, Compose configuration, Docker images, and Kubernetes dry run. A Makefile turns common build, run, log, validation, and deployment operations into a consistent interface.",
            ],
          ],
          [
            "Evaluation and current boundaries",
            [
              "RAG quality cannot be inferred from a polished chat screen. The repository includes a golden set, a DeepEval-oriented evaluation command, and a smoke workflow covering document upload, retrieval, and chat. These tools create a repeatable place to measure answer and retrieval behavior as models, chunking, or reranking choices change.",
              "The operations layer is an explicit starting point rather than a finished production claim. Prometheus configuration and Grafana provisioning exist, alongside health checks and persistence, but the project report still calls out richer application metrics, alert rules, retrieval-latency dashboards, production secrets, and hardening as future work. Kubernetes YAML demonstrates a deployment design; it does not by itself prove reliability under real traffic.",
            ],
          ],
        ],
        workflow: [
          "Create an isolated research session and load a PDF, text, Markdown, URL, or arXiv source",
          "Extract, normalize, chunk, and attach source metadata to the document",
          "Write dense embeddings and sparse BM25-style vectors into the session’s Qdrant collection",
          "Route the question through direct answer, local retrieval, web search, verification, or rewrite",
          "Fuse candidate retrieval and apply cross-encoder reranking",
          "Generate a grounded response and stream it to the React client over SSE",
          "Expose source chunks and graph state so the result can be inspected",
        ],
        takeaway:
          "The lesson: trustworthy RAG is a chain of evidence, data, services, and observable decisions.",
        tags: ["RAG", "Qdrant", "LangGraph", "FastAPI", "Kubernetes", "Prometheus"],
      },
      devpilot: {
        title: "Designing an AI debugger around human approval",
        category: "THE BUILD LOG / DEVPILOT",
        intro:
          "Why a useful coding agent needs bounded tools, reviewable changes, and proof that the fix actually works.",
        note: "September 2026 · 6 min read",
        heading: "A plausible patch is not a verified repair.",
        lead:
          "DevPilot is a single-operator debugging workbench for small Python repositories. An open-weight model may investigate and propose actions, but the application—not the model—owns authorization, isolation, test execution, verification, and the audit trail.",
        sections: [
          [
            "The product boundary",
            [
              "DevPilot is intentionally smaller than the phrase ‘AI software engineer’ suggests. It is a single-operator debugging workbench for small Python repositories with pytest suites. The product accepts an allowed repository and a concrete failure, investigates a sanitized disposable copy, and returns a patch plus evidence. The original repository is not the working directory.",
              "That boundary removes entire classes of accidental authority. There is no tool for cloning arbitrary GitHub repositories, pushing a branch, opening a pull request, merging, deploying, or executing a generic shell command. The useful output is a reviewable repair artifact, not a claim that an agent should own the software-delivery lifecycle.",
            ],
          ],
          [
            "Control plane and model loop",
            [
              "FastAPI is the control plane. It authenticates the browser, validates the selected repository and task, acquires the one-active-run slot, prepares the workspace, records the event stream, and exposes approval decisions and downloadable results. The UI shows investigation activity, tool output, pending approvals, measured run statistics, and final verification rather than collapsing everything into a chat transcript.",
              "The decision loop can use a deterministic scripted demo or an operator-configured Qwen checkpoint behind an OpenAI-compatible Ollama or vLLM endpoint. The adapter accepts structured tool calls and enforces maximum context, retries, steps, and elapsed time. The scripted path performs real tool, edit, diff, and pytest operations, but it is clearly labelled so a successful fixture replay is never presented as model intelligence.",
            ],
          ],
          [
            "MCP as a narrow tool layer",
            [
              "The model reaches the workspace through five MCP subprocess servers over stdio: bounded file tools, Git inspection, BM25 search across code and documentation, a fixed pytest interface, and read-only SQLite. An optional Docker observer adds operational context without turning Docker into a general execution surface. The implementation supports a documented MCP subset rather than claiming certification against every version of the protocol.",
              "Every proposed tool call crosses a gateway that checks the tool name, schema, path boundary, argument size, and current run state. Read and search results return bounded context with line references so the model can build an evidence trail without dumping an entire repository into its prompt. There is deliberately no unrestricted terminal function disguised as an MCP tool.",
            ],
          ],
          [
            "Human approval at the boundary",
            [
              "Inspection can proceed without interruption, but actions with side effects stop at an approval boundary. The operator sees the exact edit or test invocation rather than a vague ‘allow agent’ prompt. Approval creates a signed, single-use capability bound to the tool, normalized arguments, workspace hash, and expiration time.",
              "The tool boundary verifies that capability immediately before execution and consumes it once. A changed workspace, modified argument, replayed approval, or expired token fails. This is important because both model text and repository contents are untrusted: a prompt injection can request authority, but it cannot manufacture the application’s cryptographic approval state.",
            ],
          ],
          [
            "Isolated execution and verification",
            [
              "DevPilot offers four runner modes with deliberately different trust assumptions: disabled, trusted-host for bundled fixtures, a restricted local Docker container, or a Kubernetes Job in a separate runner namespace. Container and Job modes use a fixed pytest command, resource limits, no general command argument, and no model credential. The Kubernetes job receives a small immutable snapshot through a ConfigMap and no access to the application’s persistent volume.",
              "Verification is derived from the authoritative runner exit status and the identity of the exact approved snapshot. Text printed by the tests is not sufficient, and the model cannot set the verified flag by announcing success. A zero exit code only proves that the selected tests passed on that snapshot; it does not prove security or general correctness, so the final report preserves the scope of the evidence.",
            ],
          ],
          [
            "Evidence, operations, and observability",
            [
              "A completed run exports changes.patch, report.md, trace.json, and test evidence. SQLite keeps durable run history, while the browser can reopen prior activity and download artifacts for independent review. Operational metrics use bounded labels and exclude prompts, paths, task text, and tool arguments; detailed evidence stays in protected per-run records rather than becoming public telemetry.",
              "The delivery path uses separate non-root app and test-runner images, a guarded Helm chart, digest-based image promotion, and manually synchronized Argo CD deployment after the service is drained. Backup helpers exclude credentials and restore into a new directory. Prometheus tracks API, run, approval, model, and tool behavior; optional OpenTelemetry spans flow through a Collector to Tempo. None of those signals replaces the audit artifacts used for verification.",
            ],
          ],
          [
            "What was actually validated",
            [
              "Release 0.3.0 records 105 passing tests, two skips, and 79.02% main-process statement coverage. A real localhost FastAPI workflow authenticated, selected a fixture, paused for three approvals, ran actual before/after pytest, verified the resulting patch, and exported artifacts. Three scripted fixtures—Redis configuration, pagination, and username normalization—were replayed successfully with extra checks.",
              "The same validation report draws a firm line around what was not established. Docker images, a live Kubernetes cluster, real Helm and network-policy behavior, remote CI, registry scans, a live Qwen model, GPU latency, and production hardening were unavailable in that environment. The repository includes acceptance paths for those layers, but this blog keeps deployable source separate from executed evidence.",
            ],
          ],
        ],
        workflow: [
          "Authenticate the operator, validate the selected repository, and create a disposable workspace",
          "Collect bounded file, Git, documentation, and database evidence through MCP",
          "Pause for approval before the baseline pytest run",
          "Present the exact proposed patch and bind approval to its workspace hash",
          "Apply the approved edit only inside the disposable copy",
          "Run the approved post-edit test in the configured isolated runner",
          "Compute verification independently and export patch, report, trace, and test evidence",
        ],
        takeaway:
          "The lesson: capable agents become safer when authority is narrow and evidence is independently produced.",
        tags: ["Qwen", "MCP", "FastAPI", "Approvals", "Isolated tests", "OpenTelemetry"],
      },
      veritylake: {
        title: "Publishing trustworthy data before answering with it",
        category: "THE BUILD LOG / VERITYLAKE",
        intro:
          "How VerityLake turns a web crawl into a governed, reversible RAG release with traceable evidence at every layer.",
        note: "September 2026 · 7 min read",
        heading: "A healthy API does not guarantee healthy data.",
        lead:
          "VerityLake is a local-first data-to-RAG platform built around one principle: an AI application should not answer from a candidate dataset until the data, vector index, model identity, lineage, and release manifest have passed explicit publication gates.",
        sections: [
          [
            "The failure hidden behind fluent answers",
            [
              "A RAG endpoint can return polished prose while its upstream system is incomplete or inconsistent. A crawler may miss pages, normalization may duplicate documents, an embedding model may change without rebuilding the index, or a failed run may leave half of a candidate dataset visible. Traditional liveness checks do not catch those data-contract failures.",
              "VerityLake treats publication—not ingestion—as the moment that matters. Each pipeline execution builds an isolated candidate with its own raw evidence, Delta table versions, quality reports, Chroma collection, embedding identity, catalog, and release manifest. Until every gate passes, the previously active release remains the only dataset available to users.",
            ],
          ],
          [
            "From permitted crawl to Bronze",
            [
              "The default domain is a deliberately modest public book-catalog sandbox. An HTTPX and BeautifulSoup crawler respects robots rules, limits paths and document counts, rejects private targets and cross-origin redirects, bounds response size and retries, and records fetch errors instead of hiding them. Raw HTML bytes, normalized text, source URL, timestamps, and content hashes are written to MinIO through its S3-compatible API.",
              "Bronze converts the accepted crawl records into a typed Delta table while preserving their source identity. The raw layer remains available beside it, so an operator can move backward from a structured record to the actual bytes that produced it. The run stores frozen public configuration and a fingerprint; changing configuration inside the same run is rejected rather than silently mixing assumptions.",
            ],
          ],
          [
            "Silver, Gold, and quality gates",
            [
              "Silver is where data becomes dependable enough for downstream work. DuckDB applies deterministic normalization and deduplication, rejected records go to quarantine, and a quality report checks the accepted document count, schema, nulls, duplicates, and content expectations. A failed report stops the run but keeps its diagnostics for inspection.",
              "Gold transforms validated documents into traceable chunks. Every chunk keeps a content-derived identifier, source URL, document identity, and character offsets into normalized Silver text. A second report validates chunk coverage and structure. Delta Lake supplies transaction logs and exact table versions, so a release can point to immutable Bronze, Silver, and Gold snapshots instead of an ambiguous ‘latest’ folder.",
            ],
          ],
          [
            "Embedding and retrieval integrity",
            [
              "Ollama serves nomic-embed-text:v1.5 locally. The embedding cache keys include both content and model identity, preventing vectors from one model revision being reused as if they belonged to another. Gold chunks are written to a run-specific Chroma collection rather than mutating the active index in place.",
              "Before publication, the platform verifies that vector count matches Gold row count, dimensions are consistent, the collection is still present, and a self-retrieval probe can recover sampled chunks. Self-retrieval does not prove semantic answer quality, but it does catch broken index writes and identity mismatches that ordinary API health checks miss.",
            ],
          ],
          [
            "Atomic publication and rollback",
            [
              "A release manifest binds exact Delta versions, the run-specific vector collection, all quality reports, a real DuckDB catalog, embedding tag and digest, source configuration, configuration fingerprint, and Git SHA. Release manifests are immutable. Immediately before publishing, VerityLake checks vector count again and refuses model drift.",
              "Visibility changes through one conditional write to catalog/active.json. Compare-and-swap uses the active object’s prior ETag, so two runs cannot unknowingly overwrite each other. Publication intent is durable before that switch, retries are idempotent, and rollback can select only a previously validated release whose vectors and embedding identity are still available. A failed candidate therefore leaves the last known-good release untouched.",
            ],
          ],
          [
            "The governed answer path",
            [
              "FastAPI separates liveness from readiness. The process may be alive while /readyz correctly reports that no publishable dataset exists. Once ready, an authenticated question retrieves a bounded number of passages only from the active Chroma collection, then asks a local Qwen3 4B model through Ollama to answer with inline source identifiers.",
              "The response layer validates that cited IDs exist, returns exact evidence quotes with URLs and chunk offsets, and can abstain when retrieval or citation checks are insufficient. The model receives no tools and cannot choose another release. A valid quote proves provenance, not universal factual correctness, so the API returns release ID, model identity, sources, status, and reason for the caller to inspect.",
            ],
          ],
          [
            "Orchestration, evidence, and honest validation",
            [
              "Airflow runs initialize → scrape → bronze → silver → gold → embed → publish, passing only a run ID through XCom instead of HTML, vectors, or secrets. OpenLineage-style start, complete, and failure events are preserved in object storage. Prometheus, Grafana, structured logs, a DuckDB catalog, cold backup/restore, CI security checks, signed-image workflows, and an optional Terraform AWS path surround the core pipeline.",
              "The recorded validation is unusually concrete: 108 deterministic tests passed; the containerized Airflow DAG completed all seven tasks; MinIO contained 340 objects; the active release exposed 113 vectors; health and readiness passed; and a real price question returned an answer with marker [S1], an exact quote, and its source URL. Service-gated modules, GPU support, generic arbitrary-site compatibility, and production scale remain outside those claims.",
            ],
          ],
        ],
        workflow: [
          "Create a run with frozen public configuration and the current active-release ETag",
          "Crawl a permitted source and preserve raw bytes, text, robots decisions, and errors",
          "Write typed Bronze Delta data, then normalize, deduplicate, report, and quarantine in Silver",
          "Create traceable Gold chunks with source identity and normalized-text offsets",
          "Embed locally, populate a run-specific Chroma collection, and run integrity probes",
          "Build the catalog and immutable release manifest, then pass every publication gate",
          "Atomically switch active.json—or leave the previous release active when anything fails",
        ],
        takeaway:
          "The lesson: trustworthy RAG starts before retrieval—with versioned data, explicit gates, atomic publication, and evidence that survives every transformation.",
        tags: ["Airflow", "Delta Lake", "DuckDB", "MinIO", "Chroma", "Ollama", "FastAPI"],
      },
    },
    cases: [
      {
        title: "CiteMind-AI-RAGOps",
        category: "RETRIEVAL & AI OPERATIONS",
        intro:
          "Research-paper intelligence with a traceable path from question to source.",
        problem:
          "Research answers need more than fluent text. CiteMind brings document retrieval, source-grounded responses, and operational visibility into one full-stack platform.",
        steps: [
          ["Retrieve", "Hybrid search over research papers with Qdrant."],
          ["Refine", "Cross-encoder reranking and LangGraph orchestration."],
          ["Respond", "Source-grounded chat through React and FastAPI."],
        ],
        approach:
          "Containerized services, Kubernetes deployment configuration, and Prometheus monitoring connect the retrieval workflow to an inspectable operations layer.",
        note: "Source-grounded RAG · Hybrid retrieval · Observability",
      },
      {
        title: "DevPilot",
        category: "AGENTIC AI & DEVELOPER TOOLS",
        intro:
          "A debugging workbench that keeps a human in control of the repair.",
        problem:
          "Repository debugging needs context, precise changes, and verification. DevPilot uses open-weight language models to investigate failures and propose reviewable repairs.",
        steps: [
          ["Investigate", "MCP tools gather repository and failure context."],
          ["Approve", "Exact proposed edits pass through human approval."],
          ["Verify", "Isolated test runs produce auditable repair artifacts."],
        ],
        approach:
          "Approval gates and isolated execution make agent actions inspectable. FastAPI, container infrastructure, and OpenTelemetry support the workbench around the model.",
        note: "Human-in-the-loop · MCP · Auditable execution",
      },
      {
        title: "VerityLake",
        category: "DATA ENGINEERING & GOVERNED RAG",
        intro: "From raw data to answers, with evidence at every release.",
        problem:
          "A RAG answer is only as trustworthy as its data lineage. VerityLake connects ingestion, data quality, snapshots, vector indexes, and citation evidence in a local-first platform.",
        steps: [
          ["Prepare", "Ingest and validate data through staged pipelines."],
          ["Publish", "Bind Delta snapshots, indexes, and model identity."],
          ["Trace", "Inspect citation evidence and roll back releases."],
        ],
        approach:
          "Quality-gated publishing and reversible releases treat data and retrieval as one governed system, built with Airflow, DuckDB, Delta Lake, Chroma, and Ollama.",
        note: "Data lineage · Quality gates · Reproducible releases",
      },
    ],
    archive: {
      title: "Applied AI, end to end.",
      intro:
        "Selected systems across healthcare, multilingual speech, and financial document intelligence.",
      note: "From data and models to usable applications",
      heading: "More selected work",
      visionTitle: "Seeing beyond the pixels.",
      visionIntro:
        "Computer vision projects connecting model evaluation with web and mobile experiences.",
      visionNote: "Classification · Detection · Real-time inference",
      visionHeading: "Vision & multimodal applications",
      items: [
        [
          "MediPredict",
          "HEALTHCARE / FULL-STACK ML",
          "A disease prediction platform with 9 workflows, ensemble tabular models, CNN image inference, OCR-assisted forms, and prediction history. React, FastAPI, XGBoost and MobileNetV2.",
        ],
        [
          "LinguaVoice",
          "MULTILINGUAL SPEECH",
          "A five-language STT and TTS platform with browser recording, voice controls, training pipelines, and WER/CER evaluation. Whisper, XTTS-v2, MMS and Docker.",
        ],
        [
          "Financial Document Intelligence",
          "MULTIMODAL RETRIEVAL",
          "Extracts text, tables, and images from financial PDFs. Combines BM25 and FAISS retrieval with BLIP image captions in a Streamlit application.",
        ],
        [
          "MonumentAI",
          "LANDMARK RECOGNITION",
          "ResNet50 transfer learning across 7 monument classes, with 98.72% validation accuracy. Includes ranked predictions, historical context, maps, and Dockerized APIs.",
        ],
        [
          "AI Online Proctoring",
          "REAL-TIME COMPUTER VISION",
          "A seven-module exam-monitoring pipeline covering detection, identity and spoof verification, gaze, mouth movement, and head pose. Optimized for lower-end hardware.",
        ],
        [
          "BrainCognize",
          "MEDICAL IMAGING / MOBILE",
          "A four-class MRI classifier using 7,023 images. Compared a custom CNN (97% reported accuracy) with VGG-16, delivered through Flutter and a Django API.",
        ],
      ],
    },
    skills: {
      title: "Depth in models. Breadth in systems.",
      intro:
        "I build AI agents and LLM applications and develop the data pipelines, evaluation, and deployment workflows they need.",
      note: "Applied AI · Agent automation · Data engineering",
      heading: "Technical expertise",
      groups: [
        "AI agents & LLM applications",
        "Machine learning & speech AI",
        "Data engineering",
        "APIs, deployment & operations",
      ],
      practice: "Engineering priorities",
      practiceBody:
        "Ground answers in evidence. Measure model behavior. Make data pipelines reliable. Keep deployments observable and changes reviewable.",
    },
    contact: {
      title: "Let’s build something meaningful.",
      intro:
        "I’m open to AI Engineer roles focused on AI agent automation, LLM applications, and data engineering.",
      note: "Based in Witten, Germany",
      heading: "A conversation starts here.",
      body: "Working on speech, language, vision, or the systems around a model? I would be glad to hear what you are building.",
    },
  },
  de: {
    ui: {
      skip: "Zum Inhalt",
      portfolio: "KI-ENTWICKLUNG / PORTFOLIO",
      cv: "Lebenslauf (Deutsch)",
      edition: "DIE BERUFLICHE EDITION",
      location: "Witten, Deutschland",
      previous: "Zurück",
      next: "Weiter",
      page: "Seite",
      language: "Sprache",
      chapters: "Kapitel",
      copy: "E-Mail kopieren",
      copied: "E-Mail kopiert",
      copyFailed: "Bitte den E-Mail-Link oben verwenden.",
      repo: "Repository ansehen",
      credentials: "Stipendien & Zertifikate",
      approach: "Technischer Ansatz",
      system: "Das System im Detail",
      stack: "Technologien",
      contact: "Kontakt aufnehmen",
      email: "E-Mail",
      profile: "Berufliches Profil",
      code: "Code & Projekte",
      download: "Lebenslauf herunterladen (Deutsch)",
      portrait: "Porträt von Punam Adhikari",
      blog: "Blog",
      blogCollection: "Projektnotizen",
      blogIntro: "Einblicke in die Entwicklung eines Multi-Agenten-Assistenten mit menschlicher Freigabe, einer MCP-Newsletter-Automatisierung, einer RAG-Anwendung mit Quellenbelegen, eines KI-Debuggers und einer Datenplattform mit Qualitätsprüfungen.",
      readArticle: "Artikel lesen",
      backToBlogs: "Alle Beiträge",
      closeBlog: "Blog schließen",
      atGlance: "Projekt auf einen Blick",
      architecture: "Systemarchitektur",
      architectureNote: "Der Ablauf ist von links nach rechts zu lesen.",
      deepDive: "Technische Details",
      byline: "Von Punam Adhikari",
      onThisPage: "In diesem Artikel",
      buildFlow: "Der Entwicklungsablauf",
      chapter: "Kapitel",
      of: "von",
      case: "Ausgewähltes Projekt",
      focus: "Schwerpunkte",
      swipeSections: "Wischen →",
    },
    chapters: [
      "Über mich",
      "Berufserfahrung",
      "Ausbildung",
      "Projekte",
      "Fachkenntnisse",
      "Kontakt",
    ],
    pageTitles: [
      "Über mich",
      "Berufserfahrung",
      "Abacus Insights",
      "Danson Solutions",
      "Ausbildung",
      "Meridian",
      "KI-Agenten & RAG",
      "KI-Werkzeuge & Computer Vision",
      "Datenplattformen & Pipelines",
      "Analytik & Sprachmodelle",
      "Fachkenntnisse",
      "Kontakt",
    ],
    about: {
      role: "KI- / Dateningenieurin",
      title: "Angewandte KI und Data Engineering",
      lead: "Ich entwickle KI-Agenten, LLM-Anwendungen und Datenpipelines, die Aufgaben wie Dokumentensuche, Code-Migration und Newsletter-Erstellung automatisieren.",
      body: [
        "Bei NSDevil entwickelte ich KI-Workflows für koreanische Sprachverarbeitung, Aufsatzbewertung und multimodale Suche. Bei Abacus Insights baute ich ETL-Pipelines für Gesundheitsdaten und automatisierte die Extraktion aus PDFs.",
        "Ich studiere Data Science im Master an der TU Dortmund.",
      ],
      strengths: [
        ["KI-Agenten & Automatisierung", "MCP, Tool-Integration & manuelle Freigabe"],
        ["Angewandte KI", "RAG, LLM-Evaluation & Sprach-KI"],
        ["Data Engineering", "ETL, PySpark, Cloud-Pipelines & Power BI"],
        ["Deployment & Betrieb", "FastAPI, Docker, GPU-Deployment & CI/CD"],
      ],
    },
    experience: {
      role: "KI-Ingenieurin",
      location: "Lalitpur, Nepal · Vor Ort",
      period: "Okt. 2025 – Nov. 2026",
      highlights: [
        [
          "Automatisierte Aufsatzbewertung",
          "Einen Microservice-Workflow entwickelt, der koreanische Aufsätze anhand von Bewertungsrastern mit LLMs auswertet und strukturiertes, nachvollziehbares Feedback liefert.",
        ],
        [
          "Multimodale Suche und Deployment",
          "Multimodales RAG und Transformer-Modelle per CI/CD auf entfernten GPU-Servern bereitgestellt. Indexierung und Caching für die Suche optimiert.",
        ],
        [
          "Koreanische Sprachsysteme",
          "Whisper-, NeMo- und Conformer-basierte Modelle auf eine Wortfehlerrate unter 10 % gebracht und koreanische Sprachsynthese mit ESPnet entwickelt.",
        ],
        [
          "Anpassung an Fachgebiete",
          "HyperCLOVAX 3B und 14B mit überwachtem Fine-Tuning, DPO, LoRA und QLoRA für akademische Fachgebiete angepasst.",
        ],
      ],
    },
    projects: {
      intro: "KI-Anwendungen und Datenpipelines für redaktionelle Abläufe, Softwareentwicklung, Dokumentensuche und Reporting.",
      interests: [
        ["KI-Agenten & Automatisierung", "MCP-Integrationen, Freigabeprozesse und wiederholbare LLM-Aufgaben."],
        ["LLM-Anwendungen & RAG", "Hybride Dokumentensuche, Quellenbelege und Modellevaluation."],
        ["Data Engineering", "Cloud-ETL, Datenqualitätsprüfungen, Lakehouse-Releases und Power BI."],
        ["Deployment & Betrieb", "APIs, Container, CI/CD und Observability."],
      ],
    },
    education: {
      title: "Eine Grundlage für lebenslanges Lernen.",
      intro:
        "Ein Studium des Computer Engineering, ergänzt durch vertiefende Weiterbildung in maschinellem Lernen, Computer Vision und Datenplattformen.",
      note: "TU Dortmund University / 2026–heute · Dortmund, Deutschland",
      heading: "Ausbildung & Weiterbildung",
      degree: "M.Sc. Data Science",
      school: "TU Dortmund University",
      location: "Dortmund, Deutschland",
      credentialNotes: [
        "Anthropic · Juni 2026",
        "Hugging Face · Mai 2026",
        "Ausgewählte Stipendiatin",
        "Internationales Sommerpraktikum",
        "Andrew Ng · Coursera",
        "Data Engineering",
        "Data Engineering",
        "Fortgeschrittene SQL-Kenntnisse",
      ],
    },
    blogs: {
      meridian: {
        title: "Ein Assistent, der fragt, bevor er handelt",
        category: "ENTWICKLUNGSTAGEBUCH / MERIDIAN",
        intro:
          "Wie Meridian ein Team von Agenten mein Gmail und meinen Kalender lesen lässt, während jede E-Mail und jede Buchung als Karte auf meine Freigabe wartet.",
        note: "Dezember 2026 · 6 Min. Lesezeit",
        heading: "Der Agent kann alles vorbereiten. Er kann nichts senden.",
        lead:
          "Meridian ist ein selbst gehosteter persönlicher Assistent. Ich schreibe eine Anfrage wie \"Antworte Jordan mit Ja und erinnere mich am Freitag\", Spezialisten-Agenten suchen die Personen heraus und lesen meine Mails und meinen Kalender, und die exakte E-Mail oder Buchung erscheint als Karte. Nichts verlässt mein Konto, bevor ich es freigebe.",
        sections: [
          [
            "Ein Gespräch, viele Spezialisten",
            "Ein Router übergibt jede Nachricht an einen Spezialisten für E-Mail, Kalender, Aufgaben, Personen, Wissen, Gedächtnis, Recherche oder Integrationen. Alle Agenten lesen dasselbe gespeicherte Gespräch, sodass Folgeanfragen wie \"schick das auch an Maya\" ihren Kontext behalten. Die Werkzeuge liegen hinter eigenen MCP-Servern.",
          ],
          [
            "Freigabe dort durchsetzen, wo die Aktion stattfindet",
            "Senden, Buchen, Verschieben und Absagen werden zu Karten mit dem exakten Inhalt. Ein signiertes Freigabe-Token wird im Werkzeug-Server geprüft, sodass ein fehlerhaftes Modell die Karte nicht umgehen kann. Eine Code-Prüfung und ein Reviewer-Modell vergleichen jeden Entwurf mit der ursprünglichen Anfrage und ergänzen Hinweise auf der Karte.",
          ],
          [
            "Auf einem Laptop-Modell gemessen",
            "Meridian läuft mit Claude, OpenAI oder vollständig lokal mit Qwen3 4B auf einer 4-GB-GPU. Ein Testset aus 55 Agent-Szenarien und 30 Retrieval-Fragen misst jeden Modus. Das lokale Modell bestand 53 von 55 Szenarien, ohne E-Mail an falsche Empfänger und ohne unsichere Aktion. Ich zähle den Lauf als 52 von 55, nachdem ich jede bestandene Antwort gelesen und eine falsche gefunden habe.",
          ],
        ],
        takeaway:
          "Die Erkenntnis: Einem Agenten kann man leichter vertrauen, wenn die Freigabe im Code erzwungen und sein Verhalten gemessen statt angenommen wird.",
        tags: ["Multi-Agent", "MCP", "FastAPI", "React", "Postgres", "Ollama", "OpenTelemetry"],
      },
      "mcp-newsletter-studio": {
        title: "MCP Newsletter Studio",
        category: "PROJEKTNOTIZ / WORKFLOW-AUTOMATISIERUNG",
        intro: "Ein lokal betriebener Redaktionsworkflow, der mit MCP und LLMs aus wöchentlichen KI-Nachrichten einen Newsletter mit Quellenbelegen und eine prüfbare E-Mail erstellt.",
        note: "MCP-Integrationen · Redaktionelle Freigabe",
        lead: "Das Studio automatisiert das Sammeln und Prüfen von KI-Nachrichten, das Schreiben eines Entwurfs und die E-Mail-Aufbereitung. Gespeicherte Zwischenergebnisse machen Quellen nachvollziehbar und erlauben es, die E-Mail-Aufbereitung mit dem vorhandenen Entwurf fortzusetzen.",
        sections: [
          [
            "Quellen sammeln und vereinheitlichen",
            "Ein FastAPI-MCP-Host liest redaktionellen Kontext aus Google Drive, Gmail und Calendar. Anschließend sammelt er parallel öffentliche Belege, etwa per Websuche, arXiv und GitHub, vereinheitlicht die Ergebnisse und vergibt stabile Quellen-IDs.",
          ],
          [
            "Den Entwurf schrittweise erstellen",
            "Ollama und gehostete Modelle erstellen strukturierte Abschnitte. Der Anwendungscode prüft und kombiniert sie, ergänzt gespeicherte Quellenlinks und übergibt den Markdown-Entwurf an die E-Mail-Aufbereitung.",
          ],
          [
            "Die Ausgabe validieren und freigeben",
            "Das System prüft Quellenbelege, Inhalt und E-Mail-HTML. Das Dashboard zeigt Recherchebelege, Prüfergebnisse und responsive Vorschauen sowie Exporte in HTML, Text und EML.",
          ],
        ],
        takeaway: "Die Redaktion kann die Belege einsehen, die fertige E-Mail prüfen und die konkreten Dateien zur Veröffentlichung freigeben.",
        tags: ["MCP", "FastAPI", "Ollama", "SQLite", "Docker"],
      },
      llm120: {
        title: "Ein Sprachmodell auf einer Laptop-GPU entwickeln",
        category: "ENTWICKLUNGSTAGEBUCH / LLM120",
        intro:
          "Wie aus zufälligen Gewichten auf einer GPU mit 8 GB ein kleines englisches Modell samt Assistent entsteht.",
        note: "September 2026 · 6 Min. Lesezeit",
        heading: "Kleine Hardware verändert jede Entscheidung.",
        lead:
          "LLM120 ist mein durchgängiges Experiment: ein Decoder-Modell von Grund auf trainieren – einschließlich Tokenizer, Pretraining, Evaluation und Post-Training.",
        sections: [
          [
            "Mit der Begrenzung beginnen",
            "Ziel ist ein Modell mit rund 125 Millionen Parametern für eine RTX-5050-Laptop-GPU. Ein 32K-Byte-Level-BPE, Grouped-Query Attention, BF16, Activation Checkpointing und Memory-Mapped-Daten halten den Lauf realistisch.",
          ],
          [
            "Training wiederaufnehmbar machen",
            "Lange Laptop-Läufe scheitern oft an Unterbrechungen, Hitze oder Downloads. Neustartbare Vorverarbeitung, atomare Checkpoints, Datenidentitäten sowie die exakte Wiederherstellung von Optimierer und Zufallszustand machen Fehler beherrschbar.",
          ],
          [
            "Den Assistenten erst verdienen",
            "Zuerst muss das Basismodell sinkenden Validierungsverlust und verständliche Fortsetzungen zeigen. Erst danach folgen SFT, DPO, ein separates Reward-Modell und vorsichtiges Online-RLHF.",
          ],
        ],
        takeaway:
          "Die Erkenntnis: Bei begrenzter Hardware zählt sorgfältiges Systems Engineering ebenso wie die Modellarchitektur.",
        tags: ["PyTorch", "Tokenizer", "Pretraining", "SFT", "DPO", "RLHF"],
      },
      citemind: {
        title: "RAG entwickeln, das seine Belege zeigt",
        category: "ENTWICKLUNGSTAGEBUCH / CITEMIND",
        intro:
          "Wie CiteMind Recherche, quellenbasierte Antworten und die operative Ebene miteinander verbindet.",
        note: "September 2026 · 5 Min. Lesezeit",
        heading: "Eine Quellenangabe ist Teil des Systemdesigns.",
        lead:
          "CiteMind-AI-RAGOps begann als Forschungsassistent und wurde zu einer produktionsnahen Plattform, in der Retrieval-Qualität und Betriebsfähigkeit gemeinsam gedacht werden.",
        sections: [
          [
            "Suchen, dann verfeinern",
            "Forschungspapiere werden in Qdrant indexiert und mit dichten und spärlichen Signalen gesucht. Ein Cross-Encoder ordnet Kandidaten neu, bevor LangGraph den quellenbasierten Antwortpfad zusammenstellt.",
          ],
          [
            "Die Quelle sichtbar halten",
            "Die React- und FastAPI-Anwendung verbindet Antworten mit den unterstützenden Dokumenten. Dieser überprüfbare Pfad ist besonders bei wissenschaftlichen Aussagen wichtiger als flüssiger Text allein.",
          ],
          [
            "Die gesamte Pipeline betreiben",
            "Docker Compose, Kubernetes, Health-Probes, persistenter Speicher, CI, Prometheus und Grafana machen Fehler über den Modellaufruf hinaus sichtbar.",
          ],
        ],
        takeaway:
          "Die Erkenntnis: Vertrauenswürdiges RAG ist eine Kette aus Belegen, Daten, Diensten und beobachtbaren Entscheidungen.",
        tags: ["RAG", "Qdrant", "LangGraph", "FastAPI", "Kubernetes", "Prometheus"],
      },
      devpilot: {
        title: "Einen KI-Debugger mit menschlicher Freigabe gestalten",
        category: "ENTWICKLUNGSTAGEBUCH / DEVPILOT",
        intro:
          "Warum ein nützlicher Coding-Agent begrenzte Werkzeuge, prüfbare Änderungen und einen echten Wirksamkeitsnachweis braucht.",
        note: "September 2026 · 6 Min. Lesezeit",
        heading: "Ein plausibler Patch ist noch keine geprüfte Reparatur.",
        lead:
          "DevPilot ist eine Debugging-Umgebung mit Open-Weight-LLM, die Untersuchung, Autorisierung, Ausführung und Verifikation bewusst trennt.",
        sections: [
          [
            "In einer Wegwerfkopie untersuchen",
            "MCP-Werkzeuge sammeln Code-, Git-, Dokumentations-, Test- und Datenbankkontext in einem isolierten Arbeitsbereich. Das Original-Repository ist niemals das Arbeitsverzeichnis des Agenten.",
          ],
          [
            "Freigabe an der Grenze erzwingen",
            "Exakte Änderungen und Testläufe benötigen eine signierte Einmalfreigabe, die an Werkzeugargumente und Workspace-Hash gebunden ist. Diese Regel wird im Code durchgesetzt.",
          ],
          [
            "Beweise aus Tests ableiten",
            "Die Verifikation entsteht aus isolierten Testergebnissen und der Snapshot-Identität – nicht aus der Erfolgsbehauptung des Modells. Patch, Bericht und Ablauf bleiben unabhängig prüfbar.",
          ],
        ],
        takeaway:
          "Die Erkenntnis: Agenten werden sicherer, wenn ihre Autorität eng begrenzt ist und Belege unabhängig entstehen.",
        tags: ["Qwen", "MCP", "FastAPI", "Freigaben", "Isolierte Tests", "OpenTelemetry"],
      },
    },
    cases: [
      {
        title: "CiteMind-AI-RAGOps",
        category: "INFORMATIONSSUCHE & KI-BETRIEB",
        intro:
          "Wissenschaftliche Dokumente erschließen, mit nachvollziehbaren Quellen für jede Antwort.",
        problem:
          "Gute Forschungsantworten brauchen mehr als flüssigen Text. CiteMind vereint Dokumentensuche, quellenbasierte Antworten und Einblicke in den Betrieb in einer Full-Stack-Plattform.",
        steps: [
          [
            "Suchen",
            "Hybride Suche in wissenschaftlichen Dokumenten mit Qdrant.",
          ],
          [
            "Verfeinern",
            "Cross-Encoder-Reranking und Orchestrierung mit LangGraph.",
          ],
          ["Antworten", "Quellenbasierter Chat über React und FastAPI."],
        ],
        approach:
          "Containerisierte Dienste, Kubernetes-Konfiguration und Prometheus-Monitoring verbinden die Informationssuche mit einem nachvollziehbaren Systembetrieb.",
        note: "Quellenbasierte RAG · Hybride Suche · Beobachtbarkeit",
      },
      {
        title: "DevPilot",
        category: "KI-AGENTEN & ENTWICKLUNGSWERKZEUGE",
        intro:
          "Eine Debugging-Umgebung, in der Menschen die Kontrolle über Änderungen behalten.",
        problem:
          "Die Fehlersuche in Repositories erfordert Kontext, präzise Änderungen und Verifikation. DevPilot nutzt Sprachmodelle mit offenen Gewichten, um Fehler zu untersuchen und prüfbare Korrekturen vorzuschlagen.",
        steps: [
          [
            "Untersuchen",
            "MCP-Werkzeuge erfassen Repository- und Fehlerkontext.",
          ],
          [
            "Freigeben",
            "Konkrete Änderungsvorschläge werden von Menschen geprüft.",
          ],
          [
            "Verifizieren",
            "Isolierte Testläufe erzeugen nachvollziehbare Reparaturartefakte.",
          ],
        ],
        approach:
          "Freigabeschritte und isolierte Ausführung machen Agentenaktionen prüfbar. FastAPI, Container-Infrastruktur und OpenTelemetry ergänzen die Umgebung rund um das Modell.",
        note: "Menschliche Kontrolle · MCP · Prüffähige Ausführung",
      },
      {
        title: "VerityLake",
        category: "DATA ENGINEERING & RAG-GOVERNANCE",
        intro:
          "Von Rohdaten zu Antworten, mit nachvollziehbaren Belegen für jede Veröffentlichung.",
        problem:
          "Die Vertrauenswürdigkeit einer RAG-Antwort beginnt bei der Datenherkunft. VerityLake verbindet Datenaufnahme, Qualitätskontrollen, Snapshots, Vektorindizes und Quellenbelege in einer lokal betriebenen Plattform.",
        steps: [
          [
            "Vorbereiten",
            "Daten durch mehrstufige Pipelines aufnehmen und validieren.",
          ],
          [
            "Veröffentlichen",
            "Delta-Snapshots, Indizes und Modellidentität verknüpfen.",
          ],
          ["Nachverfolgen", "Quellenbelege prüfen und Releases zurücksetzen."],
        ],
        approach:
          "Qualitätsprüfungen vor der Veröffentlichung und rücksetzbare Releases verbinden Daten und Retrieval in einem kontrollierten System mit Airflow, DuckDB, Delta Lake, Chroma und Ollama.",
        note: "Datenherkunft · Qualitätsprüfungen · Reproduzierbare Releases",
      },
    ],
    archive: {
      title: "Angewandte KI, durchgängig entwickelt.",
      intro:
        "Ausgewählte Systeme für Gesundheitsanwendungen, mehrsprachige Sprachverarbeitung und Finanzdokumente.",
      note: "Von Daten und Modellen zu nutzbaren Anwendungen",
      heading: "Weitere ausgewählte Projekte",
      visionTitle: "Mehr erkennen als nur Pixel.",
      visionIntro:
        "Computer-Vision-Projekte, die Modellevaluation mit Web- und Mobilanwendungen verbinden.",
      visionNote: "Klassifikation · Erkennung · Echtzeitinferenz",
      visionHeading: "Bildverarbeitung & multimodale Anwendungen",
      items: [
        [
          "MediPredict",
          "GESUNDHEIT / FULL-STACK-ML",
          "Plattform zur Krankheitsvorhersage mit 9 Abläufen, Ensemble-Modellen, CNN-Bildanalyse, OCR-gestützten Formularen und Vorhersagehistorie. React, FastAPI, XGBoost und MobileNetV2.",
        ],
        [
          "LinguaVoice",
          "MEHRSPRACHIGE SPRACHVERARBEITUNG",
          "Spracherkennung und -synthese für fünf Sprachen, mit Browseraufnahme, Stimmensteuerung, Trainingspipelines und WER/CER-Evaluation. Whisper, XTTS-v2, MMS und Docker.",
        ],
        [
          "Financial Document Intelligence",
          "MULTIMODALE INFORMATIONSSUCHE",
          "Extrahiert Text, Tabellen und Bilder aus Finanz-PDFs. Kombiniert BM25- und FAISS-Retrieval mit BLIP-Bildbeschreibungen in einer Streamlit-Anwendung.",
        ],
        [
          "MonumentAI",
          "SEHENSWÜRDIGKEITENERKENNUNG",
          "ResNet50-Transferlernen für 7 Denkmal-Klassen mit 98,72 % Validierungsgenauigkeit. Mit sortierten Vorhersagen, historischem Kontext, Karten und Docker-APIs.",
        ],
        [
          "AI Online Proctoring",
          "COMPUTER VISION IN ECHTZEIT",
          "Prüfungsüberwachung mit sieben Modulen für Objekt-, Identitäts- und Täuschungserkennung sowie Blickrichtung, Mundbewegung und Kopfhaltung. Für leistungsschwächere Hardware optimiert.",
        ],
        [
          "BrainCognize",
          "MEDIZINISCHE BILDGEBUNG / MOBIL",
          "MRT-Klassifikation mit vier Klassen und 7.023 Bildern. Vergleich eines eigenen CNN (97 % berichtete Genauigkeit) mit VGG-16, bereitgestellt über Flutter und eine Django-API.",
        ],
      ],
    },
    skills: {
      title: "Modelle verstehen. Systeme gestalten.",
      intro:
        "Ich verbinde KI-Agenten und LLM-Anwendungen mit Datenpipelines, Evaluation und Deployment.",
      note: "Angewandte KI · KI-Agenten · Data Engineering",
      heading: "Technische Fachkenntnisse",
      groups: [
        "KI-Agenten & LLM-Anwendungen",
        "Machine Learning & Sprach-KI",
        "Data Engineering",
        "APIs, Deployment & Betrieb",
      ],
      practice: "Technische Leitlinien",
      practiceBody:
        "Antworten auf Belege stützen. Modellverhalten messen. Datenpipelines zuverlässig gestalten. Bereitstellungen beobachtbar und Änderungen prüfbar halten.",
    },
    contact: {
      title: "Gemeinsam etwas Sinnvolles entwickeln.",
      intro:
        "Ich interessiere mich für Positionen im AI Engineering mit Schwerpunkt auf KI-Agenten, LLM-Anwendungen und Data Engineering.",
      note: "Standort: Witten, Deutschland",
      heading: "Hier beginnt ein Gespräch.",
      body: "Sie arbeiten an Sprache, Bildverarbeitung oder der Infrastruktur rund um ein Modell? Ich freue mich darauf, mehr über Ihr Vorhaben zu erfahren.",
    },
  },
};

const routes = [
  "about",
  "experience",
  "abacus-insights",
  "danson-solutions",
  "education",
  "meridian",
  "ai-ml-llm-rag-1",
  "ai-ml-llm-rag-2",
  "data-engineering-projects",
  "adventureworks-data-engineering",
  "expertise",
  "contact",
];
const chapterStarts = [0, 1, 4, 5, 10, 11];
const stacks = [
  [
    "React",
    "FastAPI",
    "LangGraph",
    "LangChain",
    "Qdrant",
    "Ollama",
    "Docker",
    "Kubernetes",
    "Prometheus",
  ],
  ["Qwen", "MCP", "FastAPI", "Docker", "Kubernetes", "OpenTelemetry"],
  ["Airflow", "DuckDB", "Delta Lake", "Chroma", "Ollama", "FastAPI"],
];
const blogTechnical = {
  meridian: {
    href: "https://github.com/Punam918/Meridian",
    facts: [
      ["55", "agent scenarios in the eval harness"],
      ["30", "retrieval questions"],
      ["4 GB", "GPU memory for the local model"],
      ["14", "database migrations"],
    ],
    architecture: [
      ["01", "Request", "Chat message in the web app"],
      ["02", "Router", "Hands the message to a specialist"],
      ["03", "Specialists", "Mail · calendar · tasks · people · knowledge"],
      ["04", "MCP tool servers", "Gmail · Calendar · search · documents"],
      ["05", "Approval card", "Exact content · reviewer notes · signed token"],
      ["06", "Action", "Sent or booked only after approval"],
    ],
    architectureCaption:
      "The router and specialists prepare the work, but the signed approval token is checked inside the tool servers, so no email is sent and no event is booked without the owner's approval.",
  },
  "mcp-newsletter-studio": {
    href: newsletterRepository,
    facts: [
      ["9", "MCP integrations"],
      ["3", "stages with saved outputs"],
      ["5", "supported model backends"],
      ["140", "tests passed in the documented local run"],
    ],
    architecture: [
      ["01", "Editorial context", "Drive · Gmail · Calendar"],
      ["02", "Public evidence", "Concurrent MCP collection"],
      ["03", "Source records", "Normalize · deduplicate · assign IDs"],
      ["04", "Editorial draft", "LLM sections · linked Markdown"],
      ["05", "Email package", "Validation · HTML · text · EML"],
      ["06", "Editorial review", "Dashboard · preview · approval"],
    ],
    architectureCaption:
      "Saved source records and a Markdown draft connect research, editorial assembly, and email design. The review dashboard displays the outputs and their validation results.",
  },
  llm120: {
    facts: [
      ["125,077,824", "parameters in the default model"],
      ["10B", "planned pretraining-token budget"],
      ["8 GB", "target laptop GPU memory"],
      ["2,048", "tokens per training sequence"],
    ],
    architecture: [
      ["01", "Parquet corpus", "SmolLM2 mixture · deterministic split"],
      ["02", "Tokenizer", "32K byte-level BPE · chat template"],
      ["03", "Base model", "30-layer causal GQA Transformer"],
      ["04", "SFT", "Assistant-only supervised loss"],
      ["05", "Preference", "DPO policy + separate reward model"],
      ["06", "Assistant", "KL-constrained RLOO · chat CLI"],
    ],
    architectureCaption:
      "Artifacts remain separate at every stage. The reward model branches from SFT; the online policy starts from DPO and consumes that independent reward model.",
  },
  citemind: {
    facts: [
      ["5", "supported source types"],
      ["2-stage", "hybrid retrieval plus reranking"],
      ["SSE", "streaming answer transport"],
      ["3", "configurable LLM providers"],
    ],
    architecture: [
      ["01", "Research sources", "PDF · text · Markdown · URL · arXiv"],
      ["02", "FastAPI ingestion", "Load · normalize · chunk · isolate session"],
      ["03", "LangGraph router", "Retrieve · verify · search · rewrite"],
      ["04", "Qdrant", "Dense + sparse BM25-style candidates"],
      ["05", "Cross-encoder", "Neural query–passage reranking"],
      ["06", "Evidence UI", "Grounded SSE answer · sources · graph state"],
    ],
    architectureCaption:
      "The answer path is conditional rather than a single chain. Docker/Kubernetes run the frontend, backend, Qdrant, and model runtime; Prometheus and Grafana form the operations plane.",
  },
  devpilot: {
    facts: [
      ["105", "tests passing in release 0.3.0"],
      ["5", "bounded MCP subprocess servers"],
      ["1", "intentional active-run limit"],
      ["3/3", "scripted fixtures resolved"],
    ],
    architecture: [
      ["01", "Operator + API", "Authenticate · choose repo · define task"],
      ["02", "Disposable workspace", "Sanitized copy · original untouched"],
      ["03", "Model loop", "Qwen/demo · structured tool proposals"],
      ["04", "MCP policy gateway", "Allowlist · validate · bound context"],
      ["05", "Human approval", "Signed capability for exact edit or test"],
      ["06", "Isolated proof", "Fixed pytest runner · patch · report · trace"],
    ],
    architectureCaption:
      "Authority narrows at every boundary. Verification is computed from the approved snapshot and runner exit status, while SQLite and exported artifacts preserve the audit trail.",
  },
  veritylake: {
    facts: [
      ["108", "deterministic tests passing"],
      ["7", "successful Airflow DAG tasks"],
      ["113", "vectors in the validated release"],
      ["340", "objects preserved in MinIO"],
    ],
    architecture: [
      ["01", "Governed crawl", "Robots-aware HTTPX · raw evidence"],
      ["02", "Lakehouse", "Bronze → Silver → Gold Delta snapshots"],
      ["03", "Quality gates", "DuckDB dedup · reports · quarantine"],
      ["04", "Retrieval build", "Ollama embeddings · Chroma candidate"],
      ["05", "Atomic release", "Immutable manifest · CAS active pointer"],
      ["06", "Evidence answer", "FastAPI · Qwen3 · citations · abstention"],
    ],
    architectureCaption:
      "Airflow orchestrates the candidate pipeline while MinIO retains raw data, Delta versions, quality, lineage, catalogs, and releases. Only the active.json compare-and-swap makes a validated candidate queryable.",
  },
};

function initStandaloneBlogPage(root) {
  const slugs = ["meridian", "mcp-newsletter-studio", "citemind", "devpilot", "veritylake", "llm120"];
  const html = (value) =>
    String(value).replace(
      /[&<>"']/g,
      (character) =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
          character
        ],
    );
  const arrow =
    '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>';
  const themeIcons = {
    moon: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9"/></svg>',
    sun: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
  };
  let blogLanguage = "en";
  try {
    const saved = localStorage.getItem("punam-language");
    if (["en", "de"].includes(saved)) blogLanguage = saved;
    const savedTheme = localStorage.getItem("punam-theme");
    if (["light", "dark"].includes(savedTheme)) document.documentElement.dataset.theme = savedTheme;
  } catch (_) {}

  function selectedIndex() {
    const slug = new URLSearchParams(location.search).get("post");
    return slug ? slugs.indexOf(slug) : -1;
  }

  function syncStandaloneTheme() {
    const dark = document.documentElement.dataset.theme === "dark";
    const button = document.querySelector("#blog-theme-toggle");
    button.innerHTML = themeIcons[dark ? "sun" : "moon"];
    button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to night mode");
    document.querySelector('meta[name="theme-color"]').content = dark ? "#1c131f" : "#e7ece9";
  }

  function renderStandaloneBlog() {
    const t = editions[blogLanguage];
    const posts = slugs.map((slug) => t.blogs[slug] ?? editions.en.blogs[slug]);
    const active = selectedIndex();
    document.documentElement.lang = blogLanguage;
    document
      .querySelectorAll("[data-blog-lang]")
      .forEach((button) =>
        button.setAttribute("aria-pressed", String(button.dataset.blogLang === blogLanguage)),
      );

    if (active < 0 || !posts[active]) {
      document.body.classList.remove("is-reading");
      document.title = `${t.ui.blogCollection} | Punam Adhikari`;
      root.innerHTML = `<header class="blog-library-intro"><p class="eyebrow">${html(t.ui.blog)} · ${posts.length} stories</p><h1>${html(t.ui.blogCollection)}</h1><p>${html(t.ui.blogIntro)}</p><div class="blog-intro-guide"><span>Architecture diagrams</span><span>Engineering decisions</span><span>Lessons learned</span></div></header><div class="blog-grid">${posts
        .map(
          (post, index) =>
            `<article class="blog-card ${index === 0 ? "blog-card-featured" : ""}"><a class="blog-card-link" href="/blog/?post=${slugs[index]}" aria-label="${html(t.ui.readArticle)}: ${html(post.title)}"><p class="blog-card-index">${String(index + 1).padStart(2, "0")} / ${String(posts.length).padStart(2, "0")} · ${html(post.category.split("/").pop().trim())}</p><h2>${html(post.title)}</h2><p class="blog-card-summary">${html(post.intro)}</p><div class="blog-card-tags">${post.tags.slice(0, 3).map((tag) => `<span>${html(tag)}</span>`).join("")}</div><div class="blog-card-footer"><span>${html(post.note)}</span><strong>${html(t.ui.readArticle)}${arrow}</strong></div></a></article>`,
        )
        .join("")}</div>`;
      return;
    }

    document.body.classList.add("is-reading");
    const post = posts[active];
    const technical = blogTechnical[slugs[active]];
    const repoLink = technical.href
      ? `<a class="text-link" href="${html(technical.href)}" target="_blank" rel="noopener">${html(t.ui.repo)}${arrow}</a>`
      : "";
    const sectionMarkup = post.sections
      .map((section, index) => {
        const paragraphs = Array.isArray(section[1]) ? section[1] : [section[1]];
        return `<section class="article-section" id="blog-section-${index}"><p class="article-section-number">${String(index + 1).padStart(2, "0")}</p><h2>${html(section[0])}</h2>${paragraphs.map((paragraph) => `<p>${html(paragraph)}</p>`).join("")}</section>`;
      })
      .join("");
    const workflow = post.workflow
      ? `<section class="blog-workflow"><p class="eyebrow">${html(t.ui.buildFlow)}</p><ol>${post.workflow.map((step) => `<li>${html(step)}</li>`).join("")}</ol></section>`
      : "";
    document.title = `${post.title} | Punam Adhikari`;
    document.querySelector('meta[name="description"]').content = post.intro;
    const tocItems = post.sections.map((section, index) => `<button type="button" data-blog-section="${index}"><span>${String(index + 1).padStart(2, "0")}</span>${html(section[0])}</button>`).join("");
    const previous = (active - 1 + posts.length) % posts.length;
    const next = (active + 1) % posts.length;
    root.innerHTML = `<div class="blog-page-bar"><a href="/blog/">← ${html(t.ui.backToBlogs)}</a><div><button class="copy-article-link" type="button">Copy link</button><span>${String(active + 1).padStart(2, "0")} / ${String(posts.length).padStart(2, "0")}</span></div></div><article class="blog-post"><header class="blog-post-hero"><p class="eyebrow">${html(post.category)}</p><h1>${html(post.title)}</h1><p class="blog-post-deck">${html(post.intro)}</p><div class="blog-post-meta"><span>${html(t.ui.byline)}</span><span>${html(post.note)}</span></div></header><details class="blog-mobile-toc"><summary>${html(t.ui.onThisPage)} <span>Open ↓</span></summary>${tocItems}</details><div class="blog-article-layout"><aside class="blog-toc"><p>${html(t.ui.onThisPage)}</p>${tocItems}</aside><div class="blog-post-body"><p class="blog-post-lead">${html(post.lead)}</p><section class="blog-facts" aria-labelledby="blog-facts-title"><p class="eyebrow" id="blog-facts-title">${html(t.ui.atGlance)}</p><div>${technical.facts.map((fact) => `<p><strong>${html(fact[0])}</strong><span>${html(fact[1])}</span></p>`).join("")}</div></section><figure class="architecture-diagram"><figcaption><span><span class="eyebrow">${html(t.ui.architecture)}</span><strong>${html(t.ui.architectureNote)}</strong></span></figcaption><ol>${technical.architecture.map((node) => `<li><span>${html(node[0])}</span><strong>${html(node[1])}</strong><small>${html(node[2])}</small></li>`).join("")}</ol><p>${html(technical.architectureCaption)}</p></figure><p class="eyebrow article-kicker">${html(t.ui.deepDive)}</p>${sectionMarkup}${workflow}<blockquote>${html(post.takeaway)}</blockquote><div class="tags">${post.tags.map((tag) => `<span>${html(tag)}</span>`).join("")}</div>${repoLink}<nav class="article-navigation" aria-label="More articles"><a href="/blog/?post=${slugs[previous]}"><small>Previous story</small><strong>← ${html(posts[previous].title)}</strong></a><a href="/blog/?post=${slugs[next]}"><small>Next story</small><strong>${html(posts[next].title)} →</strong></a></nav></div></div></article><button class="back-to-top" type="button" aria-label="Back to top">↑<span>Top</span></button>`;

    const copyButton = root.querySelector(".copy-article-link");
    copyButton?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(location.href);
        copyButton.textContent = "Link copied";
      } catch (_) {
        copyButton.textContent = "Copy unavailable";
      }
      window.setTimeout(() => (copyButton.textContent = "Copy link"), 1800);
    });
    root.querySelector(".back-to-top")?.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: "smooth" }),
    );
    const sections = [...root.querySelectorAll(".article-section")];
    const tocButtons = [...root.querySelectorAll("[data-blog-section]")];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (!visible) return;
        const index = visible.target.id.split("-").pop();
        tocButtons.forEach((button) => button.classList.toggle("is-active", button.dataset.blogSection === index));
      },
      { rootMargin: "-18% 0px -68%", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
  }

  document.querySelector("#blog-theme-toggle").addEventListener("click", () => {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("punam-theme", theme);
    } catch (_) {}
    syncStandaloneTheme();
  });
  document.querySelectorAll("[data-blog-lang]").forEach((button) =>
    button.addEventListener("click", () => {
      blogLanguage = button.dataset.blogLang;
      try {
        localStorage.setItem("punam-language", blogLanguage);
      } catch (_) {}
      renderStandaloneBlog();
    }),
  );
  root.addEventListener("click", (event) => {
    const button = event.target.closest("[data-blog-section]");
    if (!button) return;
    document
      .querySelector(`#blog-section-${button.dataset.blogSection}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    event.target.closest(".blog-mobile-toc")?.removeAttribute("open");
  });
  window.addEventListener("scroll", () => {
    const progress = document.querySelector(".reading-progress span");
    if (!progress || !document.body.classList.contains("is-reading")) return;
    const available = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${available > 0 ? Math.min(1, window.scrollY / available) : 0})`;
    root.querySelector(".back-to-top")?.classList.toggle("is-visible", window.scrollY > 700);
  }, { passive: true });
  document.querySelector("#blog-year").textContent = new Date().getFullYear();
  syncStandaloneTheme();
  renderStandaloneBlog();
}

const standaloneBlogRoot = document.querySelector("#blog-page-root");
if (standaloneBlogRoot) {
  initStandaloneBlogPage(standaloneBlogRoot);
} else {
const repositories = [
  "MediPredict",
  "Lingua_Voice",
  "Financial-Document-Processing-System-Using-RAG",
  "AI_Powered_Monument_Detector",
  "Web_Based_Proctoring",
  "BrainCognize",
];
const credentials = [
  ["Model Context Protocol: Advanced Topics", "https://verify.skilljar.com/c/gupg39wu6rek"],
  ["Hugging Face Agents Course", "/assets/certificates/hugging-face-agents-course.png"],
  ["Fuse Machines AI Fellowship", "1N9-9OheNY0HCj1IGxl4aSNICi3cegph4"],
  [
    "IGDTUW Computer Vision & Deep Learning",
    "1XCm2iekbsjfC0D-fONdIIQmqjLpvqZ38",
  ],
  ["Machine Learning Specialization", "12AHjVHMtRne9uMfBMzUKd1hfNJJHQRfF"],
  ["AWS Academy Data Engineering", "1tzrs485AYAWPH-Bt8soYMSqMzAzaMzHC"],
  ["IBM Data Engineering Specialization", "1KfLwO4Ey69kwr9bBtkFGT7ZmlBQIZol3"],
  ["HackerRank SQL", "1vE1UD0T8oaPsLURdW2OsJmryVjAwCWxV"],
];
const skillSets = [
  "MCP, LangGraph, LangChain, Ollama, RAG, Qdrant, FAISS, hybrid retrieval, reranking",
  "PyTorch, Transformers, Whisper, NeMo, ESPnet, TensorFlow, Scikit-learn, OpenCV, YOLO, SFT, DPO, LoRA, QLoRA",
  "SQL, PySpark, Databricks, Snowflake, Airflow, Kafka, Delta Lake, DuckDB, Azure Data Factory, ADLS Gen2, Synapse SQL, Power BI",
  "Python, FastAPI, REST APIs, Docker, Kubernetes, CI/CD, Git, Linux, PostgreSQL, AWS S3, Prometheus, OpenTelemetry",
];
const email = "punama.0918@gmail.com";
const linkedin = "https://www.linkedin.com/in/punam-adhikari-a29617231/";
const github = "https://github.com/Punam918";
const book = document.querySelector("#book");
const spread = document.querySelector("#spread");
const select = document.querySelector("#page-select");
let language = "en";
try {
  const saved = localStorage.getItem("punam-language");
  if (["en", "de"].includes(saved)) language = saved;
  const savedTheme = localStorage.getItem("punam-theme");
  if (["light", "dark"].includes(savedTheme)) document.documentElement.dataset.theme = savedTheme;
} catch (_) {}
let current = Math.max(0, routes.indexOf(location.hash.slice(1)));
let leafAnimation;
let touchStart;
let wheelResetTimer;
let wheelAxis;
let wheelDirection = 0;
let wheelDistanceX = 0;
let wheelDistanceY = 0;
let wheelLocked = false;

const WHEEL_AXIS_THRESHOLD = 10;
const WHEEL_HORIZONTAL_THRESHOLD = 34;
const WHEEL_VERTICAL_THRESHOLD = 40;
const WHEEL_IDLE_DELAY = 240;
const TOUCH_SWIPE_DISTANCE = 64;
const TOUCH_SWIPE_DURATION = 700;

function escapeHTML(value) {
  return String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );
}
const e = escapeHTML;
const iconPaths = {
  "arrow-up-right": '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
};
const icon = (name) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${iconPaths[name] || ""}</svg>`;
const tags = (values) =>
  `<div class="tags">${values.map((value) => `<span>${e(value)}</span>`).join("")}</div>`;
const external = (url, label, className = "text-link") =>
  `<a class="${className}" href="${e(url)}" target="_blank" rel="noopener">${e(label)}${icon("arrow-up-right")}</a>`;
function chapterIndex() {
  for (let index = chapterStarts.length - 1; index >= 0; index -= 1) {
    if (current >= chapterStarts[index]) return index;
  }
  return 0;
}
function pageFooter(label, number) {
  return `<div class="page-footer"><span>${e(label)}</span><span class="folio">${String(number).padStart(2, "0")}</span></div>`;
}
function leftIntro(data, chapter, titleClass = "") {
  const t = editions[language];
  return `<div class="running-head"><span>Punam Adhikari</span></div><div class="chapter-intro"><h1 class="${titleClass}">${e(data.title)}</h1><p>${e(data.intro)}</p><div class="chapter-number" aria-hidden="true">${String(chapter + 1).padStart(2, "0")}</div><div class="chapter-note">${e(data.note)}</div></div>`;
}

const experienceProfilesDe = [
  { name: "Abacus Insights", mode: "Vor Ort", role: "Software Engineer I", period: "Juni 2025 – Okt. 2025", summary: "Ich entwickelte und betreute zuverlässige Datenworkflows für Gesundheitsinformationen und verband Dokumentenintelligenz mit skalierbarem Cloud Data Engineering.", highlights: [["Dokumentenintelligenz im Gesundheitswesen", "Einsatz von NLP zur automatisierten PDF-Datenextraktion und zur Verbesserung von Genauigkeit und Effizienz."], ["Cloud-Datenpipelines", "Entwicklung und Betrieb von ETL-Workflows mit Databricks, Snowflake, Python, PySpark und SQL."], ["Qualität & Zuverlässigkeit", "Optimierung von Datenprodukten sowie Überwachung von Pipelines für eine unterbrechungsfreie Datenbereitstellung."], ["Zusammenarbeit", "Übersetzung fachlicher Anforderungen in skalierbare Datenlösungen innerhalb agiler Engineering-Teams."]] },
  {
    name: "Danson Solutions",
    mode: "Hybrid",
    role: "AI/ML Research Intern",
    period: "Nov. 2024 – Apr. 2025",
    highlights: [
      ["Automatisierte Code-Migration", "Eine Pipeline für die Migration von PHP nach Java mit Meta Llama und GPT-3.5 Turbo entwickelt."],
      ["Evaluation von generiertem Code", "Sprachmodelle für die Codegenerierung angepasst, strukturierte Prompts erstellt und die Ausgaben anhand der Aufgabenanforderungen bewertet."],
      ["KI-gestütztes Refactoring", "Embeddings und Syntaxanalyse für LLM-gestütztes Refactoring untersucht und Ergebnisse für das verteilte Team dokumentiert."],
    ],
  },
];

const projectPages = [
  {
    title: "Meridian",
    stack: "Python · FastAPI · LangGraph · MCP · React · Postgres · Ollama · OpenTelemetry",
    href: "/blog/?post=meridian",
    image: {
      src: "/assets/project-images/meridian-approval-card.png",
      width: 1440,
      height: 900,
      en: "Meridian showing an email card with Send, Edit, and Dismiss buttons that waits for approval",
      de: "Meridian zeigt eine E-Mail-Karte mit Senden, Bearbeiten und Verwerfen, die auf die Freigabe wartet",
    },
    video: {
      src: "/assets/project-images/meridian-demo.mp4",
      width: 1920,
      height: 1080,
      en: "Meridian demo video: three requests handled by the agents on a local model, then a tour of the app",
      de: "Meridian-Demovideo: drei Anfragen, die die Agenten mit einem lokalen Modell bearbeiten, danach eine Tour durch die App",
      caption: {
        en: "Demo video · 78 s, no sound · waits for the model are sped up",
        de: "Demovideo · 78 s, ohne Ton · Wartezeiten des Modells sind beschleunigt",
      },
    },
    en: {
      summary: "A self-hosted assistant where specialist agents read Gmail and Calendar and prepare emails and bookings that wait for the owner's approval.",
      points: [
        "Built a router and specialist agents for mail, calendar, tasks, people, documents, memory, and research that share one stored conversation, with tools behind MCP servers.",
        "Enforced approval inside the tool servers with signed tokens, so every email and booking appears as an editable card and nothing is sent or booked until it is approved.",
        "Runs on Claude, OpenAI, or fully local on Qwen3 4B, and measures each mode with 55 agent scenarios and 30 retrieval questions, with OpenTelemetry traces.",
      ],
    },
    de: {
      summary: "Ein selbst gehosteter Assistent, bei dem Spezialisten-Agenten Gmail und Kalender lesen und E-Mails und Buchungen vorbereiten, die auf die Freigabe des Besitzers warten.",
      points: [
        "Einen Router und Spezialisten-Agenten für E-Mail, Kalender, Aufgaben, Personen, Dokumente, Gedächtnis und Recherche entwickelt, die ein gemeinsames gespeichertes Gespräch nutzen, mit Werkzeugen hinter MCP-Servern.",
        "Die Freigabe mit signierten Tokens in den Werkzeug-Servern durchgesetzt, sodass jede E-Mail und Buchung als bearbeitbare Karte erscheint und nichts ohne Freigabe gesendet oder gebucht wird.",
        "Läuft mit Claude, OpenAI oder vollständig lokal mit Qwen3 4B und misst jeden Modus mit 55 Agent-Szenarien und 30 Retrieval-Fragen sowie OpenTelemetry-Traces.",
      ],
    },
  },
  {
    title: "MCP Newsletter Studio",
    stack: "Python · FastAPI · Model Context Protocol · Ollama · SQLite · Docker",
    href: newsletterRepository,
    en: {
      summary: "A local-first application that turns a week of AI news into a source-linked newsletter and prepares an email package for editorial approval.",
      points: [
        "Built a FastAPI MCP host with nine integrations, including read-only Google Drive, Gmail, and Calendar and public sources such as arXiv and GitHub.",
        "Normalized and deduplicated sources, saved intermediate outputs, and used Ollama or hosted models to generate a cited Markdown draft.",
        "Validated citations and email HTML, then exported HTML, text, and EML files through a dashboard for human review.",
      ],
    },
    de: {
      summary: "Eine lokal betriebene Anwendung, die wöchentliche KI-Nachrichten zu einem Newsletter mit Quellenbelegen verarbeitet und als E-Mail zur redaktionellen Freigabe aufbereitet.",
      points: [
        "Einen FastAPI-MCP-Host mit neun Integrationen entwickelt, darunter Lesezugriffe auf Google Drive, Gmail und Calendar sowie öffentliche Quellen wie arXiv und GitHub.",
        "Quellen vereinheitlicht und dedupliziert, Zwischenergebnisse gespeichert und mit Ollama oder gehosteten Modellen einen Markdown-Entwurf mit Quellenbelegen erzeugt.",
        "Quellenbelege und E-Mail-HTML validiert und HTML-, Text- und EML-Dateien über ein Dashboard zur Freigabe bereitgestellt.",
      ],
    },
  },
  {
    title: "CiteMind",
    stack: "FastAPI · LangGraph · Qdrant · BM25 · React · Kubernetes · Prometheus",
    href: "/blog/?post=citemind",
    en: {
      summary: "A document assistant that answers questions about PDFs, web pages, and papers with passages users can inspect.",
      points: [
        "Built document ingestion and session-scoped Qdrant indexes for dense and sparse retrieval, with cross-encoder reranking to prioritize evidence.",
        "Used LangGraph to route requests through retrieval, query rewriting, web search, or claim verification as needed.",
        "Streamed answers and citations through FastAPI and React, evaluated retrieval with DeepEval, and added Prometheus monitoring.",
      ],
    },
    de: {
      summary: "Ein Dokumentenassistent, der Fragen zu PDFs, Webseiten und Fachartikeln beantwortet und die zugrunde liegenden Textstellen anzeigt.",
      points: [
        "Eine Pipeline für den Dokumentenimport und sitzungsbezogene Qdrant-Indizes für dichte und dünnbesetzte Vektorsuche mit Cross-Encoder-Reranking aufgebaut.",
        "Anfragen mit LangGraph bei Bedarf an Dokumentensuche, Anfrageumformulierung, Websuche oder Aussagenprüfung geleitet.",
        "Antworten und Quellen über FastAPI und React gestreamt, Retrieval mit DeepEval evaluiert und Prometheus-Monitoring ergänzt.",
      ],
    },
  },
  {
    title: "DevPilot",
    stack: "Qwen · MCP · FastAPI · Pytest · Docker · Kubernetes · OpenTelemetry",
    href: "/blog/?post=devpilot",
    en: {
      summary: "An AI debugging tool that investigates Python test failures and proposes fixes for human review.",
      points: [
        "Connected an LLM to bounded MCP tools for reading repositories, searching code, and checking test evidence.",
        "Required human approval for edits and test runs in isolated workspaces and compared pytest results before and after each proposed change.",
        "Exported patches, run reports, traces, and verification results. Added Docker and Kubernetes runners and OpenTelemetry instrumentation.",
      ],
    },
    de: {
      summary: "Ein KI-Debugging-Tool, das fehlgeschlagene Python-Tests untersucht und Korrekturen zur Prüfung vorschlägt.",
      points: [
        "Ein LLM mit MCP-Werkzeugen zum Lesen von Repositories, zur Codesuche und zur Prüfung von Testergebnissen verbunden.",
        "Freigaben für Änderungen und Testläufe in isolierten Arbeitskopien verlangt und pytest-Ergebnisse vor und nach Änderungen verglichen.",
        "Patches, Berichte, Traces und Prüfergebnisse exportiert und Docker- und Kubernetes-Runner sowie OpenTelemetry ergänzt.",
      ],
    },
  },
  {
    title: "Web-Based Proctoring",
    stack: "Python · OpenCV · YOLOv3 · Dlib · TensorFlow · Scikit-learn",
    href: "https://github.com/Punam918/Web_Based_Proctoring",
    en: {
      summary: "A real-time exam monitoring pipeline that analyzes webcam video and presents reviewable alerts.",
      points: [
        "Combined YOLOv3 and OpenCV object detection with face verification and anti-spoofing to flag relevant events.",
        "Tracked gaze, mouth movement, and head pose, using short frame buffers to stabilize alerts.",
        "Integrated the modules into one runtime and reduced the inference input size for lower-end hardware.",
      ],
    },
    de: {
      summary: "Eine Echtzeit-Pipeline zur Online-Prüfungsaufsicht, die Webcam-Videos auswertet und überprüfbare Hinweise ausgibt.",
      points: [
        "YOLOv3 und OpenCV mit Gesichtsverifikation und Täuschungserkennung kombiniert, um relevante Ereignisse zu markieren.",
        "Blickrichtung, Mundbewegung und Kopfhaltung analysiert und kurze Bildpuffer zur Stabilisierung der Hinweise eingesetzt.",
        "Die Module in einer Laufzeitumgebung zusammengeführt und die Eingabebilder für leistungsschwächere Geräte verkleinert.",
      ],
    },
  },
  {
    title: "VerityLake",
    stack: "Airflow · DuckDB · Delta Lake · MinIO · Chroma · Ollama · FastAPI",
    href: "/blog/?post=veritylake",
    en: {
      summary: "A data-to-RAG platform that builds validated lakehouse releases and serves answers traceable to their source data.",
      points: [
        "Orchestrated ingestion, Bronze/Silver/Gold transformations, embeddings, and publication in a seven-task Airflow DAG.",
        "Used DuckDB, Delta Lake, and MinIO for deduplication, quality reports, quarantine, and versioned data with lineage.",
        "Checked vector indexes before release, supported rollback to validated snapshots, and served citation-checked answers through FastAPI.",
      ],
    },
    de: {
      summary: "Eine Data-to-RAG-Plattform, die geprüfte Lakehouse-Releases erzeugt und Antworten bis zu ihren Quelldaten nachvollziehbar macht.",
      points: [
        "Datenaufnahme, Bronze-/Silver-/Gold-Transformationen, Embeddings und Veröffentlichung in einem Airflow-DAG mit sieben Tasks orchestriert.",
        "Deduplizierung, Qualitätsberichte, Quarantäne und versionierte Daten mit Herkunftsnachweisen mit DuckDB, Delta Lake und MinIO umgesetzt.",
        "Vektorindizes vor der Freigabe geprüft, Rollbacks auf validierte Snapshots unterstützt und Antworten mit geprüften Quellenbelegen über FastAPI bereitgestellt.",
      ],
    },
  },
  {
    title: "AdventureWorks Data Engineering",
    stack: "Azure Data Factory · ADLS Gen2 · Databricks · PySpark · Synapse SQL · Power BI",
    href: "https://github.com/Punam918/Adventurework_dataengineering",
    en: {
      summary: "An Azure data pipeline that transforms raw AdventureWorks files into datasets for Power BI reporting.",
      points: [
        "Parameterized Azure Data Factory ingestion to land multiple CSV datasets in the ADLS Gen2 Bronze layer.",
        "Transformed the data with PySpark in Databricks and wrote curated Parquet to the Silver layer.",
        "Created Gold-layer SQL views and external tables in serverless Synapse, then connected six datasets to Power BI for reporting.",
      ],
    },
    de: {
      summary: "Eine Azure-Datenpipeline, die AdventureWorks-Rohdaten zu Datensätzen für Power-BI-Berichte aufbereitet.",
      points: [
        "Die Datenaufnahme in Azure Data Factory parametrisiert und mehrere CSV-Datensätze in der Bronze-Schicht von ADLS Gen2 abgelegt.",
        "Daten mit PySpark in Databricks transformiert und aufbereitete Parquet-Dateien in der Silver-Schicht gespeichert.",
        "SQL-Views und externe Tabellen für die Gold-Schicht in Serverless Synapse erstellt und sechs Datensätze für Berichte an Power BI angebunden.",
      ],
    },
  },
  {
    title: "Bank Loan Analytics",
    stack: "Airflow · Python · Pandas · ADLS Gen2 · Power BI",
    href: "https://github.com/Punam918/BankLoanAnalysis",
    en: {
      summary: "A repeatable loan data preparation pipeline with Power BI reporting.",
      points: [
        "Built an Airflow DAG that extracts a source CSV, removes incomplete rows, and standardizes column names with pandas.",
        "Loaded the cleaned dataset into Azure Data Lake Storage Gen2.",
        "Created Power BI reports to explore loan performance and lending trends.",
      ],
    },
    de: {
      title: "Bankkredit-Analyse",
      summary: "Eine wiederholbare Pipeline zur Aufbereitung von Kreditdaten mit Power-BI-Berichten.",
      points: [
        "Einen Airflow-DAG zur Extraktion aus CSV, zum Entfernen unvollständiger Zeilen und zur Vereinheitlichung der Spaltennamen mit pandas entwickelt.",
        "Den bereinigten Datensatz in Azure Data Lake Storage Gen2 geladen.",
        "Power-BI-Berichte für die Analyse von Kreditperformance und Kredittrends erstellt.",
      ],
    },
  },
  {
    title: "LLM120",
    stack: "PyTorch · Transformers · BPE tokenizer · SFT · DPO · RLOO",
    href: "/blog/?post=llm120",
    en: {
      summary: "A single-GPU language-model training system that builds a tokenizer and a decoder-only Transformer from random weights, then aligns it into a small assistant.",
      points: [
        "Trained a 32K byte-level BPE tokenizer and built a 125,077,824-parameter decoder-only Transformer with grouped-query attention, sized to fit an 8 GB laptop GPU.",
        "Planned pretraining on a 10B-token SmolLM2 sample with BF16 compute, gradient accumulation, activation checkpointing, and resumable checkpoints.",
        "Added SFT, DPO with a separate reward model, and KL-constrained RLOO stages, plus a local chat command.",
      ],
    },
    de: {
      summary: "Ein Trainingssystem für Sprachmodelle auf einer einzelnen GPU, das Tokenizer und Decoder-Transformer aus zufälligen Gewichten aufbaut und zu einem kleinen Assistenten ausrichtet.",
      points: [
        "Einen 32K-Byte-Level-BPE-Tokenizer trainiert und einen Decoder-Transformer mit 125.077.824 Parametern und Grouped-Query-Attention aufgebaut, dimensioniert für eine 8-GB-Laptop-GPU.",
        "Das Pretraining auf einem 10B-Token-Sample von SmolLM2 mit BF16-Berechnung, Gradientenakkumulation, Activation Checkpointing und fortsetzbaren Checkpoints geplant.",
        "SFT, DPO mit separatem Reward-Modell und KL-beschränktes RLOO ergänzt sowie einen lokalen Chat-Befehl.",
      ],
    },
  },
];

function projectsIntroPage() {
  const t = editions[language];
  const { intro, interests } = t.projects;
  const items = interests.map(([title, detail]) =>
    `<div><strong>${e(title)}</strong><span>${e(detail)}</span></div>`,
  ).join("");
  return `<article class="projects-intro"><h1>${e(t.chapters[3])}</h1><p class="projects-intro-lead">${e(intro)}</p><div class="project-interests">${items}</div></article>`;
}

// Optional media for any project: add `image` and/or `video` to its projectPages entry.
// Fields: src, width, height, en/de (alt text); video may add caption: { en, de }.
// When both exist the video is shown and the image becomes its poster frame.
function projectMedia(project) {
  const { image, video } = project;
  if (!image && !video) return "";
  let media;
  let caption = "";
  if (video) {
    const poster = image ? ` poster="${e(image.src)}"` : "";
    media = `<video controls playsinline preload="none"${poster} width="${video.width}" height="${video.height}" aria-label="${e(video[language])}"><source src="${e(video.src)}" type="video/mp4"></video>`;
    if (video.caption) caption = `<figcaption>${e(video.caption[language])}</figcaption>`;
  } else {
    media = `<img src="${e(image.src)}" width="${image.width}" height="${image.height}" alt="${e(image[language])}" loading="lazy" decoding="async">`;
    if (image.caption) caption = `<figcaption>${e(image.caption[language])}</figcaption>`;
  }
  return `<figure class="project-shot">${media}${caption}</figure>`;
}

function projectPage(project) {
  const { title = project.title, summary, points } = project[language];
  const ui = editions[language].ui;
  const link = project.href.startsWith("/")
    ? `<a class="text-link project-link" href="${e(project.href)}">${e(ui.readArticle)}${icon("arrow-up-right")}</a>`
    : external(project.href, ui.repo, "text-link project-link");
  return `<article class="project-sheet"><h1>${e(title)}</h1><p class="project-summary">${e(summary)}</p><ul>${points.map((point) => `<li>${e(point)}</li>`).join("")}</ul>${projectMedia(project)}<p class="project-stack">${e(project.stack)}</p>${link}</article>`;
}

function cvPathForLanguage() {
  return language === "de"
    ? "/assets/Punam_Adhikari_2026_Resume_Deutsch.pdf"
    : "/assets/Punam_Adhikari_CV_2026.pdf";
}

function content(index = current) {
  const t = editions[language];
  let left = "",
    right = "";
  if (index === 0) {
    const a = t.about;
    left = `<div class="running-head"><span>${e(t.chapters[0])}</span><span>01 / 06</span></div><h1 class="profile-name">Punam<br><em>Adhikari</em></h1><p class="profile-role">${e(a.role)}</p><picture><source srcset="/assets/Punam-Picture.webp" type="image/webp"><img class="portrait" src="/assets/Punam-Picture.png" alt="${e(t.ui.portrait)}" width="900" height="900" fetchpriority="high"></picture><div class="portrait-caption portrait-location"><span>${e(t.ui.location)}</span></div>`;
    right = `<h2>${e(a.title)}</h2><p class="lead">${e(a.lead)}</p>${a.body.map((p) => `<p class="body-copy">${e(p)}</p>`).join("")}<div class="about-focus">${a.strengths.map((item) => `<div class="focus-item"><strong>${e(item[0])}</strong><span>${e(item[1])}</span></div>`).join("")}</div><div class="inline-links">${external(linkedin, "LinkedIn")}<a href="${cvPathForLanguage()}" target="_blank" rel="noopener">${e(t.ui.download)}${icon("download")}</a></div>`;
  } else if (index === 1) {
    const a = t.experience;
    const label = language === "de" ? "Berufserfahrung" : "Professional experience";
    left = `<div class="running-head"><span>${label}</span></div><div class="nsdevil-intro"><h1 class="career-role-title">${e(a.role)}</h1><span>${e(a.period)}</span></div>`;
    right = `<div class="experience-position"><strong>NSDevil</strong><span>${e(a.location)} · ${e(a.period)}</span><h3>${e(a.role)}</h3></div><ul class="experience-points">${a.highlights.map((item) => `<li><strong>${e(item[0])}</strong><p>${e(item[1])}</p></li>`).join("")}</ul>`;
  } else if (index === 2 || index === 3) {
    let a = index === 2
      ? {
          name: "Abacus Insights",
          description: "US healthcare data engineering through Techkraft Inc.",
          organization: "Abacus Insights",
          mode: "On-site",
          role: "Software Engineer I",
          period: "Jun 2025 – Oct 2025",
          summary: "Software Engineer I delivering healthcare data engineering and document-intelligence workflows across extraction, transformation, quality, and production operations.",
          highlights: [
            ["Healthcare document intelligence", "Applied NLP and document-processing techniques to automate PDF data extraction for US healthcare workflows and improve information retrieval accuracy and efficiency."],
            ["Cloud ETL architecture", "Designed, developed, and maintained ETL/data pipelines using Databricks, Snowflake, Python, PySpark, and SQL."],
            ["Data transformation", "Implemented scalable data preparation and transformation logic to convert unstructured and semi-structured healthcare inputs into analysis-ready assets."],
            ["Data quality and performance", "Optimized data assets for quality, performance, and reliability across cloud-based healthcare data environments."],
            ["Production operations", "Monitored and troubleshot scheduled pipelines to support reliable, uninterrupted data distribution and faster issue resolution."],
            ["Agile engineering collaboration", "Partnered with cross-functional stakeholders to translate client requirements into maintainable data solutions within Agile delivery teams."],
          ],
        }
      : {
          name: "Danson Solutions",
          mode: "Hybrid",
          role: "AI/ML Research Intern",
          period: "Nov 2024 – Apr 2025",
          highlights: [
            ["Automated code migration", "Built a PHP-to-Java translation pipeline using Meta Llama and GPT-3.5 Turbo to automate cross-language code migration."],
            ["Code generation evaluation", "Fine-tuned language models for code generation, designed structured prompts, and evaluated outputs against task requirements."],
            ["AI-assisted refactoring", "Explored embeddings and syntax analysis for LLM-assisted refactoring and documented findings for a distributed team."],
          ],
        };
    if (language === "de") a = experienceProfilesDe[index - 2];
    const experienceLabel = language === "de" ? "Berufserfahrung" : "Professional experience";
    left = `<div class="running-head"><span>${experienceLabel}</span></div><div class="nsdevil-intro"><h1 class="career-role-title">${e(a.role)}</h1><span>${e(a.period)}</span></div>`;
    right = `<div class="experience-position"><strong>${e(a.name)}</strong><span>${e(a.mode)} · ${e(a.period)}</span><h3>${e(a.role)}</h3></div><ul class="experience-points">${a.highlights.map((item) => `<li><strong>${e(item[0])}</strong><p>${e(item[1])}</p></li>`).join("")}</ul>`;
  } else if (index === 4) {
    const a = t.education;
    const educationLabel = language === "de" ? "Ausbildung" : "Education";
    const credentialHeading = language === "de" ? "Stipendien & Zertifikate" : "Fellowships & credentials";
    const credentialCopy = language === "de"
      ? "Stipendien und berufliche Zertifikate in künstlicher Intelligenz, Computer Vision, Data Engineering und SQL."
      : "Fellowships and professional certifications across artificial intelligence, computer vision, data engineering, and SQL.";
    const educationPeriod = language === "de" ? "Okt. 2026 – heute" : "Oct. 2026 – Present";
    left = `<div class="running-head"><span>${educationLabel}</span></div><div class="education-intro"><h1>${e(a.degree)}</h1><strong>${e(a.school)}</strong><span>${e(a.location)}</span><time>${educationPeriod}</time></div>`;
    right = `<div class="credentials-panel"><h2>${credentialHeading}</h2><p class="credential-intro">${credentialCopy}</p><div class="credential-list">${credentials.map((c, i) => `<a class="credential" href="${/^(https?:)?\//.test(c[1]) ? e(c[1]) : `https://drive.google.com/file/d/${c[1]}/view`}" target="_blank" rel="noopener"><span><strong>${e(c[0])}</strong><small>${e(a.credentialNotes[i])}</small></span>${icon("arrow-up-right")}</a>`).join("")}</div></div>`;
  } else if (index >= 5 && index <= 9) {
    const leftPosition = (index - 5) * 2;
    left = leftPosition === 0
      ? projectsIntroPage()
      : projectPage(projectPages[leftPosition - 1]);
    right = projectPage(projectPages[leftPosition]);
  } else if (index === 10) {
    const a = t.skills;
    const expertiseLabel = language === "de" ? "Fachkenntnisse" : "Expertise";
    const expertiseTitle = language === "de" ? "Technische<br>Expertise" : "Technical<br>Expertise";
    const focusLabel = language === "de" ? "Schwerpunkte" : "Primary focus";
    const toolsHeading = language === "de" ? "Werkzeuge & Technologien" : "Tools & technologies";
    const toolsCopy = language === "de"
      ? "Ein praxisorientierter Werkzeugkasten für Entwicklung, Evaluation, Deployment und Betrieb datengetriebener Anwendungen."
      : "A practical toolkit for developing, evaluating, deploying, and operating data-driven applications.";
    left = `<div class="running-head"><span>${expertiseLabel}</span></div><div class="section-profile expertise-profile"><h1>${expertiseTitle}</h1><p>${e(a.intro)}</p><div class="section-profile-meta"><strong>${focusLabel}</strong><span>${e(a.note)}</span></div></div>`;
    right = `<div class="expertise-panel"><h2>${toolsHeading}</h2><p class="section-deck">${toolsCopy}</p><div class="expertise-list">${a.groups.map((group, i) => `<section class="expertise-item"><h3>${e(group)}</h3><p>${e(skillSets[i])}</p></section>`).join("")}</div></div>`;
  } else {
    const a = t.contact;
    const contactLabel = language === "de" ? "Kontakt" : "Contact";
    const contactTitle = language === "de" ? "Lassen Sie uns<br>ins Gespräch kommen." : "Let’s connect.";
    const basedLabel = language === "de" ? "Standort" : "Based in";
    const basedCopy = language === "de" ? "Witten, Deutschland · Offen für Remote- und internationale Arbeit" : "Witten, Germany · Open to remote and international work";
    const contactHeading = language === "de" ? "Kontakt aufnehmen" : "Get in touch";
    const contactDeck = language === "de"
      ? "Für Positionen, Projektkooperationen oder technische Gespräche ist E-Mail der beste Ausgangspunkt."
      : "For roles, project collaborations, or technical conversations, email is the best place to start.";
    const profileLabel = language === "de" ? "Berufliches Profil" : "Professional profile";
    const cvMeta = language === "de" ? "Berufserfahrung & Ausbildung" : "Experience & education";
    const cvText = language === "de" ? "Lebenslauf herunterladen (Deutsch)" : "Download CV (English)";
    const codeLabel = language === "de" ? "Code & Projekte" : "Code & projects";
    const copyText = language === "de" ? "E-Mail-Adresse kopieren" : "Copy email address";
    left = `<div class="running-head"><span>${contactLabel}</span></div><div class="section-profile contact-profile"><h1>${contactTitle}</h1><p>${e(a.intro)}</p><div class="section-profile-meta"><strong>${basedLabel}</strong><span>${basedCopy}</span></div></div>`;
    right = `<div class="contact-panel"><h2>${contactHeading}</h2><p class="section-deck">${contactDeck}</p><div class="contact-list"><a href="mailto:${email}"><span><small>Email</small><strong>${email}</strong></span>${icon("arrow-up-right")}</a><a href="${linkedin}" target="_blank" rel="noopener"><span><small>${profileLabel}</small><strong>LinkedIn / Punam Adhikari</strong></span>${icon("arrow-up-right")}</a><a href="${cvPathForLanguage()}" target="_blank" rel="noopener"><span><small>${cvMeta}</small><strong>${cvText}</strong></span>${icon("download")}</a><a href="${github}" target="_blank" rel="noopener"><span><small>${codeLabel}</small><strong>GitHub / Punam918</strong></span>${icon("arrow-up-right")}</a></div><button class="copy-button" id="copy-email" type="button">${icon("copy")}<span>${copyText}</span></button></div>`;
  }
  return `<section class="page page-left">${left}${pageFooter(index === 0 ? t.about.role : t.chapters[chapterIndex()], index * 2 + 1)}</section><section class="page page-right">${right}${pageFooter("Punam Adhikari", index * 2 + 2)}</section>`;
}

const themeLabels = {
  en: ['Night mode', 'Switch to night mode', 'Switch to light mode'],
  de: ['Nachtmodus', 'Zum Nachtmodus wechseln', 'Zum hellen Modus wechseln'],
};

function syncThemeControl() {
  const dark = document.documentElement.dataset.theme === 'dark';
  const button = document.querySelector('#theme-toggle');
  button.setAttribute('aria-pressed', String(dark));
  button.setAttribute('aria-label', themeLabels[language][0]);
  button.title = themeLabels[language][dark ? 2 : 1];
  button.innerHTML = icon(dark ? 'sun' : 'moon');
  document.querySelector('meta[name="theme-color"]').content = dark ? '#1c131f' : '#e7ece9';
}

document.querySelector('#theme-toggle').addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem('punam-theme', theme);
  } catch (_) {}
  syncThemeControl();
});

function render() {
  const t = editions[language];
  document.documentElement.lang = language;
  document.title = `Punam Adhikari | ${t.pageTitles[current]}`;
  document.querySelector('meta[name="description"]').content =
    `${t.about.lead} ${t.about.body[0]}`;
  document.querySelectorAll("[data-ui]").forEach((node) => {
    node.textContent = t.ui[node.dataset.ui];
  });
  document
    .querySelectorAll("[data-lang]")
    .forEach((button) =>
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.lang === language),
      ),
    );
  document
    .querySelector(".languages")
    .setAttribute("aria-label", t.ui.language);
  document.querySelector(".cv-link").setAttribute("aria-label", t.ui.download);
  const nav = document.querySelector("#chapters");
  nav.setAttribute("aria-label", t.ui.chapters);
  nav.innerHTML = t.chapters
    .map(
      (label, i) =>
        `<button class="chapter" type="button" data-page="${chapterStarts[i]}" ${i === chapterIndex() ? 'aria-current="page"' : ""}><span>${String(i + 1).padStart(2, "0")}</span>${e(label)}</button>`,
    )
    .join("");
  spread.innerHTML = content();
  const cvLink = document.querySelector(".cv-link");
  cvLink.href = cvPathForLanguage();
  cvLink.hreflang = language;
  select.innerHTML = t.pageTitles
    .map(
      (title, i) =>
        `<option value="${i}" ${i === current ? "selected" : ""}>${String(i + 1).padStart(2, "0")} / ${routes.length} · ${e(title)}</option>`,
    )
    .join("");
  document.querySelector("#previous").disabled = current === 0;
  document.querySelector("#next").disabled = current === routes.length - 1;
  document.querySelector("#progress").style.width =
    `${((current + 1) / routes.length) * 100}%`;
  document.querySelector("#announcement").textContent =
    `${t.ui.page} ${current + 1} ${t.ui.of} ${routes.length}: ${t.pageTitles[current]}`;
  book.setAttribute("aria-label", t.pageTitles[current]);
  document.querySelector("#year").textContent = new Date().getFullYear();
  syncThemeControl();
  requestAnimationFrame(() => {
    const activeChapter = document.querySelector(".chapter[aria-current]");
    if (activeChapter) {
      const chapterNav = activeChapter.parentElement;
      chapterNav.scrollLeft = Math.max(
        0,
        activeChapter.offsetLeft -
          chapterNav.offsetLeft -
          (chapterNav.clientWidth - activeChapter.offsetWidth) / 2,
      );
    }
    syncChapterCue();
  });
}

function syncChapterCue() {
  const nav = document.querySelector("#chapters");
  const shell = document.querySelector(".chapters-shell");
  shell.classList.toggle("can-scroll", nav.scrollWidth > nav.clientWidth + 4);
  shell.classList.toggle("has-scrolled", nav.scrollLeft > 8);
}

function navigate(
  index,
  { animate = true, updateURL = true, focus = false } = {},
) {
  if (
    !Number.isInteger(index) ||
    index < 0 ||
    index >= routes.length ||
    index === current
  )
    return;
  if (leafAnimation) leafAnimation.cancel();
  document.querySelector(".turn-leaf")?.remove();
  const forward = index > current;
  const mobile = matchMedia("(max-width:700px)").matches;
  const source = mobile
    ? spread
    : spread.querySelector(forward ? ".page-right" : ".page-left");
  const leaf = source.cloneNode(true);
  const shouldAnimate =
    animate && !matchMedia("(prefers-reduced-motion:reduce)").matches;
  const needsScroll = book.getBoundingClientRect().top < -80;
  current = index;
  render();
  if (updateURL) history.pushState(null, "", `#${routes[current]}`);
  if (shouldAnimate) {
    // Animate an inert copy so the new page is immediately available to assistive technology.
    leaf.classList.add("turn-leaf");
    leaf.removeAttribute("id");
    leaf.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
    leaf.setAttribute("aria-hidden", "true");
    leaf.inert = true;
    leaf.style[forward ? "right" : "left"] = "0";
    leaf.style.transformOrigin = forward ? "left center" : "right center";
    book.appendChild(leaf);
    leafAnimation = leaf.animate(
      [
        { transform: "rotateY(0deg)", opacity: 1 },
        {
          transform: `rotateY(${forward ? -75 : 75}deg)`,
          opacity: 0.7,
          offset: 0.75,
        },
        { transform: `rotateY(${forward ? -105 : 105}deg)`, opacity: 0 },
      ],
      {
        duration: 420,
        easing: "cubic-bezier(.2,.75,.25,1)",
        fill: "forwards",
      },
    );
    leafAnimation.finished.then(() => leaf.remove()).catch(() => leaf.remove());
  }
  if (focus) book.focus({ preventScroll: true });
  if (needsScroll) book.scrollIntoView({ block: "start", behavior: "instant" });
  const active = document.querySelector(".chapter[aria-current]");
  if (active) {
    const nav = active.parentElement;
    nav.scrollLeft = Math.max(
      0,
      active.offsetLeft -
        nav.offsetLeft -
        (nav.clientWidth - active.offsetWidth) / 2,
    );
  }
}

document
  .querySelector("#previous")
  .addEventListener("click", () => navigate(current - 1, { focus: true }));
document
  .querySelector("#next")
  .addEventListener("click", () => navigate(current + 1, { focus: true }));
select.addEventListener("change", () =>
  navigate(Number(select.value), { focus: true }),
);
document.querySelector("#chapters").addEventListener("click", (event) => {
  const button = event.target.closest("[data-page]");
  if (button) navigate(Number(button.dataset.page), { focus: true });
});
document.querySelector("#chapters").addEventListener("scroll", syncChapterCue, { passive: true });
window.addEventListener("resize", syncChapterCue, { passive: true });
document.querySelector(".brand").addEventListener("click", (event) => {
  event.preventDefault();
  navigate(0, { focus: true });
});
document.querySelectorAll("[data-lang]").forEach((button) =>
  button.addEventListener("click", () => {
    language = button.dataset.lang;
    if (leafAnimation) leafAnimation.cancel();
    document.querySelector(".turn-leaf")?.remove();
    try {
      localStorage.setItem("punam-language", language);
    } catch (_) {}
    render();
  }),
);
window.addEventListener("popstate", () =>
  navigate(Math.max(0, routes.indexOf(location.hash.slice(1))), {
    updateURL: false,
  }),
);
window.addEventListener("hashchange", () => {
  const index = routes.indexOf(location.hash.slice(1));
  if (index !== -1) navigate(index, { updateURL: false });
});
document.addEventListener("keydown", (event) => {
  if (
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.target.closest(
      'input,textarea,select,button,a,[contenteditable="true"]',
    )
  )
    return;
  const destination = {
    ArrowRight: current + 1,
    ArrowLeft: current - 1,
    Home: 0,
    End: routes.length - 1,
  }[event.key];
  if (destination !== undefined) {
    event.preventDefault();
    navigate(destination, { focus: true });
  }
});
function wheelDeltaInPixels(event, value) {
  if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) return value * 40;
  if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE)
    return value * window.innerHeight;
  return value;
}

function scheduleWheelReset() {
  clearTimeout(wheelResetTimer);
  wheelResetTimer = window.setTimeout(() => {
    wheelAxis = undefined;
    wheelDirection = 0;
    wheelDistanceX = 0;
    wheelDistanceY = 0;
    wheelLocked = false;
  }, WHEEL_IDLE_DELAY);
}

function currentPageNeedsVerticalScroll(direction) {
  const controls = document.querySelector(".reader-controls");
  const bookRect = book.getBoundingClientRect();
  const controlsTop = controls
    ? controls.getBoundingClientRect().top
    : window.innerHeight;
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight,
  );
  const edgeTolerance = 8;

  if (direction > 0) {
    return (
      bookRect.bottom > controlsTop - edgeTolerance &&
      scrollTop < maxScroll - edgeTolerance
    );
  }

  return bookRect.top < edgeTolerance && scrollTop > edgeTolerance;
}

book.addEventListener(
  "wheel",
  (event) => {
    if (
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      event.target.closest('input,textarea,select,[contenteditable="true"]')
    )
      return;

    let deltaX = wheelDeltaInPixels(event, event.deltaX);
    let deltaY = wheelDeltaInPixels(event, event.deltaY);

    // Some operating systems expose a horizontal trackpad gesture as
    // Shift + vertical wheel movement rather than deltaX.
    if (event.shiftKey && Math.abs(deltaX) < 1 && Math.abs(deltaY) >= 1) {
      deltaX = deltaY;
      deltaY = 0;
    }
    if (Math.abs(deltaX) < 1 && Math.abs(deltaY) < 1) return;

    const candidateDelta =
      Math.abs(deltaX) >= Math.abs(deltaY) ? deltaX : deltaY;
    const candidateDirection = candidateDelta > 0 ? 1 : -1;
    const candidateDestination = current + candidateDirection;
    const likelyHorizontal = Math.abs(deltaX) >= Math.abs(deltaY) * 0.9;

    // On short viewports, let a vertical gesture reveal the rest of the
    // current spread before it becomes a page-turn gesture. Locking until the
    // gesture settles prevents its momentum tail from turning the page as the
    // document reaches the boundary. Horizontal swipes always turn pages.
    if (
      !likelyHorizontal &&
      currentPageNeedsVerticalScroll(candidateDirection)
    ) {
      wheelLocked = true;
      wheelAxis = undefined;
      wheelDirection = 0;
      wheelDistanceX = 0;
      wheelDistanceY = 0;
      scheduleWheelReset();
      return;
    }

    // Suppress browser back/forward overscroll for horizontal gestures. At a
    // vertical boundary, native document scrolling remains available.
    if (
      likelyHorizontal ||
      (candidateDestination >= 0 && candidateDestination < routes.length)
    )
      event.preventDefault();
    else return;

    scheduleWheelReset();
    if (wheelLocked) return;

    wheelDistanceX += deltaX;
    wheelDistanceY += deltaY;
    if (!wheelAxis) {
      const horizontalDistance = Math.abs(wheelDistanceX);
      const verticalDistance = Math.abs(wheelDistanceY);
      if (
        Math.max(horizontalDistance, verticalDistance) < WHEEL_AXIS_THRESHOLD
      )
        return;
      wheelAxis =
        horizontalDistance >= verticalDistance * 0.9 ? "x" : "y";
    }

    let distance = wheelAxis === "x" ? wheelDistanceX : wheelDistanceY;
    const direction = distance > 0 ? 1 : -1;
    if (wheelDirection && direction !== wheelDirection) {
      wheelDistanceX = deltaX;
      wheelDistanceY = deltaY;
      distance = wheelAxis === "x" ? wheelDistanceX : wheelDistanceY;
    }
    wheelDirection = direction;

    const threshold =
      wheelAxis === "x"
        ? WHEEL_HORIZONTAL_THRESHOLD
        : WHEEL_VERTICAL_THRESHOLD;
    if (Math.abs(distance) < threshold) return;

    const destination = current + direction;
    if (destination < 0 || destination >= routes.length) return;

    wheelLocked = true;
    wheelDistanceX = 0;
    wheelDistanceY = 0;
    navigate(destination);
  },
  { passive: false },
);

book.addEventListener(
  "touchstart",
  (event) => {
    if (event.touches.length !== 1 || event.target.closest("a,button,select")) {
      touchStart = null;
      return;
    }
    const touch = event.touches[0];
    touchStart = { x: touch.clientX, y: touch.clientY, time: Date.now() };
  },
  { passive: true },
);
book.addEventListener(
  "touchmove",
  (event) => {
    if (!touchStart || event.touches.length !== 1) return;
    const touch = event.touches[0];
    const dx = touch.clientX - touchStart.x;
    const dy = touch.clientY - touchStart.y;
    if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.35)
      event.preventDefault();
  },
  { passive: false },
);
book.addEventListener(
  "touchend",
  (event) => {
    if (!touchStart || event.changedTouches.length !== 1) {
      touchStart = null;
      return;
    }
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStart.x;
    const dy = touch.clientY - touchStart.y;
    if (
      Math.abs(dx) >= TOUCH_SWIPE_DISTANCE &&
      Math.abs(dx) > Math.abs(dy) * 1.35 &&
      Date.now() - touchStart.time <= TOUCH_SWIPE_DURATION
    )
      navigate(current + (dx < 0 ? 1 : -1));
    touchStart = null;
  },
  { passive: true },
);
book.addEventListener(
  "touchcancel",
  () => {
    touchStart = null;
  },
  { passive: true },
);
spread.addEventListener("click", async (event) => {
  const button = event.target.closest("#copy-email");
  if (!button) return;
  try {
    await navigator.clipboard.writeText(email);
    button.querySelector("span").textContent = editions[language].ui.copied;
    document.querySelector("#announcement").textContent =
      editions[language].ui.copied;
  } catch (_) {
    document.querySelector("#announcement").textContent =
      editions[language].ui.copyFailed;
    button.querySelector("span").textContent = editions[language].ui.copyFailed;
  }
});
render();
}
