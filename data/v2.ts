// Conteúdo do portfólio v2 (bilíngue). Só dados "seguros": nada de faturamento,
// clientes ou números de negócio. Métricas contadas nos repos em 29/12/2026.

export type Locale = "en-US" | "pt-BR";
export type T = Record<Locale, string>;

export const links = {
  github: "https://github.com/SamHavocH",
  linkedin: "https://www.linkedin.com/in/samuel-ferreira-da-silva-neto-data-engineer",
  email: "samfersill@gmail.com",
  silfi: "https://silfi-tech.net",
};

/** Mídia do hero. "ascii" = peça do ascii.rest (sugestão do Samuel); ou vídeo/imagem; null = moldura neutra. */
export const heroMedia: { type: "video" | "image"; src: string } | { type: "ascii" } | null = { type: "ascii" };

export const ui = {
  nav: { work: { "en-US": "Work", "pt-BR": "Trabalho" }, systems: { "en-US": "Systems", "pt-BR": "Sistemas" }, labs: { "en-US": "Labs", "pt-BR": "Labs" }, contact: { "en-US": "Contact", "pt-BR": "Contato" } },
  hero: {
    role: { "en-US": "Engineer · Co-founder of Silfi-Tech", "pt-BR": "Engenheiro · Sócio da Silfi-Tech" },
    l1: { "en-US": "I build the product,", "pt-BR": "Eu construo o produto," },
    l2: { "en-US": "the infrastructure", "pt-BR": "a infraestrutura" },
    l3: { "en-US": "and the machine that sells it.", "pt-BR": "e a máquina que vende ele." },
    sub: {
      "en-US": "Data engineer turned product builder. In 2026 I shipped and now operate ten B2B products, on my own infrastructure, with a company run largely by AI agents I wrote.",
      "pt-BR": "Engenheiro de dados que virou construtor de produto. Em 2026 coloquei no ar e opero dez produtos B2B, em infraestrutura própria, com uma operação tocada em boa parte por agentes de IA que eu escrevi.",
    },
    where: { "en-US": "São Paulo, Brazil · UTC−3 · open to remote", "pt-BR": "São Paulo, Brasil · UTC−3 · aberto a remoto" },
    scroll: { "en-US": "scroll", "pt-BR": "role" },
    slot: { "en-US": "hero media coming soon", "pt-BR": "mídia do hero em breve" },
  },
  numbers: { eyebrow: { "en-US": "2026, in numbers", "pt-BR": "2026 em números" } },
  systems: {
    eyebrow: { "en-US": "Systems", "pt-BR": "Sistemas" },
    title: { "en-US": "One person, one stack, the whole loop.", "pt-BR": "Uma pessoa, uma stack, o ciclo inteiro." },
    hint: { "en-US": "Hover a node to trace what it touches.", "pt-BR": "Passe o mouse num nó pra ver o que ele toca." },
  },
  cases: {
    eyebrow: { "en-US": "Selected work", "pt-BR": "Trabalhos" },
    problem: { "en-US": "Problem", "pt-BR": "Problema" },
    build: { "en-US": "What I built", "pt-BR": "O que eu construí" },
    proof: { "en-US": "Proof", "pt-BR": "Prova" },
    visit: { "en-US": "Visit", "pt-BR": "Ver" },
  },
  index: { eyebrow: { "en-US": "Everything live at Silfi-Tech", "pt-BR": "Tudo que está no ar na Silfi-Tech" } },
  labs: {
    eyebrow: { "en-US": "Open source & labs", "pt-BR": "Open source & labs" },
    title: { "en-US": "Built in public.", "pt-BR": "Feito em público." },
  },
  depth: {
    eyebrow: { "en-US": "Engineering depth", "pt-BR": "Profundidade" },
    title: { "en-US": "Linux from source, live, in seven days.", "pt-BR": "Linux do código-fonte, ao vivo, em sete dias." },
    copy: {
      "en-US": "Built a full Linux system following Linux From Scratch during a seven-day live challenge presented in English: toolchain bootstrap, chroot, kernel, bootloader, systemd and a lot of debugging.",
      "pt-BR": "Construí um Linux completo seguindo o Linux From Scratch num desafio ao vivo de sete dias, apresentado em inglês: bootstrap de toolchain, chroot, kernel, bootloader, systemd e muito debugging.",
    },
  },
  path: {
    eyebrow: { "en-US": "Path", "pt-BR": "Trajetória" },
    items: [
      { "en-US": "Business Administration: process, operations, how companies actually make money.", "pt-BR": "Administração: processo, operação e como empresa ganha dinheiro de verdade." },
      { "en-US": "Data Science & Analytics MBA studies at USP/ESALQ.", "pt-BR": "MBA em Data Science & Analytics na USP/ESALQ." },
      { "en-US": "Corporate scale at Itaú Unibanco: regulated, high-volume data.", "pt-BR": "Escala corporativa no Itaú Unibanco: dados regulados e de alto volume." },
      { "en-US": "Data engineering: Python, SQL, PySpark, AWS, Airflow, dbt.", "pt-BR": "Engenharia de dados: Python, SQL, PySpark, AWS, Airflow, dbt." },
      { "en-US": "2026: co-founded Silfi-Tech and shipped ten products.", "pt-BR": "2026: fundei a Silfi-Tech com meu sócio e coloquei dez produtos no ar." },
    ] as T[],
  },
  contact: {
    l1: { "en-US": "Let's build", "pt-BR": "Bora construir" },
    l2: { "en-US": "something real.", "pt-BR": "algo de verdade." },
    copy: {
      "en-US": "Open to remote roles and projects in data engineering, platform and product engineering, automation and AI agents.",
      "pt-BR": "Aberto a vagas remotas e projetos de engenharia de dados, plataforma, produto, automação e agentes de IA.",
    },
    ball: { "en-US": "Write me", "pt-BR": "Me chama" },
  },
};

