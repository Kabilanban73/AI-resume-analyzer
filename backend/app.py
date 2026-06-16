import os
from flask import Flask, send_from_directory
from backend.config import Config
from backend.database.db import close_db, init_db
from backend.routes.auth import auth_bp
from backend.routes.resume import resume_bp
from backend.routes.jobs import jobs_bp
from backend.routes.analysis import analysis_bp
from backend.routes.dashboard import dashboard_bp

def create_app():
    # Set static folder to the frontend folder
    frontend_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "frontend"))
    
    app = Flask(__name__, static_folder=frontend_dir, static_url_path="")
    app.config.from_object(Config)

    # Database setup
    app.teardown_appcontext(close_db)
    
    # Initialize DB (creates schema.sql tables if they don't exist)
    with app.app_context():
        init_db(app)
        seed_jobs()

    # Register blueprints
    app.register_blueprint(auth_bp)
    app.register_blueprint(resume_bp)
    app.register_blueprint(jobs_bp)
    app.register_blueprint(analysis_bp)
    app.register_blueprint(dashboard_bp)

    # Serves the landing page
    @app.route('/')
    def serve_index():
        return send_from_directory(app.static_folder, 'index.html')

    # Serves other frontend HTML pages directly
    @app.route('/<path:filename>')
    def serve_static(filename):
        # Serve from static folder if file exists, else fallback to index.html
        filepath = os.path.join(app.static_folder, filename)
        if os.path.exists(filepath) and os.path.isfile(filepath):
            return send_from_directory(app.static_folder, filename)
        return send_from_directory(app.static_folder, 'index.html')

    return app

def seed_jobs():
    from backend.database.models import JobModel
    try:
        existing_jobs = JobModel.get_all()
        if not existing_jobs:
            print("Seeding initial job descriptions...")
            JobModel.create(
                title="Full Stack Software Engineer",
                company="InnovateTech Solutions",
                description="We are seeking a talented Full Stack Software Engineer to build scalable web applications, design backend APIs, and build responsive frontend user interfaces.",
                requirements="3+ years of experience with Python, JavaScript, and TypeScript. Proficient in web frameworks like Flask, FastAPI, React, and Next.js. Solid experience with PostgreSQL or MySQL, Docker, Git, CI/CD, and AWS or Google Cloud."
            )
            JobModel.create(
                title="Data Scientist & AI Specialist",
                company="Apex AI Corporation",
                description="Join our core machine learning team to build and train models, analyze large datasets, and integrate LLMs (Large Language Models) into our SaaS products.",
                requirements="Strong programming skills in Python. Experienced with Pandas, NumPy, Scikit-Learn, TensorFlow, and PyTorch. Strong understanding of NLP, Deep Learning, SQL, LLM APIs (OpenAI/Gemini), and Git."
            )
            JobModel.create(
                title="DevOps & Infrastructure Architect",
                company="CloudFlow Technologies",
                description="We are looking for a DevOps Engineer to automate and scale our cloud systems, monitor microservice health, and coordinate deployment security.",
                requirements="Expertise in Linux, Bash shell scripting, and security practices. Hands-on experience with Docker, Kubernetes, Jenkins, Terraform, CI/CD pipelines, and cloud environments like AWS, GCP, or Azure."
            )
            JobModel.create(
                title="Frontend Developer & UI Specialist",
                company="PixelPerfect Creative Studio",
                description="Collaborate with product designers to implement beautiful, pixel-perfect, responsive web portals. You will translate wireframes into interactive components.",
                requirements="Strong expertise in HTML5, CSS3, Tailwind CSS, JavaScript, and React.js. Proficient with Figma, design tokens, UI/UX design concepts, responsive layouts, and modern bundlers like Vite."
            )
            JobModel.create(
                title="Backend Software Engineer",
                company="CoreSystem Systems",
                description="Build, maintain, and secure high-performance APIs and distributed database systems. You will construct modular backend services.",
                requirements="Proficiency in Python, Java, or Go. Strong knowledge of web framework engines like Flask, FastAPI, or Spring Boot. Hands-on experience with PostgreSQL, SQL, Redis caching, REST, GraphQL, microservices architectures, Docker, and system design."
            )
            JobModel.create(
                title="Technical Product Manager",
                company="Synergy Flow Tech",
                description="Coordinate developmental lifecycles, craft roadmaps, and bridge specifications between engineering groups and stakeholders.",
                requirements="Experience leading project lifecycles using Agile and Scrum frameworks. Strong familiarity with management software like Jira and Confluence. Exceptional communication, leadership, user story mapping, and project management skills."
            )
            JobModel.create(
                title="Cybersecurity Analyst",
                company="Fortress Guard Ltd",
                description="Monitor cloud network configurations, run security penetration scans, and implement corporate defensive security frameworks.",
                requirements="Strong understanding of information security protocols, network security, penetration testing, and OWASP Top 10 lists. Proficient with Linux command lines, Bash scripting, cryptography concepts, and AWS security compliance."
            )
            JobModel.create(
                title="Cloud Solutions Architect",
                company="Nexus Scale Cloud",
                description="Design cloud migration strategies, deploy highly resilient infrastructure topologies, and optimize multi-cloud performance.",
                requirements="Expertise in cloud system design using AWS, Azure, or GCP. Skilled in Infrastructure-as-Code (IaC) via Terraform. Hands-on experience managing Docker containers and Kubernetes clusters, microservices, and network routing configurations."
            )
            JobModel.create(
                title="Data Analyst",
                company="Insight Metric Group",
                description="Translate raw corporate database statistics into interactive reports, clean messy datasets, and compute critical operational metrics.",
                requirements="Excellent data analysis capabilities. Proficient using Excel formulas, database SQL queries, Tableau, or Power BI. Skilled in Python programming with Pandas and NumPy libraries for data cleanup and visualization."
            )
            print("Job seeding completed.")
    except Exception as e:
        print(f"Error seeding jobs: {e}")

if __name__ == '__main__':
    app = create_app()
    app.run(debug=True, port=5000)
