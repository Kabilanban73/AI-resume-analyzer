# Professional Standard Profiles Database for 30 Domains

ROLE_PROFILES = {
    # 1. Software Development
    "Frontend Developer": {
        "title": "Frontend Developer",
        "company": "Industry Standard Profile",
        "description": "Design and build premium, interactive user interfaces for modern web applications using clean client-side architectures.",
        "requirements": "HTML5, CSS3, JavaScript (ES6+), TypeScript, React, Vue.js, Angular, Tailwind CSS, Webpack, Vite, Sass, Bootstrap, Figma, Git, responsive design."
    },
    "Backend Developer": {
        "title": "Backend Developer",
        "company": "Industry Standard Profile",
        "description": "Implement server-side logic, API endpoints, microservices, and database systems to support highly concurrent applications.",
        "requirements": "Python, Java, Go, Node.js, Flask, FastAPI, Django, Spring Boot, Express, PostgreSQL, MySQL, Redis, MongoDB, Docker, REST, GraphQL, microservices, system design."
    },
    "Full Stack Developer": {
        "title": "Full Stack Developer",
        "company": "Industry Standard Profile",
        "description": "Own end-to-end development of client-facing pages and server-side backend operations.",
        "requirements": "HTML, CSS, JavaScript, TypeScript, React, Node.js, Express, MongoDB, SQL, PostgreSQL, REST API, Git, Docker, AWS, cloud deployments."
    },
    "Mobile Developer": {
        "title": "Mobile Developer",
        "company": "Industry Standard Profile",
        "description": "Build high-performance, native or cross-platform mobile apps for iOS and Android.",
        "requirements": "Swift, Kotlin, Android SDK, iOS SDK, Flutter, React Native, Xcode, Android Studio, mobile app optimization, REST API integration, Git."
    },
    "Embedded Software Engineer": {
        "title": "Embedded Software Engineer",
        "company": "Industry Standard Profile",
        "description": "Write low-level hardware control programs and driver libraries for microcontrollers and IoT systems.",
        "requirements": "C, C++, assembler, microcontrollers, RTOS, firmware, SPI, I2C, UART, oscilloscopes, electronics debug, hardware integration."
    },

    # 2. Artificial Intelligence & Machine Learning
    "Machine Learning Engineer": {
        "title": "Machine Learning Engineer",
        "company": "Industry Standard Profile",
        "description": "Train, deploy, and monitor predictive statistical models, neural networks, and ML pipelines.",
        "requirements": "Python, Scikit-Learn, NumPy, Pandas, TensorFlow, PyTorch, Keras, machine learning, deep learning, computer vision, NLP, MLOps, Git."
    },
    "Generative AI Engineer": {
        "title": "Generative AI Engineer",
        "company": "Industry Standard Profile",
        "description": "Design applications utilizing modern LLMs, vector search layers, and agentic workflows.",
        "requirements": "Python, PyTorch, LLMs, GPT, BERT, prompt engineering, LangChain, LlamaIndex, vector databases, HuggingFace, transformers, generative AI."
    },
    "NLP Engineer": {
        "title": "NLP Engineer",
        "company": "Industry Standard Profile",
        "description": "Build text classification, summarization, translation, and semantic search systems.",
        "requirements": "Python, NLTK, SpaCy, transformers, BERT, GPT, NLP, text mining, word embeddings, tokenization, deep learning."
    },
    "Computer Vision Engineer": {
        "title": "Computer Vision Engineer",
        "company": "Industry Standard Profile",
        "description": "Develop models to parse and classify image/video streams for object tracking or analysis.",
        "requirements": "Python, C++, OpenCV, PyTorch, TensorFlow, CNNs, image processing, segmentation, object detection, deep learning."
    },
    "MLOps Engineer": {
        "title": "MLOps Engineer",
        "company": "Industry Standard Profile",
        "description": "Create automated deployment, testing, and retraining pipelines for production models.",
        "requirements": "Python, Docker, Kubernetes, MLflow, Kubeflow, CI/CD, Git, AWS, Linux, machine learning, model monitoring, pipelines."
    },

    # 3. Data Science & Analytics
    "Data Scientist": {
        "title": "Data Scientist",
        "company": "Industry Standard Profile",
        "description": "Extract strategic insights from corporate data using algorithms, statistical modeling, and analysis.",
        "requirements": "Python, R, Pandas, NumPy, Scikit-Learn, SQL, statistics, hypothesis testing, machine learning, data visualization, communication."
    },
    "Data Analyst": {
        "title": "Data Analyst",
        "company": "Industry Standard Profile",
        "description": "Build business intelligence dashboards, clean datasets, and draft management reports.",
        "requirements": "SQL, Excel, Tableau, Power BI, Python, Pandas, data analysis, data visualization, reporting, metrics definition."
    },
    "Data Engineer": {
        "title": "Data Engineer",
        "company": "Industry Standard Profile",
        "description": "Build scalable data pipelines, data warehouses, and ETL flows for analytical processing.",
        "requirements": "Python, SQL, Apache Spark, Hadoop, ETL pipelines, Snowflake, Kafka, Scala, data warehousing, database design."
    },
    "Data Architect": {
        "title": "Data Architect",
        "company": "Industry Standard Profile",
        "description": "Design core structural schemas, metadata definitions, and policies for enterprise data storage.",
        "requirements": "Data modeling, database design, SQL, NoSQL, data warehousing, Snowflake, Apache Spark, governance, enterprise architecture."
    },

    # 4. Cloud Computing
    "Cloud Engineer": {
        "title": "Cloud Engineer",
        "company": "Industry Standard Profile",
        "description": "Deploy, configure, and troubleshoot systems hosted across AWS, Azure, or Google Cloud platforms.",
        "requirements": "AWS, Azure, GCP, cloud computing, Terraform, Docker, Linux, Bash, CI/CD, virtual networking, IAM, cloud monitoring."
    },
    "Cloud Architect": {
        "title": "Cloud Architect",
        "company": "Industry Standard Profile",
        "description": "Architect migration blueprints and system structures for multi-tenant cloud operations.",
        "requirements": "AWS, Azure, GCP, system design, cloud security, cost optimization, Terraform, microservices, disaster recovery."
    },
    "Cloud Security Engineer": {
        "title": "Cloud Security Engineer",
        "company": "Industry Standard Profile",
        "description": "Secure virtual configurations, implement IAM controls, and establish cloud security compliance.",
        "requirements": "Cloud security, IAM, firewalls, compliance, cryptography, AWS Security, Azure Security, virtual networking, auditing."
    },

    # 5. DevOps & Platform Engineering
    "DevOps Engineer": {
        "title": "DevOps Engineer",
        "company": "Industry Standard Profile",
        "description": "Automate server setups, configure deployment triggers, and coordinate systems deployment.",
        "requirements": "Docker, Kubernetes, Jenkins, Git, CI/CD pipelines, Terraform, Ansible, Linux, Bash, AWS, Prometheus, Grafana."
    },
    "Platform Engineer": {
        "title": "Platform Engineer",
        "company": "Industry Standard Profile",
        "description": "Develop and maintain internal developer platforms, cluster management layers, and infrastructure utilities.",
        "requirements": "Kubernetes, Docker, Terraform, AWS, platform engineering, Linux, Bash, CI/CD pipelines, system design, monitoring."
    },
    "Site Reliability Engineer (SRE)": {
        "title": "Site Reliability Engineer (SRE)",
        "company": "Industry Standard Profile",
        "description": "Ensure high availability and minimize latency across production microservices.",
        "requirements": "Linux, Bash, Python, Prometheus, Grafana, Docker, Kubernetes, AWS, network routing, logging, incident response."
    },

    # 6. Cybersecurity
    "Cybersecurity Analyst": {
        "title": "Cybersecurity Analyst",
        "company": "Industry Standard Profile",
        "description": "Monitor system endpoints, analyze threat indicators, and implement defense plans.",
        "requirements": "Information security, network security, firewalls, SOC, threat detection, penetration testing, compliance frameworks, OWASP."
    },
    "Penetration Tester": {
        "title": "Penetration Tester",
        "company": "Industry Standard Profile",
        "description": "Conduct offensive audits and vulnerability assessments to expose platform weaknesses.",
        "requirements": "Ethical hacking, penetration testing, Metasploit, Kali Linux, OWASP Top 10, network security, Bash, vulnerability assessment."
    },
    "Application Security Engineer": {
        "title": "Application Security Engineer",
        "company": "Industry Standard Profile",
        "description": "Perform static/dynamic code audits, establish secure coding guides, and integrate security scanners.",
        "requirements": "AppSec, OWASP, cryptography, static analysis, dynamic analysis, secure coding guidelines, vulnerability remediation."
    },
    "Security Architect": {
        "title": "Security Architect",
        "company": "Industry Standard Profile",
        "description": "Design corporate security architectures, cryptographic layers, and credential management standards.",
        "requirements": "Security architecture, cryptography, firewalls, network security, Identity Access Management (IAM), security frameworks."
    },

    # 7. Networking
    "Network Engineer": {
        "title": "Network Engineer",
        "company": "Industry Standard Profile",
        "description": "Build, configure, and maintain local and wide-area networks, switches, and routing protocols.",
        "requirements": "Cisco, routing, switching, firewalls, TCP/IP, DNS, VPN, network administration, active directory."
    },
    "Network Security Engineer": {
        "title": "Network Security Engineer",
        "company": "Industry Standard Profile",
        "description": "Deploy, configure, and audit intrusion detection layers and corporate virtual networks.",
        "requirements": "Network security, firewalls, Cisco, VPN, IDS/IPS, routing, switching, TCP/IP, security protocols."
    },

    # 8. Database
    "Database Administrator (DBA)": {
        "title": "Database Administrator (DBA)",
        "company": "Industry Standard Profile",
        "description": "Optimize query indexes, coordinate data backups, and configure replication topologies.",
        "requirements": "Oracle, SQL Server, MySQL, PostgreSQL, dba, performance tuning, replication, backup recovery, database administration."
    },
    "SQL Developer": {
        "title": "SQL Developer",
        "company": "Industry Standard Profile",
        "description": "Write complex procedures, optimize slow joins, and design database structures.",
        "requirements": "SQL, PostgreSQL, stored procedures, joins, query optimization, database design, T-SQL, PL/SQL."
    },
    "Database Architect": {
        "title": "Database Architect",
        "company": "Industry Standard Profile",
        "description": "Design schema layouts, sharding architectures, and performance index systems.",
        "requirements": "Database design, SQL, NoSQL, data warehousing, data modeling, performance tuning, database architecture."
    },

    # 9. Testing & Quality Assurance
    "Automation Test Engineer": {
        "title": "Automation Test Engineer",
        "company": "Industry Standard Profile",
        "description": "Build automated script pipelines to execute integration, browser, and API regression testing.",
        "requirements": "Selenium, Python, Java, QA, automation testing, test cases, Jenkins, Git, test automation framework design."
    },
    "Manual Tester": {
        "title": "Manual Tester",
        "company": "Industry Standard Profile",
        "description": "Write manual test plans, log bug records, and perform exploratory platform validation.",
        "requirements": "QA, software testing, test cases, bug tracking, Jira, manual testing, regression testing, exploratory testing."
    },
    "SDET": {
        "title": "SDET (Software Engineer in Test)",
        "company": "Industry Standard Profile",
        "description": "Build test framework suites, run security audits, and integrate test steps inside CI pipelines.",
        "requirements": "Java, Python, Selenium, test automation, software engineering, QA, CI/CD, Git, test coverage, code review."
    },

    # 10. UI/UX
    "UI Designer": {
        "title": "UI Designer",
        "company": "Industry Standard Profile",
        "description": "Build high-fidelity layouts, layout assets, design tokens, and style guidelines.",
        "requirements": "Figma, Sketch, Adobe XD, UI, design systems, visual design, graphic design, layout design, typography."
    },
    "UX Designer": {
        "title": "UX Designer",
        "company": "Industry Standard Profile",
        "description": "Map wireframes, design prototypes, and run user research sessions.",
        "requirements": "UX, wireframing, prototyping, user research, interaction design, Figma, usability testing, user experience."
    },
    "Product Designer": {
        "title": "Product Designer",
        "company": "Industry Standard Profile",
        "description": "Own product design end-to-end, combining research, layout, and clickable prototypes.",
        "requirements": "Product design, Figma, UI/UX, prototyping, user research, wireframing, sketch, interaction design."
    },

    # 11. ERP & CRM
    "Salesforce Developer": {
        "title": "Salesforce Developer",
        "company": "Industry Standard Profile",
        "description": "Write custom Apex classes, Lightning Web Components, and configure CRM flows.",
        "requirements": "Salesforce, Apex, Visualforce, Lightning, LWC, CRM, integrations, JavaScript, CRM customization."
    },
    "SAP Consultant": {
        "title": "SAP Consultant",
        "company": "Industry Standard Profile",
        "description": "Implement SAP modules, write ABAP code, and adapt ERP structures to business requirements.",
        "requirements": "SAP, ERP, ABAP, SAP functional modules, business processes, SAP implementation, SAP configuration."
    },

    # 12. Blockchain & Web3
    "Blockchain Developer": {
        "title": "Blockchain Developer",
        "company": "Industry Standard Profile",
        "description": "Implement decentralized apps, smart contracts, consensus rules, and cryptography nodes.",
        "requirements": "Blockchain, smart contracts, Solidity, Web3, Ethereum, cryptography, Rust, Go, Git, DApps."
    },
    "Smart Contract Developer": {
        "title": "Smart Contract Developer",
        "company": "Industry Standard Profile",
        "description": "Code and secure Solidity contracts, run unit tests, and audit transaction security.",
        "requirements": "Solidity, Ethereum, smart contracts, blockchain, cryptography, Rust, Web3, security auditing, Hardhat."
    },

    # 13. Internet of Things (IoT)
    "IoT Developer": {
        "title": "IoT Developer",
        "company": "Industry Standard Profile",
        "description": "Build embedded integrations, network connections, and cloud communications.",
        "requirements": "C++, Arduino, Raspberry Pi, embedded systems, IoT, MQTT, firmware, Python, hardware integration."
    },

    # 14. Robotics
    "Robotics Engineer": {
        "title": "Robotics Engineer",
        "company": "Industry Standard Profile",
        "description": "Develop control loops, lidar mapping, and path planning programs for robotics.",
        "requirements": "C++, Python, ROS, robotics, path planning, control systems, LiDAR, sensors, actuators, simulation."
    },

    # 15. AR/VR & Graphics
    "VR Developer": {
        "title": "VR Developer",
        "company": "Industry Standard Profile",
        "description": "Build virtual reality worlds, graphics, physics interactions, and visual controls.",
        "requirements": "Unity, Unreal Engine, C#, C++, VR, AR, XR, 3D graphics, game engines, UI prototyping."
    },

    # 16. Game Development
    "Game Developer": {
        "title": "Game Developer",
        "company": "Industry Standard Profile",
        "description": "Code game logic, input schemas, UI layers, and physics simulations.",
        "requirements": "Unity, Unreal Engine, C#, C++, game programming, game engine, 3D graphics, physics engines, game design."
    },

    # 17. Systems & Infrastructure
    "System Administrator": {
        "title": "System Administrator",
        "company": "Industry Standard Profile",
        "description": "Manage AD directories, virtual environments, user accounts, and local network servers.",
        "requirements": "Linux, Windows Server, Active Directory, shell scripting, PowerShell, virtualization, backups, networking."
    },

    # 18. Technical Support
    "IT Support Engineer": {
        "title": "IT Support Engineer",
        "company": "Industry Standard Profile",
        "description": "Troubleshoot hardware, address local network bugs, and support end-user requirements.",
        "requirements": "Technical support, troubleshooting, active directory, network support, helpdesk, Windows, desktop support."
    },

    # 19. Product & Project Management
    "Product Manager": {
        "title": "Product Manager",
        "company": "Industry Standard Profile",
        "description": "Own feature planning, define KPIs, coordinate product lifecycles, and prioritize roadmaps.",
        "requirements": "Product management, Agile, Scrum, Jira, product roadmaps, communication, collaboration, product lifecycle."
    },
    "Technical Product Manager": {
        "title": "Technical Product Manager",
        "company": "Industry Standard Profile",
        "description": "Translate technical requirements, review system design, and manage sprints.",
        "requirements": "Product management, system design, Agile, Scrum, Jira, technical requirements, product roadmaps, communication."
    },
    "Project Manager": {
        "title": "Project Manager",
        "company": "Industry Standard Profile",
        "description": "Coordinate resource schedules, track project budgets, and manage delivery targets.",
        "requirements": "Project management, Agile, Scrum, budget tracking, Jira, stakeholder management, PMP certification."
    },
    "Scrum Master": {
        "title": "Scrum Master",
        "company": "Industry Standard Profile",
        "description": "Facilitate stand-ups, resolve sprint blockages, and coach teams on Agile processes.",
        "requirements": "Scrum, Agile, Scrum Master, Jira, Kanban, team facilitation, coaching, scrum team management."
    },

    # 20. Architecture
    "Software Architect": {
        "title": "Software Architect",
        "company": "Industry Standard Profile",
        "description": "Design modular enterprise systems, define coding patterns, and guide technology selections.",
        "requirements": "System design, software architecture, OOP, design patterns, microservices, cloud architecture, Java, Python."
    },

    # 21. Consulting
    "Technology Consultant": {
        "title": "Technology Consultant",
        "company": "Industry Standard Profile",
        "description": "Advise corporate groups on technology audits, migrations, and cloud strategies.",
        "requirements": "IT consulting, digital transformation, cloud migrations, business analysis, IT strategy, presentations."
    },

    # 22. Business & Process
    "Systems Analyst": {
        "title": "Systems Analyst",
        "company": "Industry Standard Profile",
        "description": "Gather system specifications, map process flows, and design database structures.",
        "requirements": "Systems analysis, requirements gathering, SQL, UML, process mapping, software design, business analysis."
    },

    # 23. Data Engineering
    "ETL Developer": {
        "title": "ETL Developer",
        "company": "Industry Standard Profile",
        "description": "Build Informatica flows, structure analytical databases, and manage dataset migrations.",
        "requirements": "ETL, Informatica, data warehousing, SQL, database scripting, database migration, database design."
    },

    # 24. Low-Code / No-Code
    "Power Platform Developer": {
        "title": "Power Platform Developer",
        "company": "Industry Standard Profile",
        "description": "Design Power Apps, automate tasks, and configure BI dashboards.",
        "requirements": "Power Apps, Power Automate, Power BI, low-code development, Microsoft Power Platform, integrations."
    },

    # 25. Technical Writing
    "Technical Writer": {
        "title": "Technical Writer",
        "company": "Industry Standard Profile",
        "description": "Write API documentation, compile setup instructions, and manage manuals.",
        "requirements": "Technical writing, API documentation, markdown, Git, documentation layout, editing."
    },

    # 26. IT Operations
    "IT Manager": {
        "title": "IT Manager",
        "company": "Industry Standard Profile",
        "description": "Manage regional support operations, coordinate systems setups, and plan budgets.",
        "requirements": "IT management, team leadership, service delivery, budget planning, vendor management, IT operations."
    },

    # 27. Research & Innovation
    "Research Scientist": {
        "title": "Research Scientist",
        "company": "Industry Standard Profile",
        "description": "Conduct scientific calculations, design ML models, and write academic research papers.",
        "requirements": "Python, machine learning, artificial intelligence, scientific computing, mathematical modeling, research papers."
    },

    # 28. Specialized Roles
    "Operating System Engineer": {
        "title": "Operating System Engineer",
        "company": "Industry Standard Profile",
        "description": "Code custom device drivers, manage operating systems, and write kernel code.",
        "requirements": "C, assembly, kernel development, operating systems, Linux kernel, device drivers, low level programming."
    },

    # 29. Emerging Technologies
    "Quantum Computing Engineer": {
        "title": "Quantum Computing Engineer",
        "company": "Industry Standard Profile",
        "description": "Design quantum algorithms and write quantum circuit simulations in Python.",
        "requirements": "Quantum mechanics, Python, Qiskit, quantum algorithms, physics, quantum computing."
    },

    # 30. Leadership Roles
    "CTO": {
        "title": "Chief Technology Officer (CTO)",
        "company": "Industry Standard Profile",
        "description": "Direct core technological visions, plan technology roadmaps, and manage engineering org charts.",
        "requirements": "CTO, technology leadership, team management, technology roadmap, architecture, cloud strategy, IT leadership."
    },
    "Engineering Manager": {
        "title": "Engineering Manager",
        "company": "Industry Standard Profile",
        "description": "Manage developers, coordinate agile sprints, and steer technology recruitment.",
        "requirements": "Engineering management, Agile, Scrum, software delivery, people management, team hiring, engineering leadership."
    },
    "Technical Lead": {
        "title": "Technical Lead",
        "company": "Industry Standard Profile",
        "description": "Direct software architecture choices, run code reviews, and mentor engineers.",
        "requirements": "Technical leadership, system design, code reviews, software architecture, Java, Python, JavaScript, mentoring."
    }
}
