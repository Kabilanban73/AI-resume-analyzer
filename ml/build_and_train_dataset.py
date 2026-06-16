import os
import csv

# Mappings of all 30 Domains to typical relevant skill keywords
domain_skills = {
    "Software Development": "python, javascript, typescript, java, c++, c#, php, ruby, go, html, css, git, docker, rest api, microservices, flutter, react native, swift, kotlin",
    "Artificial Intelligence & Machine Learning": "python, machine learning, deep learning, tensorflow, pytorch, scikit-learn, numpy, pandas, nlp, computer vision, llm, prompt engineering, langchain",
    "Data Science & Analytics": "python, sql, r, pandas, numpy, scikit-learn, statistics, tableau, power bi, data analysis, data visualization, excel, analytics, big data",
    "Cloud Computing": "aws, azure, gcp, cloud computing, terraform, docker, kubernetes, linux, bash, networking, cloud security, iam, systems administration",
    "DevOps & Platform Engineering": "docker, kubernetes, jenkins, git, ci/cd, terraform, ansible, linux, bash, prometheus, grafana, platform engineering, site reliability",
    "Cybersecurity": "information security, network security, penetration testing, ethical hacking, owasp, firewalls, cryptography, linux, bash, compliance, audit, grc, iam",
    "Networking": "cisco, routing, switching, firewalls, tcp/ip, dns, network administration, vpn, wireless network, NOC",
    "Database": "sql, oracle, mysql, postgresql, database backup, replication, performance tuning, database design, nosql, data warehousing",
    "Testing & Quality Assurance": "qa, software testing, test automation, selenium, test cases, jira, manual testing, regression testing, sdet, performance testing, security testing",
    "UI/UX": "figma, sketch, adobe xd, ui/ux, user experience, user interface, wireframing, prototyping, design systems, interaction design, visual design",
    "ERP & CRM": "crm, erp, salesforce, sap, abap, dynamics, oracle erp, configurations, apex, functional consultant",
    "Blockchain & Web3": "blockchain, smart contracts, solidity, web3, ethereum, cryptography, rust, go, dapps, security, crypto",
    "Internet of Things (IoT)": "c++, arduino, raspberry pi, embedded systems, iot, mqtt, firmware, hardware integration, edge computing",
    "Robotics": "c++, python, ros, robotics, path planning, control systems, sensors, simulation, actuators",
    "AR/VR & Graphics": "unity, unreal engine, c#, c++, vr, ar, xr, 3d graphics, game engine, opengl, Vulkan, shaders",
    "Game Development": "unity, unreal engine, c#, c++, game programming, game engine, 3d graphics, physics, game design, technical artist",
    "Systems & Infrastructure": "linux, windows server, active directory, shell scripting, virtualization, backups, networking, system administration, storage, unix",
    "Technical Support": "technical support, troubleshooting, helpdesk, network support, active directory, windows, customer support, IT support, application support",
    "Product & Project Management": "product management, agile, scrum, jira, roadmaps, communication, project management, scrum master, program manager, agile coach",
    "Architecture": "system design, software architecture, oop, design patterns, microservices, cloud architecture, solutions architect, enterprise architecture",
    "Consulting": "it consulting, digital transformation, cloud migrations, business analysis, strategy, consulting, sap, salesforce",
    "Business & Process": "business analysis, requirements gathering, sql, scrum, agile, process mapping, system analyst, requirements engineer",
    "Data Engineering": "etl, informatica, data warehousing, sql, database design, spark, hadoop, data pipelines, snowflake, data migration",
    "Low-Code / No-Code": "low-code, power apps, power automate, power bi, servicenow, mendix, outsystems, appian, integrations",
    "Technical Writing": "technical writing, documentation, markdown, api documentation, api reference, technical documentation, api specs",
    "IT Operations": "it management, team leadership, service delivery, budget planning, vendor management, operations, IT administrator, asset manager",
    "Research & Innovation": "research, scientific computing, mathematical modeling, paper research, machine learning, data analysis, algorithms",
    "Specialized Roles": "c, assembly, compiler design, kernel development, device drivers, low level programming, performance engineering, gpu, hpc",
    "Emerging Technologies": "quantum computing, python, qiskit, digital twin, metaverse, responsible ai, ai safety, prompt engineering, llm, autonomous systems",
    "Leadership Roles": "cto, technology leadership, team management, software delivery, engineering manager, product roadmap, engineering director, vp engineering, cio"
}

