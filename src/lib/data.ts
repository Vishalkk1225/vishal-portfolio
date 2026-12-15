// ---------------------------------------------------------------------------
// Single source of truth for all portfolio content.
// Update this file to add new projects, roles, certifications, etc. — every
// section on the site reads from here, so nothing needs to be touched twice.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Vishal K K",
  titles: [
    "AI & Data Science Graduate",
    "Data Analyst",
    "Machine Learning Enthusiast",
  ],
  tagline:
    "Transforming data into actionable insights through analytics, machine learning, and business intelligence.",
  location: "Coimbatore, Tamil Nadu, India",
  email: "vishalkk1225@gmail.com",
  phone: "+91 9629678299",
  linkedin: "https://www.linkedin.com/in/vishalkk1225",
  github: "https://github.com/Vishalkk1225",
  githubUsername: "Vishalkk1225",
  photo: "/images/vishal-profile.jpg",
  resume: "/resume/Vishal_KK_Resume.pdf",
  summary:
    "Artificial Intelligence and Data Science graduate with knowledge of Python, machine learning, and data analytics. Experienced in academic AI projects, predictive modelling, and data analysis, with previous industry experience as a Junior Analyst at Objectways Technologies. Passionate about exploring emerging technologies and developing intelligent solutions to real-world problems.",
};

export const education = [
  {
    degree: "B.Tech, Artificial Intelligence and Data Science",
    institution: "Tamilnadu College of Engineering",
    location: "Coimbatore, India",
    period: "2022 – 2026",
    detail: "CGPA: 7.8 / 10",
  },
  {
    degree: "Class XII",
    institution: "State Board",
    location: "Tamil Nadu, India",
    period: "2022",
    detail: "80.5%",
  },
  {
    degree: "Class X",
    institution: "State Board",
    location: "Tamil Nadu, India",
    period: "2020",
    detail: "92%",
  },
];

export const experience = [
   {
    role: "Junior Analyst",
    org: "Objectways Technologies",
    location: "Coimbatore, India",
    period: "Aug 2026 – Nov 2026",
    points: [
      "Demonstrated analytical thinking, problem-solving skills, and dedication while handling assigned responsibilities as a Junior Analyst.",
      "Strengthened professional communication, teamwork, and collaboration skills while working with colleagues in a professional environment.",
    ],
    tags: ["Python", "Data Visualization", "Data Analytics", "Data Preprocessing"],
  },
  {
    role: "Machine Learning Intern",
    org: "Synovers",
    location: "Coimbatore, India",
    period: "Jul 2025 – Aug 2025",
    points: [
      "Developed and trained machine learning models in Python and Scikit-learn for predictive analytics tasks.",
      "Handled the full preprocessing pipeline — cleaning, feature engineering, and model evaluation — using standard classification metrics.",
    ],
    tags: ["Python", "Scikit-learn", "Predictive Analytics", "Feature Engineering"],
  },
  {
    role: "Data Science Intern",
    org: "Emglitz Technologies",
    location: "India",
    period: "Aug 2025 – Sep 2025",
    points: [
      "Built a credit card fraud detection model using classification algorithms and predictive analytics.",
      "Ran exploratory data analysis and evaluated models against accuracy, precision, recall, and F1-score.",
    ],
    tags: ["EDA", "Classification", "Fraud Detection", "Model Evaluation"],
  },
];

export const achievements = [
  {
    title: "IEEE International Conference — Research Paper",
    detail:
      "Research paper accepted for presentation, covering the cognitive-aware personalized learning framework.",
    year: "2026",
  },
  {
    title: "Placement Drive Coordinator",
    detail: "Led and coordinated a college placement drive with 300+ student participants.",
    year: "2025",
  },
];

export const certifications = [
  {
    name: "GenAI Powered Data Analytics Job Simulation",
    issuer: "Forage",
    year: "2025",
  },
  {
    name: "Data Analytics",
    issuer: "QSpiders",
    year: "2025",
  },
  {
    name: "Machine Learning with Python",
    issuer: "Coursera",
    year: "2025",
  },
];