export const numbers: { value: number; suffix?: string; prefix?: string; label: T }[] = [
  { value: 10, label: { "en-US": "products live in 2026", "pt-BR": "produtos no ar em 2026" } },
  { value: 1, label: { "en-US": "day from idea to production (LicIntel)", "pt-BR": "dia da ideia à produção (LicIntel)" } },
  { value: 900, suffix: "+", label: { "en-US": "automated tests across products", "pt-BR": "testes automatizados nos produtos" } },
  { value: 75, suffix: "k", label: { "en-US": "lines of code in the main repos", "pt-BR": "linhas de código nos repos principais" } },
  { value: 1528, label: { "en-US": "open public tenders tracked on day one", "pt-BR": "licitações abertas monitoradas no 1º dia" } },
  { value: 6.5, prefix: "R$ ", suffix: " bi", label: { "en-US": "in tender value indexed", "pt-BR": "em valor de licitações indexado" } },
];

export type Node = { id: string; label: string; col: 0 | 1 | 2; links: string[] };

/** Diagrama de sistemas: produtos ← infra ← agentes. links = ids que este nó toca. */
export const nodes: Node[] = [
  { id: "notare", label: "Notare", col: 0, links: ["vps", "stripe", "mcp", "ci"] },
  { id: "licintel", label: "LicIntel", col: 0, links: ["vps", "timers", "pncp"] },
  { id: "bentifiles", label: "Bentifiles", col: 0, links: ["vercel", "ocr", "ci"] },
  { id: "reativacao", label: "Reativação", col: 0, links: ["wa", "vercel"] },
  { id: "hydra", label: "Hydra Neck", col: 0, links: ["timers", "fabrica", "ig"] },
  { id: "news", label: "Silfi News", col: 0, links: ["timers", "vercel"] },
  { id: "vps", label: "VPS · nginx · TLS", col: 1, links: ["bia"] },
  { id: "vercel", label: "Vercel · edge", col: 1, links: ["bia"] },
  { id: "timers", label: "systemd timers", col: 1, links: ["bia", "campanhas"] },
  { id: "ci", label: "CI · 900+ tests", col: 1, links: ["bia"] },
  { id: "pncp", label: "Public data APIs", col: 1, links: ["campanhas"] },
  { id: "ocr", label: "OCR pipeline", col: 1, links: [] },
  { id: "stripe", label: "Stripe · billing", col: 1, links: [] },
  { id: "wa", label: "WhatsApp Cloud API", col: 1, links: ["campanhas"] },
  { id: "ig", label: "Instagram Graph API", col: 1, links: ["fabrica", "reelsbot"] },
  { id: "bia", label: "Bia · ops agent", col: 2, links: [] },
  { id: "mcp", label: "MCP servers", col: 2, links: ["bia"] },
  { id: "campanhas", label: "Campaign engine", col: 2, links: [] },
  { id: "fabrica", label: "Video factory", col: 2, links: [] },
  { id: "reelsbot", label: "Android growth bot", col: 2, links: [] },
];

