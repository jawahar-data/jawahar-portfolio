export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectScreenshot {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  category?: string;
  tagline: string;
  organization: string;
  period: string;
  shortDescription: string;
  description: string[];
  disclaimer?: string;
  provenanceNote?: string;
  metrics?: ProjectMetric[];
  screenshots?: ProjectScreenshot[];
  techStack: string[];
  repoUrl?: string;
  liveUrl?: string;
  youtubeId?: string;
  videoTitle?: string;
  architectureImage?: string;
  hasInteractiveDiagram?: boolean;
  badge?: string;
  statusBadge?: string;
}

export const projects: Project[] = [
  {
    id: "supply-pulse",
    title: "SupplyPulse — Supply Chain Disruption Intelligence Platform",
    category: "Data Engineering / Cloud / Streaming Analytics",
    tagline:
      "End-to-end Bronze/Silver/Gold (Medallion) platform detecting India/APAC automotive electronics supply-chain disruptions using live weather data and simulated operational telemetry, deployed 100% on AWS.",
    organization: "Open Source · AWS Cloud",
    period: "Data Engineering / Cloud / Streaming Analytics",
    badge: "Data Engineering / Cloud / Streaming Analytics",
    statusBadge: "100% Deployed on AWS",
    shortDescription:
      "End-to-end Bronze/Silver/Gold (Medallion) platform detecting India/APAC automotive electronics supply-chain disruptions using live weather data and simulated operational telemetry, deployed 100% on AWS.",
    description: [
      "Built an end-to-end Medallion (Bronze/Silver/Gold) pipeline across 10 India/APAC logistics hubs combining live Open-Meteo weather with deterministic simulated automotive-electronics events validated against 7 versioned JSON Schema contracts.",
      "Implemented PySpark 3.5.5 processing with checkpoint recovery, hub geospatial enrichment, Dead-Letter Queue routing, and idempotent PostgreSQL 16 upserts — gated by Great Expectations 1.25.0 blocking vs. warning data-quality checks before publishing Gold data.",
      "Modeled an 8-table Gold star schema and deterministic 0–100 explainable disruption-risk score in dbt (dbt-core 1.12.8) (102 passing builds/tests, 0 warnings), including a critical_supplier_escalation override so halted Tier-1 supplier hubs (e.g., Tokyo HUB-TYO) are never masked by composite-score dilution.",
      "Orchestrated 7 Apache Airflow 2.10.5 DAGs (LocalExecutor, retry callbacks, single-slot Spark pool) and deployed keyless on AWS EC2 (m7i-flex.large) + a Hive-partitioned Parquet archive in S3 using an IAM Instance Role (IMDSv2 hop limit 2) verified by SHA-256 manifests, Caddy Let's Encrypt HTTPS, and a read-only Streamlit dashboard, backed by GitHub Actions CI.",
    ],
    metrics: [
      { value: "10", label: "India/APAC Hubs" },
      { value: "7", label: "Airflow DAGs" },
      { value: "102", label: "dbt Builds/Tests (0 warn)" },
      { value: "~1m 46s", label: "E2E AWS Run" },
      { value: "~6.2s", label: "S3 SHA-256 Archive" },
      { value: "2.2 / 7.6 GiB", label: "RAM Footprint" },
    ],
    provenanceNote:
      "Real live weather observations from Open-Meteo paired with deterministic simulated supply-chain operational events (data_origin and is_simulated_outcome tracked end-to-end).",
    screenshots: [
      {
        label: "Executive Overview",
        url: "https://raw.githubusercontent.com/jawahar-data/supply-plus/main/docs/screenshots/01_executive_overview.png",
      },
      {
        label: "India/APAC Risk Map",
        url: "https://raw.githubusercontent.com/jawahar-data/supply-plus/main/docs/screenshots/02_india_apac_risk_map.png",
      },
      {
        label: "Shipment & Inventory",
        url: "https://raw.githubusercontent.com/jawahar-data/supply-plus/main/docs/screenshots/03_shipment_inventory.png",
      },
      {
        label: "Pipeline Health & DQ",
        url: "https://raw.githubusercontent.com/jawahar-data/supply-plus/main/docs/screenshots/04_pipeline_health_dq.png",
      },
      {
        label: "Risk Explainability",
        url: "https://raw.githubusercontent.com/jawahar-data/supply-plus/main/docs/screenshots/05_risk_explainability.png",
      },
    ],
    techStack: [
      "Python",
      "Apache Kafka (KRaft)",
      "PySpark",
      "Great Expectations",
      "dbt",
      "PostgreSQL",
      "Apache Airflow",
      "Streamlit",
      "Docker Compose",
      "AWS (EC2, S3, IAM)",
      "Caddy",
      "GitHub Actions",
    ],
    repoUrl: "https://github.com/jawahar-data/supply-plus",
    liveUrl: "https://13-236-161-37.sslip.io",
    hasInteractiveDiagram: true,
  },
  {
    id: "flow-matrix",
    title: "FlowMatrix: End-to-End E-Commerce ELT Pipeline",
    tagline: "Stream Ingestion, PySpark Batch Processing, S3 Lakehouse & Live Analytics",
    organization: "Open Source",
    period: "Jun 2026 – Jul 2026",
    badge: "Featured System",
    statusBadge: "Live Production Pipeline",
    shortDescription:
      "Production-grade, end-to-end data engineering platform streaming live orders through Apache Kafka, processing with PySpark, orchestrating with Airflow, and querying an AWS S3 medallion data lake via Amazon Athena.",
    description: [
      "Designed and implemented a complete ELT pipeline modeled on e-commerce order workflows, covering stream ingestion, distributed transformation, analytics engineering, orchestration, and data quality validation.",
      "Built a Kafka stream ingestion layer with consumer groups; wrote PySpark jobs to clean, deduplicate, and schema-validate raw event records before loading.",
      "Orchestrated a 6-task Apache Airflow DAG with retry logic and structured 7 dbt models to produce analytics-ready tables in a Neon serverless PostgreSQL warehouse.",
      "Enforced 34 automated Great Expectations data-quality tests (100% pass rate); processed 1,247 streaming events in a verified full-pipeline test run with end-to-end runtime under 2 minutes.",
      "Extended the pipeline into an AWS data lake over 99,441 Olist orders: S3 bucket provisioned with Terraform (private, versioned, encrypted) with Bronze (raw CSV), Silver (typed Parquet), and Gold (pre-aggregated) layers built by idempotent Athena SQL; order counts reconcile across Bronze and Silver, and GitHub Actions validates on every push.",
      "Cut data scanned for a revenue-by-state query from ~17.6 MB on raw CSVs to under 1 KB on a Gold table; pointed the live Streamlit dashboard at the Gold layer through a least-privilege, read-only IAM identity.",
    ],
    techStack: [
      "Python",
      "Apache Kafka",
      "PySpark",
      "Apache Airflow",
      "dbt",
      "AWS S3",
      "Amazon Athena",
      "Terraform",
      "PostgreSQL (Neon)",
      "Great Expectations",
      "Streamlit",
      "Docker",
    ],
    repoUrl: "https://github.com/jawahar-data/flowmatrix-pipeline",
    liveUrl: "https://flowmarics.streamlit.app/",
    youtubeId: "VEHgTUgKvwA",
    videoTitle: "FlowMatrix Pipeline & Architecture Walkthrough",
    architectureImage: "/images/flowmatrix-architecture.png",
  },
  {
    id: "celestial-x",
    title: "CELESTIAL X: Satellite Fire-Event Association",
    tagline: "NASA Space Apps Challenge 2026, Virudhunagar local event, team of 3",
    organization: "NASA Space Apps Challenge 2026",
    period: "NASA Space Apps Challenge 2026, Virudhunagar local event, team of 3",
    badge: "NASA Space Apps 2026",
    statusBadge: "Live Streamlit App",
    shortDescription:
      "NASA Space Apps Challenge 2026, Virudhunagar local event, team of 3",
    description: [
      "A satellite can detect the same ongoing fire on many days, so counting every detection as a new fire overstates fire activity. CELESTIAL X treats this as an entity-resolution problem.",
      "FIRE-FUSE, a spatiotemporal method, groups NASA FIRMS MODIS and VIIRS hotspot detections into persistent fire events using H3 spatial indexing to find nearby candidates, Haversine distance to compare them, and day-to-day temporal matching to link them.",
      "The Streamlit app has an interactive satellite map and a fire-event view.",
    ],
    disclaimer:
      "Satellite detections are not confirmed ground-level fires; event grouping is an analytical estimate.",
    techStack: ["Python", "Streamlit", "SQLite", "H3", "PyDeck", "NASA FIRMS"],
    repoUrl: "https://github.com/jawahar-data/celestial-x-nasa",
    liveUrl: "https://celestial-x-nasa.streamlit.app",
    youtubeId: "GCleRHL-QSU",
    videoTitle: "CELESTIAL X Interactive Demo & Fire-Event Resolution Walkthrough",
  },
  {
    id: "weather-etl",
    title: "Weather ETL Dashboard (Live City Pulse)",
    tagline: "Automated ETL pipeline capturing and visualising live weather and AQI metrics across 5 global cities",
    organization: "Open Source",
    period: "Feb 2026 – Mar 2026",
    badge: "Open Source",
    statusBadge: "Live Dashboard",
    shortDescription:
      "Automated ETL pipeline capturing and visualising live weather and AQI metrics across 5 global cities.",
    description: [
      "Built a scheduled Python pipeline to extract live weather and air quality data from the OpenWeatherMap API on a recurring cadence.",
      "Applied data cleaning and normalisation transforms to standardise metrics across cities before storage.",
      "Loaded processed records into a lightweight SQL store and connected it to a responsive public dashboard.",
      "Deployed the frontend to GitHub Pages for continuous, zero-downtime public access.",
    ],
    techStack: ["Python", "SQL", "ETL", "OpenWeatherMap API", "GitHub Pages"],
    repoUrl: "https://github.com/jawahar-data/weather-etl-dashboard",
    liveUrl: "https://jawahar-data.github.io/weather-etl-dashboard/",
  },
  {
    id: "kisan-sahayak",
    title: "Kishan Sahayak: AI-Powered Agricultural Assistant",
    tagline: "Multilingual AI assistant for crop disease diagnostics and real-time market price queries, built for rural farmers",
    organization: "Hackathon Project",
    period: "Dec 2025 – Jan 2026",
    badge: "AI For Bharat Hackathon",
    statusBadge: "NLP System",
    shortDescription:
      "Multilingual AI assistant for crop disease diagnostics and real-time market price queries, built for rural farmers.",
    description: [
      "Developed a Python NLP application for the AI For Bharat Hackathon 2026, targeting low-connectivity agricultural communities.",
      "Built a query-translation layer that maps farmer inputs in Tamil, Hindi, and English to structured API requests.",
      "Delivered real-time crop disease diagnostics and local market pricing, removing the language barrier between farmers and data.",
    ],
    techStack: ["Python", "SQL", "NLP", "FastAPI", "Data Analysis"],
    repoUrl: "https://github.com/jawahar-data/Kisan-Sahayak",
  },
];