roles_data = [
    # 1. Software Development
    ("Frontend Developer", "Software Development"),
    ("UI Developer", "Software Development"),
    ("Web Developer", "Software Development"),
    ("JavaScript Developer", "Software Development"),
    ("React Developer", "Software Development"),
    ("Angular Developer", "Software Development"),
    ("Vue.js Developer", "Software Development"),
    ("Backend Developer", "Software Development"),
    ("Java Developer", "Software Development"),
    ("Python Developer", "Software Development"),
    ("C# Developer", "Software Development"),
    ("PHP Developer", "Software Development"),
    ("Node.js Developer", "Software Development"),
    ("Go Developer", "Software Development"),
    ("Ruby Developer", "Software Development"),
    (".NET Developer", "Software Development"),
    ("Full Stack Developer", "Software Development"),
    ("MERN Stack Developer", "Software Development"),
    ("MEAN Stack Developer", "Software Development"),
    ("Java Full Stack Developer", "Software Development"),
    ("Python Full Stack Developer", "Software Development"),
    ("Android Developer", "Software Development"),
    ("iOS Developer", "Software Development"),
    ("Flutter Developer", "Software Development"),
    ("React Native Developer", "Software Development"),
    ("Xamarin Developer", "Software Development"),
    ("Kotlin Developer", "Software Development"),
    ("Swift Developer", "Software Development"),
    ("Desktop Application Developer", "Software Development"),
    ("Windows Application Developer", "Software Development"),
    ("macOS Developer", "Software Development"),
    ("Embedded Software Engineer", "Software Development"),
    ("Firmware Engineer", "Software Development"),
    ("Embedded Linux Engineer", "Software Development"),
    ("RTOS Developer", "Software Development"),

    # 2. Artificial Intelligence & Machine Learning
    ("AI Engineer", "Artificial Intelligence & Machine Learning"),
    ("Machine Learning Engineer", "Artificial Intelligence & Machine Learning"),
    ("Deep Learning Engineer", "Artificial Intelligence & Machine Learning"),
    ("NLP Engineer", "Artificial Intelligence & Machine Learning"),
    ("Computer Vision Engineer", "Artificial Intelligence & Machine Learning"),
    ("Generative AI Engineer", "Artificial Intelligence & Machine Learning"),
    ("LLM Engineer", "Artificial Intelligence & Machine Learning"),
    ("Prompt Engineer", "Artificial Intelligence & Machine Learning"),
    ("AI Research Engineer", "Artificial Intelligence & Machine Learning"),
    ("AI Scientist", "Artificial Intelligence & Machine Learning"),
    ("Robotics AI Engineer", "Artificial Intelligence & Machine Learning"),
    ("Reinforcement Learning Engineer", "Artificial Intelligence & Machine Learning"),
    ("MLOps Engineer", "Artificial Intelligence & Machine Learning"),

    # 3. Data Science & Analytics
    ("Data Analyst", "Data Science & Analytics"),
    ("Business Analyst", "Data Science & Analytics"),
    ("Business Intelligence Analyst", "Data Science & Analytics"),
    ("Data Scientist", "Data Science & Analytics"),
    ("Data Engineer", "Data Science & Analytics"),
    ("Analytics Engineer", "Data Science & Analytics"),
    ("Big Data Engineer", "Data Science & Analytics"),
    ("Data Architect", "Data Science & Analytics"),
    ("BI Developer", "Data Science & Analytics"),
    ("Data Visualization Engineer", "Data Science & Analytics"),
    ("Statistical Analyst", "Data Science & Analytics"),
    ("Quantitative Analyst", "Data Science & Analytics"),

    # 4. Cloud Computing
    ("Cloud Engineer", "Cloud Computing"),
    ("Cloud Architect", "Cloud Computing"),
    ("AWS Engineer", "Cloud Computing"),
    ("Azure Engineer", "Cloud Computing"),
    ("Google Cloud Engineer", "Cloud Computing"),
    ("Cloud Security Engineer", "Cloud Computing"),
    ("Cloud Consultant", "Cloud Computing"),
    ("Cloud Operations Engineer", "Cloud Computing"),
    ("Cloud Administrator", "Cloud Computing"),
    ("Cloud Support Engineer", "Cloud Computing"),

    # 5. DevOps & Platform Engineering
    ("DevOps Engineer", "DevOps & Platform Engineering"),
    ("Platform Engineer", "DevOps & Platform Engineering"),
    ("Site Reliability Engineer (SRE)", "DevOps & Platform Engineering"),
    ("Infrastructure Engineer", "DevOps & Platform Engineering"),
    ("Build Engineer", "DevOps & Platform Engineering"),
    ("Release Engineer", "DevOps & Platform Engineering"),
    ("Configuration Engineer", "DevOps & Platform Engineering"),
    ("Automation Engineer", "DevOps & Platform Engineering"),
    ("CI/CD Engineer", "DevOps & Platform Engineering"),
    ("Kubernetes Engineer", "DevOps & Platform Engineering"),

    # 6. Cybersecurity
    ("Cybersecurity Analyst", "Cybersecurity"),
    ("Security Analyst", "Cybersecurity"),
    ("Security Engineer", "Cybersecurity"),
    ("Security Consultant", "Cybersecurity"),
    ("Penetration Tester", "Cybersecurity"),
    ("Ethical Hacker", "Cybersecurity"),
    ("SOC Analyst", "Cybersecurity"),
    ("Threat Intelligence Analyst", "Cybersecurity"),
    ("Digital Forensics Analyst", "Cybersecurity"),
    ("Incident Response Analyst", "Cybersecurity"),
    ("Malware Analyst", "Cybersecurity"),
    ("Application Security Engineer", "Cybersecurity"),
    ("Cloud Security Engineer", "Cybersecurity"),
    ("IAM Engineer", "Cybersecurity"),
    ("GRC Analyst", "Cybersecurity"),
    ("Security Architect", "Cybersecurity"),
    ("Chief Information Security Officer (CISO)", "Cybersecurity"),

    # 7. Networking
    ("Network Engineer", "Networking"),
    ("Network Administrator", "Networking"),
    ("Network Architect", "Networking"),
    ("Network Security Engineer", "Networking"),
    ("Wireless Network Engineer", "Networking"),
    ("NOC Engineer", "Networking"),
    ("Telecom Engineer", "Networking"),
    ("VoIP Engineer", "Networking"),

    # 8. Database
    ("Database Administrator (DBA)", "Database"),
    ("Database Developer", "Database"),
    ("SQL Developer", "Database"),
    ("NoSQL Database Engineer", "Database"),
    ("Database Architect", "Database"),
    ("Data Warehouse Engineer", "Database"),

    # 9. Testing & Quality Assurance
    ("QA Engineer", "Testing & Quality Assurance"),
    ("Test Engineer", "Testing & Quality Assurance"),
    ("Software Tester", "Testing & Quality Assurance"),
    ("Automation Test Engineer", "Testing & Quality Assurance"),
    ("Manual Tester", "Testing & Quality Assurance"),
    ("Performance Tester", "Testing & Quality Assurance"),
    ("Security Tester", "Testing & Quality Assurance"),
    ("Mobile Test Engineer", "Testing & Quality Assurance"),
    ("SDET (Software Development Engineer in Test)", "Testing & Quality Assurance"),

    # 10. UI/UX
    ("UI Designer", "UI/UX"),
    ("UX Designer", "UI/UX"),
    ("Product Designer", "UI/UX"),
    ("Interaction Designer", "UI/UX"),
    ("Visual Designer", "UI/UX"),
    ("UX Researcher", "UI/UX"),
    ("Information Architect", "UI/UX"),

    # 11. ERP & CRM
    ("SAP Consultant", "ERP & CRM"),
    ("SAP ABAP Developer", "ERP & CRM"),
    ("SAP Functional Consultant", "ERP & CRM"),
    ("Salesforce Developer", "ERP & CRM"),
    ("Salesforce Administrator", "ERP & CRM"),
    ("Salesforce Consultant", "ERP & CRM"),
    ("Microsoft Dynamics Developer", "ERP & CRM"),
    ("Oracle ERP Consultant", "ERP & CRM"),

    # 12. Blockchain & Web3
    ("Blockchain Developer", "Blockchain & Web3"),
    ("Smart Contract Developer", "Blockchain & Web3"),
    ("Solidity Developer", "Blockchain & Web3"),
    ("Web3 Developer", "Blockchain & Web3"),
    ("Blockchain Security Engineer", "Blockchain & Web3"),
    ("Crypto Engineer", "Blockchain & Web3"),

    # 13. Internet of Things (IoT)
    ("IoT Developer", "Internet of Things (IoT)"),
    ("IoT Engineer", "Internet of Things (IoT)"),
    ("IoT Solution Architect", "Internet of Things (IoT)"),
    ("Edge Computing Engineer", "Internet of Things (IoT)"),

    # 14. Robotics
    ("Robotics Engineer", "Robotics"),
    ("Robotics Software Engineer", "Robotics"),
    ("ROS Developer", "Robotics"),
    ("Automation Robotics Engineer", "Robotics"),

    # 15. AR/VR & Graphics
    ("AR Developer", "AR/VR & Graphics"),
    ("VR Developer", "AR/VR & Graphics"),
    ("XR Developer", "AR/VR & Graphics"),
    ("Graphics Programmer", "AR/VR & Graphics"),
    ("Game Engine Developer", "AR/VR & Graphics"),
    ("3D Software Engineer", "AR/VR & Graphics"),

    # 16. Game Development
    ("Game Developer", "Game Development"),
    ("Gameplay Programmer", "Game Development"),
    ("Game Engine Developer", "Game Development"),
    ("Unity Developer", "Game Development"),
    ("Unreal Engine Developer", "Game Development"),
    ("Technical Artist", "Game Development"),

    # 17. Systems & Infrastructure
    ("System Administrator", "Systems & Infrastructure"),
    ("Linux Administrator", "Systems & Infrastructure"),
    ("Windows Administrator", "Systems & Infrastructure"),
    ("Unix Administrator", "Systems & Infrastructure"),
    ("Infrastructure Engineer", "Systems & Infrastructure"),
    ("Storage Engineer", "Systems & Infrastructure"),
    ("Backup Engineer", "Systems & Infrastructure"),
    ("Virtualization Engineer", "Systems & Infrastructure"),

    # 18. Technical Support
    ("IT Support Engineer", "Technical Support"),
    ("Technical Support Engineer", "Technical Support"),
    ("Desktop Support Engineer", "Technical Support"),
    ("Help Desk Engineer", "Technical Support"),
    ("Application Support Engineer", "Technical Support"),
    ("Production Support Engineer", "Technical Support"),
    ("Customer Support Engineer", "Technical Support"),

    # 19. Product & Project Management
    ("Product Manager", "Product & Project Management"),
    ("Associate Product Manager", "Product & Project Management"),
    ("Technical Product Manager", "Product & Project Management"),
    ("Project Manager", "Product & Project Management"),
    ("Program Manager", "Product & Project Management"),
    ("Scrum Master", "Product & Project Management"),
    ("Agile Coach", "Product & Project Management"),
    ("Delivery Manager", "Product & Project Management"),

    # 20. Architecture
    ("Software Architect", "Architecture"),
    ("Solution Architect", "Architecture"),
    ("Enterprise Architect", "Architecture"),
    ("Technical Architect", "Architecture"),
    ("Cloud Architect", "Architecture"),
    ("Infrastructure Architect", "Architecture"),

    # 21. Consulting
    ("Technology Consultant", "Consulting"),
    ("IT Consultant", "Consulting"),
    ("Digital Transformation Consultant", "Consulting"),
    ("Cloud Consultant", "Consulting"),
    ("Security Consultant", "Consulting"),
    ("SAP Consultant", "Consulting"),
    ("Salesforce Consultant", "Consulting"),

    # 22. Business & Process
    ("Business Analyst", "Business & Process"),
    ("Functional Analyst", "Business & Process"),
    ("System Analyst", "Business & Process"),
    ("Process Analyst", "Business & Process"),
    ("Requirements Engineer", "Business & Process"),
    ("Product Analyst", "Business & Process"),

    # 23. Data Engineering
    ("ETL Developer", "Data Engineering"),
    ("ETL Tester", "Data Engineering"),
    ("Hadoop Developer", "Data Engineering"),
    ("Spark Developer", "Data Engineering"),
    ("Snowflake Engineer", "Data Engineering"),
    ("Data Warehouse Developer", "Data Engineering"),
    ("Data Migration Engineer", "Data Engineering"),

    # 24. Low-Code / No-Code
    ("Power Apps Developer", "Low-Code / No-Code"),
    ("Power Platform Developer", "Low-Code / No-Code"),
    ("Power BI Developer", "Low-Code / No-Code"),
    ("ServiceNow Developer", "Low-Code / No-Code"),
    ("Mendix Developer", "Low-Code / No-Code"),
    ("OutSystems Developer", "Low-Code / No-Code"),
    ("Appian Developer", "Low-Code / No-Code"),

    # 25. Technical Writing
    ("Technical Writer", "Technical Writing"),
    ("API Documentation Engineer", "Technical Writing"),
    ("Documentation Specialist", "Technical Writing"),

    # 26. IT Operations
    ("IT Administrator", "IT Operations"),
    ("IT Operations Engineer", "IT Operations"),
    ("IT Manager", "IT Operations"),
    ("Operations Manager", "IT Operations"),
    ("IT Asset Manager", "IT Operations"),
    ("Service Delivery Manager", "IT Operations"),

    # 27. Research & Innovation
    ("Research Engineer", "Research & Innovation"),
    ("AI Research Scientist", "Research & Innovation"),
    ("Software Research Engineer", "Research & Innovation"),
    ("Innovation Engineer", "Research & Innovation"),

    # 28. Specialized Roles
    ("Compiler Engineer", "Specialized Roles"),
    ("Operating System Engineer", "Specialized Roles"),
    ("Kernel Developer", "Specialized Roles"),
    ("Linux Kernel Engineer", "Specialized Roles"),
    ("GPU Software Engineer", "Specialized Roles"),
    ("High Performance Computing (HPC) Engineer", "Specialized Roles"),
    ("Performance Engineer", "Specialized Roles"),
    ("Search Engineer", "Specialized Roles"),
    ("Recommendation Systems Engineer", "Specialized Roles"),
    ("Search Quality Engineer", "Specialized Roles"),
    ("Compiler Optimization Engineer", "Specialized Roles"),

    # 29. Emerging Technologies
    ("Quantum Computing Engineer", "Emerging Technologies"),
    ("Digital Twin Engineer", "Emerging Technologies"),
    ("Metaverse Developer", "Emerging Technologies"),
    ("Responsible AI Engineer", "Emerging Technologies"),
    ("AI Safety Engineer", "Emerging Technologies"),
    ("Prompt Engineer", "Emerging Technologies"),
    ("LLM Application Engineer", "Emerging Technologies"),
    ("AI Agent Developer", "Emerging Technologies"),
    ("Autonomous Systems Engineer", "Emerging Technologies"),

    # 30. Leadership Roles
    ("Team Lead", "Leadership Roles"),
    ("Technical Lead", "Leadership Roles"),
    ("Engineering Manager", "Leadership Roles"),
    ("Development Manager", "Leadership Roles"),
    ("Senior Engineering Manager", "Leadership Roles"),
    ("Director of Engineering", "Leadership Roles"),
    ("Vice President of Engineering", "Leadership Roles"),
    ("CTO", "Leadership Roles"),
    ("CIO", "Leadership Roles"),
    ("CISO", "Leadership Roles")
]

