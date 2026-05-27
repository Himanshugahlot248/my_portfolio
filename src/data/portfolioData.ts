export interface Skill {
  id: string;
  name: string;
  category: string;
  level: number; // 0 to 100
  iconName: string; // Lucide icon name matching
}

export interface SkillCategory {
  id: string;
  name: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  thumbnail: string; // Image placeholder path or generated image
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  order: number;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  points: string[];
  iconText: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  stat: string;
  iconName: string; // Lucide icon identifier
}

export const INITIAL_SKILL_CATEGORIES: SkillCategory[] = [
  { id: "ai", name: "AI & Agentic Systems" },
  { id: "frontend", name: "Frontend Development" },
  { id: "backend", name: "Backend Development" },
  { id: "data", name: "Cloud & Data Engineering" },
  { id: "database", name: "Databases & Vector Stores" },
  { id: "devops", name: "DevOps & Cloud Platforms" },
  { id: "tools", name: "Tools & Platforms" },
];

export const INITIAL_SKILLS: Skill[] = [
  // AI & Agentic Systems
  { id: "s1", name: "LangChain", category: "ai", level: 95, iconName: "Cpu" },
  { id: "s2", name: "LangGraph", category: "ai", level: 90, iconName: "Network" },
  { id: "s3", name: "MCP (Model Context Protocol)", category: "ai", level: 85, iconName: "Shuffle" },
  { id: "s4", name: "RAG Pipelines", category: "ai", level: 95, iconName: "Database" },
  { id: "s5", name: "Vector Databases", category: "database", level: 90, iconName: "Layers" },

  // Frontend
  { id: "s6", name: "React", category: "frontend", level: 95, iconName: "Atom" },
  { id: "s7", name: "Next.js", category: "frontend", level: 90, iconName: "Code2" },
  { id: "s8", name: "TypeScript", category: "frontend", level: 92, iconName: "FileCode" },
  { id: "s9", name: "Tailwind CSS", category: "frontend", level: 95, iconName: "Palette" },

  // Backend
  { id: "s10", name: "Node.js", category: "backend", level: 88, iconName: "Server" },
  { id: "s11", name: "Python", category: "backend", level: 93, iconName: "Terminal" },

  // Cloud & Data
  { id: "s12", name: "PySpark", category: "data", level: 88, iconName: "Zap" },
  { id: "s13", name: "Databricks", category: "data", level: 87, iconName: "Flame" },
  { id: "s14", name: "Azure Cloud", category: "devops", level: 85, iconName: "Cloud" },
  { id: "s15", name: "Apache Kafka", category: "data", level: 80, iconName: "Repeat" },

  // DevOps & Databases
  { id: "s16", name: "Docker", category: "devops", level: 82, iconName: "Box" },
  { id: "s17", name: "MongoDB", category: "database", level: 85, iconName: "HardDrive" },
  { id: "s18", name: "SQL", category: "database", level: 90, iconName: "Database" },
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: "p1",
    title: "Multi-Agent Coordination & MCP Hub",
    description: "An advanced orchestration system built with LangGraph and MCP, allowing independent agents to cooperate and access system operations dynamically.",
    longDescription: "Designed and implemented a distributed agent workspace where LLM-powered agents dynamically negotiate tasks, discover tools over Model Context Protocol (MCP) servers, and maintain visual state graphs. Built using Next.js, LangGraph, and Python agents.",
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60",
    tags: ["LangGraph", "MCP", "Python", "React", "Tailwind CSS"],
    githubUrl: "https://github.com",
    liveUrl: "https://demo.com",
    order: 1
  },
  {
    id: "p2",
    title: "FarmSetu - Agritech Platform",
    description: "A smart agritech dashboard integrating IoT sensor analytics, satellite image reports, and local supply chain mapping.",
    longDescription: "Developed scalable React dashboards and backend connectors for tracking crop health, farmer transactions, and localized micro-weather forecasts. Optimized queries to support real-time telemetry rendering.",
    thumbnail: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&auto=format&fit=crop&q=60",
    tags: ["React", "Node.js", "MongoDB", "Data Visualization", "IoT"],
    githubUrl: "https://github.com",
    liveUrl: "https://demo.com",
    order: 2
  },
  {
    id: "p3",
    title: "Hybrid RAG Pipeline with Auto-Reranking",
    description: "An enterprise RAG search system combining vector indices with sparse keyword retrievers, using cross-encoders to rank outputs.",
    longDescription: "Engineered document ingestion microservices using LangChain and FastAPI. Connected Pinecone vector stores and integrated custom Cohere/BGE reranker models to achieve 94% precision in semantic search responses.",
    thumbnail: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&auto=format&fit=crop&q=60",
    tags: ["LangChain", "Vector DB", "Python", "FastAPI", "Reranking"],
    githubUrl: "https://github.com",
    liveUrl: "https://demo.com",
    order: 3
  },
  {
    id: "p4",
    title: "EV Sales Dashboard & Cloud Analytics",
    description: "Cloud-native analytics dashboard visualizing global electric vehicle sales trends, charging grid loads, and state-wise adoptions.",
    longDescription: "Built PySpark pipelines on Databricks to clean and aggregate EV registry datasets (10M+ rows). Configured Azure Data Factory for orchestration and built an interactive dashboard displaying geographic growth charts.",
    thumbnail: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&auto=format&fit=crop&q=60",
    tags: ["Databricks", "PySpark", "Azure Data Factory", "SQL", "PowerBI"],
    githubUrl: "https://github.com",
    liveUrl: "https://demo.com",
    order: 4
  },
  {
    id: "p5",
    title: "Movizes - Interactive Media Search",
    description: "A gorgeous, cinematic web application leveraging vector search to find movies by abstract descriptions (semantic query matching).",
    longDescription: "Utilized OpenAI embeddings to vector-index 50,000+ movie descriptions. Integrated Framer Motion and TMDB API to display fluid movie sheets, trailer embeds, and aesthetic slider animations.",
    thumbnail: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&auto=format&fit=crop&q=60",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion", "Vector DB", "OpenAI"],
    githubUrl: "https://github.com",
    liveUrl: "https://demo.com",
    order: 5
  },
  {
    id: "p6",
    title: "Blinkit Sales Analysis System",
    description: "Big data pipeline and dashboard examining customer demographics, regional outlets, and product category revenues.",
    longDescription: "Processed complex transaction reports using SQL and PySpark to extract purchasing behaviors and item availability correlations. Provided interactive executive insights using a glassmorphic Next.js portal.",
    thumbnail: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=60",
    tags: ["PySpark", "SQL", "Next.js", "Tailwind CSS", "Data Analytics"],
    githubUrl: "https://github.com",
    liveUrl: "https://demo.com",
    order: 6
  }
];

