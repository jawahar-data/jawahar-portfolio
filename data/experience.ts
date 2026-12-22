export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: "internship" | "project" | "hackathon";
  programmeType?: string;
  description: string;
  highlights: string[];
  badge?: string;
  repoUrl?: string;
  certificateId?: string;
  certificateImage?: string;
  logos?: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "yuvaintern-de",
    role: "Data Engineering Intern",
    organization: "YuvaIntern",
    period: "Jul – Sep 2026 (6 weeks)",
    type: "internship",
    programmeType: "Data Engineering Internship · Capstone Project",
    description:
      "Capstone: designed and built a daily batch pipeline for hourly air-quality feeds (PM2.5, PM10, NO2, O3; CPCB/OpenAQ formats) across 20 Indian cities, using a Bronze → Silver → Gold layout in PySpark and Parquet, orchestrated by an Airflow DAG with 3 retries, exponential backoff and email alerts.",
    highlights: [
      "Built a Bronze → Silver → Gold batch pipeline in PySpark and Parquet for hourly air-quality feeds (PM2.5, PM10, NO2, O3; CPCB/OpenAQ) across 20 Indian cities",
      "Orchestrated execution via an Apache Airflow DAG with 3 retries, exponential backoff, and email alerts",
      "Made reruns idempotent with dynamic partition overwrite on city/date partitions and a 48-hour late-data watermark",
      "Added a data-quality layer (schema-drift gate, dedup, unit normalisation to µg/m³, UTC → IST conversion, 30-day rolling MAD outlier flags) writing to an append-only audit table, computed daily CPCB AQI in Gold, and covered it with pytest unit and end-to-end tests on generated sample feeds",
    ],
    badge: "Capstone Pipeline",
    repoUrl: "https://github.com/jawahar-data/data-pipe-line",
    logos: ["/images/logos/yuvaintern.png"],
  },
  {
    id: "data-analytics-internship",
    role: "Data Analytics Virtual Intern",
    organization: "AICTE + EduSkills · Supported by Google Cloud",
    period: "Jun – Aug 2026 (8 weeks)",
    type: "internship",
    programmeType: "Virtual Training Programme · National Internship Portal",
    description:
      "Completed an 8-week structured cloud data analytics programme on the National Internship Portal under AICTE and EduSkills, supported by Google Cloud. Worked through real-world data workflows using BigQuery, cloud storage, and SQL-based analytics — finishing with an Outstanding grade, the programme's top tier.",
    highlights: [
      "Completed structured modules covering BigQuery, data warehousing, and cloud-native analytics",
      "Applied SQL and cloud tools on hands-on assessments throughout the programme",
      "Achieved Grade O — Outstanding, the highest performance level",
      "Programme designed and supported by Google Cloud via EduSkills and AICTE",
    ],
    badge: "Grade O — Outstanding",
    certificateId: "414f8b186f0e50891f26",
    certificateImage: "/certificates/Data Analytics Virtual Internship.pdf",
    logos: [
      "https://www.google.com/s2/favicons?domain=eduskillsfoundation.org&sz=128",
      "https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
    ]
  },
  {
    id: "aiml-internship",
    role: "AI-ML Virtual Intern",
    organization: "AICTE + EduSkills + Google for Developers",
    period: "Oct – Dec 2025 (10 weeks)",
    type: "internship",
    programmeType: "Virtual Training Programme · AICTE",
    description:
      "Completed a 10-week AI and machine learning programme delivered jointly by AICTE, EduSkills, and Google for Developers; presented the Live City Pulse data pipeline at the national AI For Bharat Hackathon and college project expo.",
    highlights: [
      "Covered supervised learning, NLP fundamentals, and computer vision over 10 weeks",
      "Built and evaluated classification and prediction models as assessed coursework",
      "Presented the Live City Pulse data pipeline at the national AI For Bharat Hackathon and college project expo",
    ],
    certificateId: "d3c1b4e7f216f2f5a4b9c10bb7e5de62",
    certificateImage: "/certificates/google ai-ml internship.pdf",
    logos: [
      "https://www.google.com/s2/favicons?domain=eduskillsfoundation.org&sz=128",
      "https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
    ]
  },
];
