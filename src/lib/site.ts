import type { Locale } from "./locale-types"

export function whatsappHref(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
}

const whatsappNumber = "5534992345156"

const name = "Tarciso Junior"

export const projectKindLabel = {
  pt: {
    cliente: "Cliente",
    produto: "Produto próprio",
  },
  en: {
    cliente: "Client",
    produto: "Own product",
  },
} as const

export type ProjectKind = keyof (typeof projectKindLabel)["pt"]

export type Project = {
  id: string
  kind: ProjectKind
  /** Live URL. Leave undefined when not confirmed yet. */
  url?: string
  featured?: boolean
  image: string
  imageMobile: string
  imageWidth: number
  imageHeight: number
  imageMobileWidth: number
  imageMobileHeight: number
  stack: string[]
  published: boolean
}

const projects: Project[] = [
  {
    id: "escritorio-virtual",
    kind: "produto",
    url: "https://escritorio.tarciso.dev/",
    featured: true,
    image: "/cases/escritorio-virtual.webp",
    imageMobile: "/cases/escritorio-virtual-mobile.webp",
    imageWidth: 1280,
    imageHeight: 800,
    imageMobileWidth: 390,
    imageMobileHeight: 844,
    stack: [
      "React",
      "Three.js",
      "Vite",
      "LiveKit",
      "Colyseus",
      "Express",
      "Supabase",
      "Blender",
    ],
    published: true,
  },
  {
    id: "ts-hair-science",
    kind: "cliente",
    url: "https://tshairscience.com",
    image: "/cases/ts-hair-science.webp",
    imageMobile: "/cases/ts-hair-science-mobile.webp",
    imageWidth: 1280,
    imageHeight: 800,
    imageMobileWidth: 390,
    imageMobileHeight: 844,
    stack: ["Next.js", "React", "SEO", "Docker Swarm", "CI/CD"],
    published: true,
  },
  {
    id: "goatpack",
    kind: "cliente",
    url: "https://goatpack.com.br",
    image: "/cases/goatpack.webp",
    imageMobile: "/cases/goatpack-mobile.webp",
    imageWidth: 1280,
    imageHeight: 800,
    imageMobileWidth: 390,
    imageMobileHeight: 844,
    stack: ["React", "Node.js", "Admin/CRM"],
    published: true,
  },
  {
    id: "gabriel-seguranca",
    kind: "cliente",
    // URL pública não encontrada com segurança neste repositório.
    image: "/cases/gabriel-seguranca.webp",
    imageMobile: "/cases/gabriel-seguranca-mobile.webp",
    imageWidth: 1280,
    imageHeight: 800,
    imageMobileWidth: 390,
    imageMobileHeight: 844,
    stack: ["Next.js", "React", "Tailwind CSS"],
    published: true,
  },
  {
    id: "seja-engajado",
    kind: "produto",
    url: "https://sejaengajado.com.br",
    image: "/cases/seja-engajado.webp",
    imageMobile: "/cases/seja-engajado-mobile.webp",
    imageWidth: 1280,
    imageHeight: 800,
    imageMobileWidth: 390,
    imageMobileHeight: 844,
    stack: [
      "NestJS",
      "Prisma",
      "Angular SSR",
      "GoTrue",
      "Asaas",
      "Docker Swarm",
    ],
    published: true,
  },
  {
    id: "qr-saas",
    kind: "produto",
    url: "https://qr.tarciso.dev",
    featured: true,
    image: "/cases/qr-saas.webp",
    imageMobile: "/cases/qr-saas-mobile.webp",
    imageWidth: 1280,
    imageHeight: 800,
    imageMobileWidth: 390,
    imageMobileHeight: 844,
    stack: [
      "NestJS",
      "Prisma",
      "Angular",
      "Supabase",
      "Docker Swarm",
      "Traefik",
    ],
    published: true,
  },
  {
    id: "eco",
    kind: "produto",
    url: "https://eco.tarciso.dev",
    image: "/cases/eco.webp",
    imageMobile: "/cases/eco-mobile.webp",
    imageWidth: 1280,
    imageHeight: 800,
    imageMobileWidth: 390,
    imageMobileHeight: 844,
    stack: [
      "NestJS",
      "Angular",
      "Baileys",
      "BullMQ",
      "OpenAI",
      "Cloudflare R2",
    ],
    published: true,
  },
]

