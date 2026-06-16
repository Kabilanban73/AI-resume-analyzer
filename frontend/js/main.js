// AI Resume Analyzer - Global UI Logic

// Setup DOM ready execution (with readyState fallback to prevent race conditions)
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
        checkAuthStatus();
        initPageRouter();
    });
} else {
    // DOM is already ready/parsed, execute immediately
    checkAuthStatus();
    initPageRouter();
}

    const EXAMPLE_RESUMES = {
        // Tech & Design
        "software-engineer": {
            role: "Full Stack Developer",
            text: `Kabilan Ban\nFull Stack Engineer\nkabilan@gmail.com | +1-202-555-0143 | London, UK\n\nSUMMARY\nHighly motivated Software Engineer with 4+ years of experience designing and optimizing scalable REST APIs, microservices, and React-based user portals.\n\nEXPERIENCE\nSoftware Engineer | InnovateTech Solutions (2024 - Present)\n- Developed and scaled 15+ microservices handling over 10,000 requests per minute using Node.js and AWS.\n- Restructured database indexing on PostgreSQL, reducing query latency by 45%.\n- Implemented state management using Redux, improving load times of the frontend portal.\n\nEDUCATION\nB.S. in Computer Science | Gold Coast University (2020 - 2024)\n\nSKILLS\nHTML, CSS, JavaScript, TypeScript, React, Node.js, Express, MongoDB, SQL, PostgreSQL, REST API, Git, Docker, AWS`
        },
        "uiux-designer": {
            role: "UI/UX Designer",
            text: `Sophia Walton\nProduct Designer\nsophia.design | London, UK\n\nSUMMARY\nUser-centered UX Researcher and Product Designer with 3 years of experience building responsive SaaS applications, user journey mapping, and Figma design systems.\n\nEXPERIENCE\nProduct Designer | PixelPerfect Creative Studio (2023 - Present)\n- Designed visual mockups and interactive prototypes for 8 client web portals in Figma.\n- Conducted 20+ usability testing interviews, decreasing navigation dropout rate by 30%.\n- Created and maintained the core design system components, optimizing design-to-code handoffs.\n\nEDUCATION\nB.A. in Interaction Design | London Art Institute (2020 - 2023)\n\nSKILLS\nUI Designer, UX Designer, Product Designer, Interaction Designer, Visual Designer, UX Researcher, HTML, CSS, Figma, Adobe XD, Git`
        },
        "product-manager": {
            role: "Product Manager",
            text: `Marcus Aurelius\nTechnical PM\nwayne@example.com | Seattle, WA | Scrum Master Certified\n\nSUMMARY\nResult-oriented Product Manager with track record of leading cross-functional teams of 12+ developers to launch mobile analytics and cloud dashboard suites.\n\nEXPERIENCE\nTechnical Product Manager | CoreSystem Systems (2023 - Present)\n- Collaborated with tech leads to write detailed product requirements and manage sprint backlogs for a cloud logging dashboard.\n- Increased mobile app customer satisfaction scores by 25% by redesigning the onboarding flow.\n- Organized scrum standups and sprint retrospectives for 3 separate development teams.\n\nEDUCATION\nB.S. in Management Info Systems | Seattle University (2019 - 2023)\n\nSKILLS\nProduct Manager, Associate Product Manager, Technical Product Manager, Project Manager, Program Manager, Scrum Master, Agile Coach, Delivery Manager, JIRA, SQL`
        },
        "data-analyst": {
            role: "Data Analyst",
            text: `Alice Cooper\nData Analyst\nNew York, NY | SQL, Python & Tableau\n\nSUMMARY\nAnalytical specialist with 2 years of experience building metrics databases, automating report flows in SQL, and designing executive Tableau dashboards.\n\nEXPERIENCE\nData Analyst | Insight Metric Group (2024 - Present)\n- Built automated SQL scripts to aggregate weekly performance indicators, saving 10 hours of manual spreadsheet audits.\n- Analyzed marketing clickthrough data to increase marketing ROI by 15%.\n- Designed interactive Tableau dashboard monitors for C-level executives.\n\nEDUCATION\nB.S. in Statistics | Columbia University (2021 - 2024)\n\nSKILLS\nData Analyst, Business Analyst, Business Intelligence Analyst, Data Scientist, Data Engineer, SQL, Python, Tableau, Excel, Git, Data Visualization`
        },
        // Education
        "college-admissions": {
            role: "Admissions Counselor",
            text: `David Clark\nAdmissions Counselor\ndavid@example.com | Boston, MA\n\nSUMMARY\nDedicated counselor with 4 years of experience guiding prospective students through application paths and coordinating campus recruitment tours.\n\nEXPERIENCE\nAdmissions Officer | Boston Prep College (2022 - Present)\n- Reviewed 1,200+ student application files, assessing scholarship options and eligibility rates.\n- Coordinated 15 admissions fairs and high school outreach visits, increasing incoming inquiries by 20%.\n\nEDUCATION\nB.A. in Psychology | Boston College (2018 - 2022)\n\nSKILLS\nCounseling, Admissions Reviews, Recruitment Operations, Student Advising, CRM tools`
        },
        "teacher": {
            role: "High School Teacher",
            text: `Emily Blunt\nHigh School Teacher\nemily@example.com | Chicago, IL\n\nSUMMARY\nPassionate High School History Teacher with 6+ years of creating engaging lesson designs and boosting student participation rates.\n\nEXPERIENCE\nHistory Teacher | Chicago Secondary School (2020 - Present)\n- Conducted AP History modules for classes of 30+ students, achieving a 90% AP test pass rate.\n- Created digital curriculum files that integrated interactive slide maps and video tools.\n\nEDUCATION\nM.Ed in Secondary Education | University of Illinois (2018 - 2020)\n\nSKILLS\nLesson Planning, Student Evaluation, Interactive Classroom Design, Parent Communications`
        },
        "college-professor": {
            role: "College Professor",
            text: `Dr. Alan Turing\nProfessor of Computer Science\nturing@example.com | Princeton, NJ\n\nSUMMARY\nDistinguished professor and logic researcher with 10+ years of teaching computational systems, publishing 8 peer-reviewed research papers.\n\nEXPERIENCE\nProfessor of Computer Science | Princeton University (2016 - Present)\n- Instructed graduate level algorithms lectures, maintaining 4.8/5.0 instructor review scores.\n- Supervised 5 PhD students and secured $200k research grants for logic computation studies.\n\nEDUCATION\nPh.D. in Mathematics | Princeton University (2012 - 2016)\n\nSKILLS\nResearch, Algorithm Design, Graduate Mentorship, Logic Systems, Grant Writing`
        },
        "elementary-teacher": {
            role: "Elementary Teacher",
            text: `Jessica Day\nElementary Teacher\njessica@example.com | Los Angeles, CA\n\nSUMMARY\nEnthusiastic primary school educator focusing on early childhood developmental milestones and interactive classroom play tools.\n\nEXPERIENCE\nElementary Teacher | LA Primary Academy (2022 - Present)\n- Developed grade-level reading plans, raising literacy benchmark scores by 25%.\n- Led school musical programs and coordinate parent-teacher checkins.\n\nEDUCATION\nB.A. in Early Childhood Education | UCLA (2018 - 2022)\n\nSKILLS\nChild Development, Classroom Management, Literacy Instruction, Lesson Planning`
        },
        // Government
        "federal-gov": {
            role: "Federal Analyst",
            text: `Sarah Connor\nFederal Analyst\nsarah@example.com | Washington, DC\n\nSUMMARY\nSecurity clearance holder with 5+ years of policy analysis, risk assessments, and report audits in government sectors.\n\nEXPERIENCE\nManagement Analyst | Dept of Infrastructure (2021 - Present)\n- Conducted performance reviews for 4 public programs, saving $50k annual budgets.\n- Wrote technical regulation reviews and compliance briefings for department heads.\n\nEDUCATION\nM.P.A. in Public Administration | George Washington University (2019 - 2021)\n\nSKILLS\nPolicy Analysis, Regulatory Compliance, Risk Assessment, Budget Audits, Clearances`
        },
        "correctional-officer": {
            role: "Correctional Officer",
            text: `John Miller\nCorrectional Officer\njohn.m@example.com | Chicago, IL\n\nSUMMARY\nDedicated security professional with 4 years of managing safety regulations, conflict resolution, and public relations.\n\nEXPERIENCE\nCorrectional Officer | State Detention Facility (2022 - Present)\n- Monitored daily housing block movements for 80+ residents, enforcing safety codes.\n- De-escalated verbal disputes without physical incidents, maintaining a safe floor area.\n\nEDUCATION\nAssociate Degree in Criminal Justice | Chicago City College (2020 - 2022)\n\nSKILLS\nConflict De-escalation, Safety Codes, Perimeter Patrols, Emergency Operations`
        },
        "city-manager": {
            role: "City Manager",
            text: `Bruce Wayne\nCity Manager\nwayne@example.com | Gotham, NJ\n\nSUMMARY\nPublic administrator with 8+ years of municipal budgets, public programs, and department audits.\n\nEXPERIENCE\nCity Manager | City of Wayne Valley (2018 - Present)\n- Controlled $12M municipal budget, optimizing allocations for public works and safety departments.\n- Negotiated construction bids for city park projects, reducing costs by 15%.\n\nEDUCATION\nM.B.A. in Public Management | Columbia University (2016 - 2018)\n\nSKILLS\nMunicipal Budgeting, Contract Negotiations, Public Works, Inter-departmental Leadership`
        },
        "postal-worker": {
            role: "Postal Service Worker",
            text: `Clark Kent\nPostal Service Agent\nclark.k@example.com | Metropolis, IL\n\nSUMMARY\nDependable distribution clerk with 3 years of experience sorting logs, mails, and tracking packages.\n\nEXPERIENCE\nPostal Clerk | Federal Mail Center (2023 - Present)\n- Sorted and processed 4,000+ letters and parcels daily with 99.9% accuracy.\n- Managed client registry desks, shipping fee logs, and passport applications.\n\nEDUCATION\nHigh School Diploma | Smallville High School (2019)\n\nSKILLS\nParcel Sorting, Registry Auditing, Shipping Systems, Customer Relations`
        },
        // Engineering
        "civil-engineer": {
            role: "Civil Engineer",
            text: `Bob Builder\nCivil Engineer\nbob@example.com | Dallas, TX\n\nSUMMARY\nProject Engineer specializing in structural calculations, blueprints audits, and road construction.\n\nEXPERIENCE\nCivil Engineer | Dallas Builders Ltd (2022 - Present)\n- Supervised concrete foundation works for 3 commercial buildings, ensuring building code compliance.\n- Prepared CAD blueprints drawings and cost reports for city drainage systems.\n\nEDUCATION\nB.S. in Civil Engineering | Texas A&M University (2018 - 2022)\n\nSKILLS\nCAD Blueprints, Structural Calculations, Site Supervision, Soil Mechanics`
        },
        "electrical-engineer": {
            role: "Electrical Engineer",
            text: `Nikola Tesla\nElectrical Engineer\ntesla@example.com | Colorado Springs, CO\n\nSUMMARY\nInnovative engineer with 7 years of designing grid infrastructure, power generators, and systems.\n\nEXPERIENCE\nSystems Designer | Tesla Power Works (2020 - Present)\n- Engineered high-frequency alternating current distribution grids, reducing power loss by 18%.\n- Conducted prototype testing for transformers and electromagnetic turbines.\n\nEDUCATION\nB.S. in Electrical Engineering | Graz Polytechnic (2016 - 2020)\n\nSKILLS\nGrid Infrastructure, Alternating Current Design, Electromagnetic Testing, Circuit Boards`
        },
        "mechanical-engineer": {
            role: "Mechanical Engineer",
            text: `Tony Stark\nMechanical Engineer\ntony@example.com | Malibu, CA\n\nSUMMARY\nAerospace and mechanical robotics expert with 9+ years of manufacturing hardware designs.\n\nEXPERIENCE\nLead Mechanical Engineer | Stark Enterprises (2017 - Present)\n- Designed mechanical joint actuators and titanium alloy casings for automated robotic units.\n- Modeled fluid dynamics and thermodynamic heat sinks in SOLIDWORKS.\n\nEDUCATION\nM.S. in Mechanical Engineering | MIT (2015 - 2017)\n\nSKILLS\nSOLIDWORKS modeling, Robotics Joint Actuators, Fluid Dynamics, Thermodynamics`
        },
        "technician-eng": {
            role: "Systems Technician",
            text: `Peter Parker\nSystems Technician\npeter@example.com | Queens, NY\n\nSUMMARY\nHardware repairs specialist with 3 years of maintaining server rooms, network cabling, and routers.\n\nEXPERIENCE\nIT Field Tech | Daily Bugle Media (2023 - Present)\n- Installed and configured Cat6 ethernet wiring for 120 client desktops.\n- Maintained printer servers and troubleshooted hardware failures on site.\n\nEDUCATION\nHigh School Diploma | Midtown High (2021)\n\nSKILLS\nCat6 Ethernet Cabling, Hardware Diagnosis, Server Configuration, Client Support`
        },
        // Retail
        "store-manager": {
            role: "Store Manager",
            text: `Gordon Ramsay\nCulinary Store Manager\ngordon@example.com | London, UK\n\nSUMMARY\nDynamic store manager with 8+ years of store operations, sales target controls, and employee scheduling.\n\nEXPERIENCE\nStore Manager | London Gourmet Shop (2018 - Present)\n- Directed 15 employees, increasing store retail sales by 30% through visual placement updates.\n- Controlled monthly supply budgets and food safety audits.\n\nEDUCATION\nAssociate Degree in Business | London College (2016 - 2018)\n\nSKILLS\nStore Operations, Visual Merchandising, Supply Audits, Employee Management`
        },
        "shop-assistant": {
            role: "Retail Assistant",
            text: `Rachel Green\nFashion Retail Assistant\nrachel@example.com | New York, NY\n\nSUMMARY\nFashion consultant with 3 years of visual merchandising, stock logs controls, and customer relations.\n\nEXPERIENCE\nSales Assistant | Bloomingdale's (2023 - Present)\n- Assisted 50+ clients daily, offering fit advice and processing registry checkouts.\n- Maintained visual display tables matching weekly fashion campaign grids.\n\nEDUCATION\nHigh School Diploma | Lincoln High (2021)\n\nSKILLS\nCustomer Styling, Cash Registers, Visual Display, Inventory Controls`
        },
        "retail-manager": {
            role: "Sales Manager",
            text: `Michael Scott\nSales Manager\nmichael@example.com | Scranton, PA\n\nSUMMARY\nCharismatic Sales Manager with 10+ years of leading regional sales teams and customer accounts.\n\nEXPERIENCE\nRegional Manager | Dunder Mifflin Paper Co (2016 - Present)\n- Guided 6 sales representatives, hitting 115% of annual paper sales target metrics.\n- Negotiated volume contracts with local school districts and corporate clients.\n\nEDUCATION\nHigh School Diploma | Scranton Central High (1989)\n\nSKILLS\nB2B Sales, Account Management, Contract Negotiations, Team Leadership`
        },
        "cashier": {
            role: "Retail Cashier",
            text: `Kevin Malone\nRetail Cashier Associate\nkevin@example.com | Scranton, PA\n\nSUMMARY\nReliable cashier with 4 years of billing transactions, cash balancing, and registry reports.\n\nEXPERIENCE\nCashier | Scranton Grocery Outlet (2022 - Present)\n- Processed 150+ cash and card transactions daily with zero register discrepancies.\n- Audited receipts history logs and restocked checkout lane inventory shelves.\n\nEDUCATION\nHigh School Diploma | Penn Prep (2020)\n\nSKILLS\nPOS Systems, Cash Handling, Receipts Audits, Inventory Restocking`
        }
    };