def generate_csv():
    base_dir = os.path.abspath(os.path.dirname(__file__))
    csv_path = os.path.join(base_dir, "skills_dataset.csv")
    
    print(f"Generating full 30-domain, 260-role dataset to {csv_path}...")
    with open(csv_path, 'w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerow(["job_title", "skills", "domain"])
        
        for role, domain in roles_data:
            # Load default domain tags
            skills_list = domain_skills.get(domain, "communication, leadership, analytics").split(", ")
            
            # Extract specific keyword triggers to enrich representation
            role_lower = role.lower()
            enrich_tags = []
            
            # Simple keyword mappings
            keyword_map = {
                "react": ["react", "frontend", "javascript"],
                "angular": ["angular", "frontend", "typescript"],
                "vue": ["vue.js", "frontend", "javascript"],
                "java": ["java", "spring boot", "backend"],
                "python": ["python", "django", "backend"],
                "c#": ["c#", ".net", "backend"],
                "php": ["php", "laravel", "backend"],
                "node": ["node.js", "express", "backend"],
                "go": ["go", "golang", "backend"],
                "ruby": ["ruby", "rails", "backend"],
                "android": ["android", "kotlin", "mobile"],
                "ios": ["ios", "swift", "mobile"],
                "flutter": ["flutter", "dart", "mobile"],
                "react native": ["react native", "javascript", "mobile"],
                "embedded": ["embedded system", "c", "firmware"],
                "firmware": ["firmware", "c", "rtos"],
                "deep learning": ["deep learning", "pytorch", "neural networks"],
                "nlp": ["nlp", "bert", "text mining"],
                "vision": ["computer vision", "opencv", "cnn"],
                "llm": ["llm", "transformers", "langchain"],
                "aws": ["aws", "cloud"],
                "azure": ["azure", "cloud"],
                "google cloud": ["gcp", "cloud"],
                "security": ["cybersecurity", "network security", "firewalls"],
                "qa": ["qa", "testing", "selenium"],
                "test": ["testing", "qa", "test automation"],
                "ui": ["ui design", "figma", "user interface"],
                "ux": ["ux research", "figma", "user experience"],
                "salesforce": ["salesforce", "apex", "crm"],
                "sap": ["sap", "abap", "erp"],
                "blockchain": ["blockchain", "solidity", "web3"],
                "solidity": ["solidity", "smart contracts", "ethereum"],
                "iot": ["iot", "mqtt", "embedded"],
                "robotics": ["robotics", "ros", "sensors"],
                "game": ["unity", "unreal engine", "game design"],
                "unity": ["unity", "c#", "game dev"],
                "unreal": ["unreal engine", "c++", "game dev"],
                "linux": ["linux", "bash", "sysadmin"],
                "windows": ["windows server", "active directory", "sysadmin"],
                "scrum": ["scrum", "agile", "jira"],
                "product manager": ["product management", "jira", "roadmap"],
                "quantum": ["quantum computing", "qiskit", "physics"]
            }
            
            for key, tags in keyword_map.items():
                if key in role_lower:
                    enrich_tags.extend(tags)
            
            # Combine, deduplicate, and sort tags
            all_tags = list(set([t.strip().lower() for t in (enrich_tags + skills_list) if t.strip()]))
            sorted_tags_str = ", ".join(sorted(all_tags))
            
            writer.writerow([role, sorted_tags_str, domain])
            
    print("CSV generation complete.")

if __name__ == '__main__':
    generate_csv()
    
    # Trigger training process
    from train_model import train_model
    train_model()