type Copy = {
  title: string
  description: string
  tagline: string
  nav: { href: string; label: string; primary?: boolean }[]
  hero: {
    badge: string
    brand: string
    headline: string
    subheadline: string
    openTo: string
  }
  ctaLabels: {
    linkedin: string
    github: string
    contact: string
    cv: string
    whatsapp: string
    phone: string
    email: string
    viewSite: string
    external: string
  }
  metrics: { label: string; value: string }[]
  projectsSection: {
    label: string
    title: string
    intro: string
    gamesNote: string
    featuredLabel: string
  }
  projectCopy: Record<
    string,
    {
      title: string
      summary: string
      highlights?: string[]
    }
  >
  experienceSection: {
    label: string
    title: string
    intro: string
    careerNote: string
  }
  experience: {
    id: string
    role: string
    company: string
    period: string
    location: string
    bullets: string[]
    skills: string[]
  }[]
  opsSection: {
    label: string
    title: string
    summary: string
    bullets: string[]
    stack: string[]
  }
  stackSection: {
    label: string
    title: string
    intro: string
    groups: { title: string; items: string[] }[]
  }
  educationSection: {
    label: string
    title: string
    items: { title: string; detail: string }[]
  }
  offersSection: {
    label: string
    title: string
    intro: string
    resultsLabel: string
  }
  offers: {
    id: string
    title: string
    summary: string
    results: string[]
    message: string
  }[]
  about: {
    label: string
    title: string
    paragraphs: string[]
  }
  cta: {
    title: string
    description: string
  }
  footer: {
    location: string
    privacy: string
    langLabel: string
    langPt: string
    langEn: string
  }
  seoJobTitle: string
  seoServiceTypes: string[]
}