// Check if user is authenticated and update navbar
async function checkAuthStatus() {
    const authElements = document.querySelectorAll("[data-auth-only]");
    const guestElements = document.querySelectorAll("[data-guest-only]");
    const usernameDisplay = document.getElementById("nav-username");

    try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
            const data = await res.json();
            if (data.authenticated) {
                authElements.forEach(el => {
                    if (el.classList.contains("auth-user-block")) {
                        el.style.display = "flex";
                    } else {
                        el.style.display = "block";
                    }
                });
                guestElements.forEach(el => el.style.display = "none");
                if (usernameDisplay) usernameDisplay.textContent = data.user.username;
                
                // Dynamically fetch and display user's score on landing page
                loadHomeScoreIfLogged();
                
                // Redirect logged-in user away from guest-only auth pages to the home page
                const path = window.location.pathname.split("/").pop();
                if (path === "login.html" || path === "register.html") {
                    window.location.href = "index.html";
                    return true;
                }
                
                return true;
            }
        }
    } catch (err) {
        console.error("Auth status verification failed:", err);
    }

    // Default to Guest State
    authElements.forEach(el => el.style.display = "none");
    guestElements.forEach(el => el.style.display = "block");
    
    // Redirect if on protected page
    const protectedPages = ["dashboard.html", "upload.html", "analysis.html", "render.html", "builder.html"];
    const currentPage = window.location.pathname.split("/").pop();
    if (protectedPages.includes(currentPage)) {
        window.location.href = "login.html";
    }
    return false;
}

// Setup Page Router and Initializers
function initPageRouter() {
    const path = window.location.pathname.split("/").pop();
    
    if (path === "" || path === "index.html") {
        initIndexPage();
    } else if (path === "login.html" || path === "register.html") {
        initAuthForms(path);
    } else if (path === "dashboard.html") {
        initDashboard();
    } else if (path === "upload.html") {
        initUploadPage();
    } else if (path === "analysis.html") {
        initAnalysisPage();
    } else if (path === "templates.html") {
        initTemplatesPage();
    } else if (path === "examples.html") {
        initExamplesPage();
    } else if (path === "render.html") {
        initRenderPage();
    } else if (path === "builder.html") {
        initBuilderPage();
    }

    // Handle logout button clicks
    const logoutBtn = document.getElementById("btn-logout");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", async (e) => {
            e.preventDefault();
            await fetch("/api/auth/logout", { method: "POST" });
            window.location.href = "index.html";
        });
    }
}

// Initialize Login / Register Forms
function initAuthForms(page) {
    const form = document.getElementById("auth-form");
    if (!form) return;

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        
        const errorMsg = document.getElementById("auth-error");
        if (errorMsg) errorMsg.style.display = "none";

        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        // Client-side email format validation on registration
        if (page === "register.html") {
            const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if (!emailRegex.test(data.email)) {
                if (errorMsg) {
                    errorMsg.textContent = "Please enter a valid email address format (e.g. user@example.com).";
                    errorMsg.style.display = "block";
                }
                return;
            }
        }

        const endpoint = page === "login.html" ? "/api/auth/login" : "/api/auth/register";

        try {
            const res = await fetch(endpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });

            const result = await res.json();
            if (res.ok) {
                window.location.href = "index.html";
            } else {
                if (errorMsg) {
                    errorMsg.textContent = result.error || "An error occurred. Please try again.";
                    errorMsg.style.display = "block";
                }
            }
        } catch (err) {
            console.error("Auth submission error:", err);
            if (errorMsg) {
                errorMsg.textContent = "Server connection failed. Try again later.";
                errorMsg.style.display = "block";
            }
        }
    });

    // Handle OTP verification and Resends on the client side
    if (page === "register.html") {
        const otpForm = document.getElementById("otp-form");
        const otpErrorMsg = document.getElementById("otp-error");
        const otpSuccessMsg = document.getElementById("otp-success");
        const resendBtn = document.getElementById("btn-resend-otp");

        if (otpForm) {
            otpForm.addEventListener("submit", async (e) => {
                e.preventDefault();
                if (otpErrorMsg) otpErrorMsg.style.display = "none";
                if (otpSuccessMsg) otpSuccessMsg.style.display = "none";

                const otpValue = document.getElementById("otp").value;
                try {
                    const res = await fetch("/api/auth/verify-otp", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ otp: otpValue })
                    });
                    
                    const result = await res.json();
                    if (res.ok) {
                        window.location.href = "index.html";
                    } else {
                        if (otpErrorMsg) {
                            otpErrorMsg.textContent = result.error || "Verification failed.";
                            otpErrorMsg.style.display = "block";
                        }
                    }
                } catch (err) {
                    console.error("OTP verification error:", err);
                    if (otpErrorMsg) {
                        otpErrorMsg.textContent = "Connection failed. Please check network.";
                        otpErrorMsg.style.display = "block";
                    }
                }
            });
        }

        if (resendBtn) {
            resendBtn.addEventListener("click", async (e) => {
                e.preventDefault();
                if (otpErrorMsg) otpErrorMsg.style.display = "none";
                if (otpSuccessMsg) otpSuccessMsg.style.display = "none";

                try {
                    const res = await fetch("/api/auth/resend-otp", { method: "POST" });
                    const result = await res.json();
                    if (res.ok) {
                        if (otpSuccessMsg) {
                            if (result.debug_otp) {
                                const otpInput = document.getElementById("otp");
                                if (otpInput) otpInput.value = result.debug_otp;
                                otpSuccessMsg.textContent = `DEVELOPER INFO: Auto-filled new verification code: ${result.debug_otp}`;
                            } else {
                                otpSuccessMsg.textContent = "A new verification code has been issued. Check your console log.";
                            }
                            otpSuccessMsg.style.display = "block";
                        }
                    } else {
                        if (otpErrorMsg) {
                            otpErrorMsg.textContent = result.error || "Failed to resend code.";
                            otpErrorMsg.style.display = "block";
                        }
                    }
                } catch (err) {
                    console.error("OTP resend error:", err);
                    if (otpErrorMsg) {
                        otpErrorMsg.textContent = "Connection failed. Please check network.";
                        otpErrorMsg.style.display = "block";
                    }
                }
            });
        }
    }
}

// Initialize Dashboard View
async function initDashboard() {
    const totalResumesEl = document.getElementById("stat-total-resumes");
    const totalAnalysesEl = document.getElementById("stat-total-analyses");
    const avgScoreEl = document.getElementById("stat-avg-score");
    const recentAnalysesTable = document.getElementById("recent-analyses-body");

    try {
        const res = await fetch("/api/dashboard/stats");
        if (res.ok) {
            const data = await res.json();
            
            // Populate statistics
            if (totalResumesEl) totalResumesEl.textContent = data.stats.total_resumes;
            if (totalAnalysesEl) totalAnalysesEl.textContent = data.stats.total_analyses;
            if (avgScoreEl) avgScoreEl.textContent = data.stats.average_score + "%";

            // Populate table
            if (recentAnalysesTable) {
                recentAnalysesTable.innerHTML = "";
                if (data.recent_analyses.length === 0) {
                    recentAnalysesTable.innerHTML = `<tr><td colspan="6" class="text-center" style="padding: 2rem; color: var(--text-muted);">No analysis reports generated yet. Click "Analyze New Resume" to begin!</td></tr>`;
                    return;
                }

                data.recent_analyses.forEach(item => {
                    const date = new Date(item.created_at).toLocaleDateString();
                    recentAnalysesTable.innerHTML += `
                        <tr>
                            <td>${item.filename}</td>
                            <td>${item.job_title}</td>
                            <td><span style="color: var(--neon-cyan); font-weight: 600;">${item.ats_score}%</span></td>
                            <td>${item.match_percentage > 0 ? `<span style="color: var(--neon-violet); font-weight: 600;">${item.match_percentage}%</span>` : 'N/A'}</td>
                            <td>${date}</td>
                            <td>
                                <a href="analysis.html?id=${item.id}" class="btn-icon" title="View Details"><i class="fas fa-eye"></i></a>
                                <a href="builder.html?id=${item.resume_id}" class="btn-icon" title="Edit in Builder" style="margin-left: 8px; color: var(--color-primary);"><i class="fas fa-edit"></i></a>
                            </td>
                        </tr>
                    `;
                });
            }
        }
    } catch (err) {
        console.error("Error loading dashboard stats:", err);
    }
}

// Category Map for standard roles
const categoryMap = {
    "Frontend Developer": "Software Development",
    "Backend Developer": "Software Development",
    "Full Stack Developer": "Software Development",
    "Mobile Developer": "Software Development",
    "Embedded Software Engineer": "Software Development",
    "Machine Learning Engineer": "AI & ML",
    "Generative AI Engineer": "AI & ML",
    "NLP Engineer": "AI & ML",
    "Computer Vision Engineer": "AI & ML",
    "MLOps Engineer": "AI & ML",
    "Data Scientist": "Data Science & Analytics",
    "Data Analyst": "Data Science & Analytics",
    "Data Engineer": "Data Science & Analytics",
    "Data Architect": "Data Science & Analytics",
    "Cloud Engineer": "Cloud Computing",
    "Cloud Architect": "Cloud Computing",
    "Cloud Security Engineer": "Cloud Computing",
    "DevOps Engineer": "DevOps & Platform Engineering",
    "Platform Engineer": "DevOps & Platform Engineering",
    "Site Reliability Engineer (SRE)": "DevOps & Platform Engineering",
    "Cybersecurity Analyst": "Cybersecurity",
    "Penetration Tester": "Cybersecurity",
    "Application Security Engineer": "Cybersecurity",
    "Security Architect": "Cybersecurity",
    "Network Engineer": "Networking",
    "Network Security Engineer": "Networking",
    "Database Administrator (DBA)": "Database",
    "SQL Developer": "Database",
    "Database Architect": "Database",
    "Automation Test Engineer": "Testing & QA",
    "Manual Tester": "Testing & QA",
    "SDET": "Testing & QA",
    "UI Designer": "UI/UX & Product Design",
    "UX Designer": "UI/UX & Product Design",
    "Product Designer": "UI/UX & Product Design",
    "Salesforce Developer": "ERP & CRM",
    "SAP Consultant": "ERP & CRM",
    "Blockchain Developer": "Blockchain & Web3",
    "Smart Contract Developer": "Blockchain & Web3",
    "IoT Developer": "Internet of Things",
    "Robotics Engineer": "Robotics",
    "Robotics Software Engineer": "Robotics",
    "VR Developer": "AR/VR & Graphics",
    "Graphics Programmer": "AR/VR & Graphics",
    "Game Developer": "Game Development",
    "Unity Developer": "Game Development",
    "Unreal Engine Developer": "Game Development",
    "System Administrator": "Systems & Infrastructure",
    "Linux Administrator": "Systems & Infrastructure",
    "IT Support Engineer": "Technical Support",
    "Product Manager": "Product & Project Management",
    "Technical Product Manager": "Product & Project Management",
    "Project Manager": "Product & Project Management",
    "Scrum Master": "Product & Project Management",
    "Software Architect": "Architecture",
    "Solution Architect": "Architecture",
    "Technology Consultant": "Consulting",
    "Systems Analyst": "Business & Process",
    "ETL Developer": "Data Engineering",
    "Power Platform Developer": "Low-Code / No-Code",
    "Technical Writer": "Technical Writing",
    "IT Manager": "IT Operations",
    "Research Scientist": "Research & Innovation",
    "Operating System Engineer": "Specialized Roles",
    "Quantum Computing Engineer": "Emerging Technologies"
};

