/**
 * Centralized Portfolio Data Configuration
 * Edit this file to update any content on your portfolio website.
 */

export const portfolioData = {
  personal: {
    name: "Nethravathi D",
    role: "Final-Year B.E. CSE Student & AI/Backend Developer",
    currentStatus: "Final-Year B.E. CSE • 9.11 CGPA",
    educationSummary: "B.E. in Computer Science and Engineering (2023 – 2027)",
    college: "T John Institute of Technology",
    tagline: "Building practical, reliable software with AI applications, backend APIs, and modern full-stack technologies.",
    
    // Student positioning
    bioParagraphs: [
      "I am a final-year B.E. Computer Science and Engineering student (graduating 2027) at T John Institute of Technology with a 9.11 CGPA through the 6th semester.",
      "I have hands-on experience building AI applications and backend APIs through internships and academic projects using Python, Java, FastAPI, NestJS, TypeScript, SQL, RAG, and agentic AI frameworks (LangChain, LangGraph). I am seeking an entry-level software engineering role to build practical, reliable software."
    ],

    highlights: [
      { id: "1", title: "B.E. CSE (2027)", desc: "9.11/10 CGPA (6th Sem)" },
      { id: "2", title: "Backend & APIs", desc: "FastAPI, NestJS, SQL" },
      { id: "3", title: "Agentic AI", desc: "LangChain, LangGraph, RAG" },
      { id: "4", title: "Full-Stack Dev", desc: "React.js & TypeScript" }
    ],

    socialLinks: {
      github: "https://github.com/Nethravathi-24",
      linkedin: "https://www.linkedin.com/in/nethravathi-d24/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BEUVWH4VnSZ2wSAw2vVeoFw%3D%3D",
      email: "mailto:nethravathid490@gmail.com",
      emailRaw: "nethravathid490@gmail.com",
      phone: "+91 9980410074"
    },

    profileImage: "/profile.jpg",
    resumeUrl: "/resume.pdf"
  },

  skills: [
    {
      category: "PROGRAMMING LANGUAGES",
      skills: ["C", "Python", "Java", "TypeScript", "JavaScript"]
    },
    {
      category: "WEB & BACKEND",
      skills: ["HTML5", "CSS", "React.js", "FastAPI", "NestJS", "Node.js", "Prisma ORM", "RESTful APIs"]
    },
    {
      category: "DATABASES",
      skills: ["SQL", "MySQL", "SQLite", "PostgreSQL", "DBMS Fundamentals"]
    },
    {
      category: "AI & GENERATIVE AI",
      skills: ["LangChain", "LangGraph", "Retrieval-Augmented Generation (RAG)", "Agentic AI", "Prompt Engineering", "Explainable AI (XAI)", "Ollama"]
    },
    {
      category: "DEVOPS & CLOUD",
      skills: ["Cloud Computing", "Kubernetes", "Docker", "Minikube", "kubectl", "Microsoft Azure"]
    },
    {
      category: "TOOLS & CONCEPTS",
      skills: ["Git", "GitHub", "VS Code", "Eclipse", "Jupyter Notebook", "Excel", "API Testing (Swagger UI)", "Software Testing", "Linux Basics"]
    }
  ],

  projects: [
    {
      id: "rag-customer-support",
      name: "RAG-Based Customer Support Bot",
      subtitle: "Innomatics internship project",
      period: "May 2026",
      category: "AI/ML",
      technologies: ["Python", "LangChain", "LangGraph", "RAG", "Ollama", "REST APIs"],
      description: "Developed an AI-powered customer support system using Retrieval-Augmented Generation (RAG) for query answering, with integrated backend APIs for query handling and response generation.",
      features: [
        "Document ingestion & vector embeddings",
        "LangChain & LangGraph RAG pipeline orchestration",
        "Backend API integration for query handling & response generation",
        "Context-aware grounded query responses"
      ],
      githubUrl: "https://github.com/Nethravathi-24/RAG-Based-Customer-Support-Bot",
      liveUrl: "#",
      featured: true,
      interactiveDisplay: {
        categoryTag: "AI / RAG / LANGCHAIN",
        windowTitle: "RAG_AI_CUSTOMER_SUPPORT // CHROMADB_OLLAMA_LLM",
        statusText: "Vector Store: Ready",
        inputLabel: "Knowledge Base Search Query:",
        inputContent: "User Query: \"How do I configure API webhook retries?\"\nChromaDB Vector Store: Retreived Top-3 Embedding Chunks (Similarity: 0.94)\nContext Chunk: \"Section 4.2: Webhooks use exponential backoff...\"",
        outputLabel: "Grounded Ollama LLM Response:",
        outputContent: "AI Assistant (Synthesized with KB):\n\"According to Section 4.2: Webhooks use exponential backoff with a maximum of 5 retry cycles before pushing to the Dead Letter Queue.\""
      }
    },
    {
      id: "aiops-k8s",
      name: "Agentic AI-Ops Assistant for Kubernetes Clusters",
      period: "Apr 2026",
      category: "DevOps",
      technologies: ["Python", "Agentic AI", "Kubernetes", "Docker", "Minikube", "kubectl"],
      description: "Built an AI-powered monitoring and failure detection system for Kubernetes clusters with log-based root cause analysis and real-time dashboard visualization.",
      features: [
        "Kubernetes cluster monitoring & failure detection",
        "Automated log-based root cause analysis (RCA)",
        "Real-time incident & cluster health dashboard visualization",
        "Minikube & kubectl operational workflow integration"
      ],
      githubUrl: "https://github.com/Nethravathi-24/AIOps-Kubernetes-Agent",
      liveUrl: "https://dual-404-ai-ops-kubernetes-agent.onrender.com/",
      featured: true,
      interactiveDisplay: {
        categoryTag: "DEVOPS / KUBERNETES / AIOPS",
        windowTitle: "AIOPS_KUBERNETES_AGENT // KUBECTL_STDOUT",
        statusText: "Agent Monitoring Active",
        inputLabel: "Kubectl Event Telemetry Stream:",
        inputContent: "[14:02:11] Event: Pod/auth-api-89f4b Status: CrashLoopBackOff\n[14:02:12] stdout: Fatal: Memory limit exceeded (Exit Code 137)\n[14:02:12] Agentic AI Log Parser -> Analyzing Stacktrace",
        outputLabel: "Agentic Root Cause Diagnosis:",
        outputContent: "[Agentic RCA Diagnostic Report]:\n• Cause: Out Of Memory (OOMKilled) during peak payload processing.\n• Recommended Fix: Increase container limits in deployment.yaml:\n  resources.limits.memory: 512Mi -> 1Gi"
      }
    },
    {
      id: "library-mgmt-fastapi",
      name: "Library Management System",
      period: "Feb 2026",
      category: "Backend",
      technologies: ["Python", "FastAPI", "SQLite", "RESTful APIs", "Pydantic", "Swagger UI"],
      description: "Built RESTful APIs with FastAPI to manage book and user records with CRUD operations on a SQLite database, implementing API routing and endpoint testing using Swagger UI.",
      features: [
        "Book & user record management with SQLite CRUD operations",
        "RESTful API routing, issuing & returning workflows",
        "Pydantic schema data validation & error handling",
        "Interactive endpoint testing using Swagger UI"
      ],
      githubUrl: "https://github.com/Nethravathi-24/LibraryManagementSystem-FastAPI",
      liveUrl: "#",
      featured: true,
      interactiveDisplay: {
        categoryTag: "PYTHON / FASTAPI / SQLITE",
        windowTitle: "FASTAPI_LIBRARY_REST_SERVICES // SWAGGER_DOCS",
        statusText: "FastAPI Service: Active",
        inputLabel: "FastAPI Routes & SQLite CRUD Operations:",
        inputContent: "GET  /api/v1/books        -> List all indexed books\nPOST /api/v1/users        -> Register user record in SQLite\nPOST /api/v1/issue        -> Issue book with Pydantic validation\nPOST /api/v1/return       -> Return book & update availability",
        outputLabel: "Response 200 OK (Swagger UI):",
        outputContent: "{\n  \"status\": \"success\",\n  \"book_id\": \"BK-9021\",\n  \"title\": \"RESTful Microservices with FastAPI\",\n  \"issued_to\": \"Nethravathi D\",\n  \"data_validation\": \"Pydantic Verified\",\n  \"storage\": \"SQLite Database\"\n}"
      }
    },
    {
      id: "reunite",
      name: "Reunite Lost and Found – Web Application",
      period: "Nov 2025",
      category: "Full Stack",
      technologies: ["React", "JavaScript", "HTML5", "CSS", "Node.js", "Socket.IO"],
      description: "Developed a web application for reporting and tracking lost and found items, designing user interface pages and implementing form-based data entry, geolocation matching, and real-time notifications.",
      features: [
        "Lost & found item reporting and tracking workflows",
        "Designed UI pages with form-based data entry",
        "Geolocation & interactive campus map markers",
        "Real-time chat messaging & instant notifications"
      ],
      githubUrl: "https://github.com/Nethravathi-24/ReUNITE-lost-found-portal",
      liveUrl: "#",
      featured: true,
      interactiveDisplay: {
        categoryTag: "FULL STACK / REALTIME SOCKET",
        windowTitle: "REUNITE_PORTAL // SOCKET_IO_CHAT",
        statusText: "Live WebSockets Active",
        inputLabel: "Real-Time Geolocation & Match Stream:",
        inputContent: "[Socket.IO] New Lost Item Event: \"MacBook Pro M2\"\n[GPS] Radius Match: T. John Campus Block-B (0.02km)\n[AI Engine] Image Vector Match Confidence: 96.8%",
        outputLabel: "System Handover Notification:",
        outputContent: "[Match Notification Sent]:\nFounder: \"Student #4092\" <-> Owner: \"Nethravathi D\"\nStatus: Item claim verification pending admin approval."
      }
    },
    {
      id: "ai-code-review-assistant",
      name: "AI Code Review Assistant",
      category: "AI/ML",
      technologies: ["Python", "Streamlit", "LangChain", "LLM", "AI"],
      description: "An automated AI code review assistant built with Python and Streamlit that analyzes code snippets, detects bugs and security vulnerabilities, suggests performance optimizations, and provides actionable code refactoring feedback.",
      features: [
        "Automated code quality & bug detection",
        "AI-powered refactoring & performance tuning",
        "Interactive Streamlit web application",
        "Multi-language code parsing & feedback"
      ],
      githubUrl: "https://github.com/Nethravathi-24/AI-CODE-REVIEW-ASSISSTANT",
      liveUrl: "https://ai-code-review-assisstant.streamlit.app/",
      featured: false,
      interactiveDisplay: {
        categoryTag: "STREAMLIT / LLM / CODE REVIEW",
        windowTitle: "AI_CODE_REVIEW_ASSISTANT // STREAMLIT_APP",
        statusText: "Streamlit App Ready",
        inputLabel: "Python Code Submitted for AI Review:",
        inputContent: "def process_user_data(data):\n    res = []\n    for i in range(len(data)):\n        if data[i]['status'] == 'active':\n            res.append(data[i]['id'])\n    return res",
        outputLabel: "AI Assistant Feedback & Refactoring:",
        outputContent: "[AI Code Reviewer - 0 Bugs | 2 Performance Optimizations]:\n• Warning: Avoid range(len()) indexing. Use direct iteration or list comprehension.\n• Refactor: return [item['id'] for item in data if item.get('status') == 'active']\n• Speedup: ~3.2x faster execution & O(1) space complexity."
      }
    },
    {
      id: "digital-wallet-sim",
      name: "Digital Wallet Simulator",
      category: "Java",
      technologies: ["Java", "JDBC", "MySQL"],
      description: "A Java-based digital wallet simulation demonstrating database connectivity, transactions, and core wallet operations.",
      features: [
        "User account creation & balance management",
        "ACID-compliant fund transfer simulation",
        "JDBC database interaction layer",
        "Transaction history reporting"
      ],
      githubUrl: "https://github.com/Nethravathi-24/Digital-Wallet-Simulator",
      liveUrl: "#",
      featured: false,
      interactiveDisplay: {
        categoryTag: "JAVA / JDBC / MYSQL",
        windowTitle: "DIGITAL_WALLET_SIMULATOR // JDBC_TRANSACTIONS",
        statusText: "Database Connected",
        inputLabel: "ACID Transaction Execution Log:",
        inputContent: "[JDBC] Connection Established: MySQL localhost:3306/wallet_db\n[Tx-1092] START TRANSACTION;\n[Tx-1092] UPDATE accounts SET balance = balance - 500 WHERE id = 101;\n[Tx-1092] UPDATE accounts SET balance = balance + 500 WHERE id = 204;",
        outputLabel: "Transaction Verification Result:",
        outputContent: "[Response 200 OK (JDBC Commit)]:\n{\n  \"status\": \"SUCCESS\",\n  \"transaction_id\": \"TX-1092\",\n  \"transferred\": 500,\n  \"sender_id\": 101,\n  \"receiver_id\": 204,\n  \"acid_verified\": true\n}"
      }
    }
  ],

  finalYearProject: {
    title: "Cognitive Early Burnout Analysis Using Explainable AI",
    badge: "Academic Research Showcase",
    awardBadge: "Best Paper Award — IC-RATE 2026",
    awardDetail: "Awarded Best Paper / Poster Presentation at the 2nd International Conference on Recent Advancements in Technology and Engineering (IC-RATE 2026) on Nov 4, 2026.",
    concept: "An AI/ML-based research-oriented system focused on analyzing relevant behavioral/work-related indicators and predicting possible early signs of burnout while using Explainable AI techniques to make model predictions easier to understand.",
    disclaimer: "Note: This is an engineering research model designed for feature attribution and predictive risk indicators. It does not provide medical diagnoses or clinical evaluation.",
    keyAreas: [
      {
        title: "Data Processing",
        desc: "Structuring and preprocessing behavioral and work-related performance indicators for analysis."
      },
      {
        title: "Machine Learning",
        desc: "Developing predictive classification models to identify risk patterns across indicator sets."
      },
      {
        title: "Prediction & Indicators",
        desc: "Evaluating multi-factorial risk scores using non-invasive computational metrics."
      },
      {
        title: "Explainable AI (XAI)",
        desc: "Implementing SHAP/LIME style attribution techniques to explain model decision logic transparently."
      },
      {
        title: "Model Interpretability",
        desc: "Creating readable visual reports so non-technical stakeholders can comprehend prediction rationale."
      }
    ]
  },

  experience: [
    {
      company: "XCEL Corp",
      role: "Techie Elite Program Participant, Conversational AI Team",
      period: "Aug 2026 – Present",
      description: "Participating in an industry-oriented technical program focused on practical software development and enterprise conversational AI team projects.",
      highlights: [
        "Participating in an industry-oriented technical program focused on practical software development and team projects.",
        "Working in a team of approximately 10 to develop an enterprise conversational AI application using React.js.",
        "Contributing to frontend UI implementation and planning integration with AI-powered chat services."
      ],
      skills: ["React.js", "Conversational AI", "Frontend UI", "Team Collaboration"]
    },
    {
      company: "CCI",
      role: "Software Development Intern",
      period: "Jul 2026 – Sep 2026",
      description: "Contributed to a team-built CRM/HRMS application with a NestJS, TypeScript, Prisma ORM, and PostgreSQL backend.",
      highlights: [
        "Contributed to a team-built CRM/HRMS application with a NestJS, TypeScript, Prisma ORM, and PostgreSQL backend.",
        "Worked on a backend lead-import API (POST /api/v1/leads/import) for CSV/XLSX file processing and data integration.",
        "Collaborated with the development team using Git within a modular codebase."
      ],
      skills: ["NestJS", "TypeScript", "Prisma ORM", "PostgreSQL", "REST APIs", "Git"]
    },
    {
      company: "Innomatics Research Lab",
      role: "Agentic AI Intern",
      period: "Feb 2026 – May 2026",
      description: "Built agentic AI applications using LangChain and LangGraph, using RAG to ground responses in retrieved information.",
      highlights: [
        "Built agentic AI applications using LangChain and LangGraph, using RAG to ground responses in retrieved information.",
        "Developed a RAG-based customer support bot focused on intelligent agents and retrieval systems."
      ],
      skills: ["LangChain", "LangGraph", "RAG", "Agentic AI", "Retrieval Systems"]
    },
    {
      company: "COMEDKARES",
      role: "Student Project Contributor",
      period: "Sep 2024 – Nov 2024",
      description: "Built Arduino-based prototypes with sensors and actuators using basic embedded programming and hardware interfacing.",
      highlights: [
        "Built Arduino-based prototypes with sensors and actuators using basic embedded programming and hardware interfacing."
      ],
      skills: ["Arduino", "Embedded Systems", "Hardware Interfacing", "Sensors & Actuators"]
    }
  ],

  education: [
    {
      level: "Bachelor of Engineering",
      degree: "B.E. in Computer Science and Engineering",
      institution: "T John Institute of Technology",
      location: "Bengaluru, India",
      period: "2023 – 2027",
      status: "CGPA: 9.11/10",
      description: "Final-year undergraduate student (9.11 CGPA through 6th semester) building strong foundations in software design, algorithms, database architectures, backend APIs, and artificial intelligence.",
      coreSubjects: [
        "Data Structures & Algorithms",
        "Database Management Systems",
        "Operating Systems",
        "Computer Networks",
        "Software Engineering",
        "Artificial Intelligence"
      ]
    },
    {
      level: "Pre-University",
      degree: "Pre-University Course (PUC)",
      institution: "Holy Spirit PU College",
      location: "Bengaluru, India",
      period: "2021 – 2023",
      status: "Percentage: 92%"
    },
    {
      level: "Secondary School",
      degree: "SSLC (Class X)",
      institution: "Gold Moon Academy",
      location: "Bengaluru, India",
      period: "2021",
      status: "Percentage: 93%"
    }
  ],

  achievements: [
    {
      title: "Best Paper / Poster Presentation – IC-RATE 2026",
      domain: "2nd International Conference on RATE-2026 • Nov 4, 2026",
      description: "Awarded Best Paper / Poster Presentation for \"AI-Based Cognitive Burnout Early Warning System\" at the 2nd International Conference on Recent Advancements in Technology and Engineering (IC-RATE 2026), organized by T. John Institute of Technology.",
      badge: "Best Paper Award",
      photos: [
        {
          src: "/awards/icrate-2026-award.jpg",
          label: "Award Ceremony",
          caption: "Receiving the Best Paper Award on stage at IC-RATE 2026"
        },
        {
          src: "/awards/icrate-2026-presentation.jpg",
          label: "Paper Presentation",
          caption: "Presenting the AI-Based Cognitive Burnout Early Warning System abstract at IC-RATE 2026"
        },
        {
          src: "/awards/icrate-2026-certificate.jpg",
          label: "Certificate",
          caption: "Certificate of Achievement — Best Paper / Poster Presentation, IC-RATE 2026 (Nov 4, 2026)"
        }
      ]
    },
    {
      title: "Hack2Hire 1.0 (Nile Secure) Hackathon – 4th Place",
      domain: "Agentic AI & Kubernetes • Apr 16–29, 2026",
      description: "Achieved 4th position among Top 50 participants in the Hack2Hire 1.0 hiring-focused hackathon (Nile Secure & T. John Institute of Technology) by building an Agentic AI solution for Kubernetes clusters.",
      badge: "4th Place • Top 50",
      photos: [
        {
          src: "/awards/hack2hire-certificate.jpg",
          label: "Certificate of Excellence",
          caption: "Hack2Hire 1.0 Certificate of Excellence — 4th Position among Top 50 Participants (Apr 16–29, 2026, Nile Secure & T. John Institute of Technology)"
        }
      ]
    },
    {
      title: "Indian Skill Development Competition – State-Level (Zonal)",
      domain: "Domain: Software Testing",
      description: "Participated in the State-Level (Zonal) Indian Skill Development Competition in Software Testing, demonstrating structured QA and testing methodologies.",
      badge: "State-Level (Zonal)"
    },
    {
      title: "SHE INNOVATES VRIF VTU",
      domain: "6-Day Residential Bootcamp",
      description: "Attended a highly competitive 6-day residential technology and innovation bootcamp hosted at VTU Main Campus, Belagavi.",
      badge: "VTU Main Campus, Belagavi"
    }
  ],

  publications: [
    {
      id: "ijsred-2026",
      title: "Cognitive Burnout Early Warning System Using Explainable AI and Conversational Assistant",
      journal: "International Journal of Scientific Research and Engineering Development (IJSRED)",
      year: "2026",
      badge: "Peer-Reviewed Research Paper",
      domain: "Explainable AI (XAI) & LLM Conversational Agents",
      abstract: "Developed a predictive machine learning framework evaluating multi-factorial behavioral and workload stress indicators to detect early cognitive burnout patterns. Features SHAP interpretability layers paired with a conversational assistant for non-invasive early warning guidance.",
      highlights: [
        "Multi-factorial computational risk scoring engine",
        "Feature-level SHAP explainability & feature attribution",
        "Contextual LLM conversational agent interface",
        "Non-clinical early warning indicator analytics"
      ],
      link: "#"
    }
  ],

  architectures: [
    {
      id: "rag-pipeline",
      title: "RAG & Agentic Knowledge Retrieval Pipeline",
      subtitle: "LangChain + LangGraph + Ollama LLM Architecture",
      badge: "AI Agent System Design",
      description: "End-to-end stateful retrieval-augmented generation pipeline with document vectorization, semantic similarity search, and agentic decision routing.",
      steps: [
        { num: "01", title: "Document Ingestion", desc: "PDF & document parsing with recursive character text chunking" },
        { num: "02", title: "Vector Embeddings", desc: "Generating semantic vector representations stored in a local vector database" },
        { num: "03", title: "LangGraph Agent Router", desc: "Stateful Graph node deciding whether to trigger vector retrieval or direct answer synthesis" },
        { num: "04", title: "Grounded LLM Response", desc: "Ollama LLM synthesizing answer strictly grounded on retrieved source passages" }
      ]
    },
    {
      id: "aiops-k8s",
      title: "AIOps Kubernetes Failure Detection & Root Cause Analysis",
      subtitle: "Agentic AI + kubectl Event Telemetry",
      badge: "Cloud & DevOps Architecture",
      description: "Autonomous monitoring agent watching containerized Kubernetes workloads, parsing pod stdout/stderr logs, and performing AI root cause diagnosis.",
      steps: [
        { num: "01", title: "Cluster Telemetry", desc: "Streaming pod events, container health metrics, and API status via kubectl" },
        { num: "02", title: "Log Anomaly Parser", desc: "Pattern extraction & error classification for crash loops, OOM, and pending pods" },
        { num: "03", title: "Agentic Diagnosis", desc: "LLM agent analyzing stack traces to pinpoint root cause & cluster misconfigurations" },
        { num: "04", title: "Dashboard & Remediation", desc: "Visualizing incident timeline & generating shell commands for cluster recovery" }
      ]
    }
  ]
};
