"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, ExternalLink, Calendar, Building2, CheckCircle2, ChevronDown, ChevronUp } from "lucide-react";
import { certifications } from "@/data/certifications";
import SectionHeader from "@/components/ui/SectionHeader";

const TOP_IDS = [
  "cs50-python",
  "cs50-sql",
  "databricks-de",
  "google-cloud-da",
  "aws-cloud-practitioner",
  "nptel-computer-arch",
];

const MORE_IDS = [
  "ibm-python-de",
  "ibm-python-ds",
  "ibm-intro-de",
  "ibm-skillsbuild-python",
  "mongodb-basics",
  "coursera-excel",
];

const issuerLogos: Record<string, string> = {
  "Databricks": "https://www.google.com/s2/favicons?domain=databricks.com&sz=128",
  "Harvard University": "/images/logos/harvard.png",
  "Google": "https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg",
  "IBM": "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
  "IBM SkillsBuild": "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
  "Amazon Web Services (AWS)": "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
  "NPTEL": "/images/logos/nptel.png",
  "MongoDB": "/images/logos/mongodb.png",
  "Coursera": "/images/logos/coursera.png",
  "EduSkills Foundation®": "https://www.google.com/s2/favicons?domain=eduskillsfoundation.org&sz=128",
};

export default function Certifications() {
  const [showAll, setShowAll] = useState(false);

  const visibleIds = showAll ? [...TOP_IDS, ...MORE_IDS] : TOP_IDS;
  const displayed = visibleIds
    .map((id) => certifications.find((c) => c.id === id))
    .filter(Boolean) as typeof certifications;

  return (
    <section
      id="certifications"
      className="section-padding border-t border-[var(--border)] scroll-mt-20"
      style={{ background: "var(--bg-base)" }}
    >
      <div className="container-xl">
        <SectionHeader
          label="Verified Credentials"
          title="Certifications &amp; Training"
          subtitle="Curated core credentials across database systems, Python, Databricks, Google Cloud, AWS, and NPTEL."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 mt-6">
          {displayed.map((cert, i) => {
            const logo = issuerLogos[cert.issuer];

            return (
              <motion.div
                key={cert.id}
                className="pro-card p-4 sm:p-5 flex flex-col justify-between bg-[var(--bg-card)]"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-30px" }}
                transition={{ delay: (i % 6) * 0.03, duration: 0.25 }}
              >
                <div>
                  <div className="flex items-start justify-between gap-2.5 mb-2.5">
                    <div className="w-11 h-11 rounded-lg bg-white flex items-center justify-center p-1.5 border border-[var(--border)] shrink-0 shadow-2xs">
                      {logo ? (
                        <img src={logo} alt={cert.issuer} className="w-full h-full object-contain" />
                      ) : (
                        <Award size={20} className="text-slate-700" />
                      )}
                    </div>
                    <span className="text-[11px] font-mono text-[var(--text-muted)] flex items-center gap-1">
                      <Calendar size={10} />
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="font-bold text-xs sm:text-sm text-[var(--text-primary)] leading-snug mb-1">
                    {cert.name}
                  </h3>

                  <div className="flex items-center gap-1 text-[11px] text-[var(--text-muted)] mb-2">
                    <Building2 size={11} className="shrink-0" />
                    <span>{cert.issuer}</span>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-[var(--border)] mt-2 flex items-center justify-between">
                  {cert.certificateId ? (
                    <span className="text-[10px] font-mono text-[var(--text-muted)] truncate max-w-[190px]" title={cert.certificateId}>
                      ID: {cert.certificateId}
                    </span>
                  ) : (
                    <span className="text-[10px] text-[var(--text-muted)] flex items-center gap-1">
                      <CheckCircle2 size={10} className="text-slate-600 dark:text-slate-400" />
                      Verified
                    </span>
                  )}

                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[var(--text-primary)] hover:underline flex items-center gap-1"
                    >
                      Verify
                      <ExternalLink size={11} />
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-6 flex justify-center">
          <button
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors cursor-pointer shadow-2xs"
          >
            {showAll ? (
              <>
                <ChevronUp size={14} />
                Show less
              </>
            ) : (
              <>
                <ChevronDown size={14} />
                Show {MORE_IDS.length} more
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