const copyPt: Copy = {
  title: `${name} | Desenvolvedor Full-stack Sênior | Node.js, NestJS e TypeScript`,
  description: `${name}: desenvolvedor full-stack/backend sênior com 10+ anos em desenvolvimento web. Node.js, NestJS, TypeScript, APIs, CI/CD e produtos SaaS em produção. Aberto a vagas 100% remotas e contratos PJ internacionais.`,
  tagline: "Desenvolvedor full-stack/backend sênior · 10+ anos · Node.js, NestJS e TypeScript",
  nav: [
    { href: "#projetos", label: "Projetos" },
    { href: "#experiencia", label: "Experiência" },
    { href: "#stack", label: "Stack" },
    { href: "#ofertas", label: "Para negócios" },
    { href: "#contato", label: "Contato", primary: true },
  ],
  hero: {
    badge: "Aberto a vagas sênior · 100% remoto · PJ internacional",
    brand: name,
    headline: "Desenvolvedor full-stack e backend sênior",
    subheadline:
      "10+ anos em desenvolvimento web, com foco em Node.js, NestJS e TypeScript. Do desenho da arquitetura ao deploy com CI/CD, backup e rollback.",
    openTo:
      "Recrutadores: LinkedIn, GitHub e contato abaixo. Também atendo projetos freelance para negócios locais.",
  },
  ctaLabels: {
    linkedin: "LinkedIn",
    github: "GitHub",
    contact: "Contato",
    cv: "Baixar CV",
    whatsapp: "Falar no WhatsApp",
    phone: "Ligar",
    email: "E-mail",
    viewSite: "Ver site",
    external: "(abre em nova aba)",
  },
  metrics: [
    { value: "10+", label: "anos em desenvolvimento web" },
    { value: "3", label: "produtos SaaS em produção" },
    { value: "15+", label: "marcas white-label na AWS (EC2)" },
    { value: "1.000+", label: "commits em projetos reais" },
    { value: "30+", label: "repositórios com contribuições" },
  ],
  projectsSection: {
    label: "Projetos",
    title: "Produtos e entregas no ar",
    intro:
      "Clientes e produtos próprios. Cada card traz a stack e o link ao vivo, quando houver URL pública.",
    gamesNote:
      "Também exploro jogos em Godot (Cepas Selvagens e Pacto) como projetos paralelos.",
    featuredLabel: "Destaque",
  },
  projectCopy: {
    "escritorio-virtual": {
      title: "Escritório Virtual",
      summary:
        "Escritório virtual 3D interativo no navegador para equipes, com movimentação em tempo real e comunicação por proximidade (voz, vídeo e compartilhamento de tela). Monorepo pnpm (apps/web, apps/server) com React 19 + React Three Fiber/Three.js e Colyseus + Express 5.",
      highlights: [
        "Frontend: React 19 + TypeScript + Vite + React Three Fiber (drei, postprocessing) + Three.js; Zustand, React Router, LiveKit Client + MediaPipe Vision, Colyseus SDK; cenas no Blender; Vitest e Playwright.",
        "Backend: servidor multiplayer autoritativo com Colyseus + WebSockets e API HTTP em Node.js + Express 5; JWT com Supabase (incl. Google OAuth); tokens LiveKit; Zod, Helmet, Pino e Sharp.",
        "Infra: Docker Swarm + Traefik (TLS Let's Encrypt) + Cloudflare DNS; Supabase self-hosted e LiveKit.",
      ],
    },
    "ts-hair-science": {
      title: "TS Hair Science",
      summary:
        "Site institucional do salão em Uberaba, com SEO, imagens otimizadas e deploy automatizado.",
    },
    goatpack: {
      title: "GoatPack",
      summary:
        "Loja de Pokémon TCG com admin/CRM para pedidos, leilões, trocas, cupons e coleções.",
    },
    "gabriel-seguranca": {
      title: "Gabriel Segurança",
      summary:
        "Landing page para Gabriel Luis Segurança Privada, em Next.js, React e Tailwind.",
    },
    "seja-engajado": {
      title: "Seja Engajado",
      summary:
        "SaaS próprio em monorepo: API NestJS + Prisma/PostgreSQL, Angular com SSR, auth GoTrue (JWT + MFA) e cobrança Asaas — em produção no Docker Swarm com health gate e rollback.",
      highlights: [
        "Integrações: Asaas (webhooks idempotentes), Melhor Envio, Google Places, Resend e Cloudflare R2 (URLs assinadas).",
        "Validação com Zod, logs estruturados com Pino e erros no Sentry; jobs e backups monitorados via Healthchecks.",
        "CI/CD: GitHub Actions → imagens no GHCR → Swarm com migração, smoke test, janela de observação e rollback automático.",
      ],
    },
    "qr-saas": {
      title: "Muda QR",
      summary:
        "SaaS próprio de QR Codes dinâmicos em produção: painel em painel.tarciso.dev e redirect curto em qr.tarciso.dev — atualiza o destino sem reimprimir o QR físico. Monorepo NestJS 11 + Prisma/PostgreSQL e Angular 19 + Tailwind.",
      highlights: [
        "Auth e banco no Supabase self-hosted (GoTrue/JWT); Helmet e rate limiting (@nestjs/throttler); e-mails com Nodemailer; Sentry no backend e no frontend.",
        "Painel com personalização visual (qr-code-styling), Biome e testes E2E com Playwright.",
        "Docker Swarm + Traefik/Let's Encrypt (DNS Cloudflare); GitHub Actions → GHCR, self-hosted runner, migrações Prisma, health checks (API e redirect 302) e rollback por tag.",
      ],
    },
    eco: {
      title: "Eco",
      summary:
        "Plataforma própria de atendimento e automação no WhatsApp: API NestJS + Prisma/PostgreSQL, painel Angular com editor visual de fluxos (ngx-vflow) e worker Baileys dedicado.",
      highlights: [
        "Filas e retentativas com BullMQ + Redis; agentes de IA (OpenAI) no fluxo por lead; mídia no Cloudflare R2.",
        "Deploy automatizado com self-hosted runner na VPS.",
      ],
    },
  },
  experienceSection: {
    label: "Experiência",
    title: "Linha do tempo",
    intro:
      "Cargos reais e entregas que posso comprovar. Sem detalhes confidenciais de empregadores.",
    careerNote:
      "A carreira em desenvolvimento web começou há cerca de uma década, aos 18 anos. Os papéis abaixo cobrem o período recente documentado.",
  },
  experience: [
    {
      id: "seja-engajado",
      role: "Fundador e CEO",
      company: "Seja Engajado",
      period: "Nov/2026 — atual",
      location: "Uberaba, MG · Remoto",
      bullets: [
        "Projeto próprio: desenho, construo e opero 3 produtos SaaS (plataforma Seja Engajado, Eco e Muda QR).",
        "Monorepo em produção: NestJS + Prisma/PostgreSQL, Angular com SSR, GoTrue (JWT + MFA), Zod, Pino e Sentry.",
        "Integrações reais: Asaas, Melhor Envio, Google Places, Resend, Cloudflare R2 e Healthchecks.",
        "CI/CD no GitHub Actions com imagens no GHCR, deploy no Docker Swarm, health gate, smoke test e rollback automático.",
        "Mais de 250 commits meus no repositório da plataforma.",
      ],
      skills: [
        "Node.js",
        "NestJS",
        "TypeScript",
        "Angular",
        "PostgreSQL",
        "Docker Swarm",
        "CI/CD",
      ],
    },
    {
      id: "freelance",
      role: "Desenvolvedor Full-stack Freelancer",
      company: "tarciso.dev",
      period: "Jul/2026 — atual",
      location: "Remoto",
      bullets: [
        "Sites, sistemas e presença digital para clientes como TS Hair Science, GoatPack, Gabriel Segurança e Clínica Matter.",
        "Do levantamento da necessidade à publicação, com SEO, Google Business Profile e pipelines de deploy quando faz sentido.",
      ],
      skills: ["Next.js", "React", "SEO", "Docker Swarm", "CI/CD"],
    },
    {
      id: "finly",
      role: "Desenvolvedor Full-stack Sênior",
      company: "Finly",
      period: "Jul/2025 — Ago/2026",
      location: "Remoto",
      bullets: [
        "Principal desenvolvedor do ecossistema Flow, parser universal de adquirentes na plataforma de conciliação financeira.",
        "Atuei de ponta a ponta: motor de ingestão (Python, PostgreSQL, Docker, S3), API interna (FastAPI) e painel (React).",
        "Arquivos por SFTP, níveis de permissão, auditoria, métricas e acesso com 2FA — inclusive 2FA no app mobile.",
        "Cerca de 60% dos commits do repositório Card-Flow são meus.",
      ],
      skills: ["Python", "FastAPI", "React", "PostgreSQL", "Docker", "AWS S3", "Flutter"],
    },
    {
      id: "conectawa",
      role: "Desenvolvedor Full-stack PJ",
      company: "ConectaWA",
      period: "Abr/2025 — Jun/2025",
      location: "Remoto",
      bullets: [
        "Plataforma para criar agentes de IA personalizados que atendem clientes no WhatsApp.",
        "NestJS, OpenAI, filas com RabbitMQ/Redis (BullMQ), funil de leads e infraestrutura em Docker Compose + Traefik.",
      ],
      skills: ["NestJS", "OpenAI", "WhatsApp", "RabbitMQ", "Docker Compose", "Traefik"],
    },
    {
      id: "nsolucoes",
      role: "Analista de Sistemas → Tech Lead",
      company: "N Soluções",
      period: "Fev/2024 — Set/2024",
      location: "CLT",
      bullets: [
        "Primeira experiência como Tech Lead no backend Node.js de plataforma multicanal white-label, com gerenciamento na AWS usando EC2.",
        "Socket.io, RabbitMQ, Redis, MongoDB, WhatsApp via Baileys, Docker, Kubernetes/Helm e GitHub Actions.",
        "Acompanhei deploys para mais de 15 marcas white-label, com mais de 20 workflows de deploy no repositório.",
      ],
      skills: [
        "Node.js",
        "Socket.io",
        "RabbitMQ",
        "MongoDB",
        "Docker",
        "Kubernetes",
        "AWS",
        "EC2",
        "GitHub Actions",
        "Liderança técnica",
      ],
    },
  ],
  opsSection: {
    label: "Operação",
    title: "Gerenciamento na VPS em produção",
    summary:
      "Opero stacks SaaS e sites em produção numa VPS Linux — da orquestração ao DNS, com deploys automatizados e rotina de backups.",
    bullets: [
      "Docker Swarm com serviços isolados, volumes persistentes e Docker Secrets.",
      "Roteamento multi-domínio com Traefik e TLS automático via Let's Encrypt; DNS na Cloudflare.",
      "CI/CD com GitHub Actions e self-hosted runners na VPS; imagens versionadas por commit no GHCR, health checks e rollback.",
      "PostgreSQL e Redis em produção, storage S3/R2/MinIO, backups automatizados monitorados por Healthchecks e logs estruturados.",
    ],
    stack: [
      "Docker Swarm",
      "Traefik",
      "Cloudflare",
      "GitHub Actions",
      "GHCR",
      "PostgreSQL",
      "Redis",
      "MinIO",
    ],
  },
  stackSection: {
    label: "Stack",
    title: "Ferramentas e práticas",
    intro: "O que uso no dia a dia para APIs, filas, dados, frontends e operação em produção.",
    groups: [
      {
        title: "Backend",
        items: [
          "Node.js",
          "NestJS",
          "TypeScript",
          "Python",
          "FastAPI",
          "Zod",
          "Pino",
          "APIs REST",
          "WebSockets",
          "SSE",
        ],
      },
      {
        title: "Tempo real",
        items: ["LiveKit", "WebRTC", "Áudio", "Vídeo", "Screen sharing"],
      },
      {
        title: "Dados e filas",
        items: [
          "PostgreSQL",
          "MongoDB",
          "Prisma",
          "Supabase",
          "Redis",
          "RabbitMQ",
          "BullMQ",
        ],
      },
      {
        title: "DevOps",
        items: [
          "Docker",
          "Docker Swarm",
          "Traefik",
          "Kubernetes",
          "Helm",
          "GitHub Actions",
          "GHCR",
          "CI/CD",
          "AWS S3",
          "Cloudflare R2",
          "MinIO",
        ],
      },
      {
        title: "Frontend",
        items: ["Angular", "React", "Next.js", "Tailwind CSS", "Playwright", "Biome"],
      },
      {
        title: "Integrações",
        items: [
          "WhatsApp (Baileys)",
          "OpenAI",
          "Asaas",
          "GoTrue",
          "Resend",
          "Sentry",
          "Webhooks",
        ],
      },
    ],
  },
  educationSection: {
    label: "Formação",
    title: "Educação",
    items: [
      {
        title: "Técnico em Programação para Internet",
        detail: "Formação técnica em desenvolvimento web.",
      },
      {
        title: "Jogos Digitais",
        detail: "Graduação em início.",
      },
    ],
  },
  offersSection: {
    label: "Para negócios",
    title: "Ofertas freelance",
    intro:
      "Se você tem um comércio ou serviço local e precisa de presença digital ou atendimento no WhatsApp, estes são os caminhos. O valor fecha na conversa.",
    resultsLabel: "Resultados possíveis",
  },
  offers: [
    {
      id: "presenca",
      title: "Presença digital",
      summary:
        "Site de uma página, placa de avaliação 10×15 cm personalizada com QR code dinâmico e NFC, e ajuste do perfil no Google (Google Meu Negócio).",
      results: [
        "Quem pesquisa no Google encontra o negócio, com endereço e caminho até o WhatsApp",
        "A placa no balcão pede a avaliação no momento do atendimento",
        "O destino do QR muda depois, sem imprimir outra placa",
      ],
      message:
        "Olá, quero saber mais sobre a oferta Presença digital (site, placa de avaliação com QR e NFC, e Google).",
    },
    {
      id: "atendimento",
      title: "Atendimento no WhatsApp",
      summary:
        "Central de atendimento para várias pessoas no mesmo WhatsApp, mensagens automáticas, agenda online e site.",
      results: [
        "Mais de uma pessoa atende o mesmo número, cada conversa no seu lugar",
        "Perguntas que se repetem recebem resposta na hora, e o restante segue para quem precisa",
        "O cliente escolhe um horário na agenda, sem ficar esperando resposta",
      ],
      message: "Olá, quero saber mais sobre a oferta Atendimento no WhatsApp.",
    },
  ],
  about: {
    label: "Sobre",
    title: "Como trabalho",
    paragraphs: [
      "Desenvolvedor full-stack sênior com mais de 10 anos de experiência em desenvolvimento web, com foco em Node.js, NestJS e TypeScript, e visão de ponta a ponta: do backend e do frontend ao deploy em produção, com CI/CD, backup e rollback.",
      "Na Finly fui Desenvolvedor Full-stack Sênior e o principal desenvolvedor do ecossistema Flow. Na N Soluções entrei como Analista de Sistemas e passei a Tech Lead. Hoje opero produtos SaaS próprios e entrego projetos para clientes.",
      "Aberto a vagas de Desenvolvedor Backend ou Full-stack Sênior, 100% remoto, incluindo contratos PJ internacionais.",
    ],
  },
  cta: {
    title: "Vamos conversar?",
    description:
      "Recrutadores: LinkedIn é o caminho mais rápido. Para projetos freelance, fale no WhatsApp.",
  },
  footer: {
    location: "Uberaba - MG · Remoto",
    privacy: "Política de Privacidade",
    langLabel: "Idioma",
    langPt: "PT",
    langEn: "EN",
  },
  seoJobTitle: "Desenvolvedor Full-stack Sênior",
  seoServiceTypes: [
    "Desenvolvimento full-stack",
    "Backend Node.js e NestJS",
    "Produtos SaaS",
    "Sites e presença digital",
  ],
}

