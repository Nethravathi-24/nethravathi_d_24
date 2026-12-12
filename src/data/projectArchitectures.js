/**
 * Project-specific System Architecture Data
 * Verified against actual project repositories, tech stacks, and features.
 */

export const projectArchitectures = {
  "ai-code-review-assistant": {
    id: "ai-code-review-assistant",
    projectName: "AI Code Review Assistant",
    categoryBadge: "AI/ML // STREAMLIT + LANGCHAIN",
    subtitle: "Automated Static & LLM Code Quality Inspection Pipeline",
    overview: "A lightweight, modular AI inspection architecture. Developers submit multi-language code snippets through a Streamlit UI. LangChain formats prompt templates with language-specific linting heuristics and feeds them to an LLM, generating structured bug analysis, security audits, and optimized code refactoring diffs.",
    diagram: {
      nodes: [
        {
          id: "client",
          name: "Developer Client",
          type: "Client UI",
          icon: "Terminal",
          desc: "Code editor input & language selector"
        },
        {
          id: "frontend",
          name: "Streamlit UI Engine",
          type: "Presentation Layer",
          icon: "Globe",
          desc: "Interactive session state & reactive rendering"
        },
        {
          id: "orchestrator",
          name: "LangChain Pipeline",
          type: "AI Orchestration",
          icon: "Workflow",
          desc: "Prompt templates & context construction"
        },
        {
          id: "llm",
          name: "LLM Inference Engine",
          type: "Model Layer",
          icon: "Cpu",
          desc: "Semantic bug detection & code optimization"
        },
        {
          id: "parser",
          name: "Structured Output Parser",
          type: "Response Formatter",
          icon: "Layers",
          desc: "Markdown diffs, complexity & security flags"
        }
      ],
      connections: [
        { from: "client", to: "frontend", label: "Code Snippet" },
        { from: "frontend", to: "orchestrator", label: "Structured Payload" },
        { from: "orchestrator", to: "llm", label: "Contextual Prompts" },
        { from: "llm", to: "parser", label: "Raw Code Feedback" },
        { from: "parser", to: "frontend", label: "Formatted Review" }
      ]
    },
    components: [
      {
        name: "Streamlit Presentation Interface",
        role: "Frontend & Execution Host",
        tech: "Python, Streamlit",
        details: "Renders the interactive web application, captures user code input, handles session state across rerun cycles, and formats the AI review with colored markdown and syntax-highlighted code blocks."
      },
      {
        name: "LangChain Prompt & Chain Orchestrator",
        role: "Prompt Construction & Context Routing",
        tech: "LangChain, Python",
        details: "Assembles custom review prompt templates enforcing guidelines: bug detection, security vulnerabilities (OWASP top concerns), PEP8/best-practice styling, and time/space complexity optimization."
      },
      {
        name: "LLM Semantic Analysis Core",
        role: "Inference & Code Reasoning",
        tech: "LLM API / Python Client",
        details: "Performs deep contextual reasoning on the submitted abstract syntax structure, detecting edge-case logical errors (e.g., index out of bounds, memory leaks, unhandled exceptions) and authoring idiomatic code replacements."
      },
      {
        name: "Structured Output & Diff Parser",
        role: "Categorization & Metrics Layer",
        tech: "Python String Parser & Regex",
        details: "Standardizes raw model responses into categorized cards: Bug Alerts, Security Warnings, Performance Benchmarks, and Diff Previews for instant readability."
      }
    ],
    dataFlow: [
      { step: "01", action: "User Code Submission", detail: "Developer pastes code into Streamlit and configures analysis parameters (e.g., target language, review depth)." },
      { step: "02", action: "Prompt Template Assembly", detail: "LangChain injects the raw code into a structured prompt with few-shot instructions and strict review categories." },
      { step: "03", action: "LLM Static & Semantic Scan", detail: "The model analyzes logical flow, detects anti-patterns (such as range(len()) indexing), and generates refactored snippets." },
      { step: "04", action: "Parsing & UI Visualization", detail: "Streamlit renders categorized tabs with color-coded severity badges and copy-pasteable refactored code." }
    ],
    technologies: ["Python", "Streamlit", "LangChain", "LLM APIs", "Markdown Diffs"],
    designDecisions: [
      {
        title: "Streamlit over Heavy SPA Frameworks",
        rationale: "Allows pure-Python development and rapid iterations without frontend build pipelines, keeping the AI code review tool fast and maintainable."
      },
      {
        title: "Prompt Decoupling with LangChain",
        rationale: "Separates review logic from inference calls, allowing seamless swapping of underlying LLM models without rewriting UI or business logic."
      },
      {
        title: "Structured Category Output Enforcement",
        rationale: "Prevents noisy, unstructured LLM outputs by forcing separation into Bugs, Security, Performance, and Refactoring."
      }
    ]
  },

  "reunite": {
    id: "reunite",
    projectName: "Reunite Lost and Found – Web Application",
    categoryBadge: "FULL STACK // REACT + WEBSOCKETS",
    subtitle: "Real-Time Campus Lost & Found Matching & Verification System",
    overview: "A distributed full-stack architecture built to manage lost and found property across college campuses. React handles client interactions, Node.js/Express manages RESTful item cataloging, Socket.IO provides bi-directional real-time chat for claims, and geolocation coordinates restrict matches to relevant campus buildings.",
    diagram: {
      nodes: [
        {
          id: "client",
          name: "React Single Page App",
          type: "Client Layer",
          icon: "Globe",
          desc: "Item reporting, interactive map & live chat"
        },
        {
          id: "api_gateway",
          name: "Express API & Router",
          type: "REST Services",
          icon: "Server",
          desc: "Item CRUD, auth verification & image upload"
        },
        {
          id: "socket_server",
          name: "Socket.IO Gateway",
          type: "Real-Time Engine",
          icon: "Workflow",
          desc: "Event broadcasting & instant owner-finder chat"
        },
        {
          id: "matching_engine",
          name: "Geolocation & Match Filter",
          type: "Logic Layer",
          icon: "Layers",
          desc: "Radius proximity, category & visual attribute matching"
        },
        {
          id: "storage",
          name: "Database & Media Store",
          type: "Persistence Layer",
          icon: "Database",
          desc: "Item listings, claim audit trails & user logs"
        }
      ],
      connections: [
        { from: "client", to: "api_gateway", label: "HTTP REST / Item Post" },
        { from: "client", to: "socket_server", label: "WebSocket Claim Events" },
        { from: "api_gateway", to: "storage", label: "Persist Item Data" },
        { from: "api_gateway", to: "matching_engine", label: "Trigger Proximity Match" },
        { from: "socket_server", to: "client", label: "Live Push Notifications" }
      ]
    },
    components: [
      {
        name: "React 18 Single Page Interface",
        role: "Client Presentation",
        tech: "React, JavaScript, CSS3, HTML5",
        details: "Provides reactive interfaces for posting lost/found items, uploading identification photos, inspecting campus geolocation markers, and chatting with claimants."
      },
      {
        name: "Node.js & Express REST Backend",
        role: "Application Services & API",
        tech: "Node.js, Express",
        details: "Handles item validation, user authentication, image asset uploads, and admin moderation workflows to prevent fraudulent claims."
      },
      {
        name: "Socket.IO Bidirectional Communication Gateway",
        role: "Real-Time Messaging & Notifications",
        tech: "Socket.IO WebSockets",
        details: "Maintains persistent socket connections allowing immediate notification when an item matching a lost report is posted, and facilitates direct chat between finder and owner."
      },
      {
        name: "Geolocation & Match Logic Module",
        role: "Intelligent Candidate Pairing",
        tech: "JavaScript, HTML5 Geolocation API",
        details: "Calculates spatial distance between lost and found locations (e.g. within 50 meters of Library vs Lab) and compares timestamp/category attributes to surface top candidates."
      }
    ],
    dataFlow: [
      { step: "01", action: "Item Registration & Upload", detail: "Finder or loser uploads item details, category, description, and GPS coordinates." },
      { step: "02", action: "Proximity & Category Indexing", detail: "Backend evaluates geographic radius and category tags to compute similarity against active claims." },
      { step: "03", action: "WebSocket Event Broadcast", detail: "When a strong match is identified, Socket.IO emits an instant notification event to the candidate owner's client." },
      { step: "04", action: "Claim Chat & Verification Handover", detail: "Users exchange proof-of-ownership messages in real-time, and admins approve the final claim resolution." }
    ],
    technologies: ["React", "JavaScript", "Node.js", "Express", "Socket.IO", "HTML5 Geolocation", "REST APIs"],
    designDecisions: [
      {
        title: "Socket.IO WebSockets over HTTP Polling",
        rationale: "Crucial for immediate chat and instant match alerts without bombarding the server with repetitive polling requests."
      },
      {
        title: "Spatial Geolocation Filtering",
        rationale: "Campus items are location-sensitive; filtering by building/radius eliminates thousands of irrelevant false matches across other areas."
      },
      {
        title: "Admin Moderation Safeguard",
        rationale: "High-value items (laptops, phones) require administrative claim verification before handing over owner contact details."
      }
    ]
  },

  "aiops-k8s": {
    id: "aiops-k8s",
    projectName: "Agentic AI-Ops Assistant for Kubernetes Clusters",
    categoryBadge: "DEVOPS // KUBERNETES + AGENTIC AI",
    subtitle: "Automated Workload Telemetry, Crash Triage & AI Root Cause Analysis",
    overview: "An autonomous DevOps monitoring agent designed for Kubernetes environments. It continuously tails cluster events, container health, and pod logs via kubectl and Docker interfaces. When failures like CrashLoopBackOff or OOMKilled occur, an agentic AI diagnostic engine performs automated root-cause analysis and outputs exact YAML remediation patches.",
    diagram: {
      nodes: [
        {
          id: "cluster",
          name: "Kubernetes Cluster",
          type: "Runtime Environment",
          icon: "Layers",
          desc: "Pods, Deployments & Minikube container runtime"
        },
        {
          id: "telemetry",
          name: "Telemetry Ingestion Worker",
          type: "Data Collector",
          icon: "Terminal",
          desc: "kubectl stream, event watcher & stdout/stderr tailer"
        },
        {
          id: "classifier",
          name: "Failure Pattern Classifier",
          type: "Filter Engine",
          icon: "Workflow",
          desc: "Exit Code 137 (OOM), CrashLoop & Probe failure detection"
        },
        {
          id: "ai_rca",
          name: "AIOps Reasoning Engine",
          type: "LLM Diagnostic Core",
          icon: "Cpu",
          desc: "Stack trace analysis & deployment.yaml remediation generator"
        },
        {
          id: "dashboard",
          name: "Ops Dashboard & CLI",
          type: "Presentation Layer",
          icon: "Globe",
          desc: "Incident timeline, error diffs & cluster health visualization"
        }
      ],
      connections: [
        { from: "cluster", to: "telemetry", label: "kubectl Events & Logs" },
        { from: "telemetry", to: "classifier", label: "Parsed Log Stream" },
        { from: "classifier", to: "ai_rca", label: "Crash & Stacktrace Context" },
        { from: "ai_rca", to: "dashboard", label: "Diagnostic Report & YAML Fix" },
        { from: "dashboard", to: "cluster", label: "Remediation Script (Optional)" }
      ]
    },
    components: [
      {
        name: "Kubernetes & Minikube Cluster Telemetry",
        role: "Infrastructure Runtime",
        tech: "Kubernetes, Docker, Minikube, kubectl",
        details: "Hosts containerized microservices and exposes event lifecycles (PodScheduled, Pulled, BackOff, Failed, Killing) through the Kubernetes API server."
      },
      {
        name: "Python Telemetry Ingestion Daemon",
        role: "Event & Log Harvesting",
        tech: "Python, Subprocess, kubectl CLI wrappers",
        details: "Tails container stdout/stderr in non-blocking threads, aggregates pod resource usage metrics, and captures exit statuses."
      },
      {
        name: "Anomaly & Failure Classifier",
        role: "Incident Detection",
        tech: "Python Pattern Regex & State Machine",
        details: "Differentiates transient restarts from fatal operational events (e.g. Exit Code 137 OOMKilled, ImagePullBackOff, Liveness Probe Timeout) to avoid alert fatigue."
      },
      {
        name: "Agentic AI Root Cause Analysis (RCA) Core",
        role: "Automated Triage & Patch Generation",
        tech: "LLM Diagnostic Prompts, Python",
        details: "Ingests stack traces, container memory limits, and recent deployment changes. Pinpoints memory leaks or configuration misalignments and generates the exact YAML patch."
      }
    ],
    dataFlow: [
      { step: "01", action: "Cluster Event Tailing", detail: "Daemon polls kubectl event streams and filters for warning/error status transitions across namespaces." },
      { step: "02", action: "Anomaly Isolation", detail: "When a pod enters CrashLoopBackOff, the agent extracts the terminal log buffer and exit code." },
      { step: "03", action: "AIOps Contextual Synthesis", detail: "The failure log, pod specs, and resource utilization are packaged into a structured diagnostic query." },
      { step: "04", action: "Remediation & Timeline Output", detail: "Dashboard renders the root cause breakdown alongside exact kubectl/YAML commands to restore service health." }
    ],
    technologies: ["Python", "Kubernetes", "Minikube", "Docker", "kubectl", "Agentic AI", "Linux"],
    designDecisions: [
      {
        title: "Non-Intrusive Daemon Architecture",
        rationale: "Leverages standard kubectl telemetry APIs rather than injecting heavy in-container sidecars, minimizing cluster overhead."
      },
      {
        title: "Actionable YAML Patches vs Generic Alerts",
        rationale: "Engineers need fixes, not just alarms; the agent generates exact resource limit adjustments (e.g., 512Mi -> 1Gi) ready to apply."
      },
      {
        title: "Local-First Minikube Compatibility",
        rationale: "Enables thorough testing and debugging on local workstations before deploying to production cloud clusters."
      }
    ]
  },

  "rag-customer-support": {
    id: "rag-customer-support",
    projectName: "RAG-Based Customer Support Bot",
    categoryBadge: "AI/ML // RAG + OLLAMA + LANGCHAIN",
    subtitle: "Enterprise Knowledge Retrieval & Local LLM Synthesis Pipeline",
    overview: "A privacy-first Retrieval-Augmented Generation (RAG) architecture for customer support. Proprietary documentation is split into semantically coherent chunks and indexed as vector embeddings. Incoming user questions perform cosine similarity search against the vector database, enabling a local Ollama LLM to synthesize accurate, grounded answers without hallucinations.",
    diagram: {
      nodes: [
        {
          id: "client",
          name: "Customer / Support Client",
          type: "User Interface",
          icon: "Globe",
          desc: "User inquiries & interactive question interface"
        },
        {
          id: "ingestion",
          name: "Document Ingestion Pipeline",
          type: "Data Preprocessing",
          icon: "Terminal",
          desc: "PDF/Docs loader & Recursive Character Text Splitter"
        },
        {
          id: "vector_store",
          name: "Vector Store (ChromaDB / Local)",
          type: "Vector Database",
          icon: "Database",
          desc: "High-dimensional embedding index with cosine similarity"
        },
        {
          id: "rag_router",
          name: "LangChain RAG Pipeline",
          type: "Retrieval & Context Assembly",
          icon: "Workflow",
          desc: "Similarity query, top-K selection & prompt grounding"
        },
        {
          id: "local_llm",
          name: "Local Ollama LLM",
          type: "Inference Engine",
          icon: "Cpu",
          desc: "On-device contextual synthesis without data leakage"
        }
      ],
      connections: [
        { from: "ingestion", to: "vector_store", label: "Indexed Vector Chunks" },
        { from: "client", to: "rag_router", label: "Customer Query" },
        { from: "rag_router", to: "vector_store", label: "Similarity Search" },
        { from: "vector_store", to: "rag_router", label: "Top-K Relevant Chunks" },
        { from: "rag_router", to: "local_llm", label: "Grounded Prompt + Context" },
        { from: "local_llm", to: "client", label: "Synthesized Response" }
      ]
    },
    components: [
      {
        name: "Document Ingestion & Chunking Worker",
        role: "Knowledge Base Processing",
        tech: "Python, LangChain Text Splitters",
        details: "Loads unstructured customer support documentation, guides, and policies. Applies recursive chunking with chunk overlaps to preserve semantic continuity across paragraph boundaries."
      },
      {
        name: "Vector Embedding & Storage Core",
        role: "Semantic Knowledge Index",
        tech: "Vector Embeddings, ChromaDB / Local Vector Store",
        details: "Converts text chunks into dense vector representations. Enables sub-second nearest-neighbor similarity search to locate the most relevant passages for any customer question."
      },
      {
        name: "LangChain Retrieval Pipeline",
        role: "Context Assembly & Augmentation",
        tech: "LangChain, Python",
        details: "Manages retrieval thresholds, re-ranks top-K candidates, and formats strict system prompt instructions mandating that answers must be backed by retrieved context."
      },
      {
        name: "Local Ollama Inference Engine",
        role: "Safe Language Generation",
        tech: "Ollama Local LLM",
        details: "Executes model inference entirely on local compute. Synthesizes coherent, friendly responses citing source sections without sending proprietary data to external cloud APIs."
      }
    ],
    dataFlow: [
      { step: "01", action: "Knowledge Ingestion", detail: "Internal manuals and FAQ documents are processed into normalized, overlapping chunks and embedded into the vector store." },
      { step: "02", action: "Customer Query Submission", detail: "Customer submits a technical inquiry (e.g. 'How do I configure API webhook retries?')." },
      { step: "03", action: "Semantic Vector Retrieval", detail: "The query embedding is matched against stored documents, retrieving the top relevant documentation sections." },
      { step: "04", action: "Grounded Answer Generation", detail: "Ollama synthesizes the response using strictly the retrieved context, preventing hallucinated instructions." }
    ],
    technologies: ["Python", "LangChain", "Ollama", "ChromaDB / Vector Database", "RAG Pipelines", "Embeddings"],
    designDecisions: [
      {
        title: "Local Ollama over Cloud APIs",
        rationale: "Provides complete privacy for proprietary enterprise documentation, zero token billing, and offline capability."
      },
      {
        title: "Strict Retrieval Grounding",
        rationale: "Instructs the model to decline answering if the answer is not present in the retrieved chunks, ensuring zero hallucinated support advice."
      },
      {
        title: "Recursive Character Chunking",
        rationale: "Maintains grammatical boundaries and context continuity, avoiding truncation of critical technical steps."
      }
    ]
  },

  "digital-wallet-sim": {
    id: "digital-wallet-sim",
    projectName: "Digital Wallet Simulator",
    categoryBadge: "JAVA // JDBC + MYSQL TRANSACTIONS",
    subtitle: "ACID-Compliant Relational Financial Transaction Architecture",
    overview: "A robust banking wallet simulation engineered in Java. Implements a three-tier enterprise pattern separating user interfaces, business validation services, and a dedicated Data Access Object (DAO) layer using JDBC. Relies on manual transaction boundaries to ensure strict ACID guarantees across double-entry transfers.",
    diagram: {
      nodes: [
        {
          id: "client",
          name: "User Console / Client",
          type: "Interface Layer",
          icon: "Terminal",
          desc: "Fund transfers, deposit requests & balance lookups"
        },
        {
          id: "service",
          name: "Wallet Business Service",
          type: "Application Layer",
          icon: "Server",
          desc: "Account status validation, balance limits & business rules"
        },
        {
          id: "tx_manager",
          name: "JDBC Transaction Manager",
          type: "Transaction Boundary",
          icon: "Workflow",
          desc: "setAutoCommit(false), atomic commit & rollback handler"
        },
        {
          id: "dao",
          name: "Account & Ledger DAO",
          type: "Data Access Layer",
          icon: "Layers",
          desc: "PreparedStatements, parameterized queries & connection pool"
        },
        {
          id: "database",
          name: "MySQL Relational Database",
          type: "Persistence Layer",
          icon: "Database",
          desc: "Normalized tables: accounts, users & audit ledger"
        }
      ],
      connections: [
        { from: "client", to: "service", label: "Transfer Command" },
        { from: "service", to: "tx_manager", label: "Open Atomic Transaction" },
        { from: "tx_manager", to: "dao", label: "Execute Debit & Credit" },
        { from: "dao", to: "database", label: "SQL PreparedStatements" },
        { from: "tx_manager", to: "service", label: "Commit / Rollback Status" }
      ]
    },
    components: [
      {
        name: "Wallet Business Service Layer",
        role: "Domain Logic & Rule Validation",
        tech: "Java Core (OOP)",
        details: "Enforces banking rules: verifying positive transfer amounts, checking sender balance sufficiency, confirming recipient account activity, and calculating transaction fees."
      },
      {
        name: "JDBC Transaction Management Engine",
        role: "Atomicity & Consistency Guard",
        tech: "Java JDBC API (Connection)",
        details: "Controls transaction lifecycles using connection.setAutoCommit(false). If debit, credit, or ledger logging triggers any SQLException, a rollback() is immediately executed."
      },
      {
        name: "Data Access Object (DAO) Layer",
        role: "Persistence Abstraction",
        tech: "JDBC PreparedStatements",
        details: "Abstracts raw SQL operations. Uses parameterized queries to eliminate SQL injection attacks and optimize query execution plans for account lookups and balance updates."
      },
      {
        name: "MySQL Relational Database",
        role: "ACID Storage & Ledger",
        tech: "MySQL 8.0, InnoDB",
        details: "Stores user credentials, account balances, and an immutable double-entry transaction history table with foreign key integrity and indexing on account IDs."
      }
    ],
    dataFlow: [
      { step: "01", action: "Transfer Initialization", detail: "User specifies sender account, receiver account, and amount to transfer." },
      { step: "02", action: "Business Validation", detail: "Wallet service verifies both accounts exist, receiver is valid, and sender holds sufficient cleared funds." },
      { step: "03", action: "Atomic Execution Block", detail: "Transaction boundary opens: sender balance is decremented and receiver balance is incremented concurrently." },
      { step: "04", action: "Audit Logging & Commit", detail: "Transaction details are recorded in the audit ledger; connection commits changes and confirms HTTP/console success." }
    ],
    technologies: ["Java", "JDBC", "MySQL", "SQL Transactions", "PreparedStatements", "OOP"],
    designDecisions: [
      {
        title: "Explicit Transaction Control (ACID)",
        rationale: "Prevents scenarios where money is debited from sender but lost if network or database errors interrupt the receiver credit."
      },
      {
        title: "PreparedStatements over String Concatenation",
        rationale: "Eliminates SQL injection vulnerabilities and enables pre-compiled query caching on the MySQL server."
      },
      {
        title: "Decoupled DAO Pattern",
        rationale: "Separates business logic from SQL dialects, allowing clean migration between database engines with zero domain code refactoring."
      }
    ]
  },

  "library-mgmt-fastapi": {
    id: "library-mgmt-fastapi",
    projectName: "Library Management System",
    categoryBadge: "BACKEND // FASTAPI + SQLITE",
    subtitle: "RESTful API Architecture with SQLite CRUD & Schema Validation",
    overview: "A clean, RESTful API backend engineered with FastAPI, Python, and SQLite. Manages book and user records with full CRUD operations on a SQLite database, clean API routing, strict Pydantic schema validation, and interactive endpoint testing via Swagger UI.",
    diagram: {
      nodes: [
        {
          id: "client",
          name: "HTTP Client / Swagger UI",
          type: "API Consumer",
          icon: "Globe",
          desc: "Browser Swagger docs, curl or Postman requests"
        },
        {
          id: "uvicorn",
          name: "ASGI Server (Uvicorn)",
          type: "Server Layer",
          icon: "Server",
          desc: "High-concurrency async event loop & HTTP parsing"
        },
        {
          id: "fastapi",
          name: "FastAPI Routing Core",
          type: "Application Layer",
          icon: "Workflow",
          desc: "REST route matching (/books, /users, /issue, /return)"
        },
        {
          id: "pydantic",
          name: "Pydantic Schema Validator",
          type: "Data Validation",
          icon: "Layers",
          desc: "Type safety, request body parsing & response models"
        },
        {
          id: "repository",
          name: "SQLite Database",
          type: "Storage Layer",
          icon: "Database",
          desc: "Relational book & user records with CRUD persistence"
        }
      ],
      connections: [
        { from: "client", to: "uvicorn", label: "HTTP JSON Request" },
        { from: "uvicorn", to: "fastapi", label: "ASGI Event Loop" },
        { from: "fastapi", to: "pydantic", label: "Type & Schema Validation" },
        { from: "pydantic", to: "repository", label: "SQLite CRUD Operation" },
        { from: "repository", to: "client", label: "HTTP 200/201 JSON Response" }
      ]
    },
    components: [
      {
        name: "FastAPI REST Controller",
        role: "API Routing & HTTP Protocol",
        tech: "Python, FastAPI",
        details: "Implements clean REST conventions with parameterized URL routes for books and users, HTTP verbs (GET, POST, PUT, DELETE), and explicit error handling with HTTP 404/400 exceptions."
      },
      {
        name: "Pydantic Schema & Type Validation",
        role: "Contract Enforcement",
        tech: "Pydantic v2",
        details: "Validates all incoming payloads before reaching business handlers. Enforces type constraints (integer IDs, non-empty strings, valid enum statuses) and auto-generates error responses."
      },
      {
        name: "Interactive OpenAPI / Swagger UI",
        role: "Documentation & Testing",
        tech: "Swagger UI, OpenAPI 3.0",
        details: "Auto-generated interactive API documentation at /docs, enabling live endpoint testing of book and user CRUD, checkout, and return flows directly in the browser."
      },
      {
        name: "SQLite Relational Persistence Layer",
        role: "Database Storage",
        tech: "SQLite, SQL",
        details: "Persists book catalog records, user accounts, availability status ('Available' vs 'Issued'), and loan records using structured SQLite tables."
      }
    ],
    dataFlow: [
      { step: "01", action: "REST Endpoint Call", detail: "Client executes POST /api/v1/issue via Swagger UI with book and user identifiers in JSON format." },
      { step: "02", action: "Schema Verification", detail: "Pydantic deserializes payload; returns HTTP 422 with exact field errors if types fail validation." },
      { step: "03", action: "SQLite CRUD Execution", detail: "Controller verifies book and user records in SQLite, updates availability status to 'ISSUED', and persists the loan." },
      { step: "04", action: "Serialized Response", detail: "FastAPI serializes the updated record and returns HTTP 200 OK with the updated catalog status." }
    ],
    technologies: ["Python", "FastAPI", "SQLite", "Pydantic", "RESTful APIs", "Swagger UI", "Uvicorn"],
    designDecisions: [
      {
        title: "FastAPI & Pydantic over Flask",
        rationale: "Delivers automatic JSON schema validation, async performance, and auto-generated Swagger UI docs out of the box for endpoint testing."
      },
      {
        title: "SQLite for Lightweight Relational Persistence",
        rationale: "Provides ACID-compliant SQL storage for book and user records with zero external database server overhead."
      },
      {
        title: "Decoupled Repository Interface",
        rationale: "Encapsulates SQLite CRUD operations so the storage layer can scale to PostgreSQL without altering API routes."
      }
    ]
  }
};
