/* ============================================================================
 *  data.js  —  THE SINGLE SOURCE OF TRUTH for the page.
 *  Edit this file to change any content; the page reads from window.CURRICULUM.
 *
 *  Subject shape: { n: "Subject Name", t: "theme" }
 *  Themes (used for color-coding + the subject filter):
 *    math | prog | corecs | ai | data | security | electronics | power | web | pro
 *  (pro = projects / soft-skills / internships / common non-technical)
 *
 *  Overlap %  = rough, honest estimate of how much of the 4 years is shared
 *               with core CSE. Framed as "~" everywhere in the UI.
 *  Sources are cited per-branch; full notes live in CURRICULUM.md.
 * ========================================================================== */

window.CURRICULUM = {

  meta: {
    title: "CSE vs Its Specializations vs ECE",
    subtitle: "Same campus. Same fees. Wildly different four years.",
    intro:
      "Picking a branch through COMEDK is mostly guesswork dressed up as strategy. " +
      "This breaks down what you actually study in each branch — based on the real " +
      "curricula of top Karnataka colleges (RVCE, BMSCE, MSRIT, PESU, DSCE) — so you " +
      "can see how much is hype and how much is genuinely different.",
    lastUpdated: "June 2026",
    sources: [
      { label: "VTU 2022 Scheme (CSE & allied)", url: "https://vtu.ac.in/pdf/2022syll/csesch.pdf" },
      { label: "RVCE Scheme & Syllabus", url: "https://rvce.edu.in/academics_and_examinations/rvce_scheme_syllabus/" },
      { label: "MSRIT (Ramaiah) Curriculum", url: "https://www.msrit.edu/department/cse.html" },
      { label: "PES University B.Tech CSE", url: "https://cs.pes.edu/wp-content/uploads/2023/08/B.Tech-CSE.pdf" },
      { label: "VTU ECE 2021/2022 Scheme", url: "https://vtu.ac.in/pdf/2021syll/ecsch.pdf" }
    ],
    disclaimer:
      "Curricula vary slightly between colleges and revise every few years. These are " +
      "representative, reconciled lists — accurate in spirit, not a 1:1 match for any " +
      "single college. Always cross-check the official scheme of the college you join."
  },

  // Color-coded legend for the subject themes
  themes: {
    math:        { label: "Maths & Stats",       color: "#f5a623" },
    prog:        { label: "Programming",         color: "#4f9dff" },
    corecs:      { label: "Core CS / Systems",   color: "#7c5cff" },
    ai:          { label: "AI / ML",             color: "#ff5c9d" },
    data:        { label: "Data Science",        color: "#23d5ab" },
    security:    { label: "Cyber Security",      color: "#ff6b4a" },
    electronics: { label: "Electronics",         color: "#22c1c3" },
    power:       { label: "Electrical / Power",  color: "#ffd23f" },
    web:         { label: "Web / Apps",          color: "#5ce1e6" },
    pro:         { label: "Projects / Skills",   color: "#9aa4b2" }
  },

  // Semesters 1 & 2 are (almost) identical for EVERY branch in Karnataka colleges.
  // Shown once so each branch page can stay focused on what's different.
  commonFirstYear: {
    note:
      "In almost every Karnataka college, your 1st year is common across ALL branches — " +
      "CSE, ECE, EEE, mechanical, everyone sits the same papers. The branch only really " +
      "begins to bite from 3rd semester.",
    subjects: [
      { n: "Engineering Mathematics I & II", t: "math" },
      { n: "Engineering Physics", t: "electronics" },
      { n: "Engineering Chemistry", t: "pro" },
      { n: "Principles of Programming (C / Python)", t: "prog" },
      { n: "Basic Electrical Engineering", t: "power" },
      { n: "Basic Electronics", t: "electronics" },
      { n: "Engineering Graphics / CAED", t: "pro" },
      { n: "Communicative English", t: "pro" },
      { n: "Indian Constitution & Ethics", t: "pro" },
      { n: "Engineering Mechanics / Elements", t: "pro" }
    ]
  },

  branches: [
    /* ----------------------------------------------------------------- CSE */
    {
      id: "cse",
      code: "CSE",
      name: "Computer Science & Engineering",
      tagline: "The original. The benchmark every other branch is measured against.",
      vibe: "Generalist software engineer",
      accent: "#7c5cff",
      icon: "{ }",
      overlap: 100,
      demand: "Very High",
      isBaseline: true,
      sources: ["VTU 2022", "RVCE", "PESU", "MSRIT"],
      semesters: {
        3: [
          { n: "Data Structures & Applications", t: "corecs" },
          { n: "Object Oriented Programming (Java)", t: "prog" },
          { n: "Computer Organization & Architecture", t: "corecs" },
          { n: "Discrete Mathematical Structures", t: "math" },
          { n: "Digital Design & Logic", t: "electronics" }
        ],
        4: [
          { n: "Design & Analysis of Algorithms", t: "corecs" },
          { n: "Operating Systems", t: "corecs" },
          { n: "Database Management Systems", t: "corecs" },
          { n: "Microcontrollers & Embedded Systems", t: "electronics" },
          { n: "Probability & Statistics", t: "math" }
        ],
        5: [
          { n: "Computer Networks", t: "corecs" },
          { n: "Automata Theory & Computability", t: "corecs" },
          { n: "Software Engineering", t: "corecs" },
          { n: "Artificial Intelligence & ML (intro)", t: "ai" },
          { n: "Professional Elective I", t: "pro" }
        ],
        6: [
          { n: "System Software & Compiler Design", t: "corecs" },
          { n: "Machine Learning", t: "ai" },
          { n: "Web Technologies", t: "web" },
          { n: "Computer Graphics & Visualization", t: "corecs" },
          { n: "Professional Elective II", t: "pro" }
        ],
        7: [
          { n: "Big Data Analytics", t: "data" },
          { n: "Cloud Computing", t: "corecs" },
          { n: "Cryptography & Network Security", t: "security" },
          { n: "Professional Elective III", t: "pro" },
          { n: "Project Phase I", t: "pro" }
        ],
        8: [
          { n: "Internet of Things", t: "electronics" },
          { n: "Professional Elective IV", t: "pro" },
          { n: "Major Project", t: "pro" },
          { n: "Internship / Industry Practice", t: "pro" }
        ]
      },
      signature: [
        "Operating Systems", "Compiler Design", "Automata Theory",
        "Computer Networks", "Algorithms (DAA)"
      ],
      electives: [
        { track: "Common CSE electives", options: [
          "Cloud & Virtualization", "Mobile App Development", "Blockchain",
          "Internet of Things", "Information Security", "Data Mining",
          "Deep Learning", "DevOps", "Computer Vision"
        ]}
      ],
      career: {
        roles: ["Software Engineer (SDE)", "Backend / Full-stack Developer", "Systems Engineer", "Product Engineer", "Higher studies (MS/MTech)"],
        scope: "The broadest possible launchpad in tech. You can move into ML, data, security, web, systems — almost nothing is closed off to you."
      },
      placement: "The default 'safe' tech branch. Highest volume of recruiters; product and service companies both hire heavily.",
      whoFor: "If you're not sure what kind of software you want to build yet, core CSE keeps the most doors open.",
      verdict: {
        rating: 5,
        text: "The most flexible choice. A specialization can teach you ML; only CSE keeps every option open at once. When in doubt, this is the low-regret pick."
      }
    },

    /* ------------------------------------------------------------ CSE-AIML */
    {
      id: "aiml",
      code: "CSE (AI & ML)",
      name: "CSE — Artificial Intelligence & Machine Learning",
      tagline: "Core CSE with the AI electives baked in as compulsory subjects.",
      vibe: "AI / ML engineer track",
      accent: "#ff5c9d",
      icon: "🧠",
      overlap: 80,
      demand: "Very High",
      sources: ["MSRIT CSE-AIML", "RVCE AIML", "VTU 2022 AIML"],
      semesters: {
        3: [
          { n: "Data Structures & Applications", t: "corecs" },
          { n: "Object Oriented Programming", t: "prog" },
          { n: "Computer Organization", t: "corecs" },
          { n: "Discrete Mathematics & Graph Theory", t: "math" },
          { n: "Foundations of Data Science / Python", t: "data" }
        ],
        4: [
          { n: "Design & Analysis of Algorithms", t: "corecs" },
          { n: "Operating Systems", t: "corecs" },
          { n: "Database Management Systems", t: "corecs" },
          { n: "Linear Algebra & Probability for AI", t: "math" },
          { n: "Artificial Intelligence", t: "ai" }
        ],
        5: [
          { n: "Machine Learning", t: "ai" },
          { n: "Computer Networks", t: "corecs" },
          { n: "Automata Theory", t: "corecs" },
          { n: "Data Visualization", t: "data" },
          { n: "AIML Elective I (e.g. NLP)", t: "ai" }
        ],
        6: [
          { n: "Deep Learning & Neural Networks", t: "ai" },
          { n: "Natural Language Processing", t: "ai" },
          { n: "Software Engineering", t: "corecs" },
          { n: "Web Technologies", t: "web" },
          { n: "AIML Elective II (e.g. Computer Vision)", t: "ai" }
        ],
        7: [
          { n: "Reinforcement Learning", t: "ai" },
          { n: "Big Data Analytics", t: "data" },
          { n: "Cloud Computing", t: "corecs" },
          { n: "AIML Elective III", t: "ai" },
          { n: "Project Phase I", t: "pro" }
        ],
        8: [
          { n: "Generative AI / Advanced ML", t: "ai" },
          { n: "AIML Elective IV", t: "ai" },
          { n: "Major Project (AI focused)", t: "pro" },
          { n: "Internship", t: "pro" }
        ]
      },
      signature: [
        "Machine Learning", "Deep Learning", "Natural Language Processing",
        "Computer Vision", "Reinforcement Learning", "Generative AI"
      ],
      electives: [
        { track: "AI/ML electives", options: [
          "Computer Vision", "Natural Language Processing", "Reinforcement Learning",
          "Speech Processing", "Robotics & Intelligent Systems", "Pattern Recognition",
          "Fuzzy Logic", "Multi-agent Systems", "Explainable AI"
        ]}
      ],
      career: {
        roles: ["ML Engineer", "AI / Applied Scientist", "Data Scientist", "Software Engineer", "AI Research (with MS/PhD)"],
        scope: "Strong fit for ML/AI roles out of the gate. Still a CSE degree underneath, so general SDE roles remain open."
      },
      placement: "Hottest branding right now; cutoffs often beat core CSE. Recruiters are similar to CSE, with extra AI-specific openings.",
      whoFor: "You already know you're drawn to ML/AI and want it as your core, not just an elective you might miss.",
      verdict: {
        rating: 4,
        text: "Genuinely useful if you love AI — it forces you through ML, DL, NLP and CV instead of leaving them optional. But it's ~80% the same degree as CSE; the 'AI' tag alone won't get you an AI job, your projects will."
      }
    },

    /* -------------------------------------------------------------- CSE-DS */
    {
      id: "ds",
      code: "CSE (Data Science) / AI&DS",
      name: "CSE — Data Science (a.k.a. AI & Data Science)",
      tagline: "AIML's cousin, tilted toward data, statistics and analytics over pure modelling.",
      vibe: "Data scientist / analytics track",
      accent: "#23d5ab",
      icon: "📊",
      overlap: 78,
      demand: "High",
      sources: ["MSRIT AI&DS", "VTU AI&DS 2022", "DSCE"],
      semesters: {
        3: [
          { n: "Data Structures", t: "corecs" },
          { n: "Object Oriented Programming", t: "prog" },
          { n: "Statistics & Probability", t: "math" },
          { n: "Discrete Mathematics", t: "math" },
          { n: "Python for Data Science", t: "data" }
        ],
        4: [
          { n: "Design & Analysis of Algorithms", t: "corecs" },
          { n: "Database Management Systems", t: "corecs" },
          { n: "Operating Systems", t: "corecs" },
          { n: "Data Mining & Warehousing", t: "data" },
          { n: "Linear Algebra & Optimization", t: "math" }
        ],
        5: [
          { n: "Machine Learning", t: "ai" },
          { n: "Data Visualization & Storytelling", t: "data" },
          { n: "Computer Networks", t: "corecs" },
          { n: "Exploratory Data Analysis", t: "data" },
          { n: "Elective I", t: "pro" }
        ],
        6: [
          { n: "Big Data Analytics (Hadoop/Spark)", t: "data" },
          { n: "Deep Learning", t: "ai" },
          { n: "Statistical Inference", t: "math" },
          { n: "Web Technologies", t: "web" },
          { n: "Elective II", t: "pro" }
        ],
        7: [
          { n: "Predictive Analytics", t: "data" },
          { n: "NoSQL & Data Engineering", t: "data" },
          { n: "Cloud Computing", t: "corecs" },
          { n: "Elective III", t: "pro" },
          { n: "Project Phase I", t: "pro" }
        ],
        8: [
          { n: "Time Series & Business Analytics", t: "data" },
          { n: "Elective IV", t: "data" },
          { n: "Major Project (data focused)", t: "pro" },
          { n: "Internship", t: "pro" }
        ]
      },
      signature: [
        "Data Mining & Warehousing", "Big Data Analytics", "Data Visualization",
        "Predictive Analytics", "Statistical Inference", "Data Engineering (NoSQL)"
      ],
      electives: [
        { track: "Data electives", options: [
          "Business Intelligence", "Time Series Analysis", "Social Network Analysis",
          "Recommender Systems", "Data Engineering", "MLOps", "Bioinformatics"
        ]}
      ],
      career: {
        roles: ["Data Scientist", "Data Analyst", "Data Engineer", "ML Engineer", "BI Analyst", "Software Engineer"],
        scope: "Built for data-heavy roles: analytics, BI, data engineering and applied ML. Heavier on statistics than AIML."
      },
      placement: "Solid demand across product, consulting and analytics firms. Overlaps a lot with AIML in who recruits.",
      whoFor: "You like statistics, finding patterns in messy data, and dashboards more than building neural nets from scratch.",
      verdict: {
        rating: 4,
        text: "Very close to AIML — the difference is emphasis (statistics & data pipelines vs deep modelling). Excellent if you love data work. Don't agonize over DS vs AIML; your electives and projects matter far more than the label."
      }
    },

    /* -------------------------------------------------- CSE-Cyber Security */
    {
      id: "cyber",
      code: "CSE (Cyber Security)",
      name: "CSE — Cyber Security (often 'with Blockchain')",
      tagline: "Core CSE, with networking, cryptography and forensics turned up to the max.",
      vibe: "Security engineer / ethical hacker track",
      accent: "#ff6b4a",
      icon: "🛡️",
      overlap: 75,
      demand: "High & Rising",
      sources: ["VTU CSE-CS 2022", "MSRIT CSE(CS)", "RVCE"],
      semesters: {
        3: [
          { n: "Data Structures", t: "corecs" },
          { n: "Object Oriented Programming", t: "prog" },
          { n: "Computer Organization", t: "corecs" },
          { n: "Network Configuration & Management", t: "security" },
          { n: "Discrete Mathematics", t: "math" }
        ],
        4: [
          { n: "Design & Analysis of Algorithms", t: "corecs" },
          { n: "Operating Systems", t: "corecs" },
          { n: "Database Management Systems", t: "corecs" },
          { n: "Introduction to Blockchain", t: "security" },
          { n: "Number Theory & Cryptography Basics", t: "math" }
        ],
        5: [
          { n: "Cryptography", t: "security" },
          { n: "Computer Networks", t: "corecs" },
          { n: "Digital Forensics", t: "security" },
          { n: "Automata Theory", t: "corecs" },
          { n: "Security Elective I", t: "security" }
        ],
        6: [
          { n: "Network Security & Cyber Defense", t: "security" },
          { n: "Ethical Hacking & Penetration Testing", t: "security" },
          { n: "Web & Application Security", t: "security" },
          { n: "Software Engineering", t: "corecs" },
          { n: "Security Elective II", t: "security" }
        ],
        7: [
          { n: "Malware Analysis & Threat Intelligence", t: "security" },
          { n: "Cloud & IoT Security", t: "security" },
          { n: "Cyber Law & Security Governance", t: "security" },
          { n: "Security Elective III", t: "security" },
          { n: "Project Phase I", t: "pro" }
        ],
        8: [
          { n: "Secure Software Engineering", t: "security" },
          { n: "Security Elective IV", t: "security" },
          { n: "Major Project (security focused)", t: "pro" },
          { n: "Internship", t: "pro" }
        ]
      },
      signature: [
        "Cryptography", "Digital Forensics", "Ethical Hacking & Pen Testing",
        "Network Security", "Malware Analysis", "Blockchain"
      ],
      electives: [
        { track: "Security electives", options: [
          "Intrusion Detection Systems", "Cloud Security", "Mobile & Wireless Security",
          "Cyber Crime Investigation", "Secure Coding", "Blockchain Applications",
          "Information Theory & Coding"
        ]}
      ],
      career: {
        roles: ["Security Analyst (SOC)", "Penetration Tester", "Security Engineer", "Forensics Analyst", "Software Engineer", "GRC / Compliance"],
        scope: "Aimed squarely at the security industry — a field with a genuine talent shortage. Still a CSE degree, so SDE roles stay open."
      },
      placement: "Niche but growing fast; certifications (CEH, OSCP, etc.) and CTF/projects matter a lot for getting hired.",
      whoFor: "You're the kind of person who wants to know how things break, not just how they work.",
      verdict: {
        rating: 4,
        text: "A real, in-demand specialization with a labour shortage in its favour. But security is heavily skill- and certification-driven — the degree opens the door, your hands-on work (CTFs, labs, certs) walks you through it."
      }
    },

    /* ----------------------------------------------------------------- ISE */
    {
      id: "ise",
      code: "ISE",
      name: "Information Science & Engineering",
      tagline: "CSE's near-identical twin. Different name, ~90% the same degree.",
      vibe: "Software engineer (CSE in all but name)",
      accent: "#4f9dff",
      icon: "💾",
      overlap: 90,
      demand: "Very High",
      sources: ["VTU ISE 2022", "RVCE ISE", "BMSCE ISE"],
      semesters: {
        3: [
          { n: "Data Structures", t: "corecs" },
          { n: "Object Oriented Programming", t: "prog" },
          { n: "Computer Organization", t: "corecs" },
          { n: "Discrete Mathematics", t: "math" },
          { n: "Digital Design", t: "electronics" }
        ],
        4: [
          { n: "Design & Analysis of Algorithms", t: "corecs" },
          { n: "Operating Systems", t: "corecs" },
          { n: "Database Management Systems", t: "corecs" },
          { n: "Information Systems & Management", t: "corecs" },
          { n: "Probability & Statistics", t: "math" }
        ],
        5: [
          { n: "Computer Networks", t: "corecs" },
          { n: "Software Engineering", t: "corecs" },
          { n: "Automata Theory", t: "corecs" },
          { n: "Data Communication", t: "corecs" },
          { n: "Professional Elective I", t: "pro" }
        ],
        6: [
          { n: "Machine Learning", t: "ai" },
          { n: "Web Technologies", t: "web" },
          { n: "Information & Network Security", t: "security" },
          { n: "Storage Area Networks / Data Mgmt", t: "corecs" },
          { n: "Professional Elective II", t: "pro" }
        ],
        7: [
          { n: "Big Data Analytics", t: "data" },
          { n: "Cloud Computing", t: "corecs" },
          { n: "Software Architecture", t: "corecs" },
          { n: "Professional Elective III", t: "pro" },
          { n: "Project Phase I", t: "pro" }
        ],
        8: [
          { n: "Internet of Things", t: "electronics" },
          { n: "Professional Elective IV", t: "pro" },
          { n: "Major Project", t: "pro" },
          { n: "Internship", t: "pro" }
        ]
      },
      signature: [
        "Information Systems & Management", "Storage Area Networks",
        "Software Architecture", "Data Communication"
      ],
      electives: [
        { track: "ISE electives", options: [
          "Cloud Computing", "Mobile App Development", "Data Mining",
          "Machine Learning", "Blockchain", "DevOps", "IoT"
        ]}
      ],
      career: {
        roles: ["Software Engineer (SDE)", "Full-stack Developer", "Systems / Cloud Engineer", "Data Engineer", "Higher studies"],
        scope: "For hiring purposes, ISE and CSE are treated as interchangeable. Same recruiters, same roles."
      },
      placement: "Placements are on par with CSE at most colleges. Recruiters rarely distinguish between the two.",
      whoFor: "You wanted CSE but the rank fell short — ISE is the closest possible substitute, often at a lower cutoff.",
      verdict: {
        rating: 5,
        text: "If CSE is just out of reach, ISE is the smartest 'plan B' — the syllabus and outcomes are nearly identical. Slightly less brand recognition with laypeople, but the industry knows they're the same thing."
      }
    },

    /* ----------------------------------------------------------------- ECE */
    {
      id: "ece",
      code: "ECE",
      name: "Electronics & Communication Engineering",
      tagline: "The classic 'core' branch — hardware, signals and communication, with code on the side.",
      vibe: "Electronics / embedded / VLSI engineer",
      accent: "#22c1c3",
      icon: "📡",
      overlap: 30,
      demand: "Moderate–High",
      sources: ["VTU ECE 2021/2022", "RVCE ECE", "BMSCE ECE"],
      semesters: {
        3: [
          { n: "Network Analysis", t: "electronics" },
          { n: "Electronic Devices & Circuits", t: "electronics" },
          { n: "Digital System Design", t: "electronics" },
          { n: "Engineering Mathematics III", t: "math" },
          { n: "Data Structures (in C)", t: "prog" }
        ],
        4: [
          { n: "Analog Circuits", t: "electronics" },
          { n: "Signals & Systems", t: "electronics" },
          { n: "Control Systems", t: "electronics" },
          { n: "Microcontrollers (ARM)", t: "electronics" },
          { n: "Engineering Mathematics IV", t: "math" }
        ],
        5: [
          { n: "Digital Signal Processing", t: "electronics" },
          { n: "Analog & Digital Communication", t: "electronics" },
          { n: "Electromagnetic Field Theory", t: "electronics" },
          { n: "Operating Systems / Computer Networks", t: "corecs" },
          { n: "Professional Elective I", t: "pro" }
        ],
        6: [
          { n: "VLSI Design", t: "electronics" },
          { n: "Microwaves & Antennas", t: "electronics" },
          { n: "Embedded Systems", t: "electronics" },
          { n: "Digital Communication", t: "electronics" },
          { n: "Professional Elective II", t: "pro" }
        ],
        7: [
          { n: "Wireless & Mobile Communication", t: "electronics" },
          { n: "VLSI / Verilog Design", t: "electronics" },
          { n: "Information Theory & Coding", t: "electronics" },
          { n: "Professional Elective III", t: "pro" },
          { n: "Project Phase I", t: "pro" }
        ],
        8: [
          { n: "IoT & Wireless Sensor Networks", t: "electronics" },
          { n: "Professional Elective IV", t: "pro" },
          { n: "Major Project", t: "pro" },
          { n: "Internship", t: "pro" }
        ]
      },
      signature: [
        "Signals & Systems", "Digital Signal Processing", "VLSI Design",
        "Communication Systems", "Electromagnetic Field Theory", "Embedded Systems"
      ],
      electives: [
        { track: "ECE electives", options: [
          "Satellite Communication", "Biomedical Signal Processing", "Low-Power VLSI",
          "Real-Time Systems", "Pattern Recognition", "IoT", "Radar Engineering",
          "Machine Learning (elective)"
        ]}
      ],
      career: {
        roles: ["Embedded / Firmware Engineer", "VLSI / Chip Design Engineer", "Hardware Engineer", "Telecom Engineer", "Software Engineer (many switch)", "Core PSU jobs"],
        scope: "Two paths: core electronics (VLSI, embedded, semiconductors — a booming field) or pivot to software, which many ECE grads do."
      },
      placement: "Core electronics roles are fewer but high-quality (semiconductors are hot). A large share of ECE students self-study coding and land IT jobs.",
      whoFor: "You like physics, circuits and how hardware actually works — or you want a 'core' branch with a software backup option.",
      verdict: {
        rating: 4,
        text: "Only ~30% overlaps with CSE — this is a genuinely different degree. The semiconductor/VLSI boom makes core ECE exciting again. But if you only want a software job, you'll be self-teaching the CS that CSE students get in class."
      }
    },

    /* ----------------------------------------------------------------- EEE */
    {
      id: "eee",
      code: "EEE",
      name: "Electrical & Electronics Engineering",
      tagline: "Power, machines and energy — the branch that literally keeps the lights on.",
      vibe: "Power / energy / control engineer",
      accent: "#ffd23f",
      icon: "⚡",
      overlap: 20,
      demand: "Moderate",
      sources: ["VTU EEE 2021/2022", "BMSCE EEE", "RVCE EEE"],
      semesters: {
        3: [
          { n: "Electric Circuit Analysis", t: "power" },
          { n: "Electronic Devices & Circuits", t: "electronics" },
          { n: "Transform Calculus & Numerical Methods", t: "math" },
          { n: "Digital System Design", t: "electronics" },
          { n: "Electrical Machines I", t: "power" }
        ],
        4: [
          { n: "Electrical Machines II", t: "power" },
          { n: "Power Generation & Distribution", t: "power" },
          { n: "Analog Electronics", t: "electronics" },
          { n: "Control Systems", t: "electronics" },
          { n: "Signals & Systems", t: "electronics" }
        ],
        5: [
          { n: "Power Systems Analysis", t: "power" },
          { n: "Power Electronics", t: "power" },
          { n: "Microcontrollers", t: "electronics" },
          { n: "Electromagnetic Field Theory", t: "electronics" },
          { n: "Professional Elective I", t: "pro" }
        ],
        6: [
          { n: "Switchgear & Protection", t: "power" },
          { n: "Electric Drives & Control", t: "power" },
          { n: "Digital Signal Processing", t: "electronics" },
          { n: "Renewable / Non-conventional Energy", t: "power" },
          { n: "Professional Elective II", t: "pro" }
        ],
        7: [
          { n: "High Voltage Engineering", t: "power" },
          { n: "Power System Operation & Control", t: "power" },
          { n: "Electrical Estimation & Smart Grid", t: "power" },
          { n: "Professional Elective III", t: "pro" },
          { n: "Project Phase I", t: "pro" }
        ],
        8: [
          { n: "Electric Vehicles & Storage", t: "power" },
          { n: "Professional Elective IV", t: "pro" },
          { n: "Major Project", t: "pro" },
          { n: "Internship", t: "pro" }
        ]
      },
      signature: [
        "Electrical Machines", "Power Systems", "Power Electronics",
        "Control Systems", "Switchgear & Protection", "Smart Grid / EV"
      ],
      electives: [
        { track: "EEE electives", options: [
          "Electric Vehicles", "Smart Grid", "Renewable Energy Systems",
          "Industrial Automation (PLC/SCADA)", "Embedded Systems", "Power Quality",
          "Machine Learning (elective)"
        ]}
      ],
      career: {
        roles: ["Power / Electrical Engineer", "Control & Automation Engineer", "EV / Energy Engineer", "PSU & Government jobs (high demand)", "Software Engineer (some switch)"],
        scope: "Strong in core sectors: power utilities, manufacturing, EVs and renewables, plus the best access to government/PSU jobs via GATE."
      },
      placement: "Fewer campus-IT recruiters than CS branches, but excellent PSU/core opportunities and a clear path via GATE. EV & renewable boom is a tailwind.",
      whoFor: "You're interested in energy, EVs, automation and physical systems — or you're aiming for a stable PSU/government career.",
      verdict: {
        rating: 3,
        text: "The least overlap with CSE here (~20%) — a truly different field. Underrated thanks to the EV/renewable/grid boom and strong PSU prospects. But for pure software ambitions, it's the longest detour of the seven."
      }
    }
  ]
};