const copyEn: Copy = {
  title: `${name} | Senior Full-stack Developer | Node.js, NestJS and TypeScript`,
  description: `${name}: senior full-stack/backend developer with 10+ years in web development. Node.js, NestJS, TypeScript, APIs, CI/CD and SaaS products in production. Open to fully remote roles and international contractor (PJ) engagements.`,
  tagline: "Senior full-stack/backend developer · 10+ years · Node.js, NestJS and TypeScript",
  nav: [
    { href: "#projetos", label: "Projects" },
    { href: "#experiencia", label: "Experience" },
    { href: "#stack", label: "Stack" },
    { href: "#ofertas", label: "For businesses" },
    { href: "#contato", label: "Contact", primary: true },
  ],
  hero: {
    badge: "Open to senior roles · Fully remote · International PJ",
    brand: name,
    headline: "Senior full-stack and backend developer",
    subheadline:
      "10+ years in web development, focused on Node.js, NestJS and TypeScript. From architecture design to production deploy with CI/CD, backups and rollback.",
    openTo:
      "Recruiters: LinkedIn, GitHub and contact below. I also take freelance work for local businesses.",
  },
  ctaLabels: {
    linkedin: "LinkedIn",
    github: "GitHub",
    contact: "Contact",
    cv: "Download CV",
    whatsapp: "Message on WhatsApp",
    phone: "Call",
    email: "Email",
    viewSite: "View site",
    external: "(opens in a new tab)",
  },
  metrics: [
    { value: "10+", label: "years in web development" },
    { value: "3", label: "SaaS products in production" },
    { value: "15+", label: "white-label brands on AWS (EC2)" },
    { value: "1,000+", label: "commits on real projects" },
    { value: "30+", label: "repositories with contributions" },
  ],
  projectsSection: {
    label: "Projects",
    title: "Live products and client work",
    intro:
      "Client deliveries and own products. Each card includes the stack and a live link when a public URL exists.",
    gamesNote:
      "I also explore games in Godot (Cepas Selvagens and Pacto) as side projects.",
    featuredLabel: "Featured",
  },
  projectCopy: {
    "escritorio-virtual": {
      title: "Virtual Office",
      summary:
        "Interactive 3D virtual office in the browser for teams, with real-time movement and proximity-based communication (voice, video and screen sharing). pnpm monorepo (apps/web, apps/server) with React 19 + React Three Fiber/Three.js and Colyseus + Express 5.",
      highlights: [
        "Frontend: React 19 + TypeScript + Vite + React Three Fiber (drei, postprocessing) + Three.js; Zustand, React Router, LiveKit Client + MediaPipe Vision, Colyseus SDK; Blender scenes; Vitest and Playwright.",
        "Backend: authoritative multiplayer server with Colyseus + WebSockets and HTTP API on Node.js + Express 5; JWT with Supabase (incl. Google OAuth); LiveKit tokens; Zod, Helmet, Pino and Sharp.",
        "Infra: Docker Swarm + Traefik (Let's Encrypt TLS) + Cloudflare DNS; self-hosted Supabase and LiveKit.",
      ],
    },
    "ts-hair-science": {
      title: "TS Hair Science",
      summary:
        "Institutional site for a salon in Uberaba, with SEO, optimized images and automated deploy.",
    },
    goatpack: {
      title: "GoatPack",
      summary:
        "Pokémon TCG store with an admin/CRM for orders, auctions, trades, coupons and collections.",
    },
    "gabriel-seguranca": {
      title: "Gabriel Segurança",
      summary:
        "Landing page for Gabriel Luis Segurança Privada, built with Next.js, React and Tailwind.",
    },
    "seja-engajado": {
      title: "Seja Engajado",
      summary:
        "Own SaaS monorepo: NestJS API + Prisma/PostgreSQL, Angular with SSR, GoTrue auth (JWT + MFA) and Asaas billing — running on Docker Swarm with health gates and automatic rollback.",
      highlights: [
        "Integrations: Asaas (idempotent webhooks), Melhor Envio, Google Places, Resend and Cloudflare R2 (signed URLs).",
        "Zod validation, structured Pino logs and Sentry; jobs and backups monitored via Healthchecks.",
        "CI/CD: GitHub Actions → GHCR images → Swarm with migration, smoke tests, observation window and automatic rollback.",
      ],
    },
    "qr-saas": {
      title: "Muda QR",
      summary:
        "Own dynamic QR Code SaaS in production: admin panel at painel.tarciso.dev and short redirect at qr.tarciso.dev — update the destination without reprinting the physical QR. Monorepo NestJS 11 + Prisma/PostgreSQL and Angular 19 + Tailwind.",
      highlights: [
        "Auth and database on self-hosted Supabase (GoTrue/JWT); Helmet and rate limiting (@nestjs/throttler); transactional email via Nodemailer; Sentry on backend and frontend.",
        "Panel with visual QR customization (qr-code-styling), Biome linting and Playwright E2E tests.",
        "Docker Swarm + Traefik/Let's Encrypt (Cloudflare DNS); GitHub Actions → GHCR, self-hosted runner, automated Prisma migrations, health checks (API and 302 redirect) and rollback by image tag.",
      ],
    },
    eco: {
      title: "Eco",
      summary:
        "Own WhatsApp attendance and automation platform: NestJS API + Prisma/PostgreSQL, Angular panel with a visual node-based flow editor (ngx-vflow) and a dedicated Baileys worker.",
      highlights: [
        "Async jobs and retries with BullMQ + Redis; OpenAI agents in the per-lead flow; media on Cloudflare R2.",
        "Automated deploy with a self-hosted runner on the VPS.",
      ],
    },
  },
  experienceSection: {
    label: "Experience",
    title: "Timeline",
    intro:
      "Real roles and deliveries I can stand behind. No confidential employer details.",
    careerNote:
      "My web development career started about a decade ago, at 18. The roles below cover the recent documented period.",
  },
  experience: [
    {
      id: "seja-engajado",
      role: "Founder and CEO",
      company: "Seja Engajado",
      period: "Nov/2026 — present",
      location: "Uberaba, MG · Remote",
      bullets: [
        "Own venture: I design, build and operate 3 SaaS products (Seja Engajado platform, Eco and Muda QR).",
        "Production monorepo: NestJS + Prisma/PostgreSQL, Angular with SSR, GoTrue (JWT + MFA), Zod, Pino and Sentry.",
        "Real integrations: Asaas, Melhor Envio, Google Places, Resend, Cloudflare R2 and Healthchecks.",
        "GitHub Actions CI/CD with GHCR images, Docker Swarm deploy, health gates, smoke tests and automatic rollback.",
        "250+ of my commits on the platform repository.",
      ],
      skills: [
        "Node.js",
        "NestJS",
        "TypeScript",
        "Angular",
        "PostgreSQL",
        "Docker Swarm",
        "CI/CD",
      ],
    },
    {
      id: "freelance",
      role: "Freelance Full-stack Developer",
      company: "tarciso.dev",
      period: "Jul/2026 — present",
      location: "Remote",
      bullets: [
        "Websites, systems and digital presence for clients such as TS Hair Science, GoatPack, Gabriel Segurança and Clínica Matter.",
        "From discovery to publish, with SEO, Google Business Profile and deploy pipelines when it fits.",
      ],
      skills: ["Next.js", "React", "SEO", "Docker Swarm", "CI/CD"],
    },
    {
      id: "finly",
      role: "Senior Full-stack Developer",
      company: "Finly",
      period: "Jul/2025 — Aug/2026",
      location: "Remote",
      bullets: [
        "Main developer of the Flow ecosystem, a universal acquirer parser on a card payment reconciliation platform.",
        "End-to-end ownership: ingestion engine (Python, PostgreSQL, Docker, S3), internal API (FastAPI) and panel (React).",
        "SFTP file intake, permission levels, auditing, metrics and 2FA access — including 2FA in the mobile app.",
        "About 60% of the Card-Flow repository commits are mine.",
      ],
      skills: ["Python", "FastAPI", "React", "PostgreSQL", "Docker", "AWS S3", "Flutter"],
    },
    {
      id: "conectawa",
      role: "Full-stack Developer (PJ)",
      company: "ConectaWA",
      period: "Apr/2025 — Jun/2025",
      location: "Remote",
      bullets: [
        "Platform for creating custom AI agents that answer customers on WhatsApp.",
        "NestJS, OpenAI, RabbitMQ/Redis (BullMQ) queues, lead funnel and Docker Compose + Traefik infrastructure.",
      ],
      skills: ["NestJS", "OpenAI", "WhatsApp", "RabbitMQ", "Docker Compose", "Traefik"],
    },
    {
      id: "nsolucoes",
      role: "Systems Analyst → Tech Lead",
      company: "N Soluções",
      period: "Feb/2024 — Sep/2024",
      location: "Full-time employee",
      bullets: [
        "First Tech Lead role on the Node.js backend of a multichannel white-label platform, managing white-label deployments on AWS using EC2.",
        "Socket.io, RabbitMQ, Redis, MongoDB, WhatsApp via Baileys, Docker, Kubernetes/Helm and GitHub Actions.",
        "Supported deploys for 15+ white-label brands, with 20+ deploy workflows in the repository.",
      ],
      skills: [
        "Node.js",
        "Socket.io",
        "RabbitMQ",
        "MongoDB",
        "Docker",
        "Kubernetes",
        "AWS",
        "EC2",
        "GitHub Actions",
        "Technical leadership",
      ],
    },
  ],
  opsSection: {
    label: "Operations",
    title: "Production VPS management",
    summary:
      "I run SaaS stacks and sites in production on a Linux VPS — from orchestration to DNS, with automated deploys and a backup routine.",
    bullets: [
      "Docker Swarm with isolated services, persistent volumes and Docker Secrets.",
      "Multi-domain routing with Traefik and automatic TLS via Let's Encrypt; DNS on Cloudflare.",
      "CI/CD with GitHub Actions and self-hosted runners on the VPS; commit-versioned GHCR images, health checks and rollback.",
      "PostgreSQL and Redis in production, S3/R2/MinIO storage, automated backups monitored by Healthchecks and structured logs.",
    ],
    stack: [
      "Docker Swarm",
      "Traefik",
      "Cloudflare",
      "GitHub Actions",
      "GHCR",
      "PostgreSQL",
      "Redis",
      "MinIO",
    ],
  },
  stackSection: {
    label: "Stack",
    title: "Tools and practices",
    intro: "What I use day to day for APIs, queues, data, frontends and production operations.",
    groups: [
      {
        title: "Backend",
        items: [
          "Node.js",
          "NestJS",
          "TypeScript",
          "Python",
          "FastAPI",
          "Zod",
          "Pino",
          "REST APIs",
          "WebSockets",
          "SSE",
        ],
      },
      {
        title: "Real-time",
        items: ["LiveKit", "WebRTC", "Audio", "Video", "Screen sharing"],
      },
      {
        title: "Data and queues",
        items: [
          "PostgreSQL",
          "MongoDB",
          "Prisma",
          "Supabase",
          "Redis",
          "RabbitMQ",
          "BullMQ",
        ],
      },
      {
        title: "DevOps",
        items: [
          "Docker",
          "Docker Swarm",
          "Traefik",
          "Kubernetes",
          "Helm",
          "GitHub Actions",
          "GHCR",
          "CI/CD",
          "AWS S3",
          "Cloudflare R2",
          "MinIO",
        ],
      },
      {
        title: "Frontend",
        items: ["Angular", "React", "Next.js", "Tailwind CSS", "Playwright", "Biome"],
      },
      {
        title: "Integrations",
        items: [
          "WhatsApp (Baileys)",
          "OpenAI",
          "Asaas",
          "GoTrue",
          "Resend",
          "Sentry",
          "Webhooks",
        ],
      },
    ],
  },
  educationSection: {
    label: "Education",
    title: "Education",
    items: [
      {
        title: "Technical degree in Internet Programming",
        detail: "Technical training in web development.",
      },
      {
        title: "Digital Games",
        detail: "Undergraduate program, starting.",
      },
    ],
  },
  offersSection: {
    label: "For businesses",
    title: "Freelance offers",
    intro:
      "If you run a local business and need a digital presence or WhatsApp attendance, these are the paths. Pricing is settled in conversation.",
    resultsLabel: "Possible outcomes",
  },
  offers: [
    {
      id: "presenca",
      title: "Digital presence",
      summary:
        "One-page site, custom 10×15 cm review plaque with dynamic QR and NFC, and Google Business Profile setup.",
      results: [
        "People searching on Google find the business, with address and a path to WhatsApp",
        "The counter plaque asks for a review at the moment of service",
        "The QR destination can change later without reprinting the plaque",
      ],
      message:
        "Hi, I want to learn more about the Digital presence offer (site, review plaque with QR and NFC, and Google).",
    },
    {
      id: "atendimento",
      title: "WhatsApp attendance",
      summary:
        "Shared WhatsApp inbox for multiple people, automated messages, online scheduling and a site.",
      results: [
        "More than one person can handle the same number, with each conversation in place",
        "Repeated questions get an immediate answer; the rest goes to whoever needs it",
        "The customer picks a time on the calendar without waiting for a reply",
      ],
      message: "Hi, I want to learn more about the WhatsApp attendance offer.",
    },
  ],
  about: {
    label: "About",
    title: "How I work",
    paragraphs: [
      "Senior full-stack developer with 10+ years of experience in web development, focused on Node.js, NestJS and TypeScript, with end-to-end ownership: from backend and frontend to production deployment, with CI/CD, backups and rollback.",
      "At Finly I was a Senior Full-stack Developer and the main developer of the Flow ecosystem. At N Soluções I joined as a Systems Analyst and moved up to Tech Lead. Today I operate my own SaaS products and deliver client projects.",
      "Open to Senior Backend or Full-stack Developer roles, fully remote, including international contractor (PJ) engagements.",
    ],
  },
  cta: {
    title: "Shall we talk?",
    description:
      "Recruiters: LinkedIn is the fastest path. For freelance projects, message on WhatsApp.",
  },
  footer: {
    location: "Uberaba - MG · Remote",
    privacy: "Privacy Policy",
    langLabel: "Language",
    langPt: "PT",
    langEn: "EN",
  },
  seoJobTitle: "Senior Full-stack Developer",
  seoServiceTypes: [
    "Full-stack development",
    "Node.js and NestJS backend",
    "SaaS products",
    "Websites and digital presence",
  ],
}

