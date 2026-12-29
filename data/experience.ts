export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: "engineering" | "training";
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
    type: "engineering",
    programmeType: "Data Engineering Internship · Capstone Pipeline",
    description:
      "Capstone: designed and built a daily batch pipeline for hourly air-quality feeds (PM2.5, PM10, NO2, O3; CPCB/OpenAQ formats) across 20 Indian cities, using a Bronze → Silver → Gold layout in PySpark and Parquet, orchestrated by an Airflow DAG with 3 retries, exponential backoff, and email alerts.",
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
    id: "cognifyz-de",
    role: "Data Engineering Intern",
    organization: "Cognifyz IT Solutions Pvt. Ltd.",
    period: "Sep – Oct 2026 (4 weeks)",
    type: "training",
    programmeType: "Virtual Internship Cohort",
    description:
      "Completed a 4-week virtual Data Engineering internship cohort (09/09/2026 – 09/10/2026).",
    highlights: [],
    certificateId: "CTI/A1/C415716",
    certificateImage: "/certificates/Cognifyz_Data_Engineering_Internship.pdf",
    logos: ["/images/logos/cognifyz.jpg"],
  },
  {
    id: "data-analytics-internship",
    role: "Data Analytics Virtual Intern",
    organization: "AICTE + EduSkills · Supported by Google Cloud",
    period: "Jun – Aug 2026 (8 weeks)",
    type: "training",
    programmeType: "Structured Virtual Training · National Internship Portal",
    description:
      "Completed an 8-week cloud data analytics cohort covering BigQuery, cloud storage, and SQL workflows — finishing with Grade O (Outstanding).",
    highlights: [],
    badge: "Grade O — Outstanding",
    certificateId: "414f8b186f0e50891f26",
    certificateImage: "/certificates/Data Analytics Virtual Internship.pdf",
    logos: [
      "https://www.google.com/s2/favicons?domain=eduskillsfoundation.org&sz=128",
      "https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg",
    ],
  },
  {
    id: "aiml-internship",
    role: "AI-ML Virtual Intern",
    organization: "AICTE + EduSkills + Google for Developers",
    period: "Oct – Dec 2025 (10 weeks)",
    type: "training",
    programmeType: "Structured Virtual Training · AICTE",
    description:
      "Completed a 10-week AI/ML training cohort covering supervised learning, NLP fundamentals, and computer vision using Google Developer tooling.",
    highlights: [],
    certificateId: "d3c1b4e7f216f2f5a4b9c10bb7e5de62",
    certificateImage: "/certificates/google ai-ml internship.pdf",
    logos: [
      "https://www.google.com/s2/favicons?domain=eduskillsfoundation.org&sz=128",
      "https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg",
    ],
  },
];
