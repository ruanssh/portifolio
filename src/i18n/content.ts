export type Language = "en" | "pt";

export interface ExperienceRole {
  role: string;
  startDate: string; // format: "YYYY-MM"
  endDate: string | null; // null = current
  mode: string;
  /**
   * Narrative paragraphs. The first one is the lead; wrap what a recruiter
   * should catch in **double asterisks**.
   */
  story: string[];
  /** Up to two headline deliveries, shown as boxes after the lead paragraph. */
  featured?: { title: string; text: string }[];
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
    publications: string;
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
  publications: {
    title: string;
    subtitle: string;
    role: string;
    read: string;
    items: {
      title: string;
      venue: string;
      date: string;
      summary: string;
      stack: string;
      metrics: { value: string; label: string }[];
      url: string;
      doi: string;
    }[];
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
    downloadCv: string;
  };
}

export const content: Record<Language, SiteContent> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      experience: "Experience",
      publications: "Publications",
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
        "I'm a full stack developer from Manaus, Brazil. I started as an intern in 2021 and today I'm a mid-level developer at Instituto Conecthus, building web applications, APIs, dashboards, and integrations end to end, whatever the product needs.",
        "I also build AI features into products: RAG pipelines, embeddings, vector search, and LLM integrations, designed, tested, and running in production like any other part of the system.",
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
          text: "From requirements with the client to deploy and support: enterprise systems, dashboards, APIs, and integrations like SSO and SAP.",
        },
        {
          title: "AI as engineering",
          text: "RAG pipelines, embeddings, vector search, and LLM integrations built into real products, with the same rigor as the rest of the stack.",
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
        "Two companies, four roles, and more responsibility at every step.",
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
              story: [
                "I'm a full stack developer on the team behind an industrial client's portfolio of production systems: procurement and approvals, training, project management, ESD monitoring, and more. I take an **active part in architecture decisions** and I'm **responsible for the CI/CD pipelines, Docker containerization, and production deployments**. I also **lead requirements gathering and run meetings directly with the client**, making sure every solution stays aligned with the business.",
                "I also **digitized the company's operating procedures into executable workflows**, with stages, approvals, and handoffs between departments, giving every area a single, searchable view of **more than 150 procedures** that used to live only in documents. And I **restructured contract management for the client's Sourcing team**, with **dashboards and analytics** showing contract volume by stage, turnaround time, and upcoming expirations, giving the team **the visibility to act on bottlenecks and renew ahead of deadlines**.",
                "Earlier in the role I delivered **Lean Manufacturing systems**, with traceability and efficiency indicators (OEE, productivity, operational losses) the client uses to make decisions, and an **IIoT platform that monitors operators' ESD wrist straps in real time: LoRa sensor nodes, RFID operator identification, Python microservices, and a React digital twin updated over WebSockets every second**. It took monitoring coverage on the pilot line **from 5% to 100%**, and the project became a [[peer-reviewed paper]] that I co-authored.",
              ],
              featured: [
                {
                  title: "Enterprise AI assistant, in production",
                  text: "**Technically led** the AI built into the client's procurement and approvals platform: screen-focused agents with tools that query live data, and a **per-procedure expert that answers citing the exact section and page** of internal documents (RAG + LLM). Validated with an **evaluation suite and 128 automated tests**.",
                },
                {
                  title: "Deploy observability for every system",
                  text: "Built the **monitoring panel that tracks deployments across all the client's systems**: CI runs, containers, and incidents like a deploy that never reached production or a container that went down. It runs on a **notification queue that never drops a message**.",
                },
              ],
            },
            {
              role: "Junior Full Stack Developer",
              startDate: "2024-10",
              endDate: "2025-10",
              mode: "Hybrid",
              story: [
                "I joined the institute as a full stack developer in an agile Scrum team focused on continuous delivery, building, shipping, and maintaining features across the client's systems.",
                "I implemented **Single Sign-On (SSO)** to unify authentication across the client's systems, evolved the purchase approval flow with **automatic purchase order (PO) generation posted straight into SAP**, and delivered APIs and integrations between internal and external systems that automated business processes. I also worked on the client's **NPI (New Product Introduction) project**.",
                "On the IoT side, I **integrated turnstiles with facial recognition terminals**, connecting the devices' access events to the client's enterprise systems in real time, so entry control stopped depending on manual checks.",
                "Within a year, I was **promoted to mid-level**.",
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
              story: [
                "I worked on the development, integration, and support of industrial systems for a high-volume factory, where traceability and operational reliability aren't optional.",
                "I built **computer vision solutions in Python** for image analysis and validation on the line, **integrated with the MES**; created the **material inbound/outbound control system** with full traceability and audit history; and developed **asset management** on S3-compatible storage.",
                "I also delivered **dashboards and data integrations** that supported production decision-making, plus full stack web applications that automated production processes, while supporting critical systems for production, rework, routing, and access control.",
              ],
            },
            {
              role: "Software Engineering Intern",
              startDate: "2021-04",
              endDate: "2023-03",
              mode: "On-site",
              story: [
                "Where it all started: building and maintaining **internal PHP web applications**, with CRUD operations and workflows the company used every day.",
                "I built a solid foundation in **relational databases** (data modeling and queries on MySQL and SQL Server), automated emails and system integrations to speed up internal processes, and learned to work as a team with Git and GitHub, fixing bugs and shipping improvements driven by user feedback.",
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
    publications: {
      title: "Publications.",
      subtitle:
        "Engineering work that went from the factory floor to a scientific journal.",
      role: "Co-author",
      read: "Read the paper",
      items: [
        {
          title:
            "Smart ESD: An IIoT and Digital Twin Cyber-Physical Framework for Real-Time Electrostatic Discharge Monitoring in Electronics Manufacturing Lines",
          venue: "Journal of Computer Science and Technology Studies · Vol. 8, No. 12",
          date: "Nov 2026",
          summary:
            "A cyber-physical system that replaces manual wrist strap checks with continuous monitoring of ESD protection on manual insertion lines, validated against IEC 61340-5-1 on an industrial pilot line, with decision-tree models predicting strap wear for predictive maintenance.",
          stack: "LoRa · RFID · Python microservices · MySQL · React · WebSockets",
          metrics: [
            { value: "5% → 100%", label: "monitoring coverage" },
            { value: "98.5%+", label: "detection precision" },
            { value: "160 ms", label: "average telemetry latency" },
            { value: "15", label: "workstations in the pilot" },
          ],
          url: "https://al-kindipublisher.com/index.php/jcsts/article/view/13483",
          doi: "10.32996/jcsts.2026.8.21",
        },
      ],
    },
    projects: {
      title: "Projects.",
      subtitle:
        "Things I designed, built, and shipped, from AI assistants to industrial systems.",
      featured: "Featured",
      repository: "Repository",
      visitSite: "Visit site",
      confidential: "Confidential",
      confidentialTooltip: "Private repository, internal company project",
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
      downloadCv: "Download résumé",
    },
  },
  pt: {
    nav: {
      home: "Início",
      about: "Sobre",
      experience: "Experiência",
      publications: "Publicações",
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
        "Sou desenvolvedor full stack em Manaus. Comecei como estagiário em 2021 e hoje sou pleno no Instituto Conecthus, construindo aplicações web, APIs, dashboards e integrações de ponta a ponta, o que o produto precisar.",
        "Também construo funcionalidades de IA dentro dos produtos: pipelines de RAG, embeddings, busca vetorial e integração com LLMs, projetadas, testadas e rodando em produção como qualquer outra parte do sistema.",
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
          text: "Do requisito com o cliente ao deploy e suporte: sistemas corporativos, dashboards, APIs e integrações como SSO e SAP.",
        },
        {
          title: "IA como engenharia",
          text: "Pipelines de RAG, embeddings, busca vetorial e integração com LLMs dentro de produtos reais, com o mesmo rigor do resto da stack.",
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
        "Duas empresas, quatro cargos e mais responsabilidade a cada passo.",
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
              story: [
                "Sou desenvolvedor full stack no time por trás do conjunto de sistemas em produção de um cliente industrial: compras e aprovações, treinamentos, gestão de projetos, monitoramento de ESD e outros. Tenho **participação ativa nas decisões de arquitetura** e sou **responsável pelos pipelines de CI/CD, pela containerização com Docker e pelo deploy em produção**. Também **conduzo o levantamento de requisitos e as reuniões direto com o cliente**, garantindo que cada solução esteja alinhada ao negócio.",
                "Também **digitalizei os procedimentos operacionais da empresa em fluxos executáveis**, com etapas, aprovações e passagens entre departamentos, dando a todas as áreas uma visão única e pesquisável de **mais de 150 procedimentos** que antes só existiam em documento. E **reestruturei a gestão de contratos do time de Sourcing do cliente**, com **dashboards e análises** de volume por etapa, tempo de tramitação e contratos a vencer, dando ao time **visibilidade pra atacar gargalos e renovar antes do prazo**.",
                "No começo do cargo, entreguei **sistemas de Lean Manufacturing**, com rastreabilidade e indicadores de eficiência (OEE, produtividade, perdas operacionais) que o cliente usa pra tomar decisão, e uma **plataforma IIoT que monitora em tempo real as pulseiras antiestáticas dos operadores: sensores com telemetria LoRa, identificação do operador por RFID, microsserviços em Python e um gêmeo digital em React atualizado via WebSockets a cada segundo**. Levou a cobertura do monitoramento na linha piloto **de 5% para 100%** e virou um [[artigo científico publicado]] do qual sou coautor.",
              ],
              featured: [
                {
                  title: "Assistente de IA corporativo, em produção",
                  text: "**Liderei tecnicamente** a IA dentro da plataforma de compras e aprovações do cliente: agentes focados em cada tela, com ferramentas que consultam dados reais, e um **especialista por procedimento que responde citando a seção e a página exatas** dos documentos internos (RAG + LLM). Validado com **suíte de avaliação e 128 testes automatizados**.",
                },
                {
                  title: "Monitoramento de deploys de todos os sistemas",
                  text: "Construí o **painel que acompanha os deploys de todos os sistemas do cliente**: execuções de CI, containers e incidentes como um deploy que não chegou em produção ou um container que caiu. Tudo sobre uma **fila de notificações que não perde mensagem**.",
                },
              ],
            },
            {
              role: "Desenvolvedor Full Stack Júnior",
              startDate: "2024-10",
              endDate: "2025-10",
              mode: "Híbrido",
              story: [
                "Entrei no instituto como desenvolvedor full stack num time ágil com Scrum focado em entrega contínua, desenvolvendo, entregando e mantendo funcionalidades dos sistemas do cliente.",
                "Implementei o **Single Sign-On (SSO)** que unificou a autenticação entre os sistemas do cliente, evoluí o fluxo de aprovação de compras com **geração automática de pedidos (PO) lançados direto no SAP**, e entreguei APIs e integrações entre sistemas internos e externos que automatizaram processos do negócio. Também atuei no **projeto de NPI (introdução de novos produtos)** do cliente.",
                "Na parte de IoT, **integrei catracas a terminais de reconhecimento facial**, ligando os eventos de acesso dos dispositivos aos sistemas corporativos do cliente em tempo real, e o controle de entrada deixou de depender de conferência manual.",
                "Em um ano, fui **promovido a pleno**.",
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
              story: [
                "Trabalhei no desenvolvimento, integração e suporte dos sistemas industriais de uma fábrica de alto volume, onde rastreabilidade e confiabilidade operacional não são opcionais.",
                "Construí soluções de **visão computacional em Python** pra análise e validação de imagens na linha, **integradas ao MES**; criei o **sistema de entrada e saída de materiais** com rastreabilidade e histórico de auditoria; e desenvolvi a **gestão de ativos** com armazenamento compatível com S3.",
                "Também entreguei **dashboards e integrações de dados** que apoiaram a tomada de decisão da produção, além de aplicações web full stack que automatizaram processos produtivos, enquanto sustentava sistemas críticos de produção, retrabalho, roteamento e controle de acesso.",
              ],
            },
            {
              role: "Estagiário de Engenharia de Software",
              startDate: "2021-04",
              endDate: "2023-03",
              mode: "Presencial",
              story: [
                "Foi onde tudo começou: desenvolvendo e mantendo **aplicações web internas em PHP**, com operações CRUD e fluxos usados no dia a dia da empresa.",
                "Ganhei uma base sólida em **bancos de dados relacionais** (modelagem e consultas em MySQL e SQL Server), automatizei e-mails e integrações entre sistemas pra agilizar processos internos e aprendi a trabalhar em time com Git e GitHub, corrigindo bugs e entregando melhorias a partir do feedback dos usuários.",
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
    publications: {
      title: "Publicações.",
      subtitle:
        "Engenharia que saiu do chão de fábrica e chegou a uma revista científica.",
      role: "Coautor",
      read: "Ler o artigo",
      items: [
        {
          title:
            "Smart ESD: An IIoT and Digital Twin Cyber-Physical Framework for Real-Time Electrostatic Discharge Monitoring in Electronics Manufacturing Lines",
          venue: "Journal of Computer Science and Technology Studies · Vol. 8, No. 12",
          date: "Nov 2026",
          summary:
            "Um sistema ciberfísico que troca a conferência manual das pulseiras antiestáticas por monitoramento contínuo da proteção ESD em linhas de inserção manual, validado pela norma IEC 61340-5-1 numa linha piloto industrial, com árvores de decisão prevendo o desgaste das pulseiras para manutenção preditiva.",
          stack: "LoRa · RFID · Python microsserviços · MySQL · React · WebSockets",
          metrics: [
            { value: "5% → 100%", label: "de cobertura do monitoramento" },
            { value: "98,5%+", label: "de precisão na detecção" },
            { value: "160 ms", label: "de latência média da telemetria" },
            { value: "15", label: "postos no piloto" },
          ],
          url: "https://al-kindipublisher.com/index.php/jcsts/article/view/13483",
          doi: "10.32996/jcsts.2026.8.21",
        },
      ],
    },
    projects: {
      title: "Projetos.",
      subtitle:
        "Coisas que eu projetei, construí e coloquei no ar, de assistentes com IA a sistemas industriais.",
      featured: "Destaque",
      repository: "Repositório",
      visitSite: "Visitar site",
      confidential: "Confidencial",
      confidentialTooltip: "Repositório privado, projeto interno da empresa",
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
      downloadCv: "Baixar currículo",
    },
  },
};
