export type Language = "en" | "pt";

export interface ExperienceRole {
  role: string;
  startDate: string; // format: "YYYY-MM"
  endDate: string | null; // null = current
  mode: string;
  /** One sentence on the level of responsibility in this role. */
  scope: string;
  /** Wrap the part a recruiter should catch in **double asterisks**. */
  highlights?: string[];
  /** Grouped by area of work — used for the broader, more senior roles. */
  groups?: { title: string; items: string[] }[];
}

export interface ExperienceCompany {
  company: string;
  descriptor: string;
  logo: string;
  location: string;
  summary: string;
  badge?: string;
  roles: ExperienceRole[]; // newest first
  technologies: string[];
}

export interface ProjectEntry {
  title: string;
  category?: string;
  description?: string;
  highlights?: string[];
  image?: string;
  gallery?: string[];
  technologies: string[];
  repoUrl?: string;
  liveUrl?: string;
  confidential?: boolean;
  featured?: boolean;
}

export interface TechGroup {
  label: string;
  items: { name: string; highlighted?: boolean }[];
}

export interface SiteContent {
  nav: {
    home: string;
    about: string;
    experience: string;
    projects: string;
    technologies: string;
  };
  footer: {
    home: string;
    about: string;
    contact: string;
    projects: string;
    experience: string;
    rights: string;
  };
  hero: {
    role: string;
    tagline: string;
    location: string;
    viewProjects: string;
    getInTouch: string;
    yearsExperience: string;
    current: string;
  };
  about: {
    title: string;
    hi: string;
    intro: string[];
    facts: { label: string; value: string }[];
    careerLabel: string;
    growth: { year: string; label: string }[];
    bringTitle: string;
    highlights: { title: string; text: string }[];
    viewGithub: string;
    getInTouch: string;
  };
  experience: {
    title: string;
    subtitle: string;
    present: string;
    companies: ExperienceCompany[];
  };
  projects: {
    title: string;
    subtitle: string;
    featured: string;
    repository: string;
    visitSite: string;
    confidential: string;
    confidentialTooltip: string;
    noPreview: string;
    previous: string;
    next: string;
    viewDetails: string;
    close: string;
    items: ProjectEntry[];
  };
  technologies: {
    title: string;
    subtitle: string;
    groups: TechGroup[];
  };
  contact: {
    title: string;
    subtitle: string;
    copy: string;
    copied: string;
  };
}