/* ============================================================================
 *  GLOSSARY — plain-English description for each subject, keyed by exact name.
 *  Used when a student clicks a subject in the curriculum. Subjects with the
 *  same name across branches share one entry. Anything containing "Elective"
 *  falls back to a generic note (handled in code), so it needs no entry here.
 * ========================================================================== */
window.CURRICULUM.glossary = {
  // —— common first year ——
  "Engineering Mathematics I & II": "Calculus, differential equations, linear algebra and vectors — the mathematical backbone every later engineering subject leans on.",
  "Engineering Physics": "Mechanics, optics, quantum and material physics framed for engineers — the 'why' behind how devices and materials behave.",
  "Engineering Chemistry": "Electrochemistry, materials, fuels and corrosion — chemistry that shows up in batteries, semiconductors and manufacturing.",
  "Principles of Programming (C / Python)": "Your first real coding course: variables, loops, functions and logic, usually in C or Python.",
  "Basic Electrical Engineering": "Voltage, current, circuits and AC/DC fundamentals — the groundwork for anything electrical.",
  "Basic Electronics": "Diodes, transistors and simple circuits — how electronic components switch and amplify signals.",
  "Engineering Graphics / CAED": "Technical drawing and computer-aided design — turning ideas into precise engineering drawings.",
  "Communicative English": "Technical writing, presentation and communication skills for the workplace.",
  "Indian Constitution & Ethics": "Constitutional basics, rights and professional ethics — a mandatory non-technical course.",
  "Engineering Mechanics / Elements": "Forces, motion and equilibrium of bodies — classical mechanics applied to engineering problems.",

  // —— core CS / shared across CS family ——
  "Data Structures & Applications": "How to organise data — arrays, linked lists, stacks, queues, trees and graphs — so programs run fast. One of the most important CS courses you'll take.",
  "Data Structures": "How to organise data — arrays, linked lists, stacks, queues, trees and graphs — so programs run efficiently. A cornerstone CS subject.",
  "Data Structures (in C)": "The same core data structures (arrays, lists, trees, graphs), taught in C — the version non-CS branches like ECE usually get.",
  "Object Oriented Programming (Java)": "Building software with classes, objects, inheritance and polymorphism, usually in Java — how real applications are structured.",
  "Object Oriented Programming": "Building software with classes, objects, inheritance and polymorphism — the way most real-world software is organised.",
  "Computer Organization & Architecture": "How a computer works under the hood — CPU, memory, instruction sets and how your code becomes hardware operations.",
  "Computer Organization": "How a computer works under the hood — CPU, memory and how instructions actually execute on hardware.",
  "Discrete Mathematical Structures": "Logic, sets, relations, combinatorics and graph theory — the math that underpins algorithms and proofs.",
  "Discrete Mathematics": "Logic, sets, relations and graph theory — the mathematical foundation behind algorithms and computer science.",
  "Discrete Mathematics & Graph Theory": "Logic and sets with a deeper focus on graphs and networks — heavily used in AI search and ML.",
  "Digital Design & Logic": "Logic gates, boolean algebra and circuits — designing the digital building blocks inside every processor.",
  "Digital Design": "Logic gates, boolean algebra and combinational/sequential circuits — the basics of digital hardware.",
  "Digital System Design": "Designing digital circuits and systems with logic gates, flip-flops and HDLs — the hardware side of computing.",
  "Design & Analysis of Algorithms": "Designing efficient algorithms (sorting, searching, graphs, dynamic programming) and proving how fast they run. Core to coding interviews.",
  "Operating Systems": "How an OS manages processes, memory, files and devices — scheduling, concurrency and the software that runs all other software.",
  "Database Management Systems": "Designing and querying databases with SQL, plus how data is stored, indexed and kept consistent.",
  "Microcontrollers & Embedded Systems": "Programming tiny computers (microcontrollers) that live inside devices — the bridge between software and hardware.",
  "Microcontrollers (ARM)": "Programming ARM microcontrollers close to the metal — interfacing sensors, timers and peripherals.",
  "Microcontrollers": "Programming small embedded chips to control sensors, motors and devices.",
  "Probability & Statistics": "Randomness, distributions and statistical inference — essential for ML, data science and reasoning under uncertainty.",
  "Computer Networks": "How data travels across the internet — protocols, TCP/IP, routing and the layered model behind every connection.",
  "Automata Theory & Computability": "Formal models of computation — finite automata, grammars and what computers can and can't solve, in principle.",
  "Automata Theory": "Finite automata, formal languages and the theoretical limits of computation.",
  "Software Engineering": "How real software is planned, built and maintained by teams — requirements, design, testing and models like Agile.",
  "Artificial Intelligence & ML (intro)": "A first look at AI and machine learning — search, knowledge representation and how machines learn from data.",
  "Artificial Intelligence": "Search, logic, knowledge representation and intelligent agents — the foundations of AI before deep learning.",
  "System Software & Compiler Design": "How compilers turn your code into machine instructions — lexing, parsing and code generation, plus assemblers and loaders.",
  "Machine Learning": "Teaching computers to learn patterns from data — regression, classification, clustering and model evaluation. The core ML course.",
  "Web Technologies": "Building websites and web apps — HTML, CSS, JavaScript and how the front-end talks to back-end servers.",
  "Computer Graphics & Visualization": "The math and algorithms behind rendering images, 3D scenes and animations on screen.",
  "Big Data Analytics": "Processing huge datasets that don't fit on one machine, using tools like Hadoop and Spark.",
  "Big Data Analytics (Hadoop/Spark)": "Storing and crunching massive datasets across clusters using Hadoop and Spark.",
  "Cloud Computing": "How services run on AWS/Azure/GCP — virtualization, scaling and deploying applications on rented infrastructure.",
  "Cryptography & Network Security": "Encryption, hashing and protocols that keep data private and secure as it moves across networks.",
  "Internet of Things": "Connecting everyday devices and sensors to the internet, and the platforms that collect their data.",
  "Project Phase I": "The first half of your final-year project — choosing a problem, researching it and designing a solution.",
  "Major Project": "Your capstone: building and demonstrating a complete working project over the final semester.",
  "Major Project (AI focused)": "Capstone project centred on an AI/ML problem — from dataset to a working model.",
  "Major Project (data focused)": "Capstone project centred on a data problem — pipelines, analysis and insight from real data.",
  "Major Project (security focused)": "Capstone project centred on a security problem — building or safely breaking a system.",
  "Internship / Industry Practice": "Time spent working in a real company to apply your skills before you graduate.",
  "Internship": "A stint working in industry to gain real-world experience before graduating.",

  // —— AI / ML ——
  "Foundations of Data Science / Python": "An intro to the data-science workflow in Python — loading, cleaning and exploring data with NumPy and Pandas.",
  "Linear Algebra & Probability for AI": "Vectors, matrices and probability — the exact math that deep learning and ML models are built on.",
  "Data Visualization": "Turning data into clear charts and dashboards that reveal patterns and tell a story.",
  "Deep Learning & Neural Networks": "Neural networks that power modern AI — CNNs, RNNs and how models learn from large datasets.",
  "Natural Language Processing": "Teaching machines to understand and generate human language — the tech behind chatbots, translation and search.",
  "Reinforcement Learning": "Training agents to make decisions by trial and reward — the approach behind game-playing and robotics AI.",
  "Generative AI / Advanced ML": "How models like GPT and diffusion generate text and images, plus advanced ML techniques.",

  // —— data science ——
  "Statistics & Probability": "Distributions, hypothesis testing and inference — the statistical core of data science.",
  "Python for Data Science": "Using Python with Pandas, NumPy and scikit-learn to work with data from start to finish.",
  "Data Mining & Warehousing": "Finding patterns in large datasets and designing the warehouses that store analytical data.",
  "Linear Algebra & Optimization": "Matrices and optimization methods — the math that makes models actually learn.",
  "Data Visualization & Storytelling": "Designing charts and narratives that turn analysis into decisions people understand.",
  "Exploratory Data Analysis": "The detective phase of data science — summarising, plotting and questioning data before modelling.",
  "Deep Learning": "Neural networks for images, text and more — the engine behind modern AI.",
  "Statistical Inference": "Drawing reliable conclusions from data using probability, estimation and hypothesis testing.",
  "Predictive Analytics": "Using historical data to forecast future outcomes with statistical and ML models.",
  "NoSQL & Data Engineering": "Non-relational databases and the pipelines that move and prepare data at scale.",
  "Time Series & Business Analytics": "Analysing data over time (sales, demand, trends) to drive business decisions.",

  // —— cyber security ——
  "Network Configuration & Management": "Setting up and running networks — routers, switches, addressing — and keeping traffic flowing securely.",
  "Introduction to Blockchain": "How blockchains work — distributed ledgers, consensus and the basics behind crypto and smart contracts.",
  "Number Theory & Cryptography Basics": "The math behind encryption — primes, modular arithmetic and why codes are hard to break.",
  "Cryptography": "The science of encrypting information — symmetric and public-key encryption, hashing and digital signatures.",
  "Digital Forensics": "Recovering and analysing digital evidence after an incident — the CSI of computers.",
  "Network Security & Cyber Defense": "Defending networks from attacks — firewalls, intrusion detection and secure architecture.",
  "Ethical Hacking & Penetration Testing": "Legally attacking systems to find weaknesses before criminals do — the offensive side of security.",
  "Web & Application Security": "Finding and fixing vulnerabilities in websites and apps — injection, XSS and secure coding.",
  "Malware Analysis & Threat Intelligence": "Dissecting malicious software and tracking attacker behaviour to defend against it.",
  "Cloud & IoT Security": "Securing cloud services and connected devices, which each have very different attack surfaces.",
  "Cyber Law & Security Governance": "The legal and policy side of security — laws, compliance and how organisations manage risk.",
  "Secure Software Engineering": "Building software that's safe by design, with security baked into every stage.",

  // —— ISE specific ——
  "Information Systems & Management": "How organisations use IT systems to run and make decisions — the business-facing side of computing.",
  "Data Communication": "How data is encoded, transmitted and received reliably across physical media and links.",
  "Information & Network Security": "Protecting data and networks — encryption, access control and common attacks.",
  "Storage Area Networks / Data Mgmt": "How large-scale storage is designed and managed — SANs, backups and keeping data available.",
  "Software Architecture": "Designing the high-level structure of large software systems — patterns, components and trade-offs.",

  // —— ECE ——
  "Network Analysis": "Analysing electrical circuits and networks — the foundational theory for all electronics.",
  "Electronic Devices & Circuits": "How diodes, transistors and amplifiers work, and how to build circuits with them.",
  "Engineering Mathematics III": "Transforms, complex analysis and numerical methods used heavily in signals and communication.",
  "Analog Circuits": "Designing amplifiers, filters and op-amp circuits that work with continuous signals.",
  "Signals & Systems": "The math of signals and how systems transform them — the gateway to DSP and communication.",
  "Control Systems": "Keeping systems stable and on-target using feedback — from cruise control to robotics.",
  "Engineering Mathematics IV": "Probability, statistics and transforms applied to communication and signal problems.",
  "Digital Signal Processing": "Processing signals (audio, images, sensor data) digitally — filtering, transforms and the FFT.",
  "Analog & Digital Communication": "How information is sent over distances — modulation, noise, and both analog and digital schemes.",
  "Electromagnetic Field Theory": "Maxwell's equations and how electric and magnetic fields propagate — the physics behind antennas and wireless.",
  "Operating Systems / Computer Networks": "A CS crossover course covering the basics of operating systems and how networks move data.",
  "VLSI Design": "Designing the integrated circuits inside chips — the booming semiconductor field.",
  "Microwaves & Antennas": "High-frequency signals and antenna design — how wireless and radar systems actually transmit.",
  "Embedded Systems": "Designing hardware-software systems that live inside devices, from cars to medical equipment.",
  "Digital Communication": "Sending data as bits over a channel reliably — coding, modulation and error correction.",
  "Wireless & Mobile Communication": "How phones and wireless networks work — cellular systems, 4G/5G and signal handling.",
  "VLSI / Verilog Design": "Describing and designing chip logic using the Verilog hardware language — practical VLSI design.",
  "Information Theory & Coding": "The limits of compressing and reliably sending information — Shannon's theory and error-correcting codes.",
  "IoT & Wireless Sensor Networks": "Networks of small connected sensors and the systems that gather and act on their data.",

  // —— EEE ——
  "Electric Circuit Analysis": "Analysing AC and DC circuits — the core theory behind all electrical engineering.",
  "Transform Calculus & Numerical Methods": "Laplace/Fourier transforms and numerical techniques used to solve engineering equations.",
  "Electrical Machines I": "How motors and generators work — DC machines and transformers that convert energy.",
  "Electrical Machines II": "AC machines — the induction and synchronous motors that drive most of industry.",
  "Power Generation & Distribution": "How electricity is generated and delivered from power plants all the way to your home.",
  "Analog Electronics": "Amplifiers, op-amps and analog circuit design.",
  "Power Systems Analysis": "Modelling and analysing the electrical grid — load flow, faults and stability.",
  "Power Electronics": "Converting and controlling electrical power with semiconductor devices — the tech behind EV chargers and inverters.",
  "Switchgear & Protection": "The equipment that protects the grid from faults — circuit breakers, relays and safety systems.",
  "Electric Drives & Control": "Controlling motor speed and torque precisely — the heart of industrial automation and EVs.",
  "Renewable / Non-conventional Energy": "Solar, wind and other clean energy sources and how they connect to the grid.",
  "High Voltage Engineering": "Generating, measuring and insulating the very high voltages used in power transmission.",
  "Power System Operation & Control": "Keeping the grid balanced and stable in real time as demand changes.",
  "Electrical Estimation & Smart Grid": "Costing electrical installations and modernising the grid with smart, two-way technology.",
  "Electric Vehicles & Storage": "EV powertrains, batteries and energy storage — one of the fastest-growing areas in EEE."
};
