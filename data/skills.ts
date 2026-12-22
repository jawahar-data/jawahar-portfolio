export interface SkillGroup {
  category: string;
  icon: string;
  badge?: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Data Engineering",
    icon: "database",
    badge: "Core Focus",
    skills: [
      "ETL / ELT Pipelines",
      "Apache Kafka",
      "Apache Spark (PySpark)",
      "dbt",
      "Apache Airflow",
      "Great Expectations",
      "Databricks",
      "Data Modeling",
      "Medallion Architecture",
      "Real-Time Stream Processing",
    ],
  },
  {
    category: "Cloud & Warehousing",
    icon: "cloud",
    badge: "Cloud Data",
    skills: [
      "PostgreSQL",
      "Neon Serverless",
      "AWS (S3, Athena, IAM)",
      "Google Cloud Platform",
      "Google BigQuery",
      "Terraform",
      "Docker",
      "GitHub Actions (CI)",
      "Render.com",
    ],
  },
  {
    category: "Languages & Frameworks",
    icon: "code",
    skills: [
      "Python",
      "SQL",
      "FastAPI",
      "Uvicorn",
      "REST API Design",
      "Streamlit",
      "JavaScript",
      "HTML / CSS",
    ],
  },
  {
    category: "AI & Applied ML",
    icon: "cpu",
    skills: [
      "NLP",
      "Machine Learning",
      "Computer Vision",
      "Generative AI",
      "Model Evaluation",
      "Data Analysis",
    ],
  },
  {
    category: "Problem Solving & Tools",
    icon: "leetcode",
    badge: "130+ LeetCode",
    skills: [
      "LeetCode (130+ Solved · 88% Acceptance)",
      "Python & MySQL DSA",
      "pytest",
      "Git",
      "GitHub",
      "VS Code",
      "Excel",
      "Google Sheets",
    ],
  },
  {
    category: "Currently Exploring",
    icon: "book",
    badge: "Actively Learning",
    skills: [
      "AWS Glue / Redshift",
      "Distributed Lakehouses",
      "Advanced Query Optimization",
      "Japanese (JLPT N5)",
    ],
  },
];