export type Project = {
  slug: string;
  title: string;
  category: string;
  oneLiner: string;
  problem: string;
  solution: string;
  workflow: string[];
  features: string[];
  stack: string[];
  challenges: string;
  results: string;
  impact: string;
  metric?: { value: string; label: string };
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "cognitive-aware-learning",
    title: "Cognitive-Aware AI Framework for Personalized Learning Support",
    category: "Applied AI",
    oneLiner:
      "An adaptive learning platform that reads behavioral signals and recommends what a learner should study next.",
    problem:
      "Generic e-learning platforms push the same content sequence to every learner, regardless of how they're actually engaging with the material.",
    solution:
      "Built a recommendation layer on top of behavioral tracking — attention patterns, response latency, and error types — to adapt content difficulty and sequencing per learner in real time.",
    workflow: [
      "Capture learner interaction signals during a session",
      "Score cognitive load and engagement per topic",
      "Rank next-best content using a recommendation engine",
      "Serve the adapted sequence back through the app",
    ],
    features: [
      "Real-time behavioral analysis",
      "Adaptive difficulty engine",
      "Personalized recommendation feed",
      "Session-level engagement scoring",
    ],
    stack: ["Python", "Machine Learning", "Recommendation Systems", "Real-time Processing"],
    challenges:
      "Balancing responsiveness with stability — the system needed to adapt quickly without whiplashing a learner between difficulty levels on noisy signals.",
    results:
      "Research findings from this project were accepted for presentation at an IEEE International Conference.",
    impact:
      "Demonstrates a path toward learning tools that adjust to the student instead of the other way around.",
  },
  {
    slug: "credit-default-prediction",
    title: "Credit Default Prediction",
    category: "Financial ML",
    oneLiner: "Predicting loan default risk from historical financial data at 89% accuracy.",
    problem:
      "Lenders need a reliable, early read on which applicants are likely to default, using only the financial history available at application time.",
    solution:
      "Trained and compared four classification approaches — Logistic Regression, Decision Tree, Random Forest, and SVM — selecting the best performer after systematic evaluation.",
    workflow: [
      "Clean and preprocess historical financial records",
      "Engineer features from payment and credit history",
      "Train Logistic Regression, Decision Tree, Random Forest, and SVM models",
      "Evaluate and select on accuracy, precision, recall, and F1",
    ],
    features: [
      "Multi-model comparison pipeline",
      "Feature engineering from raw financial history",
      "Full classification metric evaluation",
    ],
    stack: ["Python", "Scikit-learn", "Random Forest", "Decision Tree", "SVM", "Logistic Regression"],
    challenges:
      "The dataset was imbalanced toward non-default cases, which meant accuracy alone was a misleading metric — precision and recall on the minority class mattered more.",
    results: "Best model reached 89% classification accuracy on held-out data.",
    impact: "Reduces lending risk exposure by flagging high-risk applicants before approval.",
    metric: { value: "89%", label: "Accuracy" },
    github: "https://github.com/Vishalkk1225",
  },
  {
    slug: "diversity-bias-audit",
    title: "Diversity Bias Audit in Performance Reviews",
    category: "Responsible AI",
    oneLiner: "A fairness-analytics framework that audits performance review data for demographic bias.",
    problem:
      "Performance review outcomes can quietly encode bias across demographic groups, and most HR teams have no systematic way to check for it.",
    solution:
      "Built statistical and ML-based fairness evaluation across demographic groups to surface disparities in review outcomes before they compound into promotion or pay decisions.",
    workflow: [
      "Aggregate performance review data by demographic group",
      "Run exploratory and statistical disparity analysis",
      "Apply fairness evaluation techniques across groups",
      "Report flagged disparities with supporting evidence",
    ],
    features: [
      "Cross-demographic statistical testing",
      "Bias detection scoring",
      "HR-readable disparity reporting",
    ],
    stack: ["Python", "Pandas", "Machine Learning", "Statistical Analysis"],
    challenges:
      "Distinguishing genuine performance variance from bias required careful control for legitimate confounding variables like tenure and role.",
    results: "Delivered a repeatable audit framework rather than a one-off analysis.",
    impact: "Supports more ethical, defensible, data-driven HR decision-making.",
    github: "https://github.com/Vishalkk1225",
  },
  {
    slug: "gene-disease-prediction",
    title: "Gene–Disease Relationship Prediction",
    category: "Healthcare AI",
    oneLiner: "Predicting gene-disease associations from expression data using classical ML.",
    problem:
      "Identifying which genes are associated with a given disease from expression data is a high-dimensional, noisy prediction problem.",
    solution:
      "Combined a MySQL-backed data layer with Random Forest and SVM classifiers trained on gene expression features to predict likely disease associations.",
    workflow: [
      "Structure gene expression data in MySQL",
      "Extract and normalize expression features",
      "Train Random Forest and SVM classifiers",
      "Validate predictions against known associations",
    ],
    features: ["Structured gene expression pipeline", "Multi-model classification", "MySQL-backed storage"],
    stack: ["MySQL", "Random Forest", "SVM", "Gene Expression Analysis"],
    challenges:
      "High-dimensional expression data with relatively few labeled samples made overfitting a constant risk.",
    results: "Produced a working classification pipeline validated against known gene-disease pairs.",
    impact: "A step toward faster, data-driven hypothesis generation in genomic research.",
  },
  {
    slug: "sql-data-warehouse",
    title: "Modern SQL Data Warehouse",
    category: "Data Engineering",
    oneLiner: "A star-schema warehouse built for fast, reliable business reporting.",
    problem:
      "Ad-hoc queries against raw transactional tables are slow and error-prone for recurring business reporting needs.",
    solution:
      "Designed a star-schema warehouse — fact and dimension tables plus an ETL layer — optimized specifically for the reporting queries the business actually runs.",
    workflow: [
      "Model business processes into fact tables",
      "Design supporting dimension tables",
      "Build ETL jobs to populate the warehouse",
      "Optimize schema and indexes for reporting queries",
    ],
    features: ["Star schema design", "ETL pipeline", "Query-optimized indexing"],
    stack: ["SQL", "ETL", "Star Schema", "Query Optimization"],
    challenges:
      "Balancing normalization for data integrity against the denormalization that makes reporting queries fast.",
    results: "Reporting queries that previously spanned multiple raw tables now resolve against a single fact table.",
    impact: "Faster, more reliable business reporting with a schema built to be extended.",
  },
];

