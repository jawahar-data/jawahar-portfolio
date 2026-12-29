"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Award, CheckCircle2, X } from "lucide-react";
import { GitHubIcon } from "@/components/ui/Icons";
import { experiences } from "@/data/experience";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Experience() {
  const [selectedCert, setSelectedCert] = useState<string | null>(null);

  const engineeringItems = experiences.filter((e) => e.type === "engineering");
  const trainingItems = experiences.filter((e) => e.type === "training");

  return (
    <section
      id="experience"
      className="section-padding border-t border-[var(--border)] scroll-mt-20"
      style={{ background: "var(--bg-base)" }}
    >
      <div className="container-xl">
        <SectionHeader
          label="Professional Experience"
          title="Internships &amp; Training"
          subtitle="Production-style PySpark &amp; Airflow capstone internship alongside structured cloud &amp; data engineering training cohorts."
        />

        {/* Primary Engineering Internship */}
        <div className="flex flex-col gap-6 mt-6">
          {engineeringItems.map((exp, i) => (
            <motion.div
              key={exp.id}
              className="pro-card p-6 sm:p-7 flex flex-col md:flex-row gap-5 items-start bg-[var(--bg-card)] ring-1 ring-[var(--border-hover)]"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.35 }}
            >
              {/* Logos */}
              <div className="flex md:flex-col items-center gap-2 shrink-0">
                {exp.logos ? (
                  exp.logos.map((logo, idx) => (
                    <div
                      key={idx}
                      className="w-12 h-12 rounded-lg bg-white flex items-center justify-center p-1.5 border border-[var(--border)] shadow-2xs"
                    >
                      <img src={logo} alt={`${exp.organization} logo`} className="w-full h-full object-contain" />
                    </div>
                  ))
                ) : (
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border)]">
                    <Briefcase size={18} />
                  </div>
                )}
              </div>

              {/* Main Content */}
              <div className="flex-1 flex flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold text-[var(--text-primary)]">
                      {exp.role}
                    </h3>
                    {exp.badge && (
                      <span className="badge-pill font-mono text-[11px]">
                        <Award size={12} />
                        {exp.badge}
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-mono text-[var(--text-muted)] bg-[var(--bg-subtle)] px-2.5 py-0.5 rounded border border-[var(--border)]">
                    {exp.period}
                  </span>
                </div>

                <p className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)] mb-0.5">
                  {exp.organization}
                </p>

                {exp.programmeType && (
                  <p className="text-xs text-[var(--text-muted)] italic mb-3">
                    {exp.programmeType}
                  </p>
                )}

                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                  {exp.description}
                </p>

                {/* Highlights */}
                {exp.highlights.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                    {exp.highlights.map((h, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                        <CheckCircle2 size={13} className="text-slate-600 dark:text-slate-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--border)] mt-auto">
                  {exp.repoUrl ? (
                    <span className="text-xs font-mono text-[var(--text-muted)]">
                      Open Source Capstone Repository
                    </span>
                  ) : <div />}

                  <div className="flex flex-wrap items-center gap-2">
                    {exp.repoUrl && (
                      <a
                        href={exp.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-all shadow-2xs"
                      >
                        <GitHubIcon size={13} />
                        View Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Structured Training Programs & Virtual Internships */}
        {trainingItems.length > 0 && (
          <div className="mt-10">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mb-3.5">
              Structured Training Programs &amp; Virtual Cohorts
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {trainingItems.map((item, i) => (
                <motion.div
                  key={item.id}
                  className="pro-card p-5 flex flex-col justify-between bg-[var(--bg-card)]"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: "-30px" }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className="flex items-center gap-1.5">
                        {item.logos?.map((logo, idx) => (
                          <div
                            key={idx}
                            className="w-9 h-9 rounded-md bg-white flex items-center justify-center p-1 border border-[var(--border)] shadow-2xs"
                          >
                            <img src={logo} alt={`${item.organization} logo`} className="w-full h-full object-contain" />
                          </div>
                        ))}
                      </div>
                      <span className="text-[11px] font-mono text-[var(--text-muted)] text-right">
                        {item.period}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 mb-1">
                      <h4 className="font-bold text-sm text-[var(--text-primary)] leading-snug">
                        {item.role}
                      </h4>
                      {item.badge && (
                        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-primary)]">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <p className="text-xs font-medium text-[var(--text-secondary)] mb-2">
                      {item.organization}
                    </p>

                    <p className="text-xs text-[var(--text-muted)] leading-relaxed mb-3">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--border)] mt-auto flex items-center justify-between gap-2">
                    {item.certificateId ? (
                      <span className="text-[10px] font-mono text-[var(--text-muted)] truncate" title={item.certificateId}>
                        ID: {item.certificateId}
                      </span>
                    ) : <span />}

                    {item.certificateImage && (
                      <button
                        onClick={() => setSelectedCert(item.certificateImage!)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-medium border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-all cursor-pointer shrink-0"
                      >
                        <Award size={11} />
                        Certificate
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Certificate Viewer Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[90vh] rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--bg-card)] flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between p-3.5 border-b border-[var(--border)] bg-[var(--bg-surface)]">
                <span className="text-xs font-semibold text-[var(--text-primary)]">Verified Credential</span>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="p-1 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="w-full h-[75vh] bg-white">
                <iframe
                  src={selectedCert}
                  title="Certificate Preview"
                  className="w-full h-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
