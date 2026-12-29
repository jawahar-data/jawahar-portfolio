"use client";

import React from "react";
import { motion } from "framer-motion";
import { Trophy, Award, Rocket, Calendar } from "lucide-react";
import { LeetCodeIcon } from "@/components/ui/Icons";
import { achievements } from "@/data/achievements";
import SectionHeader from "@/components/ui/SectionHeader";

const iconMap: Record<string, React.ReactNode> = {
  rocket: <Rocket size={16} />,
  trophy: <Trophy size={16} />,
  award: <Award size={16} />,
  code: <LeetCodeIcon size={16} className="text-[#FFA116]" />,
};

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="section-padding border-t border-[var(--border)] scroll-mt-20"
      style={{ background: "var(--bg-surface)" }}
    >
      <div className="container-xl">
        <SectionHeader
          label="Honors &amp; Hackathons"
          title="Achievements"
          subtitle="Hackathon participation, project exhibitions, and competitive SQL/algorithm practice."
        />

        {/* Compact 4-row highlight strip */}
        <div className="flex flex-col gap-3 mt-6">
          {achievements.map((item, i) => (
            <motion.div
              key={item.id}
              className="pro-card px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[var(--bg-card)]"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-20px" }}
              transition={{ delay: i * 0.04, duration: 0.25 }}
            >
              <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border)] shadow-2xs">
                  {iconMap[item.icon] || <Award size={16} />}
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-xs sm:text-sm text-[var(--text-primary)] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] leading-snug mt-0.5">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 pl-11 sm:pl-0">
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded border border-[var(--border)] text-[var(--text-secondary)] bg-[var(--bg-subtle)]">
                  {item.category}
                </span>
                {item.date && (
                  <span className="text-[11px] font-mono text-[var(--text-muted)] flex items-center gap-1">
                    <Calendar size={11} />
                    {item.date}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