const copies: Record<Locale, Copy> = {
  pt: copyPt,
  en: copyEn,
}

export const site = {
  name,
  siteUrl: "https://tarciso.dev",
  privacyPolicyUrl: "https://tarciso.dev/politica-privacidade",
  cvUrl: "/cv-tarciso-junior.pdf",
  whatsapp: {
    number: whatsappNumber,
    href: `https://wa.me/${whatsappNumber}`,
    defaultMessagePt:
      "Olá, quero saber mais sobre sites e atendimento no WhatsApp.",
    defaultMessageEn:
      "Hi, I want to learn more about websites and WhatsApp attendance.",
  },
  contact: {
    phone: "+5534992345156",
    email: "contato@tarciso.dev",
  },
  social: [
    {
      id: "linkedin" as const,
      href: "https://www.linkedin.com/in/tarcisojun/",
      labelPt: `LinkedIn — ${name}`,
      labelEn: `LinkedIn — ${name}`,
    },
    {
      id: "github" as const,
      href: "https://github.com/tarcisodev",
      labelPt: "GitHub — tarcisodev",
      labelEn: "GitHub — tarcisodev",
    },
    {
      id: "instagram" as const,
      href: "https://www.instagram.com/tarciso.dev/",
      labelPt: "Instagram — @tarciso.dev",
      labelEn: "Instagram — @tarciso.dev",
    },
  ],
  projects,
  getCopy(locale: Locale) {
    return copies[locale]
  },
}

export function useSiteCopy(locale: Locale) {
  return site.getCopy(locale)
}
