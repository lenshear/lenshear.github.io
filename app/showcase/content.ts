export type Locale = "zh" | "en";

export const CONTACT_EMAIL = "zhchuan7@gmail.com";

export type WorkItem = {
  slug: string;
  index: string;
  name: string;
  subtitle: string;
  badge: string;
  year: string;
  problem: string;
  built: string;
  tested: string;
  result: string;
  tags: string[];
  links: Array<{ label: string; href: string; primary?: boolean }>;
  images: Array<{ src: string; alt: string; caption: string }>;
};

export type WorkCopy = {
  index: string;
  title: string;
  body: string;
  deliveryTitle: string;
  deliveryPoints: string[];
  labels: { problem: string; built: string; tested: string; result: string };
  items: WorkItem[];
};

export type SiteCopy = {
  nav: string[];
  hero: { eyebrow: string; lead: string; body: string; primary: string; secondary: string };
  intro: { index: string; title: string; body: string; principle: string };
  capabilities: Array<{ code: string; title: string; en: string; body: string; tags: string[] }>;
  work: WorkCopy;
  lab: {
    index: string;
    title: string;
    body: string;
    inputLabel: string;
    placeholder: string;
    modes: string[];
    metrics: string[];
    nodes: string[];
  };
  method: { index: string; title: string; body: string; steps: Array<{ no: string; title: string; body: string }> };
  contact: { index: string; title: string; body: string; action: string };
  closing: { kicker: string; title: string; body: string; action: string };
  footer: { statement: string; status: string; top: string; contactLabel: string };
};