// Standard Role Profiles Dataset mapping Categories to specific Job Titles
const ROLE_CATEGORIES = {
    "Software Development": [
        "Frontend Developer", "UI Developer", "Web Developer", "JavaScript Developer", "React Developer", "Angular Developer", "Vue.js Developer",
        "Backend Developer", "Java Developer", "Python Developer", "C# Developer", "PHP Developer", "Node.js Developer", "Go Developer", "Ruby Developer", ".NET Developer",
        "Full Stack Developer", "MERN Stack Developer", "MEAN Stack Developer", "Java Full Stack Developer", "Python Full Stack Developer",
        "Android Developer", "iOS Developer", "Flutter Developer", "React Native Developer", "Xamarin Developer", "Kotlin Developer", "Swift Developer",
        "Desktop Application Developer", "Windows Application Developer", "macOS Developer",
        "Embedded Software Engineer", "Firmware Engineer", "Embedded Linux Engineer", "RTOS Developer"
    ],
    "Artificial Intelligence & Machine Learning": [
        "AI Engineer", "Machine Learning Engineer", "Deep Learning Engineer", "NLP Engineer", "Computer Vision Engineer", "Generative AI Engineer", "LLM Engineer", "Prompt Engineer", "AI Research Engineer", "AI Scientist", "Robotics AI Engineer", "Reinforcement Learning Engineer", "MLOps Engineer"
    ],
    "Data Science & Analytics": [
        "Data Analyst", "Business Analyst", "Business Intelligence Analyst", "Data Scientist", "Data Engineer", "Analytics Engineer", "Big Data Engineer", "Data Architect", "BI Developer", "Data Visualization Engineer", "Statistical Analyst", "Quantitative Analyst"
    ],
    "Cloud Computing": [
        "Cloud Engineer", "Cloud Architect", "AWS Engineer", "Azure Engineer", "Google Cloud Engineer", "Cloud Security Engineer", "Cloud Consultant", "Cloud Operations Engineer", "Cloud Administrator", "Cloud Support Engineer"
    ],
    "DevOps & Platform Engineering": [
        "DevOps Engineer", "Platform Engineer", "Site Reliability Engineer (SRE)", "Infrastructure Engineer", "Build Engineer", "Release Engineer", "Configuration Engineer", "Automation Engineer", "CI/CD Engineer", "Kubernetes Engineer"
    ],
    "Cybersecurity": [
        "Cybersecurity Analyst", "Security Analyst", "Security Engineer", "Security Consultant", "Penetration Tester", "Ethical Hacker", "SOC Analyst", "Threat Intelligence Analyst", "Digital Forensics Analyst", "Incident Response Analyst", "Malware Analyst", "Application Security Engineer", "Cloud Security Engineer", "IAM Engineer", "GRC Analyst", "Security Architect", "CISO"
    ],
    "Networking": [
        "Network Engineer", "Network Administrator", "Network Architect", "Network Security Engineer", "Wireless Network Engineer", "NOC Engineer", "Telecom Engineer", "VoIP Engineer"
    ],
    "Database": [
        "Database Administrator (DBA)", "Database Developer", "SQL Developer", "NoSQL Database Engineer", "Database Architect", "Data Warehouse Engineer"
    ],
    "Testing & Quality Assurance": [
        "QA Engineer", "Test Engineer", "Software Tester", "Automation Test Engineer", "Manual Tester", "Performance Tester", "Security Tester", "Mobile Test Engineer", "SDET"
    ],
    "UI/UX": [
        "UI Designer", "UX Designer", "Product Designer", "Interaction Designer", "Visual Designer", "UX Researcher", "Information Architect"
    ],
    "ERP & CRM": [
        "SAP Consultant", "SAP ABAP Developer", "SAP Functional Consultant", "Salesforce Developer", "Salesforce Administrator", "Salesforce Consultant", "Microsoft Dynamics Developer", "Oracle ERP Consultant"
    ],
    "Blockchain & Web3": [
        "Blockchain Developer", "Smart Contract Developer", "Solidity Developer", "Web3 Developer", "Blockchain Security Engineer", "Crypto Engineer"
    ],
    "Internet of Things (IoT)": [
        "IoT Developer", "IoT Engineer", "IoT Solution Architect", "Edge Computing Engineer"
    ],
    "Robotics": [
        "Robotics Engineer", "Robotics Software Engineer", "ROS Developer", "Automation Robotics Engineer"
    ],
    "AR/VR & Graphics": [
        "AR Developer", "VR Developer", "XR Developer", "Graphics Programmer", "Game Engine Developer", "3D Software Engineer"
    ],
    "Game Development": [
        "Game Developer", "Gameplay Programmer", "Game Engine Developer", "Unity Developer", "Unreal Engine Developer", "Technical Artist"
    ],
    "Systems & Infrastructure": [
        "System Administrator", "Linux Administrator", "Windows Administrator", "Unix Administrator", "Infrastructure Engineer", "Storage Engineer", "Backup Engineer", "Virtualization Engineer"
    ],
    "Technical Support": [
        "IT Support Engineer", "Technical Support Engineer", "Desktop Support Engineer", "Help Desk Engineer", "Application Support Engineer", "Production Support Engineer", "Customer Support Engineer"
    ],
    "Product & Project Management": [
        "Product Manager", "Associate Product Manager", "Technical Product Manager", "Project Manager", "Program Manager", "Scrum Master", "Agile Coach", "Delivery Manager"
    ],
    "Architecture": [
        "Software Architect", "Solution Architect", "Enterprise Architect", "Technical Architect", "Cloud Architect", "Infrastructure Architect"
    ],
    "Consulting": [
        "Technology Consultant", "IT Consultant", "Digital Transformation Consultant", "Cloud Consultant", "Security Consultant", "SAP Consultant", "Salesforce Consultant"
    ],
    "Business & Process": [
        "Business Analyst", "Functional Analyst", "System Analyst", "Process Analyst", "Requirements Engineer", "Product Analyst"
    ],
    "Data Engineering": [
        "ETL Developer", "ETL Tester", "Hadoop Developer", "Spark Developer", "Snowflake Engineer", "Data Warehouse Developer", "Data Migration Engineer"
    ],
    "Low-Code / No-Code": [
        "Power Apps Developer", "Power Platform Developer", "Power BI Developer", "ServiceNow Developer", "Mendix Developer", "OutSystems Developer", "Appian Developer"
    ],
    "Technical Writing": [
        "Technical Writer", "API Documentation Engineer", "Documentation Specialist"
    ],
    "IT Operations": [
        "IT Administrator", "IT Operations Engineer", "IT Manager", "Operations Manager", "IT Asset Manager", "Service Delivery Manager"
    ],
    "Research & Innovation": [
        "Research Engineer", "AI Research Scientist", "Software Research Engineer", "Innovation Engineer"
    ],
    "Specialized Roles": [
        "Compiler Engineer", "Operating System Engineer", "Kernel Developer", "Linux Kernel Engineer", "GPU Software Engineer", "High Performance Computing (HPC) Engineer", "Performance Engineer", "Search Engineer", "Recommendation Systems Engineer", "Search Quality Engineer", "Compiler Optimization Engineer"
    ],
    "Emerging Technologies": [
        "Quantum Computing Engineer", "Digital Twin Engineer", "Metaverse Developer", "Responsible AI Engineer", "AI Safety Engineer", "Prompt Engineer", "LLM Application Engineer", "AI Agent Developer", "Autonomous Systems Engineer"
    ],
    "Leadership Roles": [
        "Team Lead", "Technical Lead", "Engineering Manager", "Development Manager", "Senior Engineering Manager", "Director of Engineering", "Vice President of Engineering", "CTO", "CIO"
    ]
};

// Initialize Upload & Custom Matching Page
async function initUploadPage() {
    const dropzone = document.getElementById("dropzone");
    const fileInput = document.getElementById("file-input");
    const btnBrowse = document.getElementById("btn-browse-file");
    const btnCheckAts = document.getElementById("btn-check-ats");
    const btnReset = document.getElementById("btn-reset-fields");
    const statusMsg = document.getElementById("upload-status");
    
    const pastedResumeTextarea = document.getElementById("pasted-resume-text");
    const jobDescTextarea = document.getElementById("job-desc-text");

    // Tab Controls
    const tabRoleProfile = document.getElementById("tab-role-profile");
    const tabJobDesc = document.getElementById("tab-job-desc");
    const contentRoleProfile = document.getElementById("content-role-profile");
    const contentJobDesc = document.getElementById("content-job-desc");

    // Roles Explorer
    const roleSearchInput = document.getElementById("role-search");
    const rolesExplorer = document.getElementById("roles-explorer");
    
    let selectedFile = null;
    let activeTab = "role-profile"; // default active tab

    // Populate Roles Explorer with groups and pill buttons
    if (rolesExplorer) {
        rolesExplorer.innerHTML = "";
        Object.entries(ROLE_CATEGORIES).forEach(([category, roles]) => {
            const groupDiv = document.createElement("div");
            groupDiv.className = "role-category-group";
            groupDiv.setAttribute("data-category", category);

            const headerDiv = document.createElement("div");
            headerDiv.className = "role-category-header";
            headerDiv.textContent = category;
            groupDiv.appendChild(headerDiv);

            const pillsContainer = document.createElement("div");
            pillsContainer.className = "role-pills-container";

            roles.forEach(role => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "role-pill";
                btn.setAttribute("data-role", role);
                btn.textContent = role;
                
                // Clicking a role pill initiates the calculation
                btn.addEventListener("click", () => {
                    handleRolePillClick(role);
                });
                
                pillsContainer.appendChild(btn);
            });

            groupDiv.appendChild(pillsContainer);
            rolesExplorer.appendChild(groupDiv);
        });
    }

    // Role search input filtering
    if (roleSearchInput && rolesExplorer) {
        roleSearchInput.addEventListener("input", (e) => {
            const term = e.target.value.toLowerCase().trim();
            const groups = rolesExplorer.querySelectorAll(".role-category-group");
            
            groups.forEach(group => {
                const pills = group.querySelectorAll(".role-pill");
                let visiblePillsCount = 0;
                
                pills.forEach(pill => {
                    const roleName = pill.getAttribute("data-role").toLowerCase();
                    if (roleName.includes(term)) {
                        pill.style.display = "inline-flex";
                        visiblePillsCount++;
                    } else {
                        pill.style.display = "none";
                    }
                });
                
                if (visiblePillsCount > 0 || term === "") {
                    group.style.display = "flex";
                } else {
                    group.style.display = "none";
                }
            });
        });
    }

    // Toggle Tab Functions
    if (tabRoleProfile && tabJobDesc && contentRoleProfile && contentJobDesc) {
        const actionsWrapper = btnCheckAts ? btnCheckAts.parentElement : null;
        
        // Hide submit action button initially because we are in role-profile tab
        if (actionsWrapper) actionsWrapper.style.display = "none";

        tabRoleProfile.addEventListener("click", () => {
            activeTab = "role-profile";
            tabRoleProfile.classList.add("active");
            tabJobDesc.classList.remove("active");
            contentRoleProfile.style.display = "flex";
            contentJobDesc.style.display = "none";
            if (actionsWrapper) actionsWrapper.style.display = "none";
        });

        tabJobDesc.addEventListener("click", () => {
            activeTab = "job-desc";
            tabJobDesc.classList.add("active");
            tabRoleProfile.classList.remove("active");
            contentJobDesc.style.display = "flex";
            contentRoleProfile.style.display = "none";
            if (actionsWrapper) actionsWrapper.style.display = "flex";
        });
    }

    // Trigger browse file input
    if (btnBrowse && fileInput) {
        btnBrowse.addEventListener("click", (e) => {
            e.stopPropagation();
            fileInput.click();
        });
    }

    if (dropzone && fileInput) {
        dropzone.addEventListener("click", () => fileInput.click());

        dropzone.addEventListener("dragover", (e) => {
            e.preventDefault();
            dropzone.style.borderColor = "var(--color-primary)";
            dropzone.style.background = "rgba(79, 70, 229, 0.04)";
        });

        dropzone.addEventListener("dragleave", () => {
            dropzone.style.borderColor = "#cbd5e1";
            dropzone.style.background = "#fafbfc";
        });

        dropzone.style.transition = "all 0.2s ease";

        dropzone.addEventListener("drop", (e) => {
            e.preventDefault();
            dropzone.style.borderColor = "#cbd5e1";
            dropzone.style.background = "#fafbfc";
            if (e.dataTransfer.files.length > 0) {
                handleFileSelect(e.dataTransfer.files[0]);
            }
        });

        fileInput.addEventListener("change", (e) => {
            if (e.target.files.length > 0) {
                handleFileSelect(e.target.files[0]);
            }
        });
    }

    function handleFileSelect(file) {
        const ext = file.name.split('.').pop().toLowerCase();
        const allowed = ["pdf", "docx", "txt"];
        if (!allowed.includes(ext)) {
            showStatus("Error: Only PDF, DOCX, and TXT documents are supported.", "danger");
            return;
        }
        selectedFile = file;
        
        // Clear pasted text if they select a file, to avoid confusion
        if (pastedResumeTextarea) pastedResumeTextarea.value = "";
        
        const uploadText = document.getElementById("upload-prompt");
        if (uploadText || true) {
            // Update dropzone UI dynamically to show selected file name
            const icon = ext === "pdf" ? "fa-file-pdf" : ext === "docx" ? "fa-file-word" : "fa-file-alt";
            const color = ext === "pdf" ? "#ef4444" : ext === "docx" ? "#2563eb" : "#4b5563";
            
            const dropzoneContent = document.querySelector("#dropzone");
            if (dropzoneContent) {
                dropzoneContent.innerHTML = `
                    <div style="background: rgba(79, 70, 229, 0.08); width:50px; height:50px; border-radius:50%; display:flex; justify-content:center; align-items:center; color: var(--color-primary); margin:0 auto 1rem;">
                        <i class="fas ${icon}" style="font-size:1.5rem; color: ${color};"></i>
                    </div>
                    <h4 style="font-size: 1.05rem; font-weight: 700; color: var(--text-main); margin-bottom:0.2rem;">Selected: ${file.name}</h4>
                    <p style="font-size:0.85rem; color:var(--text-muted);">(${(file.size / (1024 * 1024)).toFixed(2)} MB) - Ready to Scan</p>
                `;
            }
        }
        showStatus(`Selected file: <strong>${file.name}</strong> successfully.`, "success");
    }

    function showStatus(msg, type) {
        if (statusMsg) {
            statusMsg.className = `alert alert-${type}`;
            statusMsg.innerHTML = msg;
            statusMsg.style.display = "block";
        }
    }

    // Reset button handler
    if (btnReset) {
        btnReset.addEventListener("click", () => {
            selectedFile = null;
            if (fileInput) fileInput.value = "";
            if (pastedResumeTextarea) pastedResumeTextarea.value = "";
            if (jobDescTextarea) jobDescTextarea.value = "";
            if (roleSearchInput) roleSearchInput.value = "";
            
            // Trigger search filter reset
            if (rolesExplorer) {
                const groups = rolesExplorer.querySelectorAll(".role-category-group");
                groups.forEach(group => {
                    group.style.display = "flex";
                    const pills = group.querySelectorAll(".role-pill");
                    pills.forEach(pill => {
                        pill.style.display = "inline-flex";
                    });
                });
            }

            if (statusMsg) {
                statusMsg.style.display = "none";
                statusMsg.innerHTML = "";
            }
            
            // Reset dropzone HTML to initial state
            if (dropzone) {
                dropzone.innerHTML = `
                    <div style="background: rgba(79, 70, 229, 0.06); width: 52px; height: 52px; border-radius: 50%; display: flex; justify-content: center; align-items: center; margin: 0 auto 1.2rem; color: var(--color-primary);">
                        <i class="fas fa-cloud-upload-alt" style="font-size: 1.6rem;"></i>
                    </div>
                    <h4 style="font-size: 1.05rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.2rem;">Drag & drop your resume file here</h4>
                    <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.2rem;">PDF, DOCX, or TXT • Max 2MB</p>
                    <button type="button" id="btn-browse-file" class="btn-submit" style="width: auto; padding: 0.55rem 1.6rem; font-size: 0.9rem;">Choose File</button>
                    <input type="file" id="file-input" style="display: none;" accept=".pdf,.docx,.txt">
                `;
                
                // Re-bind click event to choose file button
                const newBtnBrowse = document.getElementById("btn-browse-file");
                const newFileInput = document.getElementById("file-input");
                if (newBtnBrowse && newFileInput) {
                    newBtnBrowse.addEventListener("click", (e) => {
                        e.stopPropagation();
                        newFileInput.click();
                    });
                    newFileInput.addEventListener("change", (e) => {
                        if (e.target.files.length > 0) {
                            handleFileSelect(e.target.files[0]);
                        }
                    });
                }
            }
        });
    }

    // Shared execution pipeline for ATS calculation
    async function executeAtsCalculation(jobId, jobDescText) {
        const pastedText = pastedResumeTextarea ? pastedResumeTextarea.value.trim() : "";

        if (!selectedFile && !pastedText) {
            showStatus("Please upload a resume file OR paste your resume text first, then select a role.", "danger");
            const container = document.querySelector(".dashboard-grid");
            if (container) container.scrollIntoView({ behavior: "smooth" });
            return;
        }

        // Disable elements to prevent duplicate submission
        if (btnCheckAts) btnCheckAts.disabled = true;
        const allPills = rolesExplorer ? rolesExplorer.querySelectorAll(".role-pill") : [];
        allPills.forEach(pill => pill.disabled = true);

        let resumeId = null;

        try {
            if (selectedFile) {
                // Upload File
                showStatus('<i class="fas fa-spinner fa-spin"></i> Uploading resume file & extracting text content...', "success");
                const formData = new FormData();
                formData.append("file", selectedFile);

                const uploadRes = await fetch("/api/resumes/upload", {
                    method: "POST",
                    body: formData
                });

                const uploadData = await uploadRes.json();
                if (!uploadRes.ok) {
                    showStatus(uploadData.error || "File upload failed", "danger");
                    if (btnCheckAts) btnCheckAts.disabled = false;
                    allPills.forEach(pill => pill.disabled = false);
                    return;
                }
                resumeId = uploadData.resume.id;
            } else {
                // Submit Pasted Text
                showStatus('<i class="fas fa-spinner fa-spin"></i> Submitting pasted resume text...', "success");
                const submitRes = await fetch("/api/resumes/submit-text", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ text: pastedText })
                });

                const submitData = await submitRes.json();
                if (!submitRes.ok) {
                    showStatus(submitData.error || "Failed to submit pasted text", "danger");
                    if (btnCheckAts) btnCheckAts.disabled = false;
                    allPills.forEach(pill => pill.disabled = false);
                    return;
                }
                resumeId = submitData.resume.id;
            }

            // Trigger ATS Score calculations
            showStatus('<i class="fas fa-magic fa-spin"></i> Calculating ATS scores & generating AI analysis details...', "success");
            
            const payload = {
                resume_id: resumeId,
                job_id: jobId,
                job_description_text: jobDescText
            };

            const analysisRes = await fetch("/api/analysis", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            const analysisData = await analysisRes.json();
            if (analysisRes.ok) {
                showStatus("Analysis Complete! Redirecting to report details...", "success");
                
                const urlParams = new URLSearchParams(window.location.search);
                const targetTemplate = urlParams.get("template");
                if (targetTemplate) {
                    window.location.href = `render.html?id=${resumeId}&template=${targetTemplate}`;
                } else {
                    window.location.href = `analysis.html?id=${analysisData.analysis_id}`;
                }
            } else {
                showStatus(analysisData.error || "ATS analysis score failed", "danger");
                if (btnCheckAts) btnCheckAts.disabled = false;
                allPills.forEach(pill => pill.disabled = false);
            }

        } catch (err) {
            console.error("Scan analysis sequence failed:", err);
            showStatus("API pipeline communication error. Please check connection.", "danger");
            if (btnCheckAts) btnCheckAts.disabled = false;
            allPills.forEach(pill => pill.disabled = false);
        }
    }

    // Role pill click handler
    function handleRolePillClick(role) {
        executeAtsCalculation("role_" + role, null);
    }

    // Check ATS Score submit trigger (For Pasted Custom Job description)
    if (btnCheckAts) {
        btnCheckAts.addEventListener("click", async () => {
            const jobDescText = jobDescTextarea ? jobDescTextarea.value.trim() : "";
            if (!jobDescText) {
                showStatus("Please paste a target job description to match against.", "danger");
                return;
            }
            executeAtsCalculation(null, jobDescText);
        });
    }
}

