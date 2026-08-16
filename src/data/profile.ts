export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location?: string;
  isCurrent?: boolean;
  type: 'Full-time' | 'Internship' | 'Leadership';
  skills: string[];
  summary: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  field: string;
  focus: string;
  highlight: string;
}

export interface ExpertiseItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  highlights: string[];
  category: 'Core AI' | 'Architecture' | 'Ecosystem';
}

export interface ResearchItem {
  id: string;
  title: string;
  category: string;
  area: string;
  summary: string;
  status: string;
  keywords: string[];
}

export interface AwardItem {
  title: string;
  subtitle: string;
  icon: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  badge: string;
}

export const PROFILE_DATA = {
  name: "Abhishek Raj Permani",
  eyebrow: "AI & Data Science | Speaker | Author | Mentor",
  headline: "Building AI talent, intelligent systems, and future-ready careers.",
  bio: "I help students and professionals transition into Data Science, AI, and ML Engineering through industry-backed guidance, real-world projects, and practical learning.",
  aboutParagraph: "Abhishek works across AI, Data Science, Machine Learning, mentoring, teaching, and community building. With extensive engineering and research experience across leading multinational organizations, he bridges theoretical breakthroughs with production-grade AI systems and scalable architectures.",
  
  technicalAreas: [
    "Large-scale ML deployments",
    "Agentic AI workflows",
    "Classical ML pipelines",
    "Recommendation systems",
    "Predictive modeling",
    "Transformers",
    "Generative AI"
  ],

  stats: [
    { value: "50,000+", label: "Learners Trained", detail: "Across student & professional cohorts" },
    { value: "3", label: "Major Industry Organizations", detail: "Sun King, Jaguar Land Rover, Samsung" },
    { value: "4+", label: "Research / Publication Works", detail: "Transformers, Vision, Time Series & Graphs" },
    { value: "1", label: "Patent", detail: "IoT & AI-enabled assistive smart system" }
  ],

  organizations: [
    { name: "Sun King", role: "Sr. ML Engineer (Manager)", badge: "Present" },
    { name: "Jaguar Land Rover India", role: "Sr. Data Scientist & MLE", badge: "2021 – 2025" },
    { name: "Samsung India", role: "Data Scientist", badge: "2020" }
  ],

  education: [
    {
      institution: "IIT Dhanbad",
      degree: "B.Tech",
      field: "Computer Science & Engineering",
      focus: "Foundations in Algorithms, Computer Systems & Machine Intelligence",
      highlight: "Premier Indian Institute of Technology"
    },
    {
      institution: "IIT Patna",
      degree: "M.Tech",
      field: "AI & Data Science",
      focus: "Advanced Deep Learning, Natural Language Processing & Statistical Modeling",
      highlight: "Specialized Master of Technology"
    },
    {
      institution: "IIM Calcutta",
      degree: "Executive Programme",
      field: "General Management",
      focus: "Strategic Technology Leadership, Product Strategy & Operations",
      highlight: "Premier Indian Institute of Management"
    }
  ] as EducationItem[],

  expertise: [
    {
      id: "gen-ai",
      title: "Generative AI",
      description: "Building practical AI applications and intelligent workflows.",
      iconName: "Sparkles",
      category: "Core AI",
      highlights: ["LLM Orchestration", "Prompt Engineering", "Multimodal Systems"]
    },
    {
      id: "agentic-ai",
      title: "Agentic AI",
      description: "Exploring agentic workflows and autonomous AI systems.",
      iconName: "Bot",
      category: "Core AI",
      highlights: ["Autonomous Workflows", "Tool-Calling Agents", "Multi-Agent Planning"]
    },
    {
      id: "machine-learning",
      title: "Machine Learning",
      description: "Classical ML pipelines, predictive modeling, and deployment.",
      iconName: "Cpu",
      category: "Core AI",
      highlights: ["End-to-End Pipelines", "Predictive Modeling", "Production Deployment"]
    },
    {
      id: "transformers",
      title: "Transformers",
      description: "Research and practical work around transformer architectures.",
      iconName: "Network",
      category: "Architecture",
      highlights: ["Attention Mechanisms", "Sparse Architectures", "Sequence Modeling"]
    },
    {
      id: "recommendation-systems",
      title: "Recommendation Systems",
      description: "Research involving recommendation systems and community detection.",
      iconName: "Layers",
      category: "Architecture",
      highlights: ["Collaborative Filtering", "Graph Algorithms", "Community Detection"]
    },
    {
      id: "career-mentoring",
      title: "Career Mentoring",
      description: "Helping students and professionals become industry-ready.",
      iconName: "GraduationCap",
      category: "Ecosystem",
      highlights: ["1-on-1 Guidance", "Portfolio Review", "Interview Preparation"]
    }
  ] as ExpertiseItem[],

  experience: [
    {
      id: "exp-1",
      company: "Sun King",
      role: "Senior Machine Learning Engineer (Manager)",
      period: "April 2025 – Present",
      location: "Gurgaon, India",
      isCurrent: true,
      type: "Leadership",
      skills: ["Machine Learning", "AI Strategy", "MLOps", "Engineering Leadership"],
      summary: "Leading machine learning engineering initiatives and data-driven systems powering clean energy and global technological access."
    },
    {
      id: "exp-2",
      company: "Jaguar Land Rover India",
      role: "Senior Data Scientist",
      period: "August 2024 – April 2025",
      type: "Full-time",
      skills: ["Data Science", "Deep Learning", "Automotive Intelligence", "Statistical Analytics"],
      summary: "Advanced automotive intelligence, predictive modeling, and data analytics across luxury mobility platforms."
    },
    {
      id: "exp-3",
      company: "Jaguar Land Rover India",
      role: "Data Scientist",
      period: "July 2022 – August 2024",
      location: "Bengaluru, Karnataka, India",
      type: "Full-time",
      skills: ["Data Science", "Machine Learning", "Time-Series Modeling", "Pipelines"],
      summary: "Developed machine learning pipelines, predictive telemetry analytics, and data-driven intelligence solutions."
    },
    {
      id: "exp-4",
      company: "Jaguar Land Rover India",
      role: "Machine Learning Engineer",
      period: "May 2021 – June 2022",
      type: "Full-time",
      skills: ["ML Engineering", "Model Deployment", "Classical ML", "Feature Engineering"],
      summary: "Built model deployment routines, feature pipelines, and scalable inference services for production systems."
    },
    {
      id: "exp-5",
      company: "Samsung India",
      role: "Data Scientist",
      period: "May 2020 – July 2020",
      location: "Bengaluru, Karnataka, India",
      type: "Internship",
      skills: ["Data Science", "Exploratory Analysis", "Statistical Modeling"],
      summary: "Conducted data science research, statistical evaluation, and exploratory modeling for consumer tech data."
    }
  ] as ExperienceItem[],

  research: [
    {
      id: "res-1",
      title: "Analyzing Long Call Timer using ARIMA Model",
      category: "Time Series & Predictive Analytics",
      area: "Statistical Modeling & Forecasting",
      summary: "Investigation and application of Autoregressive Integrated Moving Average (ARIMA) models to analyze temporal patterns and forecast long call timer behaviors.",
      status: "Details available upon request",
      keywords: ["ARIMA", "Time Series", "Predictive Modeling", "Forecasting"]
    },
    {
      id: "res-2",
      title: "From Satellites to Streets: Enhanced Multi-Modal Fog Detection for Safer Daily Transportation",
      category: "Computer Vision & Multimodal AI",
      area: "Intelligent Transportation Systems",
      summary: "A multi-modal machine learning approach combining satellite imagery and ground-level sensory data to accurately detect fog density and mitigate transportation risks.",
      status: "Details available upon request",
      keywords: ["Multimodal AI", "Remote Sensing", "Computer Vision", "Transportation Safety"]
    },
    {
      id: "res-3",
      title: "Hybrid Attention Mechanism for Sparsity in Transformer Architecture",
      category: "Deep Learning & Transformer Systems",
      area: "Architectural Optimization",
      summary: "Research exploring novel hybrid sparse attention mechanisms designed to mitigate computational bottlenecks in large-scale transformer architectures while preserving representational fidelity.",
      status: "Details available upon request",
      keywords: ["Transformers", "Attention Mechanisms", "Sparsity", "Deep Learning"]
    },
    {
      id: "res-4",
      title: "Community Detection using Girvan Newman algorithm in Recommendation Systems",
      category: "Graph Theory & Recommendations",
      area: "Social Graph Analytics",
      summary: "Implementation and evaluation of edge-betweenness community detection techniques (Girvan-Newman) to discover implicit sub-communities and enhance personalized recommendation accuracy.",
      status: "Details available upon request",
      keywords: ["Recommendation Systems", "Girvan-Newman", "Graph Algorithms", "Community Detection"]
    }
  ] as ResearchItem[],

  patent: {
    title: "“Eyes for Non-Eyes” — An IoT & AI-Enabled Smart System for Visually Impaired People",
    category: "Assistive AI & IoT Innovation",
    type: "Patent",
    description: "An integrated intelligent assistive hardware and software system leveraging Internet of Things (IoT) sensors and edge computer vision AI to assist visually impaired individuals in spatial navigation, obstacle avoidance, and real-time environmental awareness."
  },

  awards: [
    {
      title: "Best Research Paper Award",
      subtitle: "Recognized for academic rigor and novel contributions to AI methodology",
      icon: "Award"
    },
    {
      title: "GATE 2025 Qualified",
      subtitle: "Top percentile national standardized examination in Engineering & Technology",
      icon: "GraduationCap"
    },
    {
      title: "Most Read Preprint on ResearchGate",
      subtitle: "High global readership and academic citations across peer networks",
      icon: "BookOpen"
    }
  ] as AwardItem[],

  speaking: {
    headline: "Speaking & Community",
    learnersCount: "50,000+",
    topics: [
      {
        title: "Data Careers",
        description: "Actionable roadmaps, portfolio building, and transitioning from traditional engineering to modern Data Science."
      },
      {
        title: "Agentic AI",
        description: "Demystifying autonomous reasoning loops, tool-calling agents, and real-world multi-agent production architectures."
      },
      {
        title: "Transformative Learning",
        description: "Practical, project-first pedagogy that builds true conceptual mastery rather than passive tutorial consumption."
      },
      {
        title: "AI-for-Good",
        description: "Harnessing machine learning and assistive systems to create measurable societal impact and accessible technology."
      }
    ]
  },

  mentoring: {
    headline: "Career Coaching & Mentoring",
    quote: "I help students and professionals build clarity, strengthen their foundations, develop industry-ready skills, and confidently transition into AI and Data roles.",
    topmateUrl: "https://topmate.io/abhishekraj_ai",
    pillars: [
      {
        title: "Career Direction",
        description: "Understand what skills and roles to target based on your background, strengths, and long-term career aspirations.",
        iconName: "Compass"
      },
      {
        title: "Skill Building",
        description: "Develop practical AI, ML, and Data Science capabilities through structured roadmaps and real-world projects.",
        iconName: "Hammer"
      },
      {
        title: "Industry Readiness",
        description: "Build robust portfolios, interview confidence, and clear conceptual intuition expected by top tech teams.",
        iconName: "ShieldCheck"
      }
    ]
  },

  certifications: [
    {
      title: "Microsoft Certified: Azure Data Fundamentals",
      issuer: "Microsoft",
      badge: "Cloud Data"
    },
    {
      title: "GitHub for Data Scientists",
      issuer: "GitHub",
      badge: "Version Control & Collaboration"
    },
    {
      title: "Introduction to LangGraph",
      issuer: "LangChain / LangGraph",
      badge: "Agentic AI Workflows"
    },
    {
      title: "British Airways — Data Science Certification",
      issuer: "British Airways / Forage",
      badge: "Industry Analytics"
    }
  ] as CertificationItem[],

  links: {
    linkedin: "https://www.linkedin.com/in/abhishek-raj-permani",
    instagram: "https://www.instagram.com/abhishekraj_ai/",
    topmate: "https://topmate.io/abhishekraj_ai",
    email: "abhishekraj29011998@gmail.com"
  }
};