export const content: Record<Locale, SiteCopy> = {
  zh: {
    nav: ["能力", "作品", "技术现场", "方法"],
    hero: {
      eyebrow: "栎环 / 独立产品工程实践",
      lead: "看见结构，",
      body: "栎环是我的独立产品工程实践。我以高密度技术和严谨设计，把前沿智能变成真正可用、经得住运行的产品。",
      primary: "进入技术现场",
      secondary: "探索实践能力",
    },
    intro: {
      index: "01 / 关于栎环",
      title: "穿过表象，\n看见真实结构。",
      body: "复杂系统很少直接显露它们的形状。我从真实约束、工作流和反馈中识别隐藏结构，再以产品设计与系统工程把它制造出来。独立工作让我能保持高技术密度，并直接对最终产物的完成度负责。",
      principle: "先进技术不是展示。\n它必须精确、可靠，并在真实世界中持续工作。",
    },
    capabilities: [
      { code: "A.01", title: "智能产品", en: "INTELLIGENT PRODUCTS", body: "把模型能力嵌入真实工作流，从原型、评估到可观测的生产系统，让 AI 成为可靠的产品能力。", tags: ["AI 原生应用", "智能体系统", "知识工程"] },
      { code: "A.02", title: "数字体验", en: "DIGITAL EXPERIENCE", body: "用信息架构、交互设计与前端工程共同塑造体验，在每个触点保持清晰、快速与品牌一致。", tags: ["产品设计", "Web 应用", "设计系统"] },
      { code: "A.03", title: "系统工程", en: "SYSTEMS ENGINEERING", body: "为业务建立可演进的软件骨架，在架构、交付与可观测性之间取得务实平衡。", tags: ["平台架构", "云端交付", "工程效能"] },
    ],
    work: {
      index: "02 / 作品 · AI 原生交付",
      title: "把 AI 放进流程，\n交付能运行的证据。",
      body: "AI 原生交付不是只跑通一次演示，而是把 AI 放进真实业务流程，并交出可验收的系统：先写判据，再看测试证据，最后交接失败处理与 runbook。以下三个产品均为 LENSHEAR 自建演示项目（self-initiated），不是客户案例。",
      deliveryTitle: "AI 原生交付方式",
      deliveryPoints: [
        "先写判据：把流程、约束与成功标准写成可检查的验收条件。",
        "再要证据：自动化测试、真实浏览器走查与可复现的部署链路。",
        "交接运行：失败模式、告警、日志和一份团队能照着执行的 runbook。",
      ],
      labels: { problem: "问题", built: "做了什么", tested: "验收与测试", result: "结果" },
      items: [
        {
          slug: "events-timeline",
          index: "01",
          name: "事件始末 Events Timeline",
          subtitle: "Evidence-first timelines · 可回溯证据的时间线档案",
          badge: "Self-initiated · 自建项目 · 非客户案例",
          year: "2026",
          problem: "AI 研究工具通常给出一个带引用的流畅叙事，却很难看出哪些事实有独立信源支持、哪些仍有争议，以及某个日期之前已知什么。",
          built: "单进程自托管的时间线档案：把主题拆成「课题 → 带日期的事实 → 逐条引用 → 分歧」，可信度由独立引用派生，分歧并列保留，并配离线时空地图；另有实时事件层，跟踪相互竞争的说法与版本化报告。Node.js + SQLite + React Router SSR，Docker Compose 就绪，无 API key 时以确定性 mock 模式运行。",
          tested: "服务端与前端 typecheck、build 通过；Docker 镜像可构建运行；浏览器检查 0 控制台错误；针对公开的古巴比伦演示档案（3 个课题、38 条带日期事实、43 条引用、1 处未决分歧）的只读种子验收 7/7 通过。",
          result: "在线演示与源码均已公开：证据下钻、派生可信度和并列分歧的完整流程可直接体验；附 3 分 27 秒演示录屏。",
          tags: ["Node.js", "TypeScript", "React Router", "SQLite", "Docker", "Data visualization"],
          links: [
            { label: "在线演示", href: "https://events.oakyell.com", primary: true },
            { label: "源码仓库", href: "https://github.com/lenshear/events-timeline" },
            { label: "案例说明", href: "https://github.com/lenshear/events-timeline/blob/main/docs/case-study.md" },
          ],
          images: [
            {
              src: "/work/events-timeline-workbench.png",
              alt: "事件始末工作台：课题树、置信度泳道、时空地图与事实详情卡",
              caption: "工作台：课题树、置信度泳道、时空地图、事实列表与证据详情。",
            },
            {
              src: "/work/events-timeline-divergence.png",
              alt: "事件始末分歧视图：空中花园的巴比伦与尼尼微两种归属并列展示",
              caption: "分歧视图：空中花园归属巴比伦与尼尼微两种候选并列保留，各自附带信源。",
            },
          ],
        },
        {
          slug: "approval-flow",
          index: "02",
          name: "Approval Flow",
          subtitle: "Purchase request & approval web app · 采购申请与审批",
          badge: "Self-initiated · 自建项目 · 非客户案例",
          year: "2026",
          problem: "小型运营团队的采购申请散落在表格、收件箱和聊天里，没人说得清谁在什么时候、为什么批准了什么，也没有可信的月度或分类金额。",
          built: "单租户采购申请与审批应用：申请人、审批人、管理员三种角色；带明细行、自动含税合计与单个附件的申请单；审批队列中批准或驳回都必须填写书面理由；提交与决定通过邮件通知；按状态、月份和分类统计的仪表盘；以及追加写入的审计日志。请求提交后不可修改，任何人都不能审批自己的申请。",
          tested: "17 个自动化测试覆盖金额算术、权限边界、种子数据与仪表盘数字，以及登录 → 提交 → 邮件 → 批准 → 邮件 → 审计的完整端到端流程（含 Mailpit 真实 SMTP 捕获）；另有 38 项真实浏览器走查。docker compose up --build -d --wait 一条命令即可启动并自动写入演示数据。",
          result: "公开在线演示以虚构种子数据运行，源码仓库附 2 分 10 秒字幕演示录屏、6 篇 ADR 与验收记录。",
          tags: ["SvelteKit", "TypeScript", "SQLite", "Node.js", "SMTP", "Docker"],
          links: [
            { label: "在线演示", href: "https://approval.oakyell.com", primary: true },
            { label: "源码仓库", href: "https://github.com/lenshear/approval-flow" },
            { label: "案例说明", href: "https://github.com/lenshear/approval-flow/blob/main/docs/case-study.md" },
          ],
          images: [
            {
              src: "/work/approval-flow-request-approved.png",
              alt: "Approval Flow 已批准申请详情：明细行、含税合计、附件与状态时间线",
              caption: "已批准申请：明细行、含税合计（2,309.09 / 230.91 / 2,540.00）、附件、审批意见与状态时间线。",
            },
            {
              src: "/work/approval-flow-dashboard.png",
              alt: "Approval Flow 仪表盘：状态计数、2026 年 12 月总额与分类柱状图",
              caption: "种子数据上的仪表盘：3 待审批 / 1 已批准 / 1 已驳回，2026-12 合计 12,340.50。",
            },
          ],
        },
        {
          slug: "learn-pack",
          index: "03",
          name: "Learn Pack",
          subtitle: "On-demand study packs · 按需学习包",
          badge: "Self-initiated · 自建项目 · 非客户案例",
          year: "2026",
          problem: "把一个主题变成真正能学的东西，需要串起结构化的讲义、可打印的文档、带答案键的测验、判分和错题解释，通常散落在多个工具或一次付费 AI 调用里。",
          built: "单仓库 Web 应用：输入主题或选择示例，生成结构化的 A4 讲义 PDF（学习目标、章节、示例、关键术语、页码）、恰好 10 道题的测验（答案键保留在服务端），提交后即时判分并逐题给出正确答案与解析。默认使用离线确定性主题库（3 个主题，无需 API key、零成本）；可选的 OpenAI 兼容提供方必须通过同一套校验。Python 标准库 + 原生 JavaScript。",
          tested: "58 项自动化测试覆盖 PDF 结构与内容、独立 PDF 阅读器校验、题目数量、判分算术、接口端到端流程、非法输入与样例产物一致性；GitHub Actions 在 Python 3.11–3.13 与 Docker 作业上全部通过。",
          result: "在线演示可完成「主题 → PDF 下载 → 10 题测验 → 逐题判分」全流程，离线一条命令可复现，零 API 成本；附 3 分 18 秒字幕录屏与 3 个主题的样例产物。",
          tags: ["Python", "SQLite", "PDF generation", "Quiz & grading", "Offline-first", "Docker"],
          links: [
            { label: "在线演示", href: "https://learn.oakyell.com", primary: true },
            { label: "源码仓库", href: "https://github.com/lenshear/learn-pack" },
            { label: "案例说明", href: "https://github.com/lenshear/learn-pack/blob/main/demo/case-study.md" },
          ],
          images: [
            {
              src: "/work/learn-pack-pack-and-pdf.png",
              alt: "Learn Pack 学习包页面：讲义预览、下载 PDF 按钮与 10 题测验入口",
              caption: "生成的学习包：讲义预览、PDF 下载与 10 题测验入口。",
            },
            {
              src: "/work/learn-pack-grading-result.png",
              alt: "Learn Pack 判分结果：8/10 分数环与逐题解析",
              caption: "即时判分：总分、对错统计与逐题解析。",
            },
          ],
        },
      ],
    },
    lab: {
      index: "03 / 技术现场",
      title: "理解，发生在\n输入与输出之间。",
      body: "这个实时实验在你的浏览器中运行。输入一句话，观察字符信号如何被拆解、聚类，并重组为可阅读的结构。没有远端 API，没有数据上传。",
      inputLabel: "输入一段想法",
      placeholder: "例如：让复杂的协作变得清晰",
      modes: ["语义", "结构", "信号"],
      metrics: ["信息密度", "结构强度", "信号活性"],
      nodes: ["输入", "解析", "模式", "表达"],
    },
    method: {
      index: "04 / 工作方法",
      title: "从一个信号，\n到一套系统。",
      body: "我用短反馈回路降低不确定性，让方向、体验与工程质量同步收敛。",
      steps: [
        { no: "01", title: "对齐问题", body: "先建立共同语言，明确约束、对象与成功标准。" },
        { no: "02", title: "验证路径", body: "用可运行原型验证关键假设，而不是用文档掩盖未知。" },
        { no: "03", title: "构建系统", body: "从真实链路纵向切入，让架构围绕已验证的需求形成。" },
        { no: "04", title: "持续演进", body: "以数据和反馈驱动迭代，让产品保持可维护与可适应。" },
      ],
    },
    contact: {
      index: "05 / 联系",
      title: "有具体的产品或系统问题，\n可以直接写信。",
      body: "无论是 AI 原生交付、产品工程还是系统设计，都欢迎写信说明背景、约束与预期结果。我会直接回复。",
      action: "发送邮件",
    },
    closing: {
      kicker: "BUILD WHAT MATTERS",
      title: "真正的结构，藏在表象之下。",
      body: "我以技术看见它，以工程实现它，并把每一个细节做到可交付。",
      action: "回到技术现场",
    },
    footer: { statement: "看见结构，制造未来。", status: "SYSTEM ONLINE", top: "返回顶部", contactLabel: "联系" },
  },
  en: {
    nav: ["Capabilities", "Work", "Live Lab", "Method"],
    hero: {
      eyebrow: "LENSHEAR / INDEPENDENT PRODUCT ENGINEERING",
      lead: "See what ",
      body: "LENSHEAR is my independent product engineering practice. I turn advanced intelligence into precise, dependable products built for real operation.",
      primary: "Enter the live lab",
      secondary: "Explore our capabilities",
    },
    intro: {
      index: "01 / ABOUT LENSHEAR",
      title: "See the structure\nothers miss.",
      body: "Gravitational shear makes invisible mass legible through the way it bends light. I apply the same discipline to product engineering: read the distortions, locate the real structure, then build with precision. Working independently keeps technical depth, judgment, and product quality concentrated.",
      principle: "Advanced technology is not a demonstration.\nIt must be exact, dependable, and useful in motion.",
    },
    capabilities: [
      { code: "A.01", title: "Intelligent Products", en: "INTELLIGENT PRODUCTS", body: "I integrate model capabilities into real workflows, moving from prototypes and evaluation to observable production systems.", tags: ["AI-native Apps", "Agent Systems", "Knowledge Engineering"] },
      { code: "A.02", title: "Digital Experience", en: "DIGITAL EXPERIENCE", body: "Information architecture, interaction design, and frontend engineering work as one to create clear, fast, and coherent experiences.", tags: ["Product Design", "Web Applications", "Design Systems"] },
      { code: "A.03", title: "Systems Engineering", en: "SYSTEMS ENGINEERING", body: "I build evolvable software foundations, balancing architecture, delivery, and observability with practical judgment.", tags: ["Platform Architecture", "Cloud Delivery", "Developer Experience"] },
    ],
    work: {
      index: "02 / WORK · AI-NATIVE DELIVERY",
      title: "AI in the workflow.\nEvidence in hand.",
      body: "AI-native delivery does not stop at a demo that worked once. I put AI inside real business workflows and hand over systems that can be accepted: criteria first, then test evidence, then failure handling and a runbook. All three products below are self-initiated portfolio builds by LENSHEAR, not client engagements.",
      deliveryTitle: "How I deliver",
      deliveryPoints: [
        "Criteria first: turn the process, constraints, and definition of success into checkable acceptance criteria.",
        "Evidence next: automated tests, real browser walkthroughs, and a reproducible deployment path.",
        "Hand over to run: failure modes, alerts, logs, and a one-page runbook your team can follow.",
      ],
      labels: { problem: "Problem", built: "What I built", tested: "How it is tested", result: "Result" },
      items: [
        {
          slug: "events-timeline",
          index: "01",
          name: "Events Timeline",
          subtitle: "Evidence-first timelines",
          badge: "Self-initiated · Not client work",
          year: "2026",
          problem: "AI research tools usually return a confident narrative with citations attached, making it hard to see which facts have independent support, which claims are disputed, and what was known on a given date.",
          built: "A self-hosted, single-process timeline archive: subjects → dated facts → citations → divergences, with confidence derived from independent citations, disagreements kept side by side, and an offline spacetime map. A second layer tracks live events with competing narratives and versioned reports. Node.js + SQLite + React Router SSR, Docker Compose ready, with a deterministic mock mode that runs without an API key.",
          tested: "Server and UI typecheck and build pass; the Docker image builds and serves the app; browser checks show 0 console errors; the read-only seed acceptance script passes 7/7 checks against the public Ancient Babylon demo archive (3 subjects, 38 dated facts, 43 citations, 1 open divergence).",
          result: "Live demo and source are public: evidence drill-down, derived confidence, and side-by-side disagreement run end to end, with a 3:27 demo recording in the repository.",
          tags: ["Node.js", "TypeScript", "React Router", "SQLite", "Docker", "Data visualization"],
          links: [
            { label: "Live demo", href: "https://events.oakyell.com", primary: true },
            { label: "Repository", href: "https://github.com/lenshear/events-timeline" },
            { label: "Case study", href: "https://github.com/lenshear/events-timeline/blob/main/docs/case-study.md" },
          ],
          images: [
            {
              src: "/work/events-timeline-workbench.png",
              alt: "Events Timeline workbench: subject tree, confidence lane, spacetime map and fact detail",
              caption: "Workbench: subject tree, confidence lane, spacetime map, fact list and evidence detail.",
            },
            {
              src: "/work/events-timeline-divergence.png",
              alt: "Events Timeline divergence view showing the Hanging Gardens attributed to Babylon and Nineveh side by side",
              caption: "Divergence view: Hanging Gardens attributed to Babylon vs Nineveh, both candidates kept side by side with sources.",
            },
          ],
        },
        {
          slug: "approval-flow",
          index: "02",
          name: "Approval Flow",
          subtitle: "Purchase request & approval web app",
          badge: "Self-initiated · Not client work",
          year: "2026",
          problem: "Small operations teams track purchase requests in spreadsheets, inboxes, and chat. Nobody can tell who approved what, when, or why, and there is no trustworthy monthly or category total.",
          built: "A single-tenant purchase request and approval app: Requester, Approver, and Admin roles; line-item requests with automatic tax-inclusive totals and one attachment; an approval queue that requires a written comment on every decision; email notifications for submissions and decisions; a dashboard by status, month, and category; and an append-only audit log. Requests are immutable after submission, and nobody can approve their own request.",
          tested: "17 automated tests cover money arithmetic, permission boundaries, seed data and dashboard numbers, and a full end-to-end login → submit → email → approve → email → audit flow (with real SMTP delivery captured by Mailpit). A 38-check real-browser walkthrough runs alongside them. One command, docker compose up --build -d --wait, starts the app with seeded demo data.",
          result: "The public demo runs on fictional seed data; the repository includes a 2:10 captioned walkthrough, 6 ADRs, and acceptance records.",
          tags: ["SvelteKit", "TypeScript", "SQLite", "Node.js", "SMTP", "Docker"],
          links: [
            { label: "Live demo", href: "https://approval.oakyell.com", primary: true },
            { label: "Repository", href: "https://github.com/lenshear/approval-flow" },
            { label: "Case study", href: "https://github.com/lenshear/approval-flow/blob/main/docs/case-study.md" },
          ],
          images: [
            {
              src: "/work/approval-flow-request-approved.png",
              alt: "Approval Flow approved request detail with line items, tax-inclusive totals, attachment and timeline",
              caption: "An approved request: line items, tax-inclusive totals (2,309.09 / 230.91 / 2,540.00), attachment, approval comment and timeline.",
            },
            {
              src: "/work/approval-flow-dashboard.png",
              alt: "Approval Flow dashboard: status counts, December 2026 total and category bars",
              caption: "Dashboard on the seed data: 3 pending / 1 approved / 1 rejected; December 2026 total 12,340.50.",
            },
          ],
        },
        {
          slug: "learn-pack",
          index: "03",
          name: "Learn Pack",
          subtitle: "On-demand study packs",
          badge: "Self-initiated · Not client work",
          year: "2026",
          problem: "Turning a topic into something you can actually study means connecting structured notes, a printable document, a quiz with an answer key, grading, and explanations — usually spread across tools or a paid AI call.",
          built: "A single-repository web app: enter a topic or pick a sample, get a structured A4 lecture-notes PDF (objectives, sections, worked examples, key terms, page numbers), a quiz of exactly 10 questions with the answer key kept server-side, and instant per-question grading with the correct answer and explanation. The default is an offline deterministic library of 3 topics — no API key, no cost — while an optional OpenAI-compatible provider must pass the same validation gate. Python standard library plus vanilla JavaScript.",
          tested: "58 automated tests cover PDF structure and content, independent PDF reader checks, question count, grading arithmetic, the end-to-end API flow, invalid inputs, and consistency of sample artifacts. GitHub Actions passes on Python 3.11–3.13 and a Docker job.",
          result: "The live demo runs the complete topic → PDF download → 10-question quiz → per-question grading flow, reproducible offline with one command at zero API cost; a 3:18 captioned walkthrough and sample artifacts for 3 topics are included.",
          tags: ["Python", "SQLite", "PDF generation", "Quiz & grading", "Offline-first", "Docker"],
          links: [
            { label: "Live demo", href: "https://learn.oakyell.com", primary: true },
            { label: "Repository", href: "https://github.com/lenshear/learn-pack" },
            { label: "Case study", href: "https://github.com/lenshear/learn-pack/blob/main/demo/case-study.md" },
          ],
          images: [
            {
              src: "/work/learn-pack-pack-and-pdf.png",
              alt: "Learn Pack study pack page with notes preview, PDF download button and 10-question quiz entry",
              caption: "Generated study pack: notes preview, PDF download, and 10-question quiz entry.",
            },
            {
              src: "/work/learn-pack-grading-result.png",
              alt: "Learn Pack grading result with 8/10 score ring and per-question explanations",
              caption: "Instant grading: total score, correct/incorrect counts, and per-question explanations.",
            },
          ],
        },
      ],
    },
    lab: {
      index: "03 / LIVE LAB",
      title: "Meaning happens\nbetween input and output.",
      body: "This live experiment runs entirely in your browser. Write a thought and watch character signals split, cluster, and reassemble into a readable structure. No remote API. No data upload.",
      inputLabel: "Write a thought",
      placeholder: "For example: make complex collaboration clear",
      modes: ["Meaning", "Structure", "Signal"],
      metrics: ["Information density", "Structural strength", "Signal activity"],
      nodes: ["Input", "Parse", "Pattern", "Expression"],
    },
    method: {
      index: "04 / OUR METHOD",
      title: "From one signal\nto a working system.",
      body: "Short feedback loops reduce uncertainty while direction, experience, and engineering quality converge together.",
      steps: [
        { no: "01", title: "Frame the problem", body: "Establish shared language, constraints, actors, and a concrete definition of success." },
        { no: "02", title: "Test the path", body: "Use working prototypes to test critical assumptions instead of hiding unknowns in documents." },
        { no: "03", title: "Build the system", body: "Start with a real end-to-end path and form the architecture around demonstrated needs." },
        { no: "04", title: "Keep evolving", body: "Use evidence and feedback to keep the product maintainable, useful, and adaptable." },
      ],
    },
    contact: {
      index: "05 / CONTACT",
      title: "Have a concrete product\nor systems problem?",
      body: "For AI-native delivery, product engineering, or systems design, write with the background, constraints, and expected outcome. I reply directly.",
      action: "Send an email",
    },
    closing: {
      kicker: "BUILD WHAT MATTERS",
      title: "The real structure lives beneath the surface.",
      body: "I reveal it through technology, realize it through engineering, and finish every detail for delivery.",
      action: "Return to the lab",
    },
    footer: { statement: "See structure. Build what follows.", status: "SYSTEM ONLINE", top: "Back to top", contactLabel: "Contact" },
  },
};