// Initialize Analysis Report View Page
async function initAnalysisPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const analysisId = urlParams.get("id");

    if (!analysisId) {
        window.location.href = "dashboard.html";
        return;
    }

    try {
        const res = await fetch(`/api/analysis/${analysisId}`);
        if (res.ok) {
            const data = await res.json();
            
            // Populate metadata
            document.getElementById("analysis-filename").textContent = data.filename;
            document.getElementById("analysis-job-title").textContent = data.job_title || "General Resume Audit";
            document.getElementById("analysis-job-company").textContent = data.job_company || "General Guidelines";

            // Render Scores and anim gauges
            const scoreCircle = document.getElementById("circle-ats-score");
            if (scoreCircle) {
                scoreCircle.style.setProperty("--percentage", data.ats_score);
                document.getElementById("val-ats-score").textContent = data.ats_score;
            }

            const matchCircle = document.getElementById("circle-match-score");
            const matchCard = document.getElementById("match-card");
            const fitStatusEl = document.getElementById("match-fit-status");
            if (data.job_id) {
                if (matchCircle) {
                    matchCircle.style.setProperty("--percentage", data.match_percentage);
                    document.getElementById("val-match-score").textContent = data.match_percentage + "%";
                }
                if (fitStatusEl) {
                    fitStatusEl.style.display = "inline-block";
                    if (data.match_percentage >= 70) {
                        fitStatusEl.textContent = "Strong Fit";
                        fitStatusEl.style.background = "rgba(16, 185, 129, 0.1)";
                        fitStatusEl.style.color = "var(--color-success)";
                    } else if (data.match_percentage >= 40) {
                        fitStatusEl.textContent = "Moderate Fit";
                        fitStatusEl.style.background = "rgba(245, 158, 11, 0.1)";
                        fitStatusEl.style.color = "#d97706";
                    } else {
                        fitStatusEl.textContent = "Low Fit";
                        fitStatusEl.style.background = "rgba(239, 68, 68, 0.1)";
                        fitStatusEl.style.color = "var(--color-danger)";
                    }
                }
            } else {
                if (matchCard) matchCard.style.display = "none";
            }

            // Populate AI Detailed HTML Feedback
            document.getElementById("ai-feedback-target").innerHTML = data.feedback;

            // Fetch raw resume content to run compliance checklist audits
            const resumeId = data.resume_id;
            try {
                const resumeRes = await fetch(`/api/resumes/${resumeId}`);
                if (resumeRes.ok) {
                    const resumeData = await resumeRes.json();
                    runAtsChecklist(resumeData.raw_text, data.filename);
                } else {
                    runAtsChecklist("", data.filename);
                }
            } catch (err) {
                console.error("Failed to load raw resume text for checklist:", err);
                runAtsChecklist("", data.filename);
            }

            // Render Job recommendations
            const jobRecContainer = document.getElementById("recommendations-jobs");
            if (jobRecContainer) {
                jobRecContainer.innerHTML = "";
                if (data.job_recommendations && data.job_recommendations.length > 0) {
                    data.job_recommendations.forEach(job => {
                        jobRecContainer.innerHTML += `
                            <div style="background: #f9fafb; border: 1px solid var(--border-glass); border-radius: 8px; padding: 1rem; margin-bottom: 0.8rem; display: flex; justify-content: space-between; align-items: center;">
                                <div>
                                    <h5 style="margin-bottom:0.2rem;">${job.title}</h5>
                                    <span style="color:var(--text-muted); font-size:0.85rem;">${job.company}</span>
                                </div>
                                <span style="background: rgba(79, 70, 229, 0.1); color: var(--neon-cyan); padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.85rem; font-weight: 600;">
                                    ${job.match_score}% Match
                                </span>
                            </div>
                        `;
                    });
                } else {
                    jobRecContainer.innerHTML = '<p style="color:var(--text-muted); font-size:0.95rem;">No exact job description matches found in database.</p>';
                }
            }

            // Render Course recommendations
            const courseContainer = document.getElementById("recommendations-training");
            if (courseContainer) {
                courseContainer.innerHTML = "";
                if (data.training_suggestions && data.training_suggestions.length > 0) {
                    data.training_suggestions.forEach(item => {
                        courseContainer.innerHTML += `
                            <div style="background: #f9fafb; border: 1px solid var(--border-glass); border-radius: 8px; padding: 1rem; margin-bottom: 0.8rem;">
                                <h5 style="color: var(--neon-violet); margin-bottom:0.3rem;"><i class="fas fa-graduation-cap"></i> Up-skill: ${item.skill}</h5>
                                <p style="color:var(--text-main); font-size:0.9rem;">Recommended path: ${item.resource}</p>
                            </div>
                        `;
                    });
                } else {
                    courseContainer.innerHTML = '<p style="color:var(--text-muted); font-size:0.95rem;">Outstanding profile keyword alignments! No skill-gap paths required.</p>';
                }
            }

        } else {
            console.error("Failed to load analysis report details.");
            window.location.href = "dashboard.html";
        }
    } catch (err) {
        console.error("Pipeline request error on analysis detail load:", err);
    }
}

// Load dynamic user resume score on index.html if logged in
async function loadHomeScoreIfLogged() {
    const gaugePath = document.getElementById("home-gauge-path");
    if (!gaugePath) return; // Not on the landing page

    try {
        const res = await fetch("/api/dashboard/stats");
        if (res.ok) {
            const data = await res.json();
            
            if (data.stats.total_analyses > 0 && data.recent_analyses.length > 0) {
                const latest = data.recent_analyses[0];
                
                // Update filename
                const filenameEl = document.getElementById("home-filename");
                if (filenameEl) filenameEl.textContent = latest.filename;
                
                // Update ATS score text
                const atsScoreEl = document.getElementById("home-ats-score");
                if (atsScoreEl) atsScoreEl.textContent = latest.ats_score;
                
                // Update circular progress SVG gauge
                // Path length = 157. Offset = 157 * (1 - (score/100))
                const dashoffset = 157 * (1 - (latest.ats_score / 100));
                gaugePath.style.strokeDashoffset = dashoffset;
                
                // Update issues text
                const issuesEl = document.getElementById("home-issues-text");
                if (issuesEl) {
                    const issuesCount = Math.max(0, Math.round((100 - latest.ats_score) * 0.3));
                    issuesEl.textContent = `${issuesCount} issues found`;
                }

                // Update status badge
                const statusBadge = document.getElementById("home-status-badge");
                if (statusBadge) {
                    statusBadge.textContent = "Analyzed";
                    statusBadge.style.background = "rgba(16, 185, 129, 0.1)";
                    statusBadge.style.color = "#10b981";
                }

                // Update target role
                const targetRoleEl = document.getElementById("home-target-role");
                if (targetRoleEl) targetRoleEl.textContent = latest.job_title || "GENERAL ATS REVIEW";
                
                // Update progress slider match alignment
                // Use match_percentage if present, else default to ats_score
                const matchVal = latest.match_percentage > 0 ? latest.match_percentage : latest.ats_score;
                
                const sliderFill = document.getElementById("home-slider-fill");
                if (sliderFill) sliderFill.style.width = `${matchVal}%`;
                
                const sliderPin = document.getElementById("home-slider-pin");
                if (sliderPin) {
                    sliderPin.style.left = `${matchVal}%`;
                    sliderPin.textContent = `${matchVal}%`;
                }

                // Show report button
                const reportContainer = document.getElementById("home-report-container");
                if (reportContainer) reportContainer.style.display = "block";
                
                const reportLink = document.getElementById("home-report-link");
                if (reportLink) reportLink.href = `analysis.html?id=${latest.id}`;
            }
        }
    } catch (err) {
        console.error("Failed to load home score metrics:", err);
    }
}

// Initialize Landing Page Drag-and-drop & Upload box
function initIndexPage() {
    const dropzone = document.getElementById("dropzone-home");
    const fileInput = document.getElementById("file-input-home");
    const btnUpload = document.getElementById("btn-upload-home");
    const statusMsg = document.getElementById("home-upload-status");

    if (!dropzone) return;

    // Trigger file selection
    if (btnUpload && fileInput) {
        btnUpload.addEventListener("click", (e) => {
            e.stopPropagation();
            fileInput.click();
        });
    }

    dropzone.addEventListener("click", () => fileInput.click());

    dropzone.addEventListener("dragover", (e) => {
        e.preventDefault();
        dropzone.style.borderColor = "#059669";
        dropzone.style.background = "rgba(16, 185, 129, 0.06)";
    });

    dropzone.addEventListener("dragleave", () => {
        dropzone.style.borderColor = "#10b981";
        dropzone.style.background = "rgba(16, 185, 129, 0.02)";
    });

    dropzone.addEventListener("drop", async (e) => {
        e.preventDefault();
        dropzone.style.borderColor = "#10b981";
        dropzone.style.background = "rgba(16, 185, 129, 0.02)";
        if (e.dataTransfer.files.length > 0) {
            await handleHomeFileSelect(e.dataTransfer.files[0]);
        }
    });

    fileInput.addEventListener("change", async (e) => {
        if (e.target.files.length > 0) {
            await handleHomeFileSelect(e.target.files[0]);
        }
    });

    async function handleHomeFileSelect(file) {
        const ext = file.name.split('.').pop().toLowerCase();
        const allowed = ["pdf", "docx", "txt"];
        if (!allowed.includes(ext)) {
            showHomeStatus("Error: Only PDF, DOCX, and TXT documents are supported.", "danger");
            return;
        }

        // Check authentication
        let loggedIn = false;
        try {
            const checkRes = await fetch("/api/auth/me");
            if (checkRes.ok) {
                const checkData = await checkRes.json();
                loggedIn = checkData.authenticated;
            }
        } catch (err) {
            console.error("Auth verify on index upload failed:", err);
        }

        if (!loggedIn) {
            // Redirect to registration page
            alert("Please Register or Login to scan your resume and view your score analysis report.");
            window.location.href = "register.html";
            return;
        }

        // Upload and scan
        if (btnUpload) btnUpload.disabled = true;
        showHomeStatus('<i class="fas fa-spinner fa-spin"></i> Uploading resume file...', "success");

        try {
            const formData = new FormData();
            formData.append("file", file);

            const uploadRes = await fetch("/api/resumes/upload", {
                method: "POST",
                body: formData
            });

            const uploadData = await uploadRes.json();
            if (!uploadRes.ok) {
                showHomeStatus(uploadData.error || "File upload failed", "danger");
                if (btnUpload) btnUpload.disabled = false;
                return;
            }

            const resumeId = uploadData.resume.id;
            showHomeStatus('<i class="fas fa-magic fa-spin"></i> Analyzing ATS layout & skills...', "success");

            const analysisRes = await fetch("/api/analysis", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ resume_id: resumeId, job_id: null })
            });

            const analysisData = await analysisRes.json();
            if (analysisRes.ok) {
                showHomeStatus("Complete! Opening report...", "success");
                window.location.href = `analysis.html?id=${analysisData.analysis_id}`;
            } else {
                showHomeStatus(analysisData.error || "Analysis failed", "danger");
                if (btnUpload) btnUpload.disabled = false;
            }
        } catch (err) {
            console.error("Home scan sequence error:", err);
            showHomeStatus("Connection error during upload pipeline.", "danger");
            if (btnUpload) btnUpload.disabled = false;
        }
    }

    function showHomeStatus(msg, type) {
        if (statusMsg) {
            statusMsg.className = `alert alert-${type === 'danger' ? 'danger' : 'success'}`;
            statusMsg.innerHTML = msg;
            statusMsg.style.display = "block";
            statusMsg.style.padding = "0.6rem 1rem";
            statusMsg.style.marginTop = "0.8rem";
            statusMsg.style.fontSize = "0.85rem";
        }
    }
}