export const colTitles: T[] = [
  { "en-US": "Products", "pt-BR": "Produtos" },
  { "en-US": "Infrastructure", "pt-BR": "Infraestrutura" },
  { "en-US": "Agents & automation", "pt-BR": "Agentes & automação" },
];

export type Case = {
  id: string;
  name: string;
  kicker: T;
  problem: T;
  build: T;
  proof: T[];
  stack: string[];
  href?: string;
};

export const cases: Case[] = [
  {
    id: "notare",
    name: "Notare",
    kicker: { "en-US": "Fiscal SaaS · Brazil's national e-invoice", "pt-BR": "SaaS fiscal · NFS-e nacional" },
    problem: {
      "en-US": "In 2027 every Brazilian service invoice moves to a single national standard, with new taxes (IBS/CBS). Small businesses will get stuck right when they need to bill.",
      "pt-BR": "Em 2027 toda nota de serviço vai pro padrão nacional, com tributos novos (IBS/CBS). Pequeno negócio vai travar justo na hora de faturar.",
    },
    build: {
      "en-US": "A multi-company e-invoice issuer: digital-certificate signing, the right service code per business type, the 2027 tax rules built in, Stripe billing and an MCP server so an AI agent can issue an invoice, always behind a confirmed preview.",
      "pt-BR": "Um emissor multi-CNPJ: assinatura com certificado digital, o código de serviço certo pra cada ramo, as regras de 2027 já dentro, cobrança no Stripe e um servidor MCP pra um agente de IA emitir nota, sempre depois de uma prévia confirmada.",
    },
    proof: [
      { "en-US": "700+ automated tests, green CI", "pt-BR": "700+ testes automatizados, CI verde" },
      { "en-US": "~11k lines of Python", "pt-BR": "~11 mil linhas de Python" },
      { "en-US": "Ready before the market's deadline", "pt-BR": "Pronto antes do prazo do mercado" },
    ],
    stack: ["Python", "XML-DSig", "Stripe", "MCP", "pytest", "nginx"],
    href: "https://notare.silfi-tech.net",
  },
  {
    id: "licintel",
    name: "LicIntel",
    kicker: { "en-US": "Public tenders · data product", "pt-BR": "Licitações · produto de dados" },
    problem: {
      "en-US": "Brazil publishes thousands of open public tenders, but small suppliers never find the ones that fit them, and paying upfront for analysis doesn't make sense.",
      "pt-BR": "O Brasil publica milhares de licitações abertas, mas fornecedor pequeno nunca acha as que servem pra ele, e pagar análise adiantado não faz sentido.",
    },
    build: {
      "en-US": "A daily collector over the national procurement API, segment classification, a fast filterable catalogue and a signup that validates company IDs, all on my own VPS with TLS, consent mode and ads. Business model: paid only on a win.",
      "pt-BR": "Um coletor diário sobre a API nacional de contratações, classificação por segmento, catálogo filtrável e rápido e um cadastro que valida CNPJ, tudo na minha VPS com TLS, consentimento e anúncios. Modelo: só paga se ganhar.",
    },
    proof: [
      { "en-US": "Idea to production in 1 day", "pt-BR": "Da ideia ao ar em 1 dia" },
      { "en-US": "1,528 open tenders, R$ 6.5 bi indexed", "pt-BR": "1.528 licitações abertas, R$ 6,5 bi indexados" },
      { "en-US": "Zero-dependency Python API", "pt-BR": "API em Python sem dependências" },
    ],
    stack: ["Python", "SQLite", "nginx", "certbot", "systemd", "Consent Mode v2"],
    href: "https://licintel.silfi-tech.net",
  },
  {
    id: "bia",
    name: "Bia",
    kicker: { "en-US": "AI operations agent", "pt-BR": "Agente de operações com IA" },
    problem: {
      "en-US": "Two founders, ten products, dozens of daily chores: deploys, PR reviews, campaigns, inbox, monitoring. No budget for a team.",
      "pt-BR": "Dois sócios, dez produtos, dezenas de tarefas por dia: deploy, revisão de PR, campanhas, caixa de entrada, monitoramento. Sem verba pra time.",
    },
    build: {
      "en-US": "An operations agent on Claude Code driven from Telegram: local voice transcription, hooks that stream alerts and 30-minute digests, session attach mode, MCP integrations (WhatsApp, e-mail, browser, Android via ADB) and a notes-based memory, with hard guardrails on money, secrets and outbound messages.",
      "pt-BR": "Uma agente de operações no Claude Code controlada pelo Telegram: transcrição de voz local, hooks com alertas e resumo a cada 30 min, modo conectado por sessão, integrações MCP (WhatsApp, e-mail, navegador, Android via ADB) e memória em notas, com travas duras pra dinheiro, segredos e mensagens pra fora.",
    },
    proof: [
      { "en-US": "Runs the company's daily loop", "pt-BR": "Roda o ciclo diário da empresa" },
      { "en-US": "Voice → action in seconds", "pt-BR": "Áudio → ação em segundos" },
      { "en-US": "Human approval on anything irreversible", "pt-BR": "Aprovação humana pra tudo que é irreversível" },
    ],
    stack: ["Claude Code", "MCP", "Telegram", "faster-whisper", "systemd", "ADB"],
  },
  {
    id: "fabrica",
    name: "Video factory",
    kicker: { "en-US": "Growth engineering", "pt-BR": "Engenharia de crescimento" },
    problem: {
      "en-US": "New accounts with zero followers need a lot of short videos, and the first three seconds decide everything.",
      "pt-BR": "Conta nova, sem seguidor, precisa de muito vídeo curto, e os três primeiros segundos decidem tudo.",
    },
    build: {
      "en-US": "Reels rendered from code: Remotion scenes, local TTS with word-level captions, A/B hooks published as trial reels through the Instagram Graph API, retention measured after an hour and iterated. A dashboard shows every scheduled post across accounts.",
      "pt-BR": "Reels renderizados por código: cenas em Remotion, TTS local com legenda palavra a palavra, ganchos A/B publicados como trial reels pela Graph API do Instagram, retenção medida em 1 h e refeita. Um painel mostra todo post agendado das contas.",
    },
    proof: [
      { "en-US": "3 accounts on autopilot", "pt-BR": "3 contas no piloto automático" },
      { "en-US": "Hook variants in minutes, not days", "pt-BR": "Variações de gancho em minutos, não dias" },
      { "en-US": "Metrics back into the loop", "pt-BR": "Métricas voltam pro ciclo" },
    ],
    stack: ["Remotion", "TypeScript", "TTS", "Graph API", "Next.js", "uiautomator2"],
  },
];