export const content: Record<Language, SiteContent> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      experience: "Experience",
      projects: "Projects",
      technologies: "Technologies",
    },
    footer: {
      home: "Home",
      about: "About",
      contact: "Contact",
      projects: "Projects",
      experience: "Experience",
      rights: "All rights reserved.",
    },
    hero: {
      role: "Full Stack Developer",
      tagline: "Reliable software, from the database to the interface.",
      location: "Manaus, Brazil",
      viewProjects: "View Projects",
      getInTouch: "Get in touch",
      yearsExperience: "years experience",
      current: "Currently at Instituto Conecthus",
    },
    about: {
      title: "About me.",
      hi: "Hi, I'm Ruan.",
      intro: [
        "I'm a full stack developer from Manaus, Brazil. I started as an intern in 2021 and today I'm a mid-level developer at Instituto Conecthus, building web applications, APIs, dashboards, and integrations end to end — whatever the product needs.",
        "I also build AI features into products — RAG pipelines, embeddings, vector search, and LLM integrations — designed, tested, and running in production like any other part of the system.",
      ],
      facts: [
        { label: "Currently", value: "Mid-level Full Stack · Conecthus" },
        { label: "Based in", value: "Manaus, Brazil (UTC−4)" },
        { label: "Main stack", value: "TypeScript · Python · PHP" },
      ],
      careerLabel: "Career",
      growth: [
        { year: "2021", label: "Intern" },
        { year: "2023", label: "Junior" },
        { year: "2025", label: "Mid-level" },
      ],
      bringTitle: "What I bring to a team.",
      highlights: [
        {
          title: "Full stack, for real",
          text: "Front-end in React and TypeScript, back-end in Node.js, Python, and PHP, and the databases behind them.",
        },
        {
          title: "End to end",
          text: "From requirements with the client to deploy and support — enterprise systems, dashboards, APIs, and integrations like SSO and SAP.",
        },
        {
          title: "AI as engineering",
          text: "RAG pipelines, embeddings, vector search, and LLM integrations built into real products — with the same rigor as the rest of the stack.",
        },
        {
          title: "Infra & delivery",
          text: "Docker, Kubernetes, CI/CD, and production deploys on VPS environments.",
        },
      ],
      viewGithub: "View on GitHub",
      getInTouch: "Get in touch",
    },
    experience: {
      title: "Experience.",
      subtitle:
        "Two companies, four roles — and more responsibility at every step.",
      present: "Present",
      companies: [
        {
          company: "Instituto Conecthus",
          descriptor: "Technology & Biotechnology R&D",
          logo: "IC",
          location: "Manaus, AM",
          summary:
            "Building enterprise and industrial software for the institute's clients, from requirements to production.",
          badge: "Promoted to mid-level in 1 year",
          roles: [
            {
              role: "Mid-Level Full Stack Developer",
              startDate: "2025-10",
              endDate: null,
              mode: "Hybrid",
              scope:
                "Responsible for end-to-end full stack delivery of production systems for industrial clients — from the conversation with the client to architecture, delivery, and operation.",
              groups: [
                {
                  title: "Product & clients",
                  items: [
                    "Turn business needs into systems: **production process tracking, traceability, and efficiency KPIs (OEE, productivity, operational losses)** the client relies on to make decisions.",
                    "Delivered **real-time operational dashboards** that give management visibility into the shop floor.",
                  ],
                },
                {
                  title: "Systems & integrations",
                  items: [
                    "Designed and shipped **operator monitoring via ESD wristbands**, bringing IoT hardware, access control, and a web application together into one solution.",
                    "Build front-ends in **React and TypeScript** and services in **Node.js**, with the APIs and integrations that connect the client's systems.",
                  ],
                },
                {
                  title: "Applied AI",
                  items: [
                    "**Designed and integrated AI features into enterprise systems**: document generation, intelligent classification, and process automation.",
                    "Implemented solutions with **RAG, embeddings, and vector databases**, including **locally hosted models** — no dependency on external APIs.",
                  ],
                },
                {
                  title: "Process & delivery",
                  items: [
                    "**Standardized and automated internal IT processes**, reducing rework and raising the team's efficiency.",
                    "Ship with **Docker and CI/CD pipelines**, from development environments all the way to production.",
                  ],
                },
              ],
            },
            {
              role: "Junior Full Stack Developer",
              startDate: "2024-10",
              endDate: "2025-10",
              mode: "Hybrid",
              scope:
                "Worked across the whole development cycle — requirements, development, delivery, and maintenance — in an agile (Scrum) team focused on continuous delivery.",
              highlights: [
                "Implemented **Single Sign-On (SSO)**, unifying authentication across the client's systems — one login for every application.",
                "Evolved the **purchase approval system** with **automatic purchase order (PO) generation reflected directly in SAP**, removing a manual step.",
                "Built **APIs and integrations** that automated internal business processes.",
                "Worked **directly with stakeholders** on requirements gathering and on rolling out improvements.",
                "Maintained and evolved production systems within **sprints and continuous delivery**.",
              ],
            },
          ],
          technologies: [
            "React",
            "TypeScript",
            "Node.js",
            "Docker",
            "CI/CD",
            "IoT",
            "SAP",
            "LLMs",
            "RAG",
            "Vector Databases",
          ],
        },
        {
          company: "Salcomp",
          descriptor: "Global charger manufacturer",
          logo: "SP",
          location: "Manaus, AM",
          summary:
            "Where I started: from intern to full stack developer, building software for a high-volume production line.",
          badge: "Intern → Developer",
          roles: [
            {
              role: "Junior Full Stack Developer",
              startDate: "2023-10",
              endDate: "2024-10",
              mode: "On-site",
              scope:
                "Developed, integrated, and supported industrial systems for a high-volume factory, focused on manufacturing processes, traceability, and operational reliability.",
              highlights: [
                "Built **computer vision solutions in Python** for image validation on the line, **integrated with the MES**.",
                "Created the **material inbound/outbound control system**, with full traceability and **audit history**.",
                "Developed **asset management** with **S3-compatible** file storage.",
                "Built **data integrations and operational dashboards** that gave visibility into production.",
                "Supported **critical production systems** — rework, routing, and access control — where stability isn't optional.",
              ],
            },
            {
              role: "Software Engineering Intern",
              startDate: "2021-04",
              endDate: "2023-03",
              mode: "On-site",
              scope:
                "My start in professional development: internal web applications, relational databases, and teamwork.",
              highlights: [
                "Built and maintained **PHP web applications** — CRUD and internal workflows used across the company.",
                "Modeled data and wrote queries and integrations on **MySQL and SQL Server**.",
                "Fixed bugs and shipped improvements **driven by user feedback**.",
                "Version control and team collaboration with **Git and GitHub**.",
              ],
            },
          ],
          technologies: [
            "Python",
            "Computer Vision",
            "PHP",
            "MySQL",
            "SQL Server",
            "S3",
            "MES",
            "Git",
          ],
        },
      ],
    },
    projects: {
      title: "Projects.",
      subtitle:
        "Things I designed, built, and shipped — from AI assistants to industrial systems.",
      featured: "Featured",
      repository: "Repository",
      visitSite: "Visit site",
      confidential: "Confidential",
      confidentialTooltip: "Private repository — internal company project",
      noPreview: "NO PREVIEW",
      previous: "Previous project",
      next: "Next project",
      viewDetails: "View details",
      close: "Close",
      items: [
        {
          title: "Ficha do Carro",
          category: "AI Assistant · RAG",
          description:
            "Keeps every car service order (PDF) in one place and answers questions about the car's history, like \"when did I last change the oil?\", citing the source documents.",
          highlights: [
            "Function-calling agent: sums and comparisons come from exact SQL, not from the model",
            "Hybrid search on Qdrant (local embeddings + BM25) with RRF fusion",
            "Queued PDF extraction (BullMQ) with fallback across Groq, OpenRouter, and Gemini",
          ],
          image: "/projects/ficha-do-carro-painel.webp",
          gallery: ["/projects/ficha-do-carro-assistente.webp"],
          technologies: [
            "React 19",
            "TypeScript",
            "Fastify",
            "Prisma",
            "MySQL",
            "Qdrant",
            "BullMQ",
            "Redis",
            "MinIO",
            "Docker",
          ],
          liveUrl: "https://fichadocarro.online",
          featured: true,
        },
        {
          title: "MAINTENIX",
          category: "Industrial Maintenance",
          description:
            "Full industrial maintenance management system with a dashboard, email notifications, and PDF report generation.",
          highlights: [
            "Real-time dashboard with maintenance indicators",
            "Automatic email notifications for the team",
            "On-demand PDF report generation",
          ],
          image:
            "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop",
          technologies: [
            "React",
            "TypeScript",
            "NestJS",
            "Prisma",
            "Docker",
            "MinIO",
          ],
          repoUrl: "https://github.com/ruanssh/MAINTENIX",
          featured: true,
        },
        {
          title: "SAP Script Management",
          category: "SAP Test Management",
          description:
            "Full stack system for managing scripts and test plans in SAP projects, with control over modules, transactions, defects, and approvals, multi-client support, and report export to Excel.",
          highlights: [
            "Multi-client test plan approval workflow",
            "Defect and rework tracking per stage",
            "Full report export to Excel",
          ],
          image:
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
          technologies: [
            "React 19",
            "TypeScript",
            "NestJS",
            "Prisma",
            "MySQL",
            "Ant Design",
            "Tailwind CSS",
            "JWT",
            "MinIO",
          ],
          confidential: true,
          featured: true,
        },
        {
          title: "Doca Cakes",
          category: "Freelance · Bakery Website",
          description:
            "Website for Doca Cakes, a custom cake shop in Manaus. A gallery of real cakes where every one turns into an order: one tap opens WhatsApp with a ready-made message naming the chosen cake.",
          highlights: [
            "Cake gallery with lightbox and a pre-filled WhatsApp order per cake",
            "Custom brand identity: logo, palette, and typography",
            "100% static and SEO-ready: optimized images, sitemap, Open Graph, and Schema.org",
          ],
          image: "/projects/docacakes.jpg",
          technologies: ["Astro", "TypeScript", "Tailwind CSS", "Vercel"],
          liveUrl: "https://docacakes.com.br",
          featured: true,
        },
      ],
    },
    technologies: {
      title: "Technologies.",
      subtitle:
        "I work with a modern stack, focusing on performance, scalability, and robust solutions.",
      groups: [
        {
          label: "Frontend",
          items: [
            { name: "React" },
            { name: "TypeScript" },
            { name: "Tailwind CSS" },
            { name: "Astro" },
          ],
        },
        {
          label: "Backend",
          items: [
            { name: "Node.js" },
            { name: "NestJS" },
            { name: "Fastify" },
            { name: "Python" },
            { name: "PHP" },
            { name: "Prisma" },
          ],
        },
        {
          label: "Infrastructure & Data",
          items: [
            { name: "Docker" },
            { name: "Kubernetes" },
            { name: "CI/CD" },
            { name: "PostgreSQL" },
            { name: "MySQL" },
            { name: "SQLServer" },
            { name: "Redis" },
            { name: "S3" },
          ],
        },
        {
          label: "AI Engineering",
          items: [
            { name: "LLMs" },
            { name: "RAG" },
            { name: "Vector Databases" },
            { name: "Qdrant" },
            { name: "Ollama" },
            { name: "OpenAI" },
            { name: "Gemini" },
          ],
        },
      ],
    },
    contact: {
      title: "Let's talk.",
      subtitle:
        "Have a role, a project, or a problem worth solving? My inbox is open.",
      copy: "Copy email",
      copied: "Copied",
    },
  },
  pt: {
    nav: {
      home: "Início",
      about: "Sobre",
      experience: "Experiência",
      projects: "Projetos",
      technologies: "Tecnologias",
    },
    footer: {
      home: "Início",
      about: "Sobre",
      contact: "Contato",
      projects: "Projetos",
      experience: "Experiência",
      rights: "Todos os direitos reservados.",
    },
    hero: {
      role: "Desenvolvedor Full Stack",
      tagline: "Software confiável, do banco de dados à interface.",
      location: "Manaus, Brasil",
      viewProjects: "Ver Projetos",
      getInTouch: "Entre em contato",
      yearsExperience: "anos de experiência",
      current: "Atualmente no Instituto Conecthus",
    },
    about: {
      title: "Sobre mim.",
      hi: "Oi, eu sou o Ruan.",
      intro: [
        "Sou desenvolvedor full stack em Manaus. Comecei como estagiário em 2021 e hoje sou pleno no Instituto Conecthus, construindo aplicações web, APIs, dashboards e integrações de ponta a ponta — o que o produto precisar.",
        "Também construo funcionalidades de IA dentro dos produtos — pipelines de RAG, embeddings, busca vetorial e integração com LLMs — projetadas, testadas e rodando em produção como qualquer outra parte do sistema.",
      ],
      facts: [
        { label: "Atualmente", value: "Full Stack Pleno · Conecthus" },
        { label: "Base", value: "Manaus, Brasil (UTC−4)" },
        { label: "Stack principal", value: "TypeScript · Python · PHP" },
      ],
      careerLabel: "Carreira",
      growth: [
        { year: "2021", label: "Estagiário" },
        { year: "2023", label: "Júnior" },
        { year: "2025", label: "Pleno" },
      ],
      bringTitle: "O que eu levo pra um time.",
      highlights: [
        {
          title: "Full stack de verdade",
          text: "Front-end em React e TypeScript, back-end em Node.js, Python e PHP, e os bancos de dados por trás.",
        },
        {
          title: "Ponta a ponta",
          text: "Do requisito com o cliente ao deploy e suporte — sistemas corporativos, dashboards, APIs e integrações como SSO e SAP.",
        },
        {
          title: "IA como engenharia",
          text: "Pipelines de RAG, embeddings, busca vetorial e integração com LLMs dentro de produtos reais — com o mesmo rigor do resto da stack.",
        },
        {
          title: "Infra e entrega",
          text: "Docker, Kubernetes, CI/CD e deploy em produção em ambientes VPS.",
        },
      ],
      viewGithub: "Ver no GitHub",
      getInTouch: "Entre em contato",
    },
    experience: {
      title: "Experiência.",
      subtitle:
        "Duas empresas, quatro cargos — e mais responsabilidade a cada passo.",
      present: "Atual",
      companies: [
        {
          company: "Instituto Conecthus",
          descriptor: "P&D em Tecnologia e Biotecnologia",
          logo: "IC",
          location: "Manaus, AM",
          summary:
            "Construindo software corporativo e industrial para os clientes do instituto, do requisito à produção.",
          badge: "Promovido a pleno em 1 ano",
          roles: [
            {
              role: "Desenvolvedor Full Stack Pleno",
              startDate: "2025-10",
              endDate: null,
              mode: "Híbrido",
              scope:
                "Responsável pelo desenvolvimento full stack ponta a ponta de sistemas em produção para clientes industriais — da conversa com o cliente à arquitetura, entrega e operação.",
              groups: [
                {
                  title: "Produto e clientes",
                  items: [
                    "Traduzo necessidades do negócio em sistemas: **acompanhamento de processos produtivos, rastreabilidade e indicadores de eficiência (OEE, produtividade, perdas operacionais)** que o cliente usa pra tomar decisão.",
                    "Entreguei **dashboards operacionais em tempo real** que dão à gestão visibilidade do chão de fábrica.",
                  ],
                },
                {
                  title: "Sistemas e integrações",
                  items: [
                    "Projetei e entreguei o **monitoramento de operadores via pulseiras ESD**, unindo hardware IoT, controle de acesso e aplicação web numa solução só.",
                    "Construo front-ends em **React e TypeScript** e serviços em **Node.js**, com as APIs e integrações que conectam os sistemas do cliente.",
                  ],
                },
                {
                  title: "IA aplicada",
                  items: [
                    "**Projetei e integrei funcionalidades de IA em sistemas corporativos**: geração de documentos, classificação inteligente e automação de processos.",
                    "Implementei soluções com **RAG, embeddings e bancos vetoriais**, incluindo **modelos rodando localmente** — sem depender de API externa.",
                  ],
                },
                {
                  title: "Processo e entrega",
                  items: [
                    "**Padronizei e automatizei processos internos de TI**, reduzindo retrabalho e aumentando a eficiência do time.",
                    "Entrego com **Docker e pipelines de CI/CD**, do ambiente de desenvolvimento até a produção.",
                  ],
                },
              ],
            },
            {
              role: "Desenvolvedor Full Stack Júnior",
              startDate: "2024-10",
              endDate: "2025-10",
              mode: "Híbrido",
              scope:
                "Atuei em todo o ciclo de desenvolvimento — requisitos, desenvolvimento, entrega e manutenção — num time ágil (Scrum) focado em entrega contínua.",
              highlights: [
                "Implementei **Single Sign-On (SSO)**, unificando a autenticação entre os sistemas do cliente — um login pra todas as aplicações.",
                "Evoluí o **sistema de aprovação de compras** com **geração automática de pedidos de compra (PO) refletida direto no SAP**, eliminando uma etapa manual.",
                "Construí **APIs e integrações** que automatizaram processos internos do negócio.",
                "Trabalhei **direto com os stakeholders** no levantamento de requisitos e na implantação das melhorias.",
                "Mantive e evoluí sistemas em produção dentro de **sprints com entrega contínua**.",
              ],
            },
          ],
          technologies: [
            "React",
            "TypeScript",
            "Node.js",
            "Docker",
            "CI/CD",
            "IoT",
            "SAP",
            "LLMs",
            "RAG",
            "Bancos Vetoriais",
          ],
        },
        {
          company: "Salcomp",
          descriptor: "Fabricante global de carregadores",
          logo: "SP",
          location: "Manaus, AM",
          summary:
            "Onde comecei: de estagiário a desenvolvedor full stack, construindo software pra uma linha de produção de alto volume.",
          badge: "Estagiário → Desenvolvedor",
          roles: [
            {
              role: "Desenvolvedor Full Stack Júnior",
              startDate: "2023-10",
              endDate: "2024-10",
              mode: "Presencial",
              scope:
                "Desenvolvimento, integração e suporte de sistemas industriais de uma fábrica de alto volume, com foco em processos de manufatura, rastreabilidade e confiabilidade operacional.",
              highlights: [
                "Construí soluções de **visão computacional em Python** pra validação de imagens na linha, **integradas ao MES**.",
                "Criei o **sistema de controle de entrada/saída de materiais**, com rastreabilidade e **histórico de auditoria** completos.",
                "Desenvolvi a **gestão de ativos** com armazenamento de arquivos **compatível com S3**.",
                "Construí **integrações de dados e dashboards operacionais** que deram visibilidade da produção.",
                "Sustentei **sistemas críticos de produção** — retrabalho, roteamento e controle de acesso — onde estabilidade não é opcional.",
              ],
            },
            {
              role: "Estagiário de Engenharia de Software",
              startDate: "2021-04",
              endDate: "2023-03",
              mode: "Presencial",
              scope:
                "Meu início no desenvolvimento profissional: aplicações web internas, bancos relacionais e trabalho em equipe.",
              highlights: [
                "Construí e mantive **aplicações web em PHP** — CRUD e fluxos internos usados pela empresa.",
                "Modelei dados e escrevi consultas e integrações em **MySQL e SQL Server**.",
                "Corrigi bugs e entreguei melhorias **a partir do feedback dos usuários**.",
                "Versionamento e colaboração em time com **Git e GitHub**.",
              ],
            },
          ],
          technologies: [
            "Python",
            "Visão Computacional",
            "PHP",
            "MySQL",
            "SQL Server",
            "S3",
            "MES",
            "Git",
          ],
        },
      ],
    },
    projects: {
      title: "Projetos.",
      subtitle:
        "Coisas que eu projetei, construí e coloquei no ar — de assistentes com IA a sistemas industriais.",
      featured: "Destaque",
      repository: "Repositório",
      visitSite: "Visitar site",
      confidential: "Confidencial",
      confidentialTooltip: "Repositório privado — projeto interno da empresa",
      noPreview: "SEM PRÉVIA",
      previous: "Projeto anterior",
      next: "Próximo projeto",
      viewDetails: "Ver detalhes",
      close: "Fechar",
      items: [
        {
          title: "Ficha do Carro",
          category: "Assistente com IA · RAG",
          description:
            "Guarda todas as ordens de serviço do carro (PDF) em um só lugar e responde perguntas sobre o histórico, como \"quando troquei o óleo pela última vez?\", citando os documentos de origem.",
          highlights: [
            "Agente com function calling: somas e comparações saem de SQL exato, não do modelo",
            "Busca híbrida no Qdrant (embeddings locais + BM25) com fusão RRF",
            "Extração de PDF em fila (BullMQ) com fallback entre Groq, OpenRouter e Gemini",
          ],
          image: "/projects/ficha-do-carro-painel.webp",
          gallery: ["/projects/ficha-do-carro-assistente.webp"],
          technologies: [
            "React 19",
            "TypeScript",
            "Fastify",
            "Prisma",
            "MySQL",
            "Qdrant",
            "BullMQ",
            "Redis",
            "MinIO",
            "Docker",
          ],
          liveUrl: "https://fichadocarro.online",
          featured: true,
        },
        {
          title: "MAINTENIX",
          category: "Manutenção Industrial",
          description:
            "Sistema completo de gerenciamento de manutenção industrial com dashboard, notificações por e-mail e geração de relatórios em PDF.",
          highlights: [
            "Dashboard em tempo real com indicadores de manutenção",
            "Notificações automáticas por e-mail para a equipe",
            "Geração de relatórios em PDF sob demanda",
          ],
          image:
            "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop",
          technologies: [
            "React",
            "TypeScript",
            "NestJS",
            "Prisma",
            "Docker",
            "MinIO",
          ],
          repoUrl: "https://github.com/ruanssh/MAINTENIX",
          featured: true,
        },
        {
          title: "Gerenciamento de Scripts SAP",
          category: "Gestão de Testes SAP",
          description:
            "Sistema fullstack para gestão de scripts e planos de teste em projetos SAP, com controle de módulos, transações, defeitos e aprovações, suporte multi-cliente e exportação de relatórios para Excel.",
          highlights: [
            "Fluxo de aprovação de planos de teste multi-cliente",
            "Rastreamento de defeitos e retrabalho por etapa",
            "Exportação completa de relatórios para Excel",
          ],
          image:
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
          technologies: [
            "React 19",
            "TypeScript",
            "NestJS",
            "Prisma",
            "MySQL",
            "Ant Design",
            "Tailwind CSS",
            "JWT",
            "MinIO",
          ],
          confidential: true,
          featured: true,
        },
        {
          title: "Doca Cakes",
          category: "Freelance · Site de Docearia",
          description:
            "Site da Doca Cakes, docearia de bolos personalizados em Manaus. Uma vitrine dos bolos reais onde cada um vira pedido: um toque abre o WhatsApp com a mensagem pronta citando o bolo escolhido.",
          highlights: [
            "Galeria de bolos com lightbox e pedido pelo WhatsApp já preenchido por bolo",
            "Identidade visual própria: logo, paleta e tipografia",
            "100% estático e pronto pra SEO: imagens otimizadas, sitemap, Open Graph e Schema.org",
          ],
          image: "/projects/docacakes.jpg",
          technologies: ["Astro", "TypeScript", "Tailwind CSS", "Vercel"],
          liveUrl: "https://docacakes.com.br",
          featured: true,
        },
      ],
    },
    technologies: {
      title: "Tecnologias.",
      subtitle:
        "Trabalho com uma stack moderna, focando em performance, escalabilidade e soluções robustas.",
      groups: [
        {
          label: "Frontend",
          items: [
            { name: "React" },
            { name: "TypeScript" },
            { name: "Tailwind CSS" },
            { name: "Astro" },
          ],
        },
        {
          label: "Backend",
          items: [
            { name: "Node.js" },
            { name: "NestJS" },
            { name: "Fastify" },
            { name: "Python" },
            { name: "PHP" },
            { name: "Prisma" },
          ],
        },
        {
          label: "Infraestrutura & Dados",
          items: [
            { name: "Docker" },
            { name: "Kubernetes" },
            { name: "CI/CD" },
            { name: "PostgreSQL" },
            { name: "MySQL" },
            { name: "SQLServer" },
            { name: "Redis" },
            { name: "S3" },
          ],
        },
        {
          label: "Engenharia de IA",
          items: [
            { name: "LLMs" },
            { name: "RAG" },
            { name: "Bancos Vetoriais" },
            { name: "Qdrant" },
            { name: "Ollama" },
            { name: "OpenAI" },
            { name: "Gemini" },
          ],
        },
      ],
    },
    contact: {
      title: "Vamos conversar.",
      subtitle:
        "Tem uma vaga, um projeto ou um problema que vale resolver? Minha caixa de entrada está aberta.",
      copy: "Copiar e-mail",
      copied: "Copiado",
    },
  },
};
