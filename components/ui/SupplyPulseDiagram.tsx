import React from "react";

export default function SupplyPulseDiagram() {
  return (
    <div className="w-full rounded-xl overflow-hidden border border-[var(--border)] bg-[#0b111d] text-slate-100 shadow-sm">
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 1200 660"
          className="w-full min-w-[780px] h-auto block"
          role="img"
          aria-label="SupplyPulse Medallion Data Engineering Architecture Diagram on AWS"
        >
          <defs>
            <linearGradient id="sp-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#090d16" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <marker
              id="sp-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" />
            </marker>
            <marker
              id="sp-arrow-amber"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
            </marker>
            <marker
              id="sp-arrow-emerald"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
            </marker>
          </defs>

          {/* Canvas */}
          <rect width="1200" height="660" fill="url(#sp-bg)" />

          {/* Subtle dot grid */}
          <pattern id="sp-dots" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="rgba(148,163,184,0.10)" />
          </pattern>
          <rect width="1200" height="660" fill="url(#sp-dots)" />

          {/* Header Bar */}
          <text x="32" y="42" fill="#f8fafc" fontSize="22" fontWeight="700" fontFamily="system-ui, sans-serif">
            SupplyPulse
          </text>
          <text x="172" y="42" fill="#94a3b8" fontSize="14" fontWeight="500" fontFamily="system-ui, sans-serif">
            |  Supply Chain Disruption Intelligence Platform · 10 India/APAC Hubs · Deployed 100% on AWS
          </text>
          <line x1="32" y1="58" x2="1168" y2="58" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />

          {/* ── STAGE 1: DATA SOURCES ── */}
          <rect x="32" y="80" width="200" height="240" rx="12" fill="rgba(15,23,42,0.85)" stroke="#334155" strokeWidth="1.5" />
          <rect x="32" y="80" width="200" height="30" rx="12" fill="rgba(51,65,85,0.45)" />
          <text x="46" y="100" fill="#e2e8f0" fontSize="11" fontWeight="700" letterSpacing="0.8" fontFamily="system-ui, sans-serif">
            1. INGESTION SOURCES
          </text>

          <rect x="46" y="124" width="172" height="74" rx="8" fill="rgba(16,185,129,0.08)" stroke="rgba(16,185,129,0.35)" />
          <text x="58" y="146" fill="#6ee7b7" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            Open-Meteo Live API
          </text>
          <text x="58" y="165" fill="#cbd5e1" fontSize="10.5" fontFamily="system-ui, sans-serif">
            Real live weather observations
          </text>
          <text x="58" y="182" fill="#94a3b8" fontSize="10" fontFamily="monospace">
            data_origin tracked
          </text>

          <rect x="46" y="212" width="172" height="92" rx="8" fill="rgba(148,163,184,0.08)" stroke="rgba(148,163,184,0.3)" />
          <text x="58" y="234" fill="#f8fafc" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            Operational Telemetry
          </text>
          <text x="58" y="253" fill="#cbd5e1" fontSize="10.5" fontFamily="system-ui, sans-serif">
            Deterministic automotive events
          </text>
          <text x="58" y="270" fill="#cbd5e1" fontSize="10.5" fontFamily="system-ui, sans-serif">
            7 versioned JSON Schemas
          </text>
          <text x="58" y="288" fill="#94a3b8" fontSize="10" fontFamily="monospace">
            is_simulated_outcome
          </text>

          {/* Arrow 1 -> 2 */}
          <line x1="232" y1="200" x2="264" y2="200" stroke="#64748b" strokeWidth="2" markerEnd="url(#sp-arrow)" />

          {/* ── STAGE 2: STREAMING & BRONZE ── */}
          <rect x="270" y="80" width="210" height="240" rx="12" fill="rgba(15,23,42,0.85)" stroke="#78350f" strokeWidth="1.5" />
          <rect x="270" y="80" width="210" height="30" rx="12" fill="rgba(180,83,9,0.28)" />
          <text x="284" y="100" fill="#fcd34d" fontSize="11" fontWeight="700" letterSpacing="0.8" fontFamily="system-ui, sans-serif">
            2. STREAM &amp; BRONZE
          </text>

          <rect x="284" y="124" width="182" height="58" rx="8" fill="rgba(255,255,255,0.04)" stroke="#475569" />
          <text x="296" y="146" fill="#f8fafc" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            Apache Kafka (KRaft)
          </text>
          <text x="296" y="165" fill="#94a3b8" fontSize="10.5" fontFamily="system-ui, sans-serif">
            Event streaming broker
          </text>

          <rect x="284" y="194" width="182" height="60" rx="8" fill="rgba(245,158,11,0.10)" stroke="rgba(245,158,11,0.4)" />
          <text x="296" y="216" fill="#fbbf24" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            Bronze Layer + S3
          </text>
          <text x="296" y="235" fill="#cbd5e1" fontSize="10.5" fontFamily="system-ui, sans-serif">
            Hive Parquet + SHA-256 manifests
          </text>

          <rect x="284" y="264" width="182" height="40" rx="8" fill="rgba(239,68,68,0.10)" stroke="rgba(239,68,68,0.35)" />
          <text x="296" y="288" fill="#fca5a5" fontSize="11" fontWeight="600" fontFamily="system-ui, sans-serif">
            Dead-Letter Queue (DLQ)
          </text>

          {/* Arrow 2 -> 3 */}
          <line x1="480" y1="200" x2="512" y2="200" stroke="#64748b" strokeWidth="2" markerEnd="url(#sp-arrow)" />

          {/* ── STAGE 3: PROCESSING & DQ GATE (SILVER) ── */}
          <rect x="518" y="80" width="225" height="240" rx="12" fill="rgba(15,23,42,0.85)" stroke="#475569" strokeWidth="1.5" />
          <rect x="518" y="80" width="225" height="30" rx="12" fill="rgba(100,116,139,0.28)" />
          <text x="532" y="100" fill="#e2e8f0" fontSize="11" fontWeight="700" letterSpacing="0.8" fontFamily="system-ui, sans-serif">
            3. SILVER &amp; QUALITY GATE
          </text>

          <rect x="532" y="124" width="197" height="86" rx="8" fill="rgba(255,255,255,0.04)" stroke="#475569" />
          <text x="544" y="146" fill="#f8fafc" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            PySpark Processing
          </text>
          <text x="544" y="165" fill="#cbd5e1" fontSize="10.5" fontFamily="system-ui, sans-serif">
            Checkpoint recovery &amp; dedup
          </text>
          <text x="544" y="182" fill="#cbd5e1" fontSize="10.5" fontFamily="system-ui, sans-serif">
            Hub geospatial enrichment
          </text>
          <text x="544" y="198" fill="#94a3b8" fontSize="10" fontFamily="system-ui, sans-serif">
            Idempotent PostgreSQL upserts
          </text>

          <rect x="532" y="222" width="197" height="82" rx="8" fill="rgba(16,185,129,0.10)" stroke="rgba(16,185,129,0.4)" />
          <text x="544" y="244" fill="#6ee7b7" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            Great Expectations
          </text>
          <text x="544" y="263" fill="#cbd5e1" fontSize="10.5" fontFamily="system-ui, sans-serif">
            Blocking vs. Warning checks
          </text>
          <text x="544" y="280" fill="#94a3b8" fontSize="10.5" fontFamily="system-ui, sans-serif">
            Gates Gold layer publication
          </text>

          {/* Arrow 3 -> 4 */}
          <line x1="743" y1="200" x2="775" y2="200" stroke="#10b981" strokeWidth="2" markerEnd="url(#sp-arrow-emerald)" />

          {/* ── STAGE 4: WAREHOUSE & GOLD MODELING ── */}
          <rect x="781" y="80" width="205" height="240" rx="12" fill="rgba(15,23,42,0.85)" stroke="#a16207" strokeWidth="1.5" />
          <rect x="781" y="80" width="205" height="30" rx="12" fill="rgba(202,138,4,0.28)" />
          <text x="795" y="100" fill="#fde047" fontSize="11" fontWeight="700" letterSpacing="0.8" fontFamily="system-ui, sans-serif">
            4. GOLD &amp; DBT MODELING
          </text>

          <rect x="795" y="124" width="177" height="62" rx="8" fill="rgba(255,255,255,0.04)" stroke="#475569" />
          <text x="807" y="146" fill="#f8fafc" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            PostgreSQL Warehouse
          </text>
          <text x="807" y="165" fill="#cbd5e1" fontSize="10.5" fontFamily="system-ui, sans-serif">
            8-table Gold star schema
          </text>

          <rect x="795" y="198" width="177" height="106" rx="8" fill="rgba(234,179,8,0.09)" stroke="rgba(234,179,8,0.38)" />
          <text x="807" y="218" fill="#fde047" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            dbt Core Transformations
          </text>
          <text x="807" y="236" fill="#cbd5e1" fontSize="10.5" fontFamily="system-ui, sans-serif">
            Schema &amp; business tests
          </text>
          <text x="807" y="254" fill="#cbd5e1" fontSize="10.5" fontFamily="system-ui, sans-serif">
            0–100 explainable risk score
          </text>
          <text x="807" y="272" fill="#fbbf24" fontSize="10" fontFamily="monospace">
            critical_supplier_
          </text>
          <text x="807" y="286" fill="#fbbf24" fontSize="10" fontFamily="monospace">
            escalation override (HUB-TYO)
          </text>

          {/* Arrow 4 -> 5 */}
          <line x1="986" y1="200" x2="1014" y2="200" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#sp-arrow-amber)" />

          {/* ── STAGE 5: SERVING & HTTPS ── */}
          <rect x="1020" y="80" width="148" height="240" rx="12" fill="rgba(15,23,42,0.85)" stroke="#334155" strokeWidth="1.5" />
          <rect x="1020" y="80" width="148" height="30" rx="12" fill="rgba(51,65,85,0.45)" />
          <text x="1032" y="100" fill="#e2e8f0" fontSize="11" fontWeight="700" letterSpacing="0.8" fontFamily="system-ui, sans-serif">
            5. SERVING
          </text>

          <rect x="1032" y="124" width="124" height="86" rx="8" fill="rgba(255,255,255,0.04)" stroke="#475569" />
          <text x="1042" y="146" fill="#f8fafc" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            Streamlit UI
          </text>
          <text x="1042" y="164" fill="#cbd5e1" fontSize="10" fontFamily="system-ui, sans-serif">
            Read-only dashboard
          </text>
          <text x="1042" y="180" fill="#94a3b8" fontSize="10" fontFamily="system-ui, sans-serif">
            Risk map, DQ &amp;
          </text>
          <text x="1042" y="194" fill="#94a3b8" fontSize="10" fontFamily="system-ui, sans-serif">
            explainability views
          </text>

          <rect x="1032" y="222" width="124" height="82" rx="8" fill="rgba(16,185,129,0.10)" stroke="rgba(16,185,129,0.35)" />
          <text x="1042" y="244" fill="#6ee7b7" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            Caddy Proxy
          </text>
          <text x="1042" y="263" fill="#cbd5e1" fontSize="10" fontFamily="system-ui, sans-serif">
            Let&apos;s Encrypt HTTPS
          </text>
          <text x="1042" y="280" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
            sslip.io endpoint
          </text>

          {/* ── ORCHESTRATION LAYER ── */}
          <rect x="32" y="346" width="1136" height="96" rx="12" fill="rgba(15,23,42,0.85)" stroke="#334155" strokeWidth="1.5" />
          <text x="52" y="374" fill="#f8fafc" fontSize="13" fontWeight="700" fontFamily="system-ui, sans-serif">
            Workflow Orchestration — Apache Airflow (LocalExecutor)
          </text>
          <text x="52" y="396" fill="#cbd5e1" fontSize="11.5" fontFamily="system-ui, sans-serif">
            • Coordinates DAG dependencies with failure callbacks &amp; single-slot Spark pool resource guarding
          </text>
          <text x="52" y="418" fill="#94a3b8" fontSize="11" fontFamily="system-ui, sans-serif">
            • Sequences Open-Meteo ingestion, Kafka/PySpark jobs, Great Expectations gates, dbt builds, and S3 Parquet archiving
          </text>

          {/* Vertical connector lines from Airflow to stages */}
          <line x1="375" y1="346" x2="375" y2="324" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#sp-arrow)" />
          <line x1="630" y1="346" x2="630" y2="324" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#sp-arrow)" />
          <line x1="883" y1="346" x2="883" y2="324" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#sp-arrow)" />

          {/* ── AWS CLOUD INFRASTRUCTURE & CI ── */}
          <rect x="32" y="464" width="1136" height="164" rx="12" fill="rgba(15,23,42,0.75)" stroke="#334155" strokeWidth="1.5" strokeDasharray="6 4" />
          <text x="52" y="492" fill="#f8fafc" fontSize="13" fontWeight="700" fontFamily="system-ui, sans-serif">
            AWS Cloud Infrastructure &amp; DevOps (Keyless Single-Node Deployment)
          </text>

          {/* Infra cards */}
          <rect x="52" y="510" width="256" height="96" rx="8" fill="rgba(255,255,255,0.04)" stroke="#475569" />
          <text x="68" y="534" fill="#f8fafc" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            AWS EC2 (m7i-flex.large)
          </text>
          <text x="68" y="554" fill="#cbd5e1" fontSize="10.5" fontFamily="system-ui, sans-serif">
            Docker Compose stack hosting Kafka,
          </text>
          <text x="68" y="570" fill="#cbd5e1" fontSize="10.5" fontFamily="system-ui, sans-serif">
            PySpark, Airflow, Postgres &amp; Streamlit
          </text>
          <text x="68" y="588" fill="#94a3b8" fontSize="10" fontFamily="monospace">
            8 GiB host · single-slot Spark pool
          </text>

          <rect x="330" y="510" width="256" height="96" rx="8" fill="rgba(255,255,255,0.04)" stroke="#475569" />
          <text x="346" y="534" fill="#f8fafc" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            AWS S3 + Keyless IAM
          </text>
          <text x="346" y="554" fill="#cbd5e1" fontSize="10.5" fontFamily="system-ui, sans-serif">
            IAM Instance Role (IMDSv2 hop limit 2)
          </text>
          <text x="346" y="570" fill="#cbd5e1" fontSize="10.5" fontFamily="system-ui, sans-serif">
            No long-lived static AWS keys
          </text>
          <text x="346" y="588" fill="#94a3b8" fontSize="10" fontFamily="monospace">
            Hive Parquet + SHA-256 manifests
          </text>

          <rect x="608" y="510" width="256" height="96" rx="8" fill="rgba(255,255,255,0.04)" stroke="#475569" />
          <text x="624" y="534" fill="#f8fafc" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            Caddy Reverse Proxy
          </text>
          <text x="624" y="554" fill="#cbd5e1" fontSize="10.5" fontFamily="system-ui, sans-serif">
            Automatic Let&apos;s Encrypt TLS certs
          </text>
          <text x="624" y="570" fill="#cbd5e1" fontSize="10.5" fontFamily="system-ui, sans-serif">
            Serves read-only Streamlit UI
          </text>
          <text x="624" y="588" fill="#94a3b8" fontSize="10" fontFamily="monospace">
            https://13-236-161-37.sslip.io
          </text>

          <rect x="886" y="510" width="262" height="96" rx="8" fill="rgba(255,255,255,0.04)" stroke="#475569" />
          <text x="902" y="534" fill="#f8fafc" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            GitHub Actions CI
          </text>
          <text x="902" y="554" fill="#cbd5e1" fontSize="10.5" fontFamily="system-ui, sans-serif">
            Automated schema, test &amp; pipeline
          </text>
          <text x="902" y="570" fill="#cbd5e1" fontSize="10.5" fontFamily="system-ui, sans-serif">
            validation on repository updates
          </text>
          <text x="902" y="588" fill="#94a3b8" fontSize="10" fontFamily="monospace">
            github.com/jawahar-data/supply-plus
          </text>
        </svg>
      </div>
    </div>
  );
}
