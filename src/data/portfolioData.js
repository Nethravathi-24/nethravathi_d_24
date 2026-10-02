/**
 * Centralized Portfolio Data Configuration
 * Edit this file to update any content on your portfolio website.
 */

export const portfolioData = {
  personal: {
    name: "Nethravathi D",
    role: "Computer Science & Engineering Student",
    currentStatus: "4th Year B.E. CSE Student",
    educationSummary: "B.E. Computer Science & Engineering",
    college: "T. John Institute of Technology",
    tagline: "Building practical software solutions with AI, full-stack development, and modern technologies.",
    
    // Student positioning
    bioParagraphs: [
      "I am a Computer Science and Engineering student interested in software development, artificial intelligence, full-stack development, and building practical technology solutions.",
      "My academic journey and hands-on projects focus on developing usable web applications, integrating AI capabilities like RAG and Explainable AI, and mastering fundamental software engineering practices."
    ],

    highlights: [
      { id: "1", title: "CSE Student", desc: "4th Year B.E. Candidate" },
      { id: "2", title: "Project Builder", desc: "Full-Stack & Web Apps" },
      { id: "3", title: "AI Enthusiast", desc: "RAG, XAI & Prompting" },
      { id: "4", title: "Full-Stack Learner", desc: "React, Node & Python" }
    ],

    socialLinks: {
      github: "https://github.com/Nethravathi-24",
      linkedin: "https://www.linkedin.com/in/nethravathi-d24/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BEUVWH4VnSZ2wSAw2vVeoFw%3D%3D",
      email: "mailto:nethravathid490@gmail.com",
      emailRaw: "nethravathid490@gmail.com"
    },

    profileImage: "/profile.jpg",
    resumeUrl: "/resume.pdf"
  },

  skills: [
    {
      category: "PROGRAMMING",
      skills: ["Python", "Java", "JavaScript", "C"]
    },
    {
      category: "FRONTEND",
      skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"]
    },
    {
      category: "BACKEND",
      skills: ["Node.js", "FastAPI", "Flask"]
    },
    {
      category: "DATABASE",
      skills: ["MySQL", "MongoDB", "SQLite", "PostgreSQL", "Firebase"]
    },
    {
      category: "AI / ML",
      skills: ["AI/ML fundamentals", "Explainable AI", "LangChain", "LangGraph", "RAG", "Agentic AI", "Prompt Engineering", "Ollama"]
    },
    {
      category: "DEVOPS / CLOUD",
      skills: ["Docker", "Kubernetes", "Minikube", "kubectl", "Microsoft Azure", "Cloud Computing"]
    },
    {
      category: "TOOLS & CONCEPTS",
      skills: ["Git", "GitHub", "VS Code", "REST APIs", "Swagger UI", "Jupyter Notebook", "Linux", "Software Testing", "Antigravity"]
    }
  ],

  projects: [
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
      featured: true,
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
      id: "reunite",
      name: "ReUNITE – Lost & Found Portal",
      category: "Full Stack",
      technologies: ["React", "JavaScript", "HTML", "CSS", "Node.js", "Socket.IO"],
      description: "A smart lost-and-found platform designed for colleges and public spaces. Users can report lost or found items, upload images, use geolocation, communicate through chat, and receive notifications. The system supports AI-assisted matching of lost and found items.",
      features: [
        "Lost item posting & details",
        "Found item posting with verification",
        "Image upload capability",
        "Geolocation & interactive map markers",
        "Real-time chat messaging",
        "Instant user notifications",
        "AI-assisted matching concepts",
        "Admin control dashboard"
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
      id: "aiops-k8s",
      name: "AIOps Kubernetes Agent",
      category: "DevOps",
      technologies: ["Python", "AI", "Kubernetes", "Docker", "Minikube", "kubectl"],
      description: "An AI-assisted Kubernetes operations project designed to monitor containerized workloads, identify operational issues, and assist with troubleshooting.",
      features: [
        "Container & cluster status monitoring",
        "Automated log parsing & error detection",
        "AI troubleshooting recommendations",
        "Minikube local cluster integration"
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
      id: "rag-customer-support",
      name: "RAG-Based Customer Support Bot",
      category: "AI/ML",
      technologies: ["Python", "LangChain", "Ollama", "RAG"],
      description: "A retrieval-augmented customer support assistant that uses a knowledge base to provide contextual responses.",
      features: [
        "Document ingestion & vector embeddings",
        "LangChain RAG pipeline orchestration",
        "Local LLM inference via Ollama",
        "Context-aware query responses"
      ],
      githubUrl: "https://github.com/Nethravathi-24/RAG-Based-Customer-Support-Bot",
      liveUrl: "#",
      featured: false,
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
    },
    {
      id: "library-mgmt-fastapi",
      name: "Library Management System (FastAPI)",
      category: "Backend",
      technologies: ["Python", "FastAPI", "REST API", "Pydantic", "Swagger UI", "Uvicorn"],
      description: "A RESTful Library Management System built using FastAPI that allows users to manage books, issue and return them, and perform search and count operations. Demonstrates core backend concepts including API design, data validation, and in-memory data handling.",
      features: [
        "Book catalog management & RESTful CRUD endpoints",
        "Book issuing, returning & status tracking workflows",
        "Search & statistical count aggregation APIs",
        "Pydantic schema data validation & Swagger UI docs"
      ],
      githubUrl: "https://github.com/Nethravathi-24/LibraryManagementSystem-FastAPI",
      liveUrl: "#",
      featured: true,
      interactiveDisplay: {
        categoryTag: "PYTHON / FASTAPI / REST API",
        windowTitle: "FASTAPI_LIBRARY_REST_SERVICES // SWAGGER_DOCS",
        statusText: "FastAPI Service: Active",
        inputLabel: "FastAPI Routes & Pydantic Validation:",
        inputContent: "GET  /api/v1/books        -> List all indexed books\nPOST /api/v1/issue        -> Issue book with Pydantic payload validation\nPOST /api/v1/return       -> Return book & update availability\nGET  /api/v1/stats/count -> Get category count statistics",
        outputLabel: "Response 200 OK (Swagger UI / Postman):",
        outputContent: "{\n  \"status\": \"success\",\n  \"book_id\": \"BK-9021\",\n  \"title\": \"RESTful Microservices with FastAPI\",\n  \"issued_to\": \"Nethravathi D\",\n  \"data_validation\": \"Pydantic Verified\",\n  \"storage\": \"In-Memory Data Handler\"\n}"
      }
    }
  ],

  finalYearProject: {
    title: "Cognitive Early Burnout Analysis Using Explainable AI",
    badge: "Academic Research Showcase",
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
      company: "INNOMATICS RESEARCH LAB",
      role: "Agentic AI Intern",
      period: "Feb 2026 – May 2026",
      description: "Worked on Agentic AI applications using LangChain, RAG and LangGraph, building intelligent customer support agents.",
      highlights: [
        "Worked on Agentic AI applications using LangChain, RAG and LangGraph.",
        "Built RAG Based Customer Support Bot focused on intelligent agents and retrieval systems."
      ],
      skills: ["Agentic AI", "LangChain", "RAG", "LangGraph", "Retrieval Systems"]
    },
    {
      company: "COMEDKARES",
      role: "Student Project Contributor",
      period: "Sep 2024 - Nov 2024",
      description: "Built Arduino-based prototypes with sensors and actuators, implementing basic embedded programming and hardware interfacing.",
      highlights: [
        "Built Arduino-based prototypes with sensors and actuators",
        "Implemented basic embedded programming and hardware interfacing"
      ],
      skills: ["Arduino", "Embedded Systems", "Hardware Interfacing", "Sensors & Actuators"]
    },
    {
      company: "IN-BIOT Private Limited",
      role: "Microsoft Azure AI Fundamentals Intern",
      period: "Mar 2024 - Dec 2024",
      description: "Completed internship modules focusing on Microsoft Azure AI Fundamentals, cloud computing principles, and AI solution architectures.",
      highlights: [
        "Completed internship training on Microsoft Azure AI Fundamentals and cloud concepts.",
        "Gained practical exposure to Azure AI services, machine learning fundamentals, and cloud platform workflows."
      ],
      skills: ["Microsoft Azure", "Azure AI", "Cloud Computing", "AI Fundamentals"],
      certificates: [
        { name: "AZURE AI FUNDAMENTALS", file: "/certificates/microsoft ai 2nd sem.pdf" },
        { name: "MICROSOFT AZURE FUNDAMENTALS (AZ-900)", file: "/certificates/microsoft azure 3rd sem.pdf" }
      ]
    }
  ],

  education: [
    {
      degree: "B.E. Computer Science & Engineering",
      institution: "T. John Institute of Technology",
      status: "Current: 4th Year B.E. CSE Student",
      description: "Building strong foundations in computer science core principles, software design, algorithms, database architectures, and artificial intelligence.",
      coreSubjects: [
        "Data Structures & Algorithms",
        "Database Management Systems",
        "Operating Systems",
        "Computer Networks",
        "Software Engineering",
        "Artificial Intelligence"
      ]
    }
  ],

  achievements: [
    {
      title: "Hack2Hire 1.0 (Nile Secure) Hackathon – 4th Place",
      domain: "Category: Agentic AI & DevOps",
      description: "Secured 4th place in the Hack2Hire 1.0 national hackathon by developing an Agentic AI assistant for Kubernetes clusters & AIOps.",
      badge: "4th Place Winner"
    },
    {
      title: "Karnataka Skill Olympics – District Level Competition 2025",
      domain: "Domain: Software Testing",
      description: "Participated and showcased software testing methodologies, quality assurance practices, and structured test execution.",
      badge: "District Level 2025"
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
