/*
 * Static dataset for the Job Search Command Center (new-grad MS students).
 *
 * IMPORTANT / ETHICS:
 *  - This file contains NO personal email addresses of individual recruiters.
 *    Compiling/blasting thousands of scraped personal emails is spam, hurts your
 *    own sending reputation, and is often unlawful (CAN-SPAM / GDPR / CASL).
 *  - Instead we list PUBLIC, OFFICIAL company application channels and program
 *    links, plus the legitimate ways to find and contact a recruiter.
 *  - All salary numbers are ROUGH US estimates for early-career / new-grad MS
 *    roles and will vary a lot by location, company, and year. Verify before use.
 *  - Career-page URLs are well-known official domains; always confirm they still
 *    resolve, since companies occasionally migrate their careers sites.
 *
 * Everything attaches to window.APP_DATA so the site works even when opened
 * directly from disk (file://) with no build step or server.
 */
window.APP_DATA = {
  meta: {
    title: "Job Search Command Center",
    subtitle: "A focused outreach toolkit for new-grad MS students in the US",
    updated: "2026-06-07",
    note:
      "Salary figures are rough early-career US estimates and vary widely. " +
      "Career links are official company domains — verify before applying.",
  },

  /* ----------------------------------------------------------------------- */
  /* TOP 50 ROLES for new-grad MS students                                   */
  /* category, skills, approxSalaryUSD (early-career total comp range),       */
  /* and a Google-search query you can launch for "<role> new grad" listings. */
  /* ----------------------------------------------------------------------- */
  roles: [
    // --- Software & Engineering ---
    { id: 1,  title: "Software Engineer (New Grad)", category: "Software", skills: ["Data structures", "Algorithms", "One of Java/Python/C++/Go", "System design basics"], salary: "$110k–$180k" },
    { id: 2,  title: "Backend Engineer", category: "Software", skills: ["APIs", "Databases", "Distributed systems", "Java/Go/Python"], salary: "$110k–$175k" },
    { id: 3,  title: "Frontend Engineer", category: "Software", skills: ["JavaScript/TypeScript", "React", "HTML/CSS", "Web performance"], salary: "$105k–$170k" },
    { id: 4,  title: "Full-Stack Engineer", category: "Software", skills: ["React/Node", "REST/GraphQL", "SQL", "Cloud basics"], salary: "$105k–$170k" },
    { id: 5,  title: "Mobile Engineer (iOS/Android)", category: "Software", skills: ["Swift/Kotlin", "Mobile UI", "REST", "App lifecycle"], salary: "$110k–$175k" },
    { id: 6,  title: "DevOps Engineer", category: "Infrastructure", skills: ["CI/CD", "Docker", "Kubernetes", "Terraform"], salary: "$100k–$160k" },
    { id: 7,  title: "Site Reliability Engineer (SRE)", category: "Infrastructure", skills: ["Linux", "Observability", "On-call", "Automation"], salary: "$115k–$185k" },
    { id: 8,  title: "Cloud Engineer", category: "Infrastructure", skills: ["AWS/GCP/Azure", "IaC", "Networking", "Security basics"], salary: "$100k–$165k" },
    { id: 9,  title: "Platform Engineer", category: "Infrastructure", skills: ["Internal tooling", "Kubernetes", "Go/Python", "Developer experience"], salary: "$110k–$175k" },
    { id: 10, title: "Embedded Systems Engineer", category: "Hardware/EE", skills: ["C/C++", "RTOS", "Microcontrollers", "Debugging"], salary: "$95k–$150k" },
    { id: 11, title: "Systems Engineer", category: "Software", skills: ["OS internals", "C/C++", "Performance", "Concurrency"], salary: "$100k–$165k" },
    { id: 12, title: "QA / SDET (Test Engineer)", category: "Software", skills: ["Test automation", "Selenium/Playwright", "Python/Java", "CI"], salary: "$85k–$140k" },

    // --- Data, ML & AI ---
    { id: 13, title: "Data Scientist", category: "Data & AI", skills: ["Statistics", "Python", "SQL", "ML modeling", "Experimentation"], salary: "$110k–$175k" },
    { id: 14, title: "Data Analyst", category: "Data & AI", skills: ["SQL", "Excel", "Visualization", "Storytelling"], salary: "$70k–$110k" },
    { id: 15, title: "Data Engineer", category: "Data & AI", skills: ["SQL", "Spark", "Airflow", "Warehousing", "Python"], salary: "$105k–$165k" },
    { id: 16, title: "Machine Learning Engineer", category: "Data & AI", skills: ["ML", "Python", "PyTorch/TensorFlow", "MLOps", "System design"], salary: "$120k–$200k" },
    { id: 17, title: "Applied Scientist", category: "Data & AI", skills: ["ML research", "Python", "Math", "Publications a plus"], salary: "$130k–$210k" },
    { id: 18, title: "Research Scientist (ML/AI)", category: "Data & AI", skills: ["Deep learning", "Research", "Publications", "Math"], salary: "$140k–$230k" },
    { id: 19, title: "Business Intelligence (BI) Analyst", category: "Data & AI", skills: ["SQL", "Tableau/Power BI", "Dashboards", "KPIs"], salary: "$70k–$115k" },
    { id: 20, title: "Analytics Engineer", category: "Data & AI", skills: ["dbt", "SQL", "Warehousing", "Data modeling"], salary: "$95k–$150k" },
    { id: 21, title: "NLP Engineer", category: "Data & AI", skills: ["NLP", "Transformers", "Python", "LLMs"], salary: "$120k–$200k" },
    { id: 22, title: "Computer Vision Engineer", category: "Data & AI", skills: ["CV", "Deep learning", "OpenCV", "Python/C++"], salary: "$120k–$200k" },
    { id: 23, title: "Quantitative Analyst", category: "Finance/Quant", skills: ["Probability", "Statistics", "Python/C++", "Finance"], salary: "$130k–$250k" },
    { id: 24, title: "Quantitative Developer", category: "Finance/Quant", skills: ["C++/Python", "Low-latency", "Data structures", "Markets"], salary: "$140k–$260k" },
    { id: 25, title: "AI/ML Research Engineer", category: "Data & AI", skills: ["Research-to-prod", "PyTorch", "Distributed training", "Python"], salary: "$130k–$220k" },

    // --- Security & Data Infra ---
    { id: 26, title: "Security Engineer", category: "Security", skills: ["AppSec", "Threat modeling", "Networking", "Scripting"], salary: "$110k–$175k" },
    { id: 27, title: "Network Engineer", category: "Infrastructure", skills: ["TCP/IP", "Routing/Switching", "Automation", "Cloud networking"], salary: "$90k–$145k" },
    { id: 28, title: "Database Engineer / DBA", category: "Data & AI", skills: ["SQL", "Performance tuning", "Replication", "Backup/recovery"], salary: "$95k–$150k" },

    // --- Product & Program ---
    { id: 29, title: "Associate Product Manager (APM)", category: "Product", skills: ["Product sense", "Analytics", "Communication", "Roadmapping"], salary: "$110k–$180k" },
    { id: 30, title: "Technical Program Manager (TPM)", category: "Product", skills: ["Cross-team delivery", "Technical fluency", "Risk mgmt"], salary: "$115k–$185k" },
    { id: 31, title: "Program Manager", category: "Product", skills: ["Planning", "Stakeholders", "Execution", "Communication"], salary: "$90k–$150k" },
    { id: 32, title: "Product Analyst", category: "Product", skills: ["SQL", "A/B testing", "Metrics", "Dashboards"], salary: "$85k–$135k" },

    // --- Hardware / EE ---
    { id: 33, title: "Electrical Engineer", category: "Hardware/EE", skills: ["Circuits", "PCB design", "Signal processing", "Lab tools"], salary: "$80k–$130k" },
    { id: 34, title: "Hardware Engineer", category: "Hardware/EE", skills: ["Digital design", "Schematics", "Bring-up", "Debugging"], salary: "$90k–$150k" },
    { id: 35, title: "ASIC / FPGA Design Engineer", category: "Hardware/EE", skills: ["Verilog/VHDL", "RTL", "Timing", "Simulation"], salary: "$100k–$165k" },
    { id: 36, title: "Firmware Engineer", category: "Hardware/EE", skills: ["C", "Embedded", "Drivers", "RTOS"], salary: "$95k–$155k" },
    { id: 37, title: "RF Engineer", category: "Hardware/EE", skills: ["RF design", "Antennas", "Signal integrity", "Test"], salary: "$90k–$150k" },
    { id: 38, title: "Verification Engineer", category: "Hardware/EE", skills: ["UVM", "SystemVerilog", "Testbenches", "Coverage"], salary: "$100k–$160k" },

    // --- Other engineering common for MS grads ---
    { id: 39, title: "Mechanical Engineer", category: "Engineering", skills: ["CAD", "FEA", "Thermodynamics", "Manufacturing"], salary: "$70k–$110k" },
    { id: 40, title: "Robotics Engineer", category: "Engineering", skills: ["ROS", "Controls", "Perception", "C++/Python"], salary: "$100k–$165k" },
    { id: 41, title: "Controls Engineer", category: "Engineering", skills: ["Control theory", "PLC", "MATLAB/Simulink", "Sensors"], salary: "$85k–$135k" },
    { id: 42, title: "Civil / Structural Engineer", category: "Engineering", skills: ["Structural analysis", "AutoCAD", "Codes/standards", "EIT/FE"], salary: "$65k–$95k" },
    { id: 43, title: "Biomedical Engineer", category: "Engineering", skills: ["Medical devices", "Signal processing", "Regulatory", "CAD"], salary: "$70k–$105k" },
    { id: 44, title: "Chemical / Process Engineer", category: "Engineering", skills: ["Process design", "Thermo", "Safety", "Simulation"], salary: "$72k–$110k" },
    { id: 45, title: "Industrial / Manufacturing Engineer", category: "Engineering", skills: ["Lean", "Six Sigma", "Operations", "Data analysis"], salary: "$70k–$105k" },

    // --- Analytics / business adjacent ---
    { id: 46, title: "Financial Analyst", category: "Finance/Quant", skills: ["Excel", "Modeling", "Accounting basics", "Communication"], salary: "$65k–$100k" },
    { id: 47, title: "Risk Analyst", category: "Finance/Quant", skills: ["Statistics", "SQL", "Risk models", "Regulatory"], salary: "$75k–$120k" },
    { id: 48, title: "Operations Research Analyst", category: "Data & AI", skills: ["Optimization", "Python", "Modeling", "Statistics"], salary: "$85k–$135k" },
    { id: 49, title: "Solutions Engineer / Architect", category: "Software", skills: ["Customer-facing", "Cloud", "APIs", "Communication"], salary: "$95k–$160k" },
    { id: 50, title: "UX Designer / UX Researcher", category: "Product", skills: ["Figma", "User research", "Prototyping", "Interaction design"], salary: "$85k–$140k" },
  ],

  /* ----------------------------------------------------------------------- */
  /* MAJOR EMPLOYERS — official, public application channels & student programs */
  /* No personal emails. These are the legitimate "source links".             */
  /* ----------------------------------------------------------------------- */
  companies: [
    { name: "Google", sector: "Big Tech", careers: "https://careers.google.com/", students: "https://buildyourfuture.withgoogle.com/" },
    { name: "Amazon", sector: "Big Tech", careers: "https://amazon.jobs/", students: "https://amazon.jobs/content/en/career-programs/student-programs" },
    { name: "Meta", sector: "Big Tech", careers: "https://www.metacareers.com/", students: "https://www.metacareers.com/careerprograms/students/" },
    { name: "Microsoft", sector: "Big Tech", careers: "https://careers.microsoft.com/", students: "https://careers.microsoft.com/students/" },
    { name: "Apple", sector: "Big Tech", careers: "https://jobs.apple.com/", students: "https://jobs.apple.com/en-us/search?team=internships-STDNT-INTRN" },
    { name: "Netflix", sector: "Big Tech", careers: "https://jobs.netflix.com/", students: "https://jobs.netflix.com/" },
    { name: "NVIDIA", sector: "Semiconductors/AI", careers: "https://www.nvidia.com/en-us/about-nvidia/careers/", students: "https://www.nvidia.com/en-us/about-nvidia/careers/university-recruiting/" },
    { name: "Adobe", sector: "Software", careers: "https://www.adobe.com/careers.html", students: "https://www.adobe.com/careers/university.html" },
    { name: "Salesforce", sector: "Software", careers: "https://careers.salesforce.com/", students: "https://www.salesforce.com/company/careers/university-recruiting/" },
    { name: "IBM", sector: "Enterprise Tech", careers: "https://www.ibm.com/careers/", students: "https://www.ibm.com/careers/early-career" },
    { name: "Oracle", sector: "Enterprise Tech", careers: "https://www.oracle.com/careers/", students: "https://www.oracle.com/careers/students-grads/" },
    { name: "Intel", sector: "Semiconductors", careers: "https://www.intel.com/content/www/us/en/jobs/jobs-at-intel.html", students: "https://www.intel.com/content/www/us/en/jobs/students.html" },
    { name: "Qualcomm", sector: "Semiconductors", careers: "https://www.qualcomm.com/company/careers", students: "https://www.qualcomm.com/company/careers/university" },
    { name: "Tesla", sector: "Automotive/Energy", careers: "https://www.tesla.com/careers", students: "https://www.tesla.com/careers/students" },
    { name: "LinkedIn", sector: "Big Tech", careers: "https://careers.linkedin.com/", students: "https://careers.linkedin.com/students-and-recent-graduates" },
    { name: "Uber", sector: "Tech", careers: "https://www.uber.com/us/en/careers/", students: "https://www.uber.com/us/en/careers/teams/university/" },
    { name: "Airbnb", sector: "Tech", careers: "https://careers.airbnb.com/", students: "https://careers.airbnb.com/university/" },
    { name: "Stripe", sector: "Fintech", careers: "https://stripe.com/jobs", students: "https://stripe.com/jobs/university" },
    { name: "Snowflake", sector: "Data Cloud", careers: "https://careers.snowflake.com/", students: "https://careers.snowflake.com/us/en/university" },
    { name: "Databricks", sector: "Data/AI", careers: "https://www.databricks.com/company/careers", students: "https://www.databricks.com/company/careers/university-recruiting" },
    { name: "Palantir", sector: "Software", careers: "https://www.palantir.com/careers/", students: "https://www.palantir.com/careers/students/" },
    { name: "Bloomberg", sector: "Fintech/Media", careers: "https://careers.bloomberg.com/", students: "https://careers.bloomberg.com/students" },
    { name: "Goldman Sachs", sector: "Finance", careers: "https://www.goldmansachs.com/careers/", students: "https://www.goldmansachs.com/careers/students/" },
    { name: "JPMorgan Chase", sector: "Finance", careers: "https://careers.jpmorgan.com/", students: "https://careers.jpmorgan.com/us/en/students" },
    { name: "Capital One", sector: "Finance/Tech", careers: "https://www.capitalonecareers.com/", students: "https://www.capitalonecareers.com/early-careers" },
    { name: "Walmart Global Tech", sector: "Retail/Tech", careers: "https://careers.walmart.com/technology", students: "https://careers.walmart.com/early-career" },
    { name: "Cisco", sector: "Networking", careers: "https://jobs.cisco.com/", students: "https://jobs.cisco.com/jobs/SearchJobs/early%20in%20career" },
    { name: "Two Sigma", sector: "Quant Finance", careers: "https://careers.twosigma.com/", students: "https://careers.twosigma.com/careers/Students" },
    { name: "Citadel", sector: "Quant Finance", careers: "https://www.citadel.com/careers/", students: "https://www.citadel.com/careers/students-and-graduates/" },
    { name: "Intuit", sector: "Fintech", careers: "https://www.intuit.com/careers/", students: "https://www.intuit.com/careers/teams/early-career/" },
  ],

  /* ----------------------------------------------------------------------- */
  /* JOB BOARDS & SEARCH RESOURCES                                            */
  /* ----------------------------------------------------------------------- */
  resources: [
    { name: "LinkedIn Jobs", url: "https://www.linkedin.com/jobs/", note: "Filter by 'Entry level' + 'Past week'. Also search people: 'University Recruiter <company>'." },
    { name: "Handshake", url: "https://joinhandshake.com/", note: "The #1 platform for US new-grad roles; log in with your .edu and apply directly." },
    { name: "Indeed", url: "https://www.indeed.com/", note: "Broad coverage; use exact-title quotes and the 'new grad' keyword." },
    { name: "Glassdoor", url: "https://www.glassdoor.com/", note: "Jobs + salary + interview reviews to research a company before reaching out." },
    { name: "Levels.fyi", url: "https://www.levels.fyi/", note: "Verified compensation data so you target and negotiate realistically." },
    { name: "Wellfound (startups)", url: "https://wellfound.com/", note: "Startup roles; founders/recruiters often reply directly here." },
    { name: "Simplify New-Grad List", url: "https://github.com/SimplifyJobs/New-Grad-Positions", note: "Community-maintained GitHub list of US new-grad SWE/Data roles, updated constantly." },
    { name: "Built In", url: "https://builtin.com/jobs", note: "Tech roles organized by major US startup hubs." },
    { name: "USAJOBS", url: "https://www.usajobs.gov/", note: "US federal government roles (Pathways program for recent grads)." },
    { name: "Dice", url: "https://www.dice.com/", note: "Tech-focused board, strong for contract and specialized roles." },
  ],

  /* ----------------------------------------------------------------------- */
  /* HOW TO FIND & CONTACT A RECRUITER — the legitimate playbook              */
  /* ----------------------------------------------------------------------- */
  outreachGuide: [
    { step: "1. Apply through the official posting first", detail: "Always submit the real application. Outreach supplements it — it doesn't replace it. Note the job ID so you can reference it." },
    { step: "2. Find the right person on LinkedIn", detail: "Search '<Company> University Recruiter' or '<Team> Hiring Manager'. Recent-grad alumni from your university are the warmest intros — filter the alumni tab of your school's LinkedIn page." },
    { step: "3. Use compliant contact tools", detail: "If you need a verified business email, Hunter.io, Apollo.io, and RocketReach surface professionally-listed work emails with opt-out handling. Use sparingly and for genuine 1:1 outreach — never bulk blasts." },
    { step: "4. Prefer a LinkedIn connection note over a cold email", detail: "A short, specific connection request has higher reply rates than a cold email and respects the person's inbox." },
    { step: "5. Personalize every message", detail: "Reference the specific role, team, or something the person/company published. One tailored message beats 100 generic ones." },
    { step: "6. Follow up once, politely", detail: "A single follow-up after ~5–7 business days is fine. More than that is counterproductive." },
    { step: "7. Track everything", detail: "Use the Tracker tab here to log who you contacted, when, the source link, and status — so you follow up at the right time and never double-message." },
  ],

  /* ----------------------------------------------------------------------- */
  /* OUTREACH TEMPLATES (personalize the [brackets])                          */
  /* ----------------------------------------------------------------------- */
  templates: [
    {
      name: "LinkedIn connection note (recruiter)",
      channel: "LinkedIn — 300 char limit",
      body:
        "Hi [Name], I'm an MS [Program] grad from [University] and just applied to the [Role] (Job ID [###]) on your team. Your work on [specific thing] stood out to me. Would love to connect and share why I think I'd be a strong fit.",
    },
    {
      name: "Cold email to a recruiter",
      channel: "Email",
      body:
        "Subject: MS grad applying for [Role] — quick intro\n\n" +
        "Hi [Name],\n\n" +
        "I recently completed my MS in [Program] at [University] and applied to the [Role] (Job ID [###]). I'm reaching out directly because [specific reason this team/company interests you].\n\n" +
        "In my program I [1 concrete, quantified result — e.g., 'built an ML pipeline that cut inference latency 40%']. I'd welcome the chance to share how that maps to what your team is working on.\n\n" +
        "I've attached my resume — thank you for your time, and no worries if this isn't the right channel.\n\n" +
        "Best,\n[Your name] · [Phone] · [LinkedIn]",
    },
    {
      name: "Alumni outreach (warm)",
      channel: "LinkedIn / Email",
      body:
        "Hi [Name], fellow [University] [Program] grad here! I saw you joined [Company] as a [Role] — congrats. I'm starting my new-grad search in the same space and would really value 15 minutes to hear how you found the transition. Totally understand if you're swamped. Thanks either way!",
    },
    {
      name: "Follow-up (after no reply)",
      channel: "Email",
      body:
        "Subject: Re: MS grad applying for [Role]\n\n" +
        "Hi [Name], just floating this back to the top of your inbox in case it got buried. I remain very interested in the [Role] and am happy to share anything that would help. Thanks so much for your time!\n\n" +
        "Best,\n[Your name]",
    },
  ],
};