export const INITIAL_EXPERIENCE: Experience[] = [
  {
    id: "e1",
    role: "AI & Full Stack Engineer",
    company: "ListenFirst Media",
    duration: "2024 - Present",
    iconText: "LF",
    points: [
      "Architected multi-agent workflows using LangGraph and LangChain to automate social media analytics ingestion, raising analysis efficiency by 40%.",
      "Designed and deployed enterprise-grade RAG systems over internal knowledge graphs using vector stores and hybrid dense-sparse search.",
      "Built clean, high-performance web dashboards in Next.js/TypeScript that render complex timeline metrics and AI-driven campaign recommendations.",
      "Optimized query runtimes for massive relational and non-relational database nodes, ensuring latency remains under 200ms."
    ]
  },
  {
    id: "e2",
    role: "Associate Data Engineer",
    company: "Datansh Solutions",
    duration: "2023 - 2024",
    iconText: "DS",
    points: [
      "Engineered end-to-end data ingestion pipelines on Azure utilizing Azure Data Factory, Databricks, and PySpark to clean multi-million row analytics events.",
      "Developed Kafka streaming adapters to process clickstream logs in real-time, feeding live dashboard displays.",
      "Implemented delta-lake table structures to support reliable ACID transactions for complex financial reports.",
      "Managed CI/CD deployments for data jobs using Docker and Azure Pipelines."
    ]
  },
  {
    id: "e3",
    role: "Data Engineer Intern",
    company: "Celebal Technologies",
    duration: "2022 - 2023",
    iconText: "CT",
    points: [
      "Authored custom SQL procedures and Big Data queries to optimize reporting speeds by 30% for retail clients.",
      "Assisted in configuring cloud server networks on Azure and automating resource provisioning via Terraform.",
      "Designed relational schemas and entity-relationship models for enterprise ERP software integrations."
    ]
  }
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: "a1",
    title: "DSA Mastery",
    description: "Solved over 3000+ data structures and algorithm problems across LeetCode, Codeforces, and GeeksforGeeks.",
    stat: "3000+ Problems",
    iconName: "Binary"
  },
  {
    id: "a2",
    title: "Poornima Ratna Award",
    description: "Conferred with the most prestigious academic and extracurricular honor for outstanding performance.",
    stat: "Poornima Ratna",
    iconName: "Award"
  },
  {
    id: "a3",
    title: "Gold Medalist",
    description: "Ranked 1st in the Department of Computer Science & Engineering for academic excellence throughout the degree program.",
    stat: "Gold Medal",
    iconName: "Trophy"
  },
  {
    id: "a4",
    title: "National Hackathon Win",
    description: "Led team of 4 to secure 1st place in the National Smart India Hackathon for an AI-based agritech solution.",
    stat: "1st Place",
    iconName: "Flame"
  }
];