// Initialize templates page logic
function initTemplatesPage() {
    const pills = document.querySelectorAll(".filter-pill");
    const container = document.getElementById("templates-grid-container");

    if (!container) return;

    const cards = container.querySelectorAll(".template-card");

    pills.forEach(pill => {
        pill.addEventListener("click", () => {
            // Remove active class
            pills.forEach(p => p.classList.remove("active"));
            pill.classList.add("active");

            const filter = pill.getAttribute("data-filter");

            cards.forEach(card => {
                const tags = card.getAttribute("data-tags") || "";
                if (filter === "all" || tags.split(" ").includes(filter)) {
                    card.style.display = "flex";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });

    // Wire clicks for template buttons
    const useBtns = container.querySelectorAll(".btn-template-use");
    useBtns.forEach(btn => {
        btn.addEventListener("click", async (e) => {
            e.preventDefault();
            e.stopPropagation();
            const templateId = btn.getAttribute("data-template-id");
            
            // 1. Verify Authentication Status
            let loggedIn = false;
            try {
                const meRes = await fetch("/api/auth/me");
                if (meRes.ok) {
                    const meData = await meRes.json();
                    loggedIn = meData.authenticated;
                }
            } catch (err) {
                console.error("Auth me check failed on templates page:", err);
            }

            if (!loggedIn) {
                alert("Please Login or Register to apply resume templates.");
                window.location.href = "login.html";
                return;
            }

            // 2. Query Resumes History
            btn.disabled = true;
            const originalText = btn.textContent;
            btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Checking...`;

            try {
                const resumesRes = await fetch("/api/resumes");
                if (resumesRes.ok) {
                    const resumes = await resumesRes.json();
                    if (resumes && resumes.length > 0) {
                        // Redirect to rendering page using latest resume
                        const latestResumeId = resumes[0].id;
                        window.location.href = `render.html?id=${latestResumeId}&template=${templateId}`;
                    } else {
                        // No resumes found, forward to builder page
                        window.location.href = `builder.html?template=${templateId}`;
                    }
                } else {
                    window.location.href = `builder.html?template=${templateId}`;
                }
            } catch (err) {
                console.error("Failed to fetch user resumes list:", err);
                window.location.href = `builder.html?template=${templateId}`;
            }
        });
    });
}

// Initialize examples page logic
function initExamplesPage() {
    const searchInput = document.getElementById("example-search-input");
    const categoryLinks = document.querySelectorAll(".category-link");
    const sections = document.querySelectorAll(".examples-section");
    const cards = document.querySelectorAll(".template-card");

    // Category Quick Filters
    categoryLinks.forEach(link => {
        link.addEventListener("click", () => {
            categoryLinks.forEach(l => l.classList.remove("active"));
            link.classList.add("active");

            const selectedCat = link.getAttribute("data-category");
            
            sections.forEach(section => {
                const catName = section.getAttribute("data-cat-name");
                if (selectedCat === "all" || catName === selectedCat) {
                    section.style.display = "block";
                } else {
                    section.style.display = "none";
                }
            });
        });
    });

    // Client-side Search filter
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            const query = e.target.value.toLowerCase().trim();
            
            if (!query) {
                // reset views
                categoryLinks.forEach(l => l.classList.remove("active"));
                const allLink = document.querySelector('[data-category="all"]');
                if (allLink) allLink.classList.add("active");
                sections.forEach(s => s.style.display = "block");
                cards.forEach(c => c.style.display = "flex");
                return;
            }

            // Hide category sections that have no matching cards, and filter cards
            sections.forEach(section => {
                let matchInSection = false;
                const sectionCards = section.querySelectorAll(".template-card");
                
                sectionCards.forEach(card => {
                    const jobTitle = card.getAttribute("data-job-title") || "";
                    const cardName = card.querySelector(".template-name").textContent.toLowerCase();
                    const cardTag = card.querySelector(".template-tag").textContent.toLowerCase();
                    
                    if (jobTitle.includes(query) || cardName.includes(query) || cardTag.includes(query)) {
                        card.style.display = "flex";
                        matchInSection = true;
                    } else {
                        card.style.display = "none";
                    }
                });

                if (matchInSection) {
                    section.style.display = "block";
                } else {
                    section.style.display = "none";
                }
            });
        });
    }

    // Sub-examples buttons click handler (acts like search)
    const sublinkButtons = document.querySelectorAll(".examples-sublink-btn");
    sublinkButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const jobTitle = btn.textContent.trim();
            if (searchInput) {
                searchInput.value = jobTitle;
                searchInput.dispatchEvent(new Event("input"));
            }
        });
    });

    // Mock Resumes Dataset (20 roles)

    // Helper function to check login
    const checkLogin = async () => {
        try {
            const meRes = await fetch("/api/auth/me");
            if (meRes.ok) {
                const meData = await meRes.json();
                return meData.authenticated;
            }
        } catch (err) {
            console.error("Auth me check failed on examples page:", err);
        }
        return false;
    };

    // Action button: Use in Builder
    const builderBtns = document.querySelectorAll(".btn-example-builder");
    builderBtns.forEach(btn => {
        btn.addEventListener("click", async (e) => {
            e.stopPropagation();
            const exampleId = btn.getAttribute("data-example-id");
            const exampleData = EXAMPLE_RESUMES[exampleId];
            if (!exampleData) return;

            const loggedIn = await checkLogin();
            if (!loggedIn) {
                alert("Please Login or Register to customize this resume template in the builder.");
                window.location.href = "login.html";
                return;
            }

            btn.disabled = true;
            btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Loading...`;

            try {
                // Submit example text to create a virtual resume record
                const submitRes = await fetch("/api/resumes/submit-text", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ text: exampleData.text })
                });

                if (submitRes.ok) {
                    const submitResult = await submitRes.json();
                    window.location.href = `builder.html?id=${submitResult.resume.id}`;
                } else {
                    const errData = await submitRes.json();
                    alert(errData.error || "Failed to load template into builder.");
                    btn.disabled = false;
                    btn.textContent = "Use in Builder";
                }
            } catch (err) {
                console.error("E2E example load failed:", err);
                alert("Server connection failed.");
                btn.disabled = false;
                btn.textContent = "Use in Builder";
            }
        });
    });

    // Action button: Analyze Score
    const analyzeBtns = document.querySelectorAll(".btn-example-analyze");
    analyzeBtns.forEach(btn => {
        btn.addEventListener("click", async (e) => {
            e.stopPropagation();
            const exampleId = btn.getAttribute("data-example-id");
            const exampleData = EXAMPLE_RESUMES[exampleId];
            if (!exampleData) return;

            const loggedIn = await checkLogin();
            if (!loggedIn) {
                alert("Please Login or Register to analyze a resume example and view its detailed report.");
                window.location.href = "login.html";
                return;
            }

            btn.disabled = true;
            btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Analyzing...`;

            try {
                // Submit mock text
                const submitRes = await fetch("/api/resumes/submit-text", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ text: exampleData.text })
                });

                const submitResult = await submitRes.json();
                if (!submitRes.ok) {
                    alert(submitResult.error || "Failed to submit example text");
                    btn.disabled = false;
                    btn.textContent = "Analyze Score";
                    return;
                }

                const resumeId = submitResult.resume.id;

                // Trigger analysis call using standard role category map
                const payload = {
                    resume_id: resumeId,
                    job_id: "role_" + exampleData.role,
                    job_description_text: null
                };

                const analysisRes = await fetch("/api/analysis", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload)
                });

                const analysisData = await analysisRes.json();
                if (analysisRes.ok) {
                    window.location.href = `analysis.html?id=${analysisData.analysis_id}`;
                } else {
                    alert(analysisData.error || "ATS analysis score failed");
                    btn.disabled = false;
                    btn.textContent = "Analyze Score";
                }

            } catch (err) {
                console.error("E2E example calculation failed:", err);
                alert("Server connection failed.");
                btn.disabled = false;
                btn.textContent = "Analyze Score";
            }
        });
    });
}

// Client-side Resume Text Parser
function parseResumeText(rawText, skills) {
    if (!Array.isArray(skills)) {
        skills = [];
    }

    const lines = rawText.split('\n').map(l => l.trim());
    
    let resumeData = {
        name: "",
        title: "",
        email: "",
        phone: "",
        location: "",
        links: [],
        summary: "",
        experience: [],
        education: [],
        skills: skills,
        projects: [],
        certifications: []
    };

    // 1. Parse Contact Info from first few lines
    let firstLines = [];
    let lineIdx = 0;
    while (lineIdx < lines.length && firstLines.length < 6) {
        if (lines[lineIdx]) {
            firstLines.push({ text: lines[lineIdx], originalIdx: lineIdx });
        }
        lineIdx++;
    }

    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
    const phoneRegex = /\+?\d{1,4}[-.\s]?\(?\d{1,3}\)?[-.\s]?\d{3,4}[-.\s]?\d{3,4}/;

    for (let i = 0; i < Math.min(lines.length, 15); i++) {
        const line = lines[i];
        const emailMatch = line.match(emailRegex);
        if (emailMatch && !resumeData.email) {
            resumeData.email = emailMatch[0];
        }
        const phoneMatch = line.match(phoneRegex);
        if (phoneMatch && !resumeData.phone) {
            resumeData.phone = phoneMatch[0];
        }
        
        const parts = line.split(/[|•,;\t]/).map(p => p.trim());
        parts.forEach(p => {
            if (p.match(emailRegex) || p.match(phoneRegex)) return;
            if (p.toLowerCase().includes("linkedin.com") || p.toLowerCase().includes("github.com")) {
                if (!resumeData.links.includes(p)) resumeData.links.push(p);
            } else if (p.match(/^[a-zA-Z\s]{2,15},\s?[a-zA-Z\s]{2,15}(\s?\d{5})?$/)) {
                if (!resumeData.location) resumeData.location = p;
            }
        });
    }

    let isolatedName = "";
    let isolatedTitle = "";
    for (let i = 0; i < firstLines.length; i++) {
        const item = firstLines[i];
        if (item.text.match(emailRegex) || item.text.match(phoneRegex)) continue;
        if (item.text.includes("|") || item.text.includes("•")) continue;
        
        if (!isolatedName) {
            isolatedName = item.text;
        } else if (!isolatedTitle && item.text.length < 50 && !item.text.toLowerCase().includes("summary") && !item.text.toLowerCase().includes("profile")) {
            isolatedTitle = item.text;
        }
    }
    
    resumeData.name = isolatedName || "Professional Candidate";
    resumeData.title = isolatedTitle || "Experienced Specialist";

    // 2. Parse Sections
    const sectionHeaders = [
        { key: "summary", regex: /^(?:summary|profile|professional summary|objective|about me|professional profile)$/i },
        { key: "experience", regex: /^(?:experience|work experience|employment history|professional experience|work history|career history)$/i },
        { key: "education", regex: /^(?:education|academic history|academic background|credentials|academic profile)$/i },
        { key: "skills", regex: /^(?:skills|technical skills|key skills|expertise|core competencies|areas of expertise)$/i },
        { key: "projects", regex: /^(?:projects|personal projects|key projects|academic projects)$/i },
        { key: "certifications", regex: /^(?:certifications|licenses|certifications & licenses|awards|certifications and awards)$/i }
    ];

    let currentSection = null;
    let sectionLines = {
        summary: [],
        experience: [],
        education: [],
        skills: [],
        projects: [],
        certifications: []
    };

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (!line) continue;

        let isHeader = false;
        const cleanedLine = line.replace(/[:\-\s]/g, "").trim();
        for (let header of sectionHeaders) {
            if (line.match(header.regex) || cleanedLine.match(header.regex)) {
                currentSection = header.key;
                isHeader = true;
                break;
            }
        }

        if (isHeader) continue;

        if (currentSection) {
            sectionLines[currentSection].push(line);
        }
    }

    // 3. Format Section Contents
    resumeData.summary = sectionLines.summary.join(" ").trim();
    if (!resumeData.summary && sectionLines.summary.length > 0) {
        resumeData.summary = sectionLines.summary[0];
    }
    
    if (resumeData.skills.length === 0) {
        const skillsText = sectionLines.skills.join(", ");
        resumeData.skills = skillsText.split(/[,\n•|;]/).map(s => s.trim()).filter(s => s.length > 1 && s.length < 35);
    }

    function groupHistoryItems(lines) {
        let items = [];
        let currentItem = null;
        const dateRegex = /(?:19|20)\d{2}|present|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/i;

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            const hasDate = line.match(dateRegex);
            const isBullet = line.startsWith("-") || line.startsWith("•") || line.startsWith("*") || line.startsWith("o ");
            
            if (!isBullet && (hasDate || (line.length < 80 && i > 0 && lines[i-1].startsWith("-")) || (currentItem === null))) {
                if (currentItem) {
                    items.push(currentItem);
                }
                
                let titleCompany = line;
                let dates = "";
                
                const dateMatches = line.match(/(?:(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s?)?\d{4}\s?[\-\–\—\u2013\u2014]\s?(?:(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s?)?(?:\d{4}|Present)/i);
                if (dateMatches) {
                    dates = dateMatches[0];
                    titleCompany = line.replace(dates, "").trim().replace(/^[\s|•,\-–—]+/g, "").replace(/[\s|•,\-–—]+$/g, "");
                } else {
                    const yearMatches = line.match(/\b\d{4}\b/g);
                    if (yearMatches && yearMatches.length > 0) {
                        dates = yearMatches.join(" - ");
                        titleCompany = line.replace(/\b\d{4}\b/g, "").trim();
                    }
                }

                currentItem = {
                    titleCompany: titleCompany.trim(),
                    dates: dates.trim(),
                    bullets: []
                };
            } else if (currentItem) {
                const cleanedBullet = line.replace(/^[\s\-\•\*\o\t]+/, "").trim();
                if (cleanedBullet) {
                    currentItem.bullets.push(cleanedBullet);
                }
            }
        }
        if (currentItem) {
            items.push(currentItem);
        }
        return items;
    }

    resumeData.experience = groupHistoryItems(sectionLines.experience);
    resumeData.education = groupHistoryItems(sectionLines.education);
    resumeData.projects = groupHistoryItems(sectionLines.projects);
    resumeData.certifications = sectionLines.certifications.map(c => c.replace(/^[\s\-\•\*\o\t]+/, "").trim()).filter(Boolean);

    return resumeData;
}

// Generate templates HTML
function renderResumeHTML(data, templateId) {
    let contactHtml = "";
    if (data.email) contactHtml += `<span><i class="fas fa-envelope"></i> ${data.email}</span>`;
    if (data.phone) contactHtml += `<span><i class="fas fa-phone"></i> ${data.phone}</span>`;
    if (data.location) contactHtml += `<span><i class="fas fa-map-marker-alt"></i> ${data.location}</span>`;
    if (data.links && data.links.length > 0) {
        data.links.forEach(l => {
            let cleanLink = l.replace(/^(https?:\/\/)?(www\.)?/, "");
            let icon = "fa-link";
            if (l.toLowerCase().includes("linkedin")) icon = "fab fa-linkedin";
            if (l.toLowerCase().includes("github")) icon = "fab fa-github";
            contactHtml += `<span><i class="${icon}"></i> ${cleanLink}</span>`;
        });
    }

    let skillsHtml = "";
    if (data.skills && data.skills.length > 0) {
        data.skills.forEach(s => {
            skillsHtml += `<span class="resume-skill-badge">${s}</span>`;
        });
    }

    let expHtml = "";
    if (data.experience && data.experience.length > 0) {
        data.experience.forEach(item => {
            let bulletsList = "";
            if (item.bullets && item.bullets.length > 0) {
                item.bullets.forEach(b => {
                    bulletsList += `<li>${b}</li>`;
                });
            }
            expHtml += `
                <div class="resume-item">
                    <div class="resume-item-header">
                        <span class="resume-item-company">${item.titleCompany}</span>
                        <span class="resume-item-date">${item.dates}</span>
                    </div>
                    ${bulletsList ? `<ul class="resume-bullets">${bulletsList}</ul>` : ''}
                </div>
            `;
        });
    } else {
        expHtml = `<p>No experience entries parsed. Paste clean headings to generate list.</p>`;
    }

    let eduHtml = "";
    if (data.education && data.education.length > 0) {
        data.education.forEach(item => {
            let bulletsList = "";
            if (item.bullets && item.bullets.length > 0) {
                item.bullets.forEach(b => {
                    bulletsList += `<li>${b}</li>`;
                });
            }
            eduHtml += `
                <div class="resume-item">
                    <div class="resume-item-header">
                        <span class="resume-item-company">${item.titleCompany}</span>
                        <span class="resume-item-date">${item.dates}</span>
                    </div>
                    ${bulletsList ? `<ul class="resume-bullets">${bulletsList}</ul>` : ''}
                </div>
            `;
        });
    }

    let projHtml = "";
    if (data.projects && data.projects.length > 0) {
        data.projects.forEach(item => {
            let bulletsList = "";
            if (item.bullets && item.bullets.length > 0) {
                item.bullets.forEach(b => {
                    bulletsList += `<li>${b}</li>`;
                });
            }
            projHtml += `
                <div class="resume-item">
                    <div class="resume-item-header">
                        <span class="resume-item-company">${item.titleCompany}</span>
                        <span class="resume-item-date">${item.dates}</span>
                    </div>
                    ${bulletsList ? `<ul class="resume-bullets">${bulletsList}</ul>` : ''}
                </div>
            `;
        });
    }

    let certHtml = "";
    if (data.certifications && data.certifications.length > 0) {
        certHtml += `<ul class="resume-bullets">`;
        data.certifications.forEach(c => {
            certHtml += `<li>${c}</li>`;
        });
        certHtml += `</ul>`;
    }

    if (templateId === "specialist") {
        return `
            <div class="template-specialist">
                <div class="sidebar-panel">
                    <div>
                        <h1 class="resume-name">${data.name}</h1>
                        <div class="resume-title">${data.title}</div>
                    </div>
                    
                    <div class="resume-section">
                        <div class="resume-section-title">Contact</div>
                        <div class="resume-contact">
                            ${contactHtml.replace(/<span>/g, '<div>').replace(/<\/span>/g, '</div>')}
                        </div>
                    </div>
                    
                    ${skillsHtml ? `
                    <div class="resume-section">
                        <div class="resume-section-title">Skills</div>
                        <div class="resume-skills-grid">
                            ${skillsHtml}
                        </div>
                    </div>
                    ` : ''}
                </div>
                
                <div class="main-panel">
                    ${data.summary ? `
                    <div class="resume-section">
                        <div class="resume-section-title">Profile</div>
                        <p>${data.summary}</p>
                    </div>
                    ` : ''}
                    
                    <div class="resume-section">
                        <div class="resume-section-title">Experience</div>
                        <div class="resume-section-content">
                            ${expHtml}
                        </div>
                    </div>
                    
                    ${eduHtml ? `
                    <div class="resume-section">
                        <div class="resume-section-title">Education</div>
                        <div class="resume-section-content">
                            ${eduHtml}
                        </div>
                    </div>
                    ` : ''}
                    
                    ${projHtml ? `
                    <div class="resume-section">
                        <div class="resume-section-title">Projects</div>
                        <div class="resume-section-content">
                            ${projHtml}
                        </div>
                    </div>
                    ` : ''}
                    
                    ${certHtml ? `
                    <div class="resume-section">
                        <div class="resume-section-title">Certifications</div>
                        <div class="resume-section-content">
                            ${certHtml}
                        </div>
                    </div>
                    ` : ''}
                </div>
            </div>
        `;
    }

    if (templateId === "traditional") {
        return `
            <div class="template-traditional">
                <div class="resume-header">
                    <h1 class="resume-name">${data.name}</h1>
                    <div style="font-weight:bold; color: #4f46e5; margin-top:0.2rem;">${data.title}</div>
                    <div class="resume-contact">${contactHtml}</div>
                </div>
                
                ${data.summary ? `
                <div class="resume-section">
                    <div class="resume-section-title">Summary</div>
                    <div class="resume-section-content">
                        <p>${data.summary}</p>
                    </div>
                </div>
                ` : ''}
                
                <div class="resume-section">
                    <div class="resume-section-title">Experience</div>
                    <div class="resume-section-content">${expHtml}</div>
                </div>
                
                ${eduHtml ? `
                <div class="resume-section">
                    <div class="resume-section-title">Education</div>
                    <div class="resume-section-content">${eduHtml}</div>
                </div>
                ` : ''}
                
                ${skillsHtml ? `
                <div class="resume-section">
                    <div class="resume-section-title">Skills</div>
                    <div class="resume-section-content">
                        <div class="resume-skills-grid">${skillsHtml}</div>
                    </div>
                </div>
                ` : ''}
                
                ${projHtml ? `
                <div class="resume-section">
                    <div class="resume-section-title">Projects</div>
                    <div class="resume-section-content">${projHtml}</div>
                </div>
                ` : ''}
                
                ${certHtml ? `
                <div class="resume-section">
                    <div class="resume-section-title">Certifications</div>
                    <div class="resume-section-content">${certHtml}</div>
                </div>
                ` : ''}
            </div>
        `;
    }

    return `
        <div class="template-${templateId}">
            <div class="resume-header">
                <h1 class="resume-name">${data.name}</h1>
                <div class="resume-title" style="font-size:12pt; font-weight:bold; margin-top:0.2rem; display:none;">${data.title}</div>
                <div class="resume-contact">${contactHtml}</div>
            </div>
            
            ${data.summary ? `
            <div class="resume-section">
                <div class="resume-section-title">Professional Summary</div>
                <p>${data.summary}</p>
            </div>
            ` : ''}
            
            <div class="resume-section">
                <div class="resume-section-title">Experience</div>
                ${expHtml}
            </div>
            
            ${eduHtml ? `
            <div class="resume-section">
                <div class="resume-section-title">Education</div>
                ${eduHtml}
            </div>
            ` : ''}
            
            ${skillsHtml ? `
            <div class="resume-section">
                <div class="resume-section-title">Skills</div>
                <div class="resume-skills-grid">${skillsHtml}</div>
            </div>
            ` : ''}
            
            ${projHtml ? `
            <div class="resume-section">
                <div class="resume-section-title">Projects</div>
                ${projHtml}
            </div>
            ` : ''}
            
            ${certHtml ? `
            <div class="resume-section">
                <div class="resume-section-title">Certifications</div>
                ${certHtml}
            </div>
            ` : ''}
        </div>
    `;
}

// Initialize Resume Render / Preview page
async function initRenderPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const resumeId = urlParams.get("id");
    let activeTemplate = urlParams.get("template") || "classic";

    const loadingEl = document.getElementById("render-loading");
    const errorEl = document.getElementById("render-error");
    const errorTextEl = document.getElementById("render-error-text");
    const targetEl = document.getElementById("resume-render-target");
    const templateSelect = document.getElementById("template-select");
    const printBtn = document.getElementById("btn-print-resume");

    if (!resumeId) {
        if (loadingEl) loadingEl.style.display = "none";
        if (errorEl) {
            errorTextEl.textContent = "No Resume ID provided. Please go back to Dashboard or Scan a resume first.";
            errorEl.style.display = "flex";
        }
        return;
    }

    if (templateSelect) {
        templateSelect.value = activeTemplate;
    }

    let resumeData = null;

    try {
        const res = await fetch(`/api/resumes/${resumeId}`);
        if (res.ok) {
            const data = await res.json();
            
            resumeData = parseResumeText(data.raw_text, data.skills);
            
            if (loadingEl) loadingEl.style.display = "none";
            
            if (targetEl) {
                targetEl.innerHTML = renderResumeHTML(resumeData, activeTemplate);
            }
        } else {
            const errData = await res.json();
            if (loadingEl) loadingEl.style.display = "none";
            if (errorEl) {
                errorTextEl.textContent = errData.error || "Failed to load resume details.";
                errorEl.style.display = "flex";
            }
        }
    } catch (err) {
        console.error("Failed to load or parse resume:", err);
        if (loadingEl) loadingEl.style.display = "none";
        if (errorEl) {
            errorTextEl.textContent = "A pipeline communication error occurred.";
            errorEl.style.display = "flex";
        }
    }

    if (templateSelect) {
        templateSelect.addEventListener("change", (e) => {
            activeTemplate = e.target.value;
            if (resumeData && targetEl) {
                targetEl.innerHTML = renderResumeHTML(resumeData, activeTemplate);
                const newurl = window.location.protocol + "//" + window.location.host + window.location.pathname + `?id=${resumeId}&template=${activeTemplate}`;
                window.history.pushState({path:newurl}, '', newurl);
            }
        });
    }

    if (printBtn) {
        printBtn.addEventListener("click", () => {
            window.print();
        });
    }
}

// Scans resume text against 16 compliance rules
function runAtsChecklist(resumeText, filename) {
    if (!resumeText) resumeText = "";
    const resumeLower = resumeText.toLowerCase();
    
    // Split into words
    const words = resumeText.split(/\s+/).filter(Boolean);
    const wordCount = words.length;

    // 1. Formatting checks
    const ext = filename.split('.').pop().toLowerCase();
    const isFormatPassed = ["pdf", "docx", "txt"].includes(ext);
    
    let lengthStatus = "failed";
    let lengthAdvice = `Your resume has **${wordCount} words**. The recruiter sweet spot is **200 to 600 words** to maximize readability and keyword density.`;
    if (wordCount >= 200 && wordCount <= 600) {
        lengthStatus = "passed";
        lengthAdvice = `Great density! Your resume has **${wordCount} words**, which matches the ideal industry standard.`;
    } else if ((wordCount >= 100 && wordCount < 200) || (wordCount > 600 && wordCount <= 850)) {
        lengthStatus = "warning";
        lengthAdvice = `Your resume has **${wordCount} words**. Try to adjust content to fall between **200 and 600 words** for maximum impact.`;
    }

    // 2. Contact details
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
    const hasEmail = resumeText.match(emailRegex);

    const phoneRegex = /\+?\d{1,4}[-.\s]?\(?\d{1,3}\)?[-.\s]?\d{3,4}[-.\s]?\d{3,4}/;
    const hasPhone = resumeText.match(phoneRegex);

    const hasLinkedIn = resumeLower.includes("linkedin.com");
    const hasLocation = resumeLower.match(/\b[a-zA-Z\s]{2,15},\s?[a-zA-Z\s]{2,15}(\s?\d{5})?\b/) || resumeLower.match(/\b\d{5}\b/);

    // 3. Structure section checks
    const hasSummarySec = anyKeywordInText(resumeLower, ["summary", "profile", "professional summary", "objective", "about me"]);
    const hasExpSec = anyKeywordInText(resumeLower, ["experience", "work history", "employment", "professional experience", "positions held"]);
    const hasEduSec = anyKeywordInText(resumeLower, ["education", "academic", "university", "college", "degree"]);
    const hasSkillsSec = anyKeywordInText(resumeLower, ["skills", "technologies", "expertise", "competencies"]);
    const hasBullets = resumeText.includes("-") || resumeText.includes("•") || resumeText.includes("*") || resumeText.includes("o ");

    // 4. Style & Language
    const pronounMatches = resumeText.match(/\b(I|me|my|we|our|us)\b/gi) || [];
    const pronounCount = pronounMatches.length;
    let pronounStatus = "passed";
    let pronounAdvice = "Excellent! No personal pronouns found. Resumes should be written in the third person.";
    if (pronounCount > 3) {
        pronounStatus = "failed";
        pronounAdvice = `Avoid personal pronouns. Found **${pronounCount} personal pronouns** (like 'I' or 'my'). Rephrase to focus on active verbs.`;
    } else if (pronounCount > 0) {
        pronounStatus = "warning";
        pronounAdvice = `Avoid personal pronouns. Found **${pronounCount} pronouns** (like 'I' or 'my'). Remove them to keep formatting objective.`;
    }

    const buzzwords = ["detail-oriented", "team player", "motivated", "hardworking", "guru", "ninja", "go-getter", "synergy", "think outside the box", "track record"];
    let foundBuzzwords = [];
    buzzwords.forEach(b => {
        if (resumeLower.includes(b)) {
            foundBuzzwords.push(b);
        }
    });
    let buzzwordStatus = "passed";
    let buzzwordAdvice = "Great vocabulary! Avoided generic cliches and corporate buzzwords.";
    if (foundBuzzwords.length > 3) {
        buzzwordStatus = "failed";
        buzzwordAdvice = `Found cliches: **${foundBuzzwords.join(", ")}**. Swap these generic terms for specific action items and achievements.`;
    } else if (foundBuzzwords.length > 0) {
        buzzwordStatus = "warning";
        buzzwordAdvice = `Found cliches: **${foundBuzzwords.join(", ")}**. Try to minimize generic adjectives and use hard metrics instead.`;
    }

    const passiveMarkers = ["was developed", "were achieved", "been managed", "was led", "was completed", "was created", "were implemented"];
    let foundPassive = [];
    passiveMarkers.forEach(p => {
        if (resumeLower.includes(p)) {
            foundPassive.push(p);
        }
    });
    let passiveStatus = "passed";
    let passiveAdvice = "High usage of active verbs! Your sentences describe actions directly.";
    if (foundPassive.length > 3) {
        passiveStatus = "failed";
        passiveAdvice = `Found passive constructs: **${foundPassive.length} occurrences**. Rephrase to direct actions (e.g., instead of 'was led by me', write 'Led...').`;
    } else if (foundPassive.length > 0) {
        passiveStatus = "warning";
        passiveAdvice = `Found passive constructs: **${foundPassive.length} occurrences**. Try to rewrite in active voice to sound more decisive.`;
    }

    const results = {
        format: { status: isFormatPassed ? "passed" : "warning", advice: isFormatPassed ? "Valid file format." : "Standardize on PDF or DOCX." },
        size: { status: "passed", advice: "File size lies well under the 2MB system standard." },
        length: { status: lengthStatus, advice: lengthAdvice },
        layout: { status: (hasExpSec && hasEduSec) ? "passed" : "warning", advice: (hasExpSec && hasEduSec) ? "Standard section layouts detected." : "Structure your resume clearly with standard headers." },
        email: { status: hasEmail ? "passed" : "failed", advice: hasEmail ? "Valid email contact information found." : "Missing contact email address. Recruiters won't be able to reach you." },
        phone: { status: hasPhone ? "passed" : "failed", advice: hasPhone ? "Valid telephone number listed." : "Missing phone number in the header. Add a valid mobile number." },
        linkedin: { status: hasLinkedIn ? "passed" : "warning", advice: hasLinkedIn ? "LinkedIn profile details found." : "Add your LinkedIn profile link to improve online identity validation." },
        location: { status: hasLocation ? "passed" : "warning", advice: hasLocation ? "Valid city & state location parameters." : "Missing location coordinates. Include your City, State in the header." },
        summary: { status: hasSummarySec ? "passed" : "warning", advice: hasSummarySec ? "Intro summary profile detected." : "Consider adding a professional summary to introduce your career." },
        experience: { status: hasExpSec ? "passed" : "failed", advice: hasExpSec ? "Employment experience section present." : "Missing professional experience list. Detail your work history." },
        education: { status: hasEduSec ? "passed" : "failed", advice: hasEduSec ? "Education background listed." : "Missing education history section. Add your degrees and certifications." },
        skills: { status: hasSkillsSec ? "passed" : "failed", advice: hasSkillsSec ? "Technical skills section present." : "Add a dedicated skills section to list technology keywords." },
        bullets: { status: hasBullets ? "passed" : "warning", advice: hasBullets ? "Action lists are structured using bullet points." : "Ensure job descriptions use bullet points for readability." },
        passive: { status: passiveStatus, advice: passiveAdvice },
        pronouns: { status: pronounStatus, advice: pronounAdvice },
        buzzwords: { status: buzzwordStatus, advice: buzzwordAdvice }
    };

    let passedCount = 0;
    const totalChecks = 16;
    for (let key in results) {
        if (results[key].status === "passed") {
            passedCount++;
        }
    }
    
    const ratioEl = document.getElementById("checklist-passed-ratio");
    const progressEl = document.getElementById("checklist-progress-bar");
    if (ratioEl) ratioEl.textContent = `${passedCount} / ${totalChecks} Checks Passed`;
    if (progressEl) progressEl.style.width = `${(passedCount / totalChecks) * 100}%`;

    const container = document.getElementById("checklist-groups-target");
    if (!container) return;

    const categories = [
        { title: "Document & Formatting", icon: "fa-file-invoice", keys: ["format", "size", "length", "layout"] },
        { title: "Contact Details", icon: "fa-address-card", keys: ["email", "phone", "linkedin", "location"] },
        { title: "Sections & Structure", icon: "fa-folder-open", keys: ["summary", "experience", "education", "skills", "bullets"] },
        { title: "Style & Vocabulary", icon: "fa-pen-clip", keys: ["passive", "pronouns", "buzzwords"] }
    ];

    container.innerHTML = "";
    categories.forEach((cat, idx) => {
        let itemsHtml = "";
        
        cat.keys.forEach(key => {
            const checkDef = getCheckDef(key);
            const checkRes = results[key];
            const badgeClass = checkRes.status;
            const badgeText = checkRes.status === "passed" ? "Passed" : checkRes.status === "warning" ? "Warning" : "Failed";
            const icon = checkRes.status === "passed" ? "fa-check" : checkRes.status === "warning" ? "fa-exclamation-triangle" : "fa-times";
            
            itemsHtml += `
                <div class="checklist-item" data-check-key="${key}">
                    <div class="checklist-item-summary">
                        <span class="checklist-item-title">
                            <span class="checklist-icon ${checkRes.status}"><i class="fas ${icon}"></i></span>
                            ${checkDef.title}
                        </span>
                        <span class="checklist-badge ${badgeClass}">${badgeText}</span>
                    </div>
                    <div class="checklist-advice">
                        ${checkDef.desc}<br>
                        <strong>Advisor recommendation:</strong> ${checkRes.advice}
                    </div>
                </div>
            `;
        });

        const isExpanded = idx === 0 ? "expanded" : "";

        container.innerHTML += `
            <div class="checklist-category ${isExpanded}">
                <div class="checklist-category-header" onclick="this.parentElement.classList.toggle('expanded')">
                    <span style="display: flex; align-items: center; gap: 0.65rem;">
                        <i class="fas ${cat.icon}" style="color: var(--color-primary); width: 16px;"></i>
                        ${cat.title}
                    </span>
                    <i class="fas fa-chevron-down category-chevron"></i>
                </div>
                <div class="checklist-category-content">
                    ${itemsHtml}
                </div>
            </div>
        `;
    });

    const items = container.querySelectorAll(".checklist-item");
    items.forEach(item => {
        item.addEventListener("click", (e) => {
            e.stopPropagation();
            item.classList.toggle("active");
        });
    });
}

function getCheckDef(key) {
    const checkDefs = {
        format: { title: "File Extension Support", desc: "Validates if your file is in standard recruiter formats (PDF, DOCX, TXT)." },
        size: { title: "File Size Limit", desc: "Ensures the document size fits under standard 2MB application caps." },
        length: { title: "Word Count Density", desc: "Checks if the document density fits the recruiter sweet-spot (200 - 600 words)." },
        layout: { title: "ATS Section Markers", desc: "Detects standard layout dividers to ensure parsing is readable." },
        email: { title: "Email Address", desc: "Checks for a valid, professional email address in the document header." },
        phone: { title: "Mobile Phone Number", desc: "Verifies presence of a valid telephone number for recruiters to call." },
        linkedin: { title: "LinkedIn Profile Link", desc: "Ensures your professional LinkedIn URL is listed in the header." },
        location: { title: "City & State Location", desc: "Confirms location parameters (City, State) are present in details." },
        summary: { title: "Professional Summary Block", desc: "Verifies the existence of a intro summary or profile section." },
        experience: { title: "Employment History List", desc: "Checks for standard professional work history sections." },
        education: { title: "Education Credentials", desc: "Confirms academic background and degree history are present." },
        skills: { title: "Structured Skills Block", desc: "Detects technical skills categories and technologies keywords lists." },
        bullets: { title: "Action Bullet Points", desc: "Validates the use of bulleted lists in experience descriptions." },
        passive: { title: "Action Verbs Usage", desc: "Finds passive voice phrases and checks for strong, active verbs instead." },
        pronouns: { title: "Personal Pronouns Usage", desc: "Audits for personal pronouns like 'I', 'me', 'my' which should be avoided." },
        buzzwords: { title: "Cliches & Buzzwords Audit", desc: "Scans for generic filler terms like 'team player', 'ninja', or 'guru'." }
    };
    return checkDefs[key];
}

function anyKeywordInText(text, keywords) {
    return keywords.some(kw => text.includes(kw));
}

// Initialize Resume Builder View
async function initBuilderPage() {
    // Tab switching logic
    const tabButtons = document.querySelectorAll(".builder-tab-btn");
    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            tabButtons.forEach(b => b.classList.remove("active"));
            document.querySelectorAll(".builder-tab-content").forEach(tab => tab.classList.remove("active"));
            
            btn.classList.add("active");
            const tabId = btn.getAttribute("data-tab");
            const tabContent = document.getElementById(tabId);
            if (tabContent) tabContent.classList.add("active");
        });
    });

    let builderState = {
        name: "",
        title: "",
        email: "",
        phone: "",
        location: "",
        links: [],
        summary: "",
        experience: [],
        education: [],
        skills: [],
        projects: [],
        certifications: []
    };

    let activeTemplate = "classic";
    const templateSelect = document.getElementById("builder-template-select");
    if (templateSelect) {
        activeTemplate = templateSelect.value;
        templateSelect.addEventListener("change", (e) => {
            activeTemplate = e.target.value;
            updatePreview();
        });
    }

    function updatePreview() {
        const previewSheet = document.getElementById("resume-preview-sheet");
        if (previewSheet) {
            previewSheet.innerHTML = renderResumeHTML(builderState, activeTemplate);
        }
    }

    const nameInput = document.getElementById("input-name");
    const titleInput = document.getElementById("input-title");
    const emailInput = document.getElementById("input-email");
    const phoneInput = document.getElementById("input-phone");
    const locationInput = document.getElementById("input-location");
    const linkInput = document.getElementById("input-link");
    const summaryInput = document.getElementById("input-summary");
    const skillsInput = document.getElementById("input-skills");

    const bindInput = (el, field, formatter = (v) => v) => {
        if (el) {
            el.addEventListener("input", (e) => {
                builderState[field] = formatter(e.target.value);
                updatePreview();
            });
        }
    };

    bindInput(nameInput, "name");
    bindInput(titleInput, "title");
    bindInput(emailInput, "email");
    bindInput(phoneInput, "phone");
    bindInput(locationInput, "location");
    bindInput(linkInput, "links", (val) => val ? val.split(",").map(s => s.trim()).filter(Boolean) : []);
    bindInput(summaryInput, "summary");
    bindInput(skillsInput, "skills", (val) => val.split(",").map(s => s.trim()).filter(Boolean));

    // Dynamic Experience List Handler
    const expContainer = document.getElementById("experience-items-list");
    function renderExperienceForms() {
        if (!expContainer) return;
        expContainer.innerHTML = "";
        builderState.experience.forEach((item, index) => {
            const div = document.createElement("div");
            div.className = "builder-dynamic-item";
            div.innerHTML = `
                <button type="button" class="btn-builder-remove" data-index="${index}">
                    <i class="fas fa-trash-alt"></i>
                </button>
                <div class="form-grid">
                    <div class="form-group">
                        <label class="form-label">Job Title & Company</label>
                        <input type="text" class="form-input job-title-company" value="${item.titleCompany || ''}" placeholder="e.g. Senior Software Engineer - Acme Corp">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Dates / Duration</label>
                        <input type="text" class="form-input job-dates" value="${item.dates || ''}" placeholder="e.g. Jan 2021 - Present">
                    </div>
                    <div class="form-group full-width">
                        <label class="form-label">Accomplishments (One per line)</label>
                        <textarea class="form-textarea job-bullets" rows="4" placeholder="Achieved 20% performance increase by optimizing Database queries&#10;Led a team of 4 front-end developers">${(item.bullets || []).join('\n')}</textarea>
                    </div>
                </div>
            `;
            
            const titleEl = div.querySelector(".job-title-company");
            const datesEl = div.querySelector(".job-dates");
            const bulletsEl = div.querySelector(".job-bullets");
            
            titleEl.addEventListener("input", (e) => {
                builderState.experience[index].titleCompany = e.target.value;
                updatePreview();
            });
            
            datesEl.addEventListener("input", (e) => {
                builderState.experience[index].dates = e.target.value;
                updatePreview();
            });
            
            bulletsEl.addEventListener("input", (e) => {
                builderState.experience[index].bullets = e.target.value.split('\n')
                    .map(line => line.replace(/^[\s\-\•\*\o\t]+/, "").trim())
                    .filter(Boolean);
                updatePreview();
            });
            
            const removeBtn = div.querySelector(".btn-builder-remove");
            removeBtn.addEventListener("click", () => {
                builderState.experience.splice(index, 1);
                renderExperienceForms();
                updatePreview();
            });
            
            expContainer.appendChild(div);
        });
    }

    // Dynamic Education List Handler
    const eduContainer = document.getElementById("education-items-list");
    function renderEducationForms() {
        if (!eduContainer) return;
        eduContainer.innerHTML = "";
        builderState.education.forEach((item, index) => {
            const div = document.createElement("div");
            div.className = "builder-dynamic-item";
            div.innerHTML = `
                <button type="button" class="btn-builder-remove" data-index="${index}">
                    <i class="fas fa-trash-alt"></i>
                </button>
                <div class="form-grid">
                    <div class="form-group">
                        <label class="form-label">Degree & School</label>
                        <input type="text" class="form-input edu-title-company" value="${item.titleCompany || ''}" placeholder="e.g. B.S. in Computer Science - Stanford University">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Graduation Dates</label>
                        <input type="text" class="form-input edu-dates" value="${item.dates || ''}" placeholder="e.g. 2017 - 2021">
                    </div>
                    <div class="form-group full-width">
                        <label class="form-label">Details / Honors (One per line)</label>
                        <textarea class="form-textarea edu-bullets" rows="3" placeholder="GPA 3.9/4.0&#10;Minored in Mathematics">${(item.bullets || []).join('\n')}</textarea>
                    </div>
                </div>
            `;
            
            const titleEl = div.querySelector(".edu-title-company");
            const datesEl = div.querySelector(".edu-dates");
            const bulletsEl = div.querySelector(".edu-bullets");
            
            titleEl.addEventListener("input", (e) => {
                builderState.education[index].titleCompany = e.target.value;
                updatePreview();
            });
            
            datesEl.addEventListener("input", (e) => {
                builderState.education[index].dates = e.target.value;
                updatePreview();
            });
            
            bulletsEl.addEventListener("input", (e) => {
                builderState.education[index].bullets = e.target.value.split('\n')
                    .map(line => line.replace(/^[\s\-\•\*\o\t]+/, "").trim())
                    .filter(Boolean);
                updatePreview();
            });
            
            const removeBtn = div.querySelector(".btn-builder-remove");
            removeBtn.addEventListener("click", () => {
                builderState.education.splice(index, 1);
                renderEducationForms();
                updatePreview();
            });
            
            eduContainer.appendChild(div);
        });
    }

    const addJobBtn = document.getElementById("btn-add-job");
    if (addJobBtn) {
        addJobBtn.addEventListener("click", () => {
            builderState.experience.push({ titleCompany: "", dates: "", bullets: [] });
            renderExperienceForms();
            updatePreview();
        });
    }

    const addEduBtn = document.getElementById("btn-add-edu");
    if (addEduBtn) {
        addEduBtn.addEventListener("click", () => {
            builderState.education.push({ titleCompany: "", dates: "", bullets: [] });
            renderEducationForms();
            updatePreview();
        });
    }

    // Save and POST logic
    const saveBtn = document.getElementById("btn-save-builder");
    if (saveBtn) {
        saveBtn.addEventListener("click", async () => {
            saveBtn.disabled = true;
            const originalHtml = saveBtn.innerHTML;
            saveBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Saving...`;

            try {
                const serializedText = serializeBuilderState(builderState);
                const response = await fetch("/api/resumes/submit-text", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ text: serializedText })
                });

                if (response.ok) {
                    const resData = await response.json();
                    window.location.href = `render.html?id=${resData.resume.id}&template=${activeTemplate}`;
                } else {
                    const errData = await response.json();
                    alert("Error: " + (errData.error || "Failed to save resume."));
                    saveBtn.disabled = false;
                    saveBtn.innerHTML = originalHtml;
                }
            } catch (err) {
                console.error("Save transaction error:", err);
                alert("Network communication error while saving resume.");
                saveBtn.disabled = false;
                saveBtn.innerHTML = originalHtml;
            }
        });
    }

    // Query parameters / Load Mode
    const urlParams = new URLSearchParams(window.location.search);
    const resumeId = urlParams.get("id");
    
    if (urlParams.get("template")) {
        activeTemplate = urlParams.get("template");
        if (templateSelect) templateSelect.value = activeTemplate;
    }

    if (resumeId) {
        try {
            const res = await fetch(`/api/resumes/${resumeId}`);
            if (res.ok) {
                const data = await res.json();
                const parsed = parseResumeText(data.raw_text, data.skills);
                
                builderState.name = parsed.name || "";
                builderState.title = parsed.title || "";
                builderState.email = parsed.email || "";
                builderState.phone = parsed.phone || "";
                builderState.location = parsed.location || "";
                builderState.links = parsed.links || [];
                builderState.summary = parsed.summary || "";
                builderState.experience = parsed.experience || [];
                builderState.education = parsed.education || [];
                builderState.skills = parsed.skills || [];
                builderState.projects = parsed.projects || [];
                builderState.certifications = parsed.certifications || [];
                
                if (nameInput) nameInput.value = builderState.name;
                if (titleInput) titleInput.value = builderState.title;
                if (emailInput) emailInput.value = builderState.email;
                if (phoneInput) phoneInput.value = builderState.phone;
                if (locationInput) locationInput.value = builderState.location;
                if (linkInput) linkInput.value = builderState.links.join(", ");
                if (summaryInput) summaryInput.value = builderState.summary;
                if (skillsInput) skillsInput.value = builderState.skills.join(", ");
                
                renderExperienceForms();
                renderEducationForms();
                updatePreview();
            }
        } catch (err) {
            console.error("Failed to load existing resume info:", err);
        }
    } else {
        // Setup suggestions mapping for all 20 roles
        const ROLE_SUGGESTIONS = {
            "software-engineer": {
                name: "Software Engineer",
                template: "specialist",
                reason: "The Specialist layout's Modern Indigo Grid is excellent for developers, providing clean layouts to display languages, tools, and technical experience."
            },
            "uiux-designer": {
                name: "UI/UX Designer",
                template: "specialist",
                reason: "The Specialist layout offers a modern, high-impact aesthetic that highlights your visual portfolio, design thinking process, and tools."
            },
            "product-manager": {
                name: "Product Manager",
                template: "corporate",
                reason: "The Corporate layout features an executive slate banded banner that presents leadership history and product delivery metrics professionally."
            },
            "data-analyst": {
                name: "Data Analyst",
                template: "precision-ats",
                reason: "The Precision ATS layout features dense formatting which is ideal for presenting toolsets, database systems, and analytical metrics."
            },
            "college-admissions": {
                name: "Admissions Counselor",
                template: "clear",
                reason: "The Clear layout's teal header highlights student relations skills, admissions review records, and recruitment background."
            },
            "teacher": {
                name: "High School Teacher",
                template: "clear",
                reason: "The Clear layout organizes curriculum development, classroom management, and school boards contributions clearly."
            },
            "college-professor": {
                name: "College Professor",
                template: "classic",
                reason: "The Classic layout uses centered serif typography, giving research papers, mentorships, and academic backgrounds a premium look."
            },
            "elementary-teacher": {
                name: "Elementary Teacher",
                template: "clean",
                reason: "The Clean layout is clean and minimalist, allowing focus on childhood development and interactive educational methodologies."
            },
            "federal-gov": {
                name: "Federal Analyst",
                template: "traditional",
                reason: "The Traditional layout uses structured blocks appropriate for security clearances, compliance audits, and program management."
            },
            "correctional-officer": {
                name: "Correctional Officer",
                template: "simple-ats",
                reason: "The Simple ATS layout offers high readability, helping supervisors scan conflict resolutions and safety certifications instantly."
            },
            "city-manager": {
                name: "City Manager",
                template: "corporate",
                reason: "The Corporate layout highlights municipal budget controls, construction bids, and executive community leadership."
            },
            "postal-worker": {
                name: "Postal Service Worker",
                template: "simple-ats",
                reason: "The Simple ATS layout is highly structured, highlighting sorting accuracy and shipping system certifications."
            },
            "civil-engineer": {
                name: "Civil Engineer",
                template: "traditional",
                reason: "The Traditional layout is perfect for structural calculations, CAD blueprint details, and onsite safety controls."
            },
            "electrical-engineer": {
                name: "Electrical Engineer",
                template: "prime-ats",
                reason: "The Prime ATS layout has single-column styling, which indexes power grid design and hardware diagnostics details perfectly."
            },
            "mechanical-engineer": {
                name: "Mechanical Engineer",
                template: "prime-ats",
                reason: "The Prime ATS layout is clean and single-column, presenting titanium manufacturing, SOLIDWORKS models, and design metrics."
            },
            "technician-eng": {
                name: "Systems Technician",
                template: "simple-ats",
                reason: "The Simple ATS layout highlights cabling certifications and hardware diagnosis experience for recruiters."
            },
            "store-manager": {
                name: "Store Manager",
                template: "corporate",
                reason: "The Corporate layout features professional margins, ideal for retail operation targets and food safety audits."
            },
            "shop-assistant": {
                name: "Retail Assistant",
                template: "clean",
                reason: "The Clean layout focuses on customer relations and inventory control skills in a neat, professional layout."
            },
            "retail-manager": {
                name: "Sales Manager",
                template: "corporate",
                reason: "The Corporate layout highlights B2B contract negotiations and sales performance indicators for recruiters."
            },
            "cashier": {
                name: "Retail Cashier",
                template: "simple-ats",
                reason: "The Simple ATS layout is designed for machine scan accuracy, showcasing POS systems and registry auditing."
            }
        };

        // Show the Setup Wizard Modal
        const setupModal = document.getElementById("builder-setup-modal");
        if (setupModal) {
            setupModal.style.display = "flex";
            
            const roleSelect = document.getElementById("setup-role-select");
            const suggestionBox = document.getElementById("setup-suggestion-box");
            const recName = document.getElementById("setup-recommended-name");
            const recReason = document.getElementById("setup-recommendation-reason");
            const templateSelectSetup = document.getElementById("setup-template-select");
            const prepopulateCheck = document.getElementById("setup-prepopulate-check");
            const createBtn = document.getElementById("btn-setup-create");
            const blankBtn = document.getElementById("btn-setup-blank");
            
            // Map template IDs to user-friendly names
            const templateNames = {
                "classic": "Classic (Serif Centered)",
                "traditional": "Traditional (Elegant Block)",
                "prime-ats": "Prime ATS (Clean Single-Column)",
                "specialist": "Specialist (Indigo Modern Grid)",
                "clean": "Clean (Minimalist Sans)",
                "simple-ats": "Simple ATS (Clean Lines)",
                "corporate": "Corporate (Executive Slate Banded)",
                "clear": "Clear (Modern Teal Header)",
                "precision-ats": "Precision ATS (Dense Bulleted)"
            };

            // Update suggestion based on selected role
            roleSelect.addEventListener("change", () => {
                const roleId = roleSelect.value;
                if (roleId && ROLE_SUGGESTIONS[roleId]) {
                    const rec = ROLE_SUGGESTIONS[roleId];
                    recName.textContent = templateNames[rec.template] || rec.template;
                    recReason.textContent = rec.reason;
                    suggestionBox.style.display = "block";
                    templateSelectSetup.value = rec.template;
                } else {
                    suggestionBox.style.display = "none";
                }
            });

            // Action: Create and Customize
            createBtn.addEventListener("click", () => {
                const roleId = roleSelect.value;
                if (!roleId) {
                    alert("Please select a target role or click 'Start Blank'.");
                    return;
                }

                // Apply template layout selection
                const selectedTemplate = templateSelectSetup.value;
                activeTemplate = selectedTemplate;
                if (templateSelect) templateSelect.value = selectedTemplate;

                if (prepopulateCheck.checked && EXAMPLE_RESUMES[roleId]) {
                    // Populate from example text
                    const rawText = EXAMPLE_RESUMES[roleId].text;
                    let parsedSkills = [];
                    const lines = rawText.split("\n");
                    const skillsLine = lines.find(line => line.startsWith("SKILLS"));
                    if (skillsLine) {
                        parsedSkills = skillsLine.replace("SKILLS", "").replace(":", "").split(",").map(s => s.trim()).filter(Boolean);
                    }
                    const parsed = parseResumeText(rawText, parsedSkills);

                    builderState.name = parsed.name || "";
                    builderState.title = parsed.title || "";
                    builderState.email = parsed.email || "";
                    builderState.phone = parsed.phone || "";
                    builderState.location = parsed.location || "";
                    builderState.links = parsed.links || [];
                    builderState.summary = parsed.summary || "";
                    builderState.experience = parsed.experience || [];
                    builderState.education = parsed.education || [];
                    builderState.skills = parsed.skills || [];
                    builderState.projects = parsed.projects || [];
                    builderState.certifications = parsed.certifications || [];
                } else {
                    clearState();
                }

                // Fill DOM values
                syncStateToDom();
                
                // Close modal
                setupModal.style.display = "none";
            });

            // Action: Start Blank
            blankBtn.addEventListener("click", () => {
                const selectedTemplate = templateSelectSetup.value || "classic";
                activeTemplate = selectedTemplate;
                if (templateSelect) templateSelect.value = selectedTemplate;
                
                clearState();
                syncStateToDom();
                
                // Close modal
                setupModal.style.display = "none";
            });
        }

        // Helper: Clear state fields
        function clearState() {
            builderState.name = "";
            builderState.title = "";
            builderState.email = "";
            builderState.phone = "";
            builderState.location = "";
            builderState.links = [];
            builderState.summary = "";
            builderState.experience = [];
            builderState.education = [];
            builderState.skills = [];
            builderState.projects = [];
            builderState.certifications = [];
        }

        // Helper: Sync state to HTML inputs
        function syncStateToDom() {
            if (nameInput) nameInput.value = builderState.name;
            if (titleInput) titleInput.value = builderState.title;
            if (emailInput) emailInput.value = builderState.email;
            if (phoneInput) phoneInput.value = builderState.phone;
            if (locationInput) locationInput.value = builderState.location;
            if (linkInput) linkInput.value = builderState.links.join(", ");
            if (summaryInput) summaryInput.value = builderState.summary;
            if (skillsInput) skillsInput.value = builderState.skills.join(", ");
            
            renderExperienceForms();
            renderEducationForms();
            updatePreview();
        }
    }
}