export const products: { name: string; what: T; href: string }[] = [
  { name: "Notare", what: { "en-US": "national e-invoice issuer", "pt-BR": "emissor de NFS-e nacional" }, href: "https://notare.silfi-tech.net" },
  { name: "LicIntel", what: { "en-US": "public tenders, paid on win", "pt-BR": "licitações, só paga se ganhar" }, href: "https://licintel.silfi-tech.net" },
  { name: "Reativação", what: { "en-US": "win back customers via WhatsApp", "pt-BR": "reativa clientes pelo WhatsApp" }, href: "https://silfi-tech.net/reativacao" },
  { name: "Bentifiles", what: { "en-US": "document collection with OCR checks", "pt-BR": "coleta de documentos com OCR" }, href: "https://bentifiles.com" },
  { name: "Radar CNPJ", what: { "en-US": "market intelligence from open data", "pt-BR": "inteligência de mercado com dados abertos" }, href: "https://silfi-tech.net/#radar-cnpj" },
  { name: "Silfi Web", what: { "en-US": "sites for small businesses", "pt-BR": "sites pra pequenos negócios" }, href: "https://www.silfi-web.com" },
  { name: "Silfi News", what: { "en-US": "10 trending OSS repos a day", "pt-BR": "10 repos open source por dia" }, href: "https://news.silfi-tech.net" },
  { name: "Print2Winget", what: { "en-US": "screenshot → one install command", "pt-BR": "print → um comando de instalação" }, href: "https://print2winget.silfi-tech.net" },
];

