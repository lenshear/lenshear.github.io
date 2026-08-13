export type Locale = "zh" | "en";

export type SiteCopy = {
  nav: string[];
  hero: { eyebrow: string; lead: string; body: string; primary: string; secondary: string };
  intro: { index: string; title: string; body: string; principle: string };
  capabilities: Array<{ code: string; title: string; en: string; body: string; tags: string[] }>;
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
  closing: { kicker: string; title: string; body: string; action: string };
  footer: { statement: string; status: string; top: string };
};

export const content: Record<Locale, SiteCopy> = {
  zh: {
    nav: ["能力", "技术现场", "方法"],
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
    lab: {
      index: "02 / 技术现场",
      title: "理解，发生在\n输入与输出之间。",
      body: "这个实时实验在你的浏览器中运行。输入一句话，观察字符信号如何被拆解、聚类，并重组为可阅读的结构。没有远端 API，没有数据上传。",
      inputLabel: "输入一段想法",
      placeholder: "例如：让复杂的协作变得清晰",
      modes: ["语义", "结构", "信号"],
      metrics: ["信息密度", "结构强度", "信号活性"],
      nodes: ["输入", "解析", "模式", "表达"],
    },
    method: {
      index: "03 / 工作方法",
      title: "从一个信号，\n到一套系统。",
      body: "我用短反馈回路降低不确定性，让方向、体验与工程质量同步收敛。",
      steps: [
        { no: "01", title: "对齐问题", body: "先建立共同语言，明确约束、对象与成功标准。" },
        { no: "02", title: "验证路径", body: "用可运行原型验证关键假设，而不是用文档掩盖未知。" },
        { no: "03", title: "构建系统", body: "从真实链路纵向切入，让架构围绕已验证的需求形成。" },
        { no: "04", title: "持续演进", body: "以数据和反馈驱动迭代，让产品保持可维护与可适应。" },
      ],
    },
    closing: {
      kicker: "BUILD WHAT MATTERS",
      title: "真正的结构，藏在表象之下。",
      body: "我以技术看见它，以工程实现它，并把每一个细节做到可交付。",
      action: "回到技术现场",
    },
    footer: { statement: "看见结构，制造未来。", status: "SYSTEM ONLINE", top: "返回顶部" },
  },
  en: {
    nav: ["Capabilities", "Live Lab", "Method"],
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
    lab: {
      index: "02 / LIVE LAB",
      title: "Meaning happens\nbetween input and output.",
      body: "This live experiment runs entirely in your browser. Write a thought and watch character signals split, cluster, and reassemble into a readable structure. No remote API. No data upload.",
      inputLabel: "Write a thought",
      placeholder: "For example: make complex collaboration clear",
      modes: ["Meaning", "Structure", "Signal"],
      metrics: ["Information density", "Structural strength", "Signal activity"],
      nodes: ["Input", "Parse", "Pattern", "Expression"],
    },
    method: {
      index: "03 / OUR METHOD",
      title: "From one signal\nto a working system.",
      body: "Short feedback loops reduce uncertainty while direction, experience, and engineering quality converge together.",
      steps: [
        { no: "01", title: "Frame the problem", body: "Establish shared language, constraints, actors, and a concrete definition of success." },
        { no: "02", title: "Test the path", body: "Use working prototypes to test critical assumptions instead of hiding unknowns in documents." },
        { no: "03", title: "Build the system", body: "Start with a real end-to-end path and form the architecture around demonstrated needs." },
        { no: "04", title: "Keep evolving", body: "Use evidence and feedback to keep the product maintainable, useful, and adaptable." },
      ],
    },
    closing: {
      kicker: "BUILD WHAT MATTERS",
      title: "The real structure lives beneath the surface.",
      body: "I reveal it through technology, realize it through engineering, and finish every detail for delivery.",
      action: "Return to the lab",
    },
    footer: { statement: "See structure. Build what follows.", status: "SYSTEM ONLINE", top: "Back to top" },
  },
};
