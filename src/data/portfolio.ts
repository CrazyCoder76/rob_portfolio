export interface Project {
  id: string;
  title: string;
  company: string;
  summary: string;
  technologies: string[];
  executiveSummary: string;
  businessProblem: string;
  solution: string;
  architectureOverview: string;
  keyResponsibilities: string[];
  engineeringChallenges: string[];
  businessImpact: string[];
  lessonsLearned: string[];
}

export interface Experience {
  company: string;
  role: string;
  dates: string;
  projectTitle: string;
  projectSummary: string;
  responsibilities: string[];
  technologies: string[];
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export const personalInfo = {
  name: "Robert N.",
  title: "Senior AI Engineer",
  email: "robertnecessary1015@gmail.com",
  phone: "+1 6507613437",
  linkedin: "https://www.linkedin.com/in/robert-n-1492a0418/",
  github: "https://github.com/CrazyCoder76",
  resumePath: "/Robert.pdf",
  resumeDownloadName: "Robert_N_Resume.pdf",
};

export const professionalSummary =
  "Senior Machine Learning Engineer with 10+ years of experience designing, building, and operating production AI systems at scale. Proven track record delivering end-to-end ML platforms, real-time inference services, and distributed backend infrastructure at Nike, Bloomberg, and Stripe. Combines deep technical expertise in machine learning, MLOps, and cloud-native engineering with a leadership mindset focused on reliability, mentorship, and cross-functional delivery.";

export const aboutContent = {
  paragraphs: [
    "I am a Senior AI Engineer with over a decade of experience spanning machine learning engineering, production AI systems, and large-scale backend development. My career has progressed from enterprise healthcare software at HCA Healthcare through high-throughput payment infrastructure at Stripe, quantitative ML at Bloomberg, and personalized recommendation systems at Nike.",
    "I specialize in translating complex business requirements into reliable, measurable engineering outcomes — from feature pipelines and model training to low-latency serving, monitoring, and continuous improvement in production.",
  ],
  focusAreas: [
    "Machine Learning Engineering",
    "Production AI Systems",
    "Distributed Systems",
    "MLOps",
    "Backend Engineering",
    "Cloud Infrastructure",
    "Technical Leadership",
  ],
};

export const experiences: Experience[] = [
  {
    company: "Nike",
    role: "Senior Machine Learning Engineer",
    dates: "Apr 2024 – Jun 2026",
    projectTitle: "Real-Time Product Recommendation & Personalization Platform",
    projectSummary:
      "Developed and productionized a scalable machine learning recommendation platform for Nike's digital commerce ecosystem, delivering personalized product recommendations using customer behavior, product metadata, and purchase history.",
    responsibilities: [
      "Designed, developed, and deployed end-to-end machine learning pipelines for data ingestion, feature engineering, model training, evaluation, and production deployment.",
      "Built deep learning recommendation models using collaborative filtering, embedding-based learning, and user-item interaction data to improve personalization accuracy.",
      "Developed real-time feature pipelines and low-latency inference services for online recommendation APIs.",
      "Automated model retraining, validation, versioning, and deployment using MLOps best practices and CI/CD pipelines.",
      "Optimized model performance through feature engineering, hyperparameter tuning, offline evaluation, and A/B testing.",
      "Implemented model monitoring, drift detection, logging, and performance metrics to ensure production reliability.",
      "Collaborated with Data Scientists, Product Managers, Data Engineers, and Backend Engineers to deliver scalable machine learning solutions.",
      "Improved scalability and system reliability by optimizing distributed data processing, model serving infrastructure, and cloud-based deployment.",
      "Mentored engineers through code reviews, technical design discussions, and machine learning best practices.",
    ],
    technologies: [
      "Python",
      "PyTorch",
      "TensorFlow",
      "Apache Spark",
      "Kafka",
      "Airflow",
      "Docker",
      "Kubernetes",
      "AWS",
      "PostgreSQL",
    ],
  },
  {
    company: "Bloomberg",
    role: "Machine Learning Engineer",
    dates: "Aug 2022 – Apr 2024",
    projectTitle: "Financial Intelligence & Market Prediction Platform",
    projectSummary:
      "Developed production-grade machine learning solutions to analyze financial market data, news, and alternative datasets for predictive analytics and investment insights.",
    responsibilities: [
      "Developed end-to-end machine learning pipelines for data ingestion, feature engineering, model training, evaluation, and deployment.",
      "Built predictive models using time-series forecasting, gradient boosting, and deep learning techniques to improve market trend prediction.",
      "Engineered features from structured market data, financial news, and alternative datasets.",
      "Developed real-time inference services for low-latency prediction APIs used by internal analytics platforms.",
      "Automated model retraining, validation, and deployment using MLOps best practices.",
      "Implemented model monitoring, performance tracking, and drift detection to maintain prediction quality.",
      "Optimized distributed data processing workflows for large-scale financial datasets.",
      "Collaborated with quantitative researchers, data engineers, and software engineers to deliver production ML solutions.",
    ],
    technologies: [
      "Python",
      "PyTorch",
      "TensorFlow",
      "XGBoost",
      "Apache Spark",
      "Kafka",
      "Airflow",
      "Docker",
      "Kubernetes",
      "AWS",
      "PostgreSQL",
    ],
  },
  {
    company: "Stripe",
    role: "Senior Software Engineer",
    dates: "Oct 2018 – Jul 2022",
    projectTitle: "Global Payment Processing & Fraud Detection Platform",
    projectSummary:
      "Designed and developed scalable backend services supporting high-volume payment processing, fraud detection, and merchant integrations across Stripe's global platform.",
    responsibilities: [
      "Designed and implemented highly available microservices for payment processing and transaction lifecycle management.",
      "Built RESTful APIs and event-driven services supporting millions of payment transactions.",
      "Developed fraud detection services integrating machine learning risk scores into payment authorization workflows.",
      "Optimized PostgreSQL database performance through query tuning, indexing, and schema optimization.",
      "Built asynchronous processing pipelines using Kafka and distributed messaging patterns.",
      "Implemented CI/CD pipelines, automated testing, and observability using logging, metrics, and distributed tracing.",
      "Collaborated with product managers and cross-functional engineering teams to deliver secure, scalable payment solutions.",
      "Mentored software engineers through code reviews, system design discussions, and technical leadership.",
    ],
    technologies: [
      "Java",
      "Kotlin",
      "Spring Boot",
      "Kafka",
      "PostgreSQL",
      "Redis",
      "Kubernetes",
      "Docker",
      "AWS",
      "Terraform",
      "REST APIs",
      "gRPC",
    ],
  },
  {
    company: "HCA Healthcare",
    role: "Software Engineer",
    dates: "Sep 2015 – Sep 2018",
    projectTitle: "Clinical Data Integration & Healthcare Analytics Platform",
    projectSummary:
      "Developed enterprise healthcare applications integrating electronic health record systems, clinical data, and hospital operational workflows.",
    responsibilities: [
      "Developed backend services for healthcare applications using Java and Spring Framework.",
      "Designed RESTful APIs integrating electronic health record systems and third-party healthcare platforms.",
      "Built ETL pipelines for processing clinical and operational healthcare data.",
      "Implemented secure authentication and role-based access control following healthcare security standards.",
      "Optimized SQL queries and database schemas for high-volume clinical data processing.",
      "Developed automated testing and deployment pipelines to improve software quality and release efficiency.",
      "Collaborated with clinicians, business analysts, and engineering teams to translate healthcare requirements into scalable software solutions.",
      "Resolved production issues, improved application performance, and participated in system architecture enhancements.",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "REST APIs",
      "SQL Server",
      "Oracle",
      "Hibernate",
      "JavaScript",
      "AngularJS",
      "Jenkins",
      "Docker",
      "Git",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "nike-recommendation",
    title: "Real-Time Product Recommendation & Personalization Platform",
    company: "Nike",
    summary:
      "Scalable ML recommendation platform delivering personalized product recommendations across Nike's digital commerce ecosystem with real-time inference and automated retraining.",
    technologies: [
      "Python",
      "PyTorch",
      "TensorFlow",
      "Apache Spark",
      "Kafka",
      "Airflow",
      "Kubernetes",
      "AWS",
      "PostgreSQL",
    ],
    executiveSummary:
      "Led the design and productionization of Nike's real-time product recommendation platform, enabling personalized shopping experiences across digital channels. The system processes customer behavior, product metadata, and purchase history to deliver low-latency recommendations at scale.",
    businessProblem:
      "Nike's digital commerce platform required a unified recommendation system capable of personalizing product discovery across web and mobile channels. Legacy approaches lacked real-time responsiveness, consistent model governance, and the infrastructure to support continuous learning from evolving customer behavior.",
    solution:
      "Built an end-to-end ML platform encompassing batch and streaming feature pipelines, embedding-based recommendation models, real-time inference APIs, and automated retraining workflows. Integrated MLOps practices for model versioning, validation gates, and production monitoring.",
    architectureOverview:
      "The platform follows a lambda architecture pattern: streaming pipelines ingest real-time user interactions via Kafka, while batch pipelines compute aggregate features in Spark. Feature stores feed both offline training and online serving layers. Trained models deploy to Kubernetes-hosted inference services behind API gateways, with Airflow orchestrating retraining and CI/CD-managed promotion workflows.",
    keyResponsibilities: [
      "Architected end-to-end ML pipelines from data ingestion through production deployment.",
      "Built collaborative filtering and embedding-based recommendation models.",
      "Developed real-time feature pipelines and low-latency inference services.",
      "Established MLOps workflows for retraining, validation, and model versioning.",
      "Implemented monitoring, drift detection, and A/B testing frameworks.",
      "Mentored engineers on ML engineering best practices.",
    ],
    engineeringChallenges: [
      "Balancing recommendation freshness with inference latency under peak traffic.",
      "Designing feature pipelines that remain consistent between offline training and online serving.",
      "Scaling distributed training and serving infrastructure cost-effectively on AWS.",
      "Establishing reliable model evaluation beyond offline metrics through rigorous A/B testing.",
    ],
    businessImpact: [
      "Enabled personalized product discovery across Nike's digital commerce channels.",
      "Improved recommendation relevance through continuous model iteration and experimentation.",
      "Increased platform reliability with production-grade monitoring and automated retraining.",
      "Accelerated ML delivery through standardized pipelines and cross-team collaboration.",
    ],
    lessonsLearned: [
      "Feature consistency between training and serving is the foundation of reliable ML systems.",
      "Investing early in observability and drift detection prevents costly production regressions.",
      "Close collaboration between ML engineers, data engineers, and product teams is essential for measurable business outcomes.",
    ],
  },
  {
    id: "bloomberg-market-prediction",
    title: "Financial Intelligence & Market Prediction Platform",
    company: "Bloomberg",
    summary:
      "Production ML platform analyzing financial market data, news, and alternative datasets for predictive analytics and real-time investment insights.",
    technologies: [
      "Python",
      "PyTorch",
      "TensorFlow",
      "XGBoost",
      "Apache Spark",
      "Kafka",
      "Airflow",
      "Kubernetes",
      "AWS",
      "PostgreSQL",
    ],
    executiveSummary:
      "Developed production-grade machine learning solutions at Bloomberg to analyze structured market data, financial news, and alternative datasets. Built scalable pipelines and inference services supporting quantitative research and internal analytics platforms.",
    businessProblem:
      "Financial analysts and quantitative researchers needed timely, reliable predictive signals derived from heterogeneous data sources — market feeds, news streams, and alternative datasets — with strict latency and accuracy requirements for decision-making workflows.",
    solution:
      "Engineered end-to-end ML pipelines combining time-series forecasting, gradient boosting, and deep learning models. Delivered real-time inference APIs and automated retraining workflows with comprehensive monitoring for production reliability.",
    architectureOverview:
      "Data ingestion layers consume market feeds and news via Kafka streams, with Spark-based batch processing for historical feature computation. Feature engineering pipelines transform structured and unstructured inputs into model-ready tensors. Model training runs on distributed compute with experiment tracking; serving layers expose low-latency REST APIs backed by Kubernetes deployments and PostgreSQL for metadata storage.",
    keyResponsibilities: [
      "Built end-to-end ML pipelines for financial data ingestion and model deployment.",
      "Developed predictive models using time-series, gradient boosting, and deep learning.",
      "Engineered features from market data, news, and alternative datasets.",
      "Delivered real-time inference services for internal analytics platforms.",
      "Implemented model monitoring, drift detection, and automated retraining.",
    ],
    engineeringChallenges: [
      "Integrating heterogeneous data sources with varying freshness and quality.",
      "Meeting strict latency requirements for real-time prediction APIs.",
      "Handling large-scale financial datasets with efficient distributed processing.",
      "Maintaining model quality amid shifting market regimes and data drift.",
    ],
    businessImpact: [
      "Enabled data-driven investment insights through production ML predictions.",
      "Reduced time-to-deployment for new predictive models via standardized MLOps pipelines.",
      "Improved prediction reliability through continuous monitoring and retraining.",
      "Strengthened collaboration between ML engineers and quantitative researchers.",
    ],
    lessonsLearned: [
      "Financial ML demands rigorous offline evaluation aligned with domain-specific metrics.",
      "Data quality and timeliness often matter more than model complexity.",
      "Modular pipeline design accelerates iteration when market conditions change rapidly.",
    ],
  },
  {
    id: "stripe-fraud-detection",
    title: "Global Payment Processing & Fraud Detection Platform",
    company: "Stripe",
    summary:
      "High-availability backend services for global payment processing, fraud detection, and merchant integrations handling millions of transactions.",
    technologies: [
      "Java",
      "Kotlin",
      "Spring Boot",
      "Kafka",
      "PostgreSQL",
      "Redis",
      "Kubernetes",
      "AWS",
      "Terraform",
      "gRPC",
    ],
    executiveSummary:
      "Designed and built scalable microservices at Stripe supporting high-volume payment processing and fraud detection. Integrated ML risk scores into authorization workflows while optimizing platform reliability, throughput, and developer experience.",
    businessProblem:
      "Stripe's payment platform required highly available services capable of processing millions of transactions with sub-second authorization decisions, integrating ML-based fraud signals without compromising latency or merchant experience.",
    solution:
      "Implemented event-driven microservices architecture with Kafka-based async processing, ML-integrated fraud detection services, and optimized PostgreSQL schemas. Established CI/CD, observability, and distributed tracing for production reliability.",
    architectureOverview:
      "Payment lifecycle flows through stateless microservices exposed via REST and gRPC APIs. Kafka handles event propagation between authorization, settlement, and fraud scoring services. ML risk models integrate at the authorization layer with Redis caching for hot-path optimization. Infrastructure runs on Kubernetes with Terraform-managed AWS resources.",
    keyResponsibilities: [
      "Designed highly available microservices for payment processing and transaction lifecycle.",
      "Built RESTful and event-driven services supporting millions of transactions.",
      "Integrated ML fraud detection scores into authorization workflows.",
      "Optimized PostgreSQL performance through query tuning and schema design.",
      "Implemented CI/CD, observability, and distributed tracing.",
      "Mentored engineers through code reviews and system design discussions.",
    ],
    engineeringChallenges: [
      "Maintaining sub-second authorization latency while integrating ML scoring.",
      "Ensuring exactly-once semantics and idempotency across distributed payment flows.",
      "Scaling PostgreSQL for high-volume transactional workloads.",
      "Building observability into complex, multi-service payment pipelines.",
    ],
    businessImpact: [
      "Supported millions of payment transactions with high availability.",
      "Reduced fraud losses through ML-integrated risk scoring in authorization.",
      "Improved platform reliability and transaction throughput.",
      "Enhanced developer experience through standardized CI/CD and service patterns.",
    ],
    lessonsLearned: [
      "Payment systems demand idempotency and careful error handling at every layer.",
      "Observability is non-negotiable for debugging distributed financial workflows.",
      "Strong database design and query optimization pay dividends at scale.",
    ],
  },
  {
    id: "hca-clinical-integration",
    title: "Clinical Data Integration & Healthcare Analytics Platform",
    company: "HCA Healthcare",
    summary:
      "Enterprise healthcare platform integrating EHR systems, clinical data, and hospital workflows with secure APIs and ETL pipelines.",
    technologies: [
      "Java",
      "Spring Boot",
      "REST APIs",
      "SQL Server",
      "Oracle",
      "Hibernate",
      "AngularJS",
      "Jenkins",
      "Docker",
    ],
    executiveSummary:
      "Built enterprise healthcare applications at HCA Healthcare integrating electronic health records, clinical data, and operational workflows. Delivered secure, scalable backend services improving data accessibility and interoperability across hospital systems.",
    businessProblem:
      "Healthcare organizations needed integrated systems connecting disparate EHR platforms, clinical datasets, and operational workflows while maintaining strict security, compliance, and data accessibility for clinicians and analysts.",
    solution:
      "Developed Java-based backend services with RESTful API integrations, ETL pipelines for clinical data processing, and role-based access control aligned with healthcare security standards. Implemented automated testing and deployment pipelines.",
    architectureOverview:
      "Service-oriented architecture with Spring Boot microservices exposing REST APIs for EHR integration and clinical data access. ETL pipelines extract and transform data from SQL Server and Oracle databases. Frontend applications built with AngularJS consume backend services. Jenkins-managed CI/CD pipelines deploy containerized services.",
    keyResponsibilities: [
      "Developed backend services using Java and Spring Framework.",
      "Designed RESTful APIs for EHR and third-party healthcare integrations.",
      "Built ETL pipelines for clinical and operational data processing.",
      "Implemented secure authentication and role-based access control.",
      "Optimized SQL queries and database schemas for clinical data volumes.",
      "Collaborated with clinicians and analysts to translate requirements into software.",
    ],
    engineeringChallenges: [
      "Integrating heterogeneous EHR systems with inconsistent data formats.",
      "Meeting healthcare security and compliance requirements.",
      "Processing high-volume clinical data with performant SQL operations.",
      "Translating complex clinical workflows into reliable software abstractions.",
    ],
    businessImpact: [
      "Improved data accessibility and reporting across healthcare systems.",
      "Enhanced interoperability between EHR platforms and internal applications.",
      "Increased software quality through automated testing and deployment.",
      "Supported clinicians and analysts with reliable, secure data access.",
    ],
    lessonsLearned: [
      "Healthcare software requires deep stakeholder collaboration with clinical and business teams.",
      "Security and compliance must be embedded in architecture, not added afterward.",
      "Clear data models and API contracts are critical when integrating legacy systems.",
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    name: "Machine Learning",
    skills: [
      "Deep Learning",
      "Collaborative Filtering",
      "Embedding Models",
      "Time-Series Forecasting",
      "Gradient Boosting",
      "Recommendation Systems",
      "Feature Engineering",
      "Model Evaluation",
      "A/B Testing",
    ],
  },
  {
    name: "MLOps",
    skills: [
      "Model Training Pipelines",
      "Automated Retraining",
      "Model Versioning",
      "Drift Detection",
      "Model Monitoring",
      "CI/CD for ML",
      "Experiment Tracking",
      "Feature Stores",
    ],
  },
  {
    name: "Backend",
    skills: [
      "Microservices",
      "REST APIs",
      "gRPC",
      "Event-Driven Architecture",
      "Spring Boot",
      "API Design",
      "System Design",
    ],
  },
  {
    name: "Distributed Systems",
    skills: [
      "Apache Kafka",
      "Apache Spark",
      "Async Processing",
      "Message Queues",
      "Stream Processing",
      "High Availability",
    ],
  },
  {
    name: "Cloud",
    skills: [
      "AWS",
      "Kubernetes",
      "Docker",
      "Terraform",
      "Cloud Deployment",
      "Infrastructure as Code",
    ],
  },
  {
    name: "Programming Languages",
    skills: ["Python", "Java", "Kotlin", "JavaScript", "SQL"],
  },
  {
    name: "Databases",
    skills: ["PostgreSQL", "Redis", "SQL Server", "Oracle"],
  },
  {
    name: "Frameworks & Tools",
    skills: [
      "PyTorch",
      "TensorFlow",
      "XGBoost",
      "Airflow",
      "Hibernate",
      "Jenkins",
      "Git",
    ],
  },
];

export const education = {
  institution: "Cornell University",
  dates: "2009 – 2013",
  degree: "Bachelor's Degree",
  field: "Computer Science",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