export const skillGroups = [
  { group: "Programming", icon: "code", items: ["Python", "SQL"] },
  {
    group: "Machine Learning",
    icon: "brain",
    items: [
      "Scikit-learn", "Classification", "Regression", "Random Forest", "Decision Trees",
      "SVM", "Logistic Regression", "Cross Validation", "Feature Engineering", "Hyperparameter Tuning",
    ],
  },
  {
    group: "Data Analytics & BI",
    icon: "chart",
    items: [
      "Power BI", "Excel", "Data Cleaning", "EDA", "Dashboard Development",
      "KPI Analysis", "Data Visualization", "Data Storytelling",
    ],
  },
  { group: "Libraries", icon: "library", items: ["Pandas", "NumPy", "Matplotlib", "Seaborn"] },
  { group: "Database", icon: "database", items: ["MySQL"] },
  { group: "Tools", icon: "tool", items: ["Git", "GitHub", "VS Code", "PyCharm", "Jupyter Notebook", "Google Colab"] },
  {
    group: "Soft Skills",
    icon: "users",
    items: ["Leadership", "Communication", "Problem Solving", "Critical Thinking", "Business Analysis", "Teamwork"],
  },
];

export const research = {
  title: "Cognitive-Aware AI Framework for Personalized Learning Support",
  venue: "IEEE International Conference",
  status: "Accepted for Presentation",
  year: "2026",
  summary:
    "Presents a behavioral-signal-driven recommendation framework for adapting learning content difficulty and sequencing in real time.",
};

export const faqs = [
  {
    q: "What kind of role are you looking for?",
    a: "Entry-level Data Analyst, Business Analyst, or ML Engineer roles — anywhere I can turn ambiguous data problems into decisions a team can act on.",
  },
  {
    q: "Are you open to relocation?",
    a: "Yes. I'm based in Coimbatore but open to relocating within India, and exploring long-term options abroad for a Master's down the line.",
  },
  {
    q: "What's your strongest technical area right now?",
    a: "Classical ML for tabular data — classification problems especially — paired with the SQL and BI skills to get from raw data to a model to a dashboard someone will actually read.",
  },
  {
    q: "Do you have industry experience?",
    a: "Two internships so far — a Machine Learning internship at Synovers and a Data Science internship at Emglitz Technologies — plus independent projects across HR analytics, healthcare, finance, and EdTech.",
  },
  {
    q: "Can I see your code?",
    a: "Yes — project pages link out to GitHub repositories, and the full contribution history is visible on the GitHub showcase section below.",
  },
];

export const futureGoals = [
  { title: "Deepen ML engineering skills", detail: "Move from notebook-stage modeling into deployable, monitored ML systems." },
  { title: "Master's in Germany", detail: "Targeting a Master's in Data Science / ML / AI, Winter 2027–28 intake." },
  { title: "Ship a production BI tool", detail: "Take a dashboard from prototype to something a real team relies on daily." },
];