export const labs: { name: string; what: T; tags: string[]; href: string }[] = [
  { name: "samtux", what: { "en-US": "Android mirroring & control for Linux", "pt-BR": "espelhar e controlar Android no Linux" }, tags: ["Python", "scrcpy"], href: "https://github.com/SamHavocH/samtux" },
  { name: "choral-chambers", what: { "en-US": "per-app audio routing, Windows & Linux", "pt-BR": "roteamento de áudio por app" }, tags: ["Rust"], href: "https://github.com/SamHavocH/choral-chambers" },
  { name: "freevoice", what: { "en-US": "peer-to-peer group voice chat, no backend", "pt-BR": "chat de voz P2P sem backend" }, tags: ["Rust", "WebRTC"], href: "https://github.com/SamHavocH/freevoice" },
  { name: "pyspark-medallion-platform", what: { "en-US": "lakehouse: bronze, silver, gold", "pt-BR": "lakehouse bronze, silver, gold" }, tags: ["PySpark", "Parquet"], href: "https://github.com/SamHavocH/pyspark-medallion-platform" },
  { name: "airflow-dbt-warehouse", what: { "en-US": "orchestrated, tested warehouse", "pt-BR": "warehouse orquestrado e testado" }, tags: ["Airflow", "dbt"], href: "https://github.com/SamHavocH/airflow-dbt-warehouse" },
  { name: "streaming-kafka-data-quality", what: { "en-US": "real-time validation, DLQ", "pt-BR": "validação em tempo real, DLQ" }, tags: ["Kafka"], href: "https://github.com/SamHavocH/streaming-kafka-data-quality" },
  { name: "api-to-postgres-pipeline", what: { "en-US": "incremental API ingestion", "pt-BR": "ingestão incremental de API" }, tags: ["Python", "Postgres"], href: "https://github.com/SamHavocH/api-to-postgres-pipeline" },
  { name: ".dotfiles", what: { "en-US": "Linux & terminal workflow", "pt-BR": "workflow Linux e terminal" }, tags: ["Shell"], href: "https://github.com/SamHavocH/.dotfiles" },
];

export const stack = [
  "Python", "TypeScript", "Rust", "SQL", "PySpark", "Airflow", "dbt", "Kafka", "PostgreSQL", "SQLite",
  "Next.js", "React", "Remotion", "Docker", "nginx", "systemd", "Linux", "AWS", "Vercel", "Stripe",
  "MCP", "Claude Code", "WhatsApp Cloud API", "Instagram Graph API",
];