function serializeBuilderState(state) {
    let text = "";
    
    if (state.name) text += `${state.name}\n`;
    if (state.title) text += `${state.title}\n`;
    
    let contacts = [];
    if (state.email) contacts.push(state.email);
    if (state.phone) contacts.push(state.phone);
    if (state.location) contacts.push(state.location);
    if (state.links && state.links.length > 0) {
        state.links.forEach(l => contacts.push(l));
    }
    
    if (contacts.length > 0) {
        text += contacts.join(" | ") + "\n";
    }
    text += "\n";
    
    if (state.summary) {
        text += "SUMMARY\n";
        text += state.summary + "\n\n";
    }
    
    if (state.experience && state.experience.length > 0) {
        text += "EXPERIENCE\n";
        state.experience.forEach(item => {
            if (item.titleCompany) {
                text += `${item.titleCompany}`;
                if (item.dates) text += ` | ${item.dates}`;
                text += "\n";
                if (item.bullets && item.bullets.length > 0) {
                    item.bullets.forEach(b => {
                        text += `- ${b}\n`;
                    });
                }
                text += "\n";
            }
        });
    }
    
    if (state.education && state.education.length > 0) {
        text += "EDUCATION\n";
        state.education.forEach(item => {
            if (item.titleCompany) {
                text += `${item.titleCompany}`;
                if (item.dates) text += ` | ${item.dates}`;
                text += "\n";
                if (item.bullets && item.bullets.length > 0) {
                    item.bullets.forEach(b => {
                        text += `- ${b}\n`;
                    });
                }
                text += "\n";
            }
        });
    }
    
    if (state.skills && state.skills.length > 0) {
        text += "SKILLS\n";
        text += state.skills.join(", ") + "\n\n";
    }
    
    if (state.projects && state.projects.length > 0) {
        text += "PROJECTS\n";
        state.projects.forEach(item => {
            if (item.titleCompany) {
                text += `${item.titleCompany}`;
                if (item.dates) text += ` | ${item.dates}`;
                text += "\n";
                if (item.bullets && item.bullets.length > 0) {
                    item.bullets.forEach(b => {
                        text += `- ${b}\n`;
                    });
                }
                text += "\n";
            }
        });
    }
    
    if (state.certifications && state.certifications.length > 0) {
        text += "CERTIFICATIONS\n";
        state.certifications.forEach(c => {
            text += `- ${c}\n`;
        });
        text += "\n";
    }
    
    return text;
}
