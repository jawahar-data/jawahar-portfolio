"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Play,
  Layers,
  AlertCircle,
  CheckCircle2,
  Images,
  Maximize2,
  X,
  Info,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/Icons";
import { projects, Project } from "@/data/projects";
import SectionHeader from "@/components/ui/SectionHeader";
import SupplyPulseDiagram from "@/components/ui/SupplyPulseDiagram";
import Image from "next/image";

function SupplyPulseModal({
  project,
  initialTab,
  initialShotIdx,
  onClose,
}: {
  project: Project;
  initialTab: "architecture" | "screenshots" | "overview";
  initialShotIdx: number;
  onClose: () => void;
}) {
  const [modalTab, setModalTab] = useState<"overview" | "architecture" | "screenshots">(initialTab);
  const [shotIdx, setShotIdx] = useState<number>(initialShotIdx);

  const screenshots = project.screenshots || [];
  const activeShot = screenshots[shotIdx];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/70 backdrop-blur-xs"
    >
      <motion.div
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.96, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-5xl w-full max-h-[92vh] rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--bg-card)] flex flex-col shadow-2xl"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 p-4 sm:p-5 border-b border-[var(--border)] bg-[var(--bg-surface)]">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="badge-pill">{project.badge}</span>
              <span className="text-[11px] px-2 py-0.5 rounded-full font-medium border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                {project.statusBadge}
              </span>
            </div>
            <h3 className="text-base sm:text-xl font-bold text-[var(--text-primary)] leading-snug">
              {project.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close project details"
            className="p-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Tabs */}
        <div className="px-4 sm:px-5 py-2.5 border-b border-[var(--border)] bg-[var(--bg-subtle)] flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-lg p-0.5 bg-[var(--bg-card)] border border-[var(--border)]">
            <button
              onClick={() => setModalTab("overview")}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all cursor-pointer ${
                modalTab === "overview"
                  ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] font-semibold"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              Overview &amp; Highlights
            </button>
            <button
              onClick={() => setModalTab("architecture")}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                modalTab === "architecture"
                  ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] font-semibold"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Layers size={12} />
              Architecture Diagram
            </button>
            <button
              onClick={() => setModalTab("screenshots")}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                modalTab === "screenshots"
                  ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] font-semibold"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Images size={12} />
              Screenshots ({screenshots.length})
            </button>
          </div>

          <div className="flex items-center gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1 rounded-md text-xs font-semibold bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:opacity-90"
              >
                Live Demo ↗
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1 rounded-md text-xs font-medium border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)]"
              >
                <GitHubIcon size={12} />
                GitHub Code ↗
              </a>
            )}
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 flex flex-col gap-5">
          {modalTab === "overview" && (
            <>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.tagline}
              </p>

              {project.metrics && (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="p-3 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] text-center"
                    >
                      <div className="text-sm sm:text-base font-bold font-mono text-[var(--text-primary)]">
                        {m.value}
                      </div>
                      <div className="text-[10px] text-[var(--text-muted)] mt-0.5 leading-tight">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {project.description.map((bullet, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border)]"
                  >
                    <CheckCircle2
                      size={15}
                      className="text-slate-700 dark:text-slate-300 shrink-0 mt-0.5"
                    />
                    <span className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {bullet}
                    </span>
                  </div>
                ))}
              </div>

              {project.provenanceNote && (
                <div className="flex items-start gap-2.5 p-3 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] text-xs text-[var(--text-muted)]">
                  <Info size={14} className="shrink-0 mt-0.5 text-[var(--text-secondary)]" />
                  <p className="leading-snug">
                    <span className="font-semibold text-[var(--text-primary)]">Data Provenance: </span>
                    {project.provenanceNote}
                  </p>
                </div>
              )}

              <div>
                <span className="text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-bold block mb-2">
                  Tech Stack
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="tag-chip font-mono">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}

          {modalTab === "architecture" && (
            <div className="flex flex-col gap-3">
              <SupplyPulseDiagram />
              {project.provenanceNote && (
                <p className="text-[11px] text-[var(--text-muted)] italic">
                  {project.provenanceNote}
                </p>
              )}
            </div>
          )}

          {modalTab === "screenshots" && activeShot && (
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap gap-1.5">
                {screenshots.map((shot, idx) => (
                  <button
                    key={shot.label}
                    onClick={() => setShotIdx(idx)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                      shotIdx === idx
                        ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] border-transparent"
                        : "bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--border-hover)]"
                    }`}
                  >
                    {idx + 1}. {shot.label}
                  </button>
                ))}
              </div>

              <div className="relative rounded-xl overflow-hidden border border-[var(--border)] bg-[#0b111d]">
                <Image
                  src={activeShot.url}
                  alt={`SupplyPulse — ${activeShot.label}`}
                  width={1400}
                  height={840}
                  className="w-full h-auto object-contain"
                />
              </div>

              <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span>
                  Viewing: <strong className="text-[var(--text-primary)]">{activeShot.label}</strong> ({shotIdx + 1} / {screenshots.length})
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShotIdx((shotIdx - 1 + screenshots.length) % screenshots.length)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-primary)] cursor-pointer"
                  >
                    <ChevronLeft size={13} />
                    Prev
                  </button>
                  <button
                    onClick={() => setShotIdx((shotIdx + 1) % screenshots.length)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-primary)] cursor-pointer"
                  >
                    Next
                    <ChevronRight size={13} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

function SupplyPulseCard({ project }: { project: Project }) {
  const [activeTab, setActiveTab] = useState<"architecture" | "screenshots">("architecture");
  const [shotIdx, setShotIdx] = useState<number>(0);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [modalInitialTab, setModalInitialTab] = useState<"overview" | "architecture" | "screenshots">("overview");

  const screenshots = project.screenshots || [];
  const activeShot = screenshots[shotIdx];

  const openModal = (tab: "overview" | "architecture" | "screenshots") => {
    setModalInitialTab(tab);
    setModalOpen(true);
  };

  return (
    <>
      <div className="pro-card p-6 sm:p-8 flex flex-col gap-6 relative overflow-hidden bg-[var(--bg-card)]">
        {/* Top Meta Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border)]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge-pill">{project.badge}</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-medium border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
              {project.statusBadge}
            </span>
          </div>
          <span className="text-xs font-mono text-[var(--text-muted)]">
            India / APAC · AWS EC2 + S3
          </span>
        </div>

        {/* Title & Tagline */}
        <div>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-1.5 text-[var(--text-primary)]">
            {project.title}
          </h3>
          <p className="text-xs sm:text-sm font-medium text-[var(--text-secondary)] leading-relaxed">
            {project.tagline}
          </p>
        </div>

        {/* Verified Stats / Quick Metrics Strip */}
        {project.metrics && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="p-3 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] text-center flex flex-col justify-center"
              >
                <span className="text-sm sm:text-base font-bold font-mono tracking-tight text-[var(--text-primary)]">
                  {metric.value}
                </span>
                <span className="text-[11px] text-[var(--text-muted)] mt-0.5 leading-tight">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Key Highlights (3 tight architecture & impact bullets) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
          {project.description.map((bullet, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2.5 p-3 rounded-md bg-[var(--bg-subtle)] border border-[var(--border)]"
            >
              <CheckCircle2
                size={14}
                className="text-slate-700 dark:text-slate-300 shrink-0 mt-0.5"
              />
              <span className="text-xs leading-relaxed">{bullet}</span>
            </div>
          ))}
        </div>

        {/* Interactive Visualization Switcher: Architecture Diagram vs Screenshots */}
        <div className="mt-1 flex flex-col gap-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              System Architecture &amp; Live Dashboard Views
            </span>
            <div className="inline-flex rounded-lg p-0.5 bg-[var(--bg-subtle)] border border-[var(--border)]">
              <button
                onClick={() => setActiveTab("architecture")}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "architecture"
                    ? "bg-[var(--bg-card)] text-[var(--text-primary)] font-semibold shadow-2xs border border-[var(--border)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Layers size={13} />
                Architecture Diagram
              </button>
              <button
                onClick={() => setActiveTab("screenshots")}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "screenshots"
                    ? "bg-[var(--bg-card)] text-[var(--text-primary)] font-semibold shadow-2xs border border-[var(--border)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Images size={13} />
                Screenshots ({screenshots.length})
              </button>
            </div>
          </div>

          {activeTab === "architecture" ? (
            <SupplyPulseDiagram />
          ) : (
            <div className="flex flex-col gap-2.5">
              {/* Screenshot Selector Pills */}
              <div className="flex flex-wrap gap-1.5">
                {screenshots.map((shot, idx) => (
                  <button
                    key={shot.label}
                    onClick={() => setShotIdx(idx)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors cursor-pointer ${
                      shotIdx === idx
                        ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] border-transparent"
                        : "bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--border-hover)]"
                    }`}
                  >
                    {shot.label}
                  </button>
                ))}
              </div>

              {activeShot && (
                <div
                  onClick={() => openModal("screenshots")}
                  className="group relative w-full rounded-xl overflow-hidden border border-[var(--border)] bg-[#0b111d] cursor-pointer"
                  title="Click to expand screenshot"
                >
                  <Image
                    src={activeShot.url}
                    alt={`SupplyPulse — ${activeShot.label}`}
                    width={1400}
                    height={840}
                    className="w-full h-auto object-contain"
                  />
                  <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-black/75 text-white text-[11px] font-medium flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
                    <Maximize2 size={12} />
                    Expand View
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Data Provenance Note */}
        {project.provenanceNote && (
          <div className="flex items-start gap-2.5 p-3 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] text-[11px] sm:text-xs text-[var(--text-muted)]">
            <Info size={14} className="shrink-0 mt-0.5 text-[var(--text-secondary)]" />
            <p className="leading-snug">
              <span className="font-semibold text-[var(--text-primary)]">Data Provenance: </span>
              {project.provenanceNote}
            </p>
          </div>
        )}

        {/* Tech Stack Badges */}
        <div>
          <span className="text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-bold block mb-2">
            Tech Stack
          </span>
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span key={tech} className="tag-chip font-mono">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action CTAs + On-Demand EC2 Guard Note */}
        <div className="flex flex-col gap-2.5 pt-4 border-t border-[var(--border)]">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg font-semibold text-xs bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:opacity-90 transition-opacity shadow-xs"
              >
                Live Demo ↗
              </a>
            )}

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg font-medium text-xs border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors shadow-2xs"
              >
                <GitHubIcon size={13} />
                GitHub Code ↗
              </a>
            )}

            <button
              onClick={() => openModal("screenshots")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-medium text-xs border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <Images size={12} />
              View All 5 Screenshots
            </button>
          </div>
          <p className="text-[11px] text-[var(--text-muted)]">
            Live EC2 demo runs on-demand to conserve AWS credits — full dashboard screenshots &amp; architecture diagram are always accessible above.
          </p>
        </div>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <SupplyPulseModal
            project={project}
            initialTab={modalInitialTab}
            initialShotIdx={shotIdx}
            onClose={() => setModalOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

function FlowMatrixCard({ project }: { project: Project }) {
  const [activeTab, setActiveTab] = useState<"architecture" | "video">("architecture");

  return (
    <div className="pro-card p-6 sm:p-8 flex flex-col gap-6 relative overflow-hidden bg-[var(--bg-card)]">
      {/* Top Meta Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border)]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="badge-pill">
            {project.badge}
          </span>
          <span className="text-xs px-2.5 py-0.5 rounded-full font-medium border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
            {project.statusBadge}
          </span>
        </div>
        <span className="text-xs font-mono text-[var(--text-muted)]">
          {project.period}
        </span>
      </div>

      {/* Title & Tagline */}
      <div>
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-1 text-[var(--text-primary)]">
          {project.title}
        </h3>
        <p className="text-xs sm:text-sm font-medium text-[var(--text-secondary)]">
          {project.tagline}
        </p>
      </div>

      {/* Description Bullets */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
        {project.description.map((bullet, idx) => (
          <div key={idx} className="flex items-start gap-2 p-2.5 rounded-md bg-[var(--bg-subtle)] border border-[var(--border)]">
            <CheckCircle2 size={14} className="text-slate-700 dark:text-slate-300 shrink-0 mt-0.5" />
            <span className="text-xs leading-relaxed">{bullet}</span>
          </div>
        ))}
      </div>

      {/* Media Switcher: Architecture Diagram vs Video Walkthrough */}
      <div className="mt-1 flex flex-col gap-2.5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            System Visualization
          </span>
          <div className="inline-flex rounded-lg p-0.5 bg-[var(--bg-subtle)] border border-[var(--border)]">
            <button
              onClick={() => setActiveTab("architecture")}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === "architecture"
                  ? "bg-[var(--bg-card)] text-[var(--text-primary)] font-semibold shadow-2xs border border-[var(--border)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Layers size={13} />
              Architecture Diagram
            </button>
            <button
              onClick={() => setActiveTab("video")}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === "video"
                  ? "bg-[var(--bg-card)] text-[var(--text-primary)] font-semibold shadow-2xs border border-[var(--border)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Play size={13} />
              Video Walkthrough
            </button>
          </div>
        </div>

        {/* Media Player */}
        {activeTab === "architecture" && project.architectureImage ? (
          <div className="w-full rounded-lg overflow-hidden border border-[var(--border)] bg-black/5 dark:bg-black/40">
            <Image
              src={project.architectureImage}
              alt="FlowMatrix Pipeline Architecture"
              width={1200}
              height={675}
              className="w-full h-auto object-contain"
              priority
            />
          </div>
        ) : (
          <div className="video-responsive-wrapper">
            <iframe
              src={`https://www.youtube.com/embed/${project.youtubeId}?rel=0`}
              title={project.videoTitle || "FlowMatrix Architecture Walkthrough"}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}
      </div>

      {/* Tech Stack */}
      <div>
        <span className="text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-bold block mb-2">
          Tech Stack
        </span>
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span key={tech} className="tag-chip font-mono">
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Action Links */}
      <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-[var(--border)]">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg font-semibold text-xs bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:opacity-90 transition-opacity shadow-xs"
          >
            <ExternalLink size={13} />
            Live Dashboard
          </a>
        )}

        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg font-medium text-xs border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors shadow-2xs"
          >
            <GitHubIcon size={13} />
            View Source Code
          </a>
        )}

        <button
          onClick={() => setActiveTab(activeTab === "architecture" ? "video" : "architecture")}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-medium text-xs border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
        >
          {activeTab === "architecture" ? <Play size={12} /> : <Layers size={12} />}
          {activeTab === "architecture" ? "Watch Walkthrough" : "View Architecture"}
        </button>
      </div>
    </div>
  );
}

function CelestialXCard({ project }: { project: Project }) {
  return (
    <div className="pro-card p-6 sm:p-8 flex flex-col gap-6 relative overflow-hidden bg-[var(--bg-card)]">
      {/* Top Meta Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border)]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="badge-pill">
            {project.badge}
          </span>
          <span className="text-xs px-2.5 py-0.5 rounded-full font-medium border border-slate-300 dark:border-slate-700 bg-[var(--bg-subtle)] text-[var(--text-primary)]">
            {project.statusBadge}
          </span>
        </div>
        <span className="text-xs font-mono text-[var(--text-muted)]">
          Virudhunagar Local Event · Team of 3
        </span>
      </div>

      {/* Title & Tagline */}
      <div>
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-1 text-[var(--text-primary)]">
          {project.title}
        </h3>
        <p className="text-xs sm:text-sm font-medium text-[var(--text-secondary)]">
          {project.tagline}
        </p>
      </div>

      {/* Description */}
      <div className="flex flex-col gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
        {project.description.map((paragraph, i) => (
          <p key={i} className="leading-relaxed">
            {paragraph}
          </p>
        ))}
      </div>

      {/* Required Disclaimer Note */}
      {project.disclaimer && (
        <div className="flex items-start gap-2.5 p-3 rounded-lg border border-amber-400/40 bg-amber-500/8 text-amber-950 dark:text-amber-200 text-xs">
          <AlertCircle size={15} className="shrink-0 mt-0.5 text-amber-700 dark:text-amber-400" />
          <p className="leading-snug">
            <span className="font-semibold">Note: </span>
            {project.disclaimer}
          </p>
        </div>
      )}

      {/* Embedded YouTube Demo Video Player */}
      {project.youtubeId && (
        <div className="flex flex-col gap-2 mt-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5">
            <Play size={12} />
            Demo Walkthrough
          </span>
          <div className="video-responsive-wrapper">
            <iframe
              src={`https://www.youtube.com/embed/${project.youtubeId}?rel=0`}
              title={project.videoTitle || "CELESTIAL X Project Demo"}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}

      {/* Tech Stack Chips */}
      <div>
        <span className="text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-bold block mb-2">
          Stack Tags
        </span>
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span key={tech} className="tag-chip font-mono">
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Action Links */}
      <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-[var(--border)]">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg font-semibold text-xs bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:opacity-90 transition-opacity shadow-xs"
          >
            <ExternalLink size={13} />
            Live App (Streamlit)
          </a>
        )}

        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg font-medium text-xs border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors shadow-2xs"
          >
            <GitHubIcon size={13} />
            View Source Code
          </a>
        )}
      </div>
    </div>
  );
}

function StandardProjectCard({ project }: { project: Project }) {
  return (
    <div className="pro-card p-5 flex flex-col justify-between gap-4 h-full bg-[var(--bg-card)]">
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[11px] px-2 py-0.5 rounded font-medium border border-[var(--border)] text-[var(--text-muted)] bg-[var(--bg-subtle)]">
            {project.badge || project.organization}
          </span>
          <span className="text-[11px] font-mono text-[var(--text-muted)]">
            {project.period}
          </span>
        </div>

        <h4 className="text-base font-bold mb-1.5 text-[var(--text-primary)]">
          {project.title}
        </h4>

        <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-3">
          {project.shortDescription}
        </p>

        <ul className="flex flex-col gap-1.5 mb-3">
          {project.description.slice(0, 3).map((item, i) => (
            <li key={i} className="text-xs text-[var(--text-muted)] flex items-start gap-1.5">
              <span className="w-1 h-1 rounded-full bg-[var(--text-muted)] mt-1.5 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <div className="flex flex-wrap gap-1 mb-3 pt-3 border-t border-[var(--border)]">
          {project.techStack.map((tech) => (
            <span key={tech} className="text-[10px] px-2 py-0.5 rounded border border-[var(--border)] text-[var(--text-muted)] bg-[var(--bg-subtle)] font-mono">
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:opacity-90 transition-opacity"
            >
              <ExternalLink size={12} />
              Live Demo
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors"
            >
              <GitHubIcon size={12} />
              Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const supplyPulse = projects.find((p) => p.id === "supply-pulse");
  const flowMatrix = projects.find((p) => p.id === "flow-matrix");
  const celestialX = projects.find((p) => p.id === "celestial-x");
  const otherProjects = projects.filter(
    (p) => p.id !== "supply-pulse" && p.id !== "flow-matrix" && p.id !== "celestial-x"
  );

  return (
    <section id="projects" className="section-padding border-t border-[var(--border)] scroll-mt-20" style={{ background: "var(--bg-base)" }}>
      <div className="container-xl">
        <SectionHeader
          label="Portfolio Systems"
          title="Featured Projects"
          subtitle="Production data pipelines, spatiotemporal fire-event resolution, and end-to-end architectures."
        />

        <div className="flex flex-col gap-8 mt-6">
          {/* Flagship Project 1: SupplyPulse */}
          {supplyPulse && <SupplyPulseCard project={supplyPulse} />}

          {/* Flagship Project 2: FlowMatrix */}
          {flowMatrix && <FlowMatrixCard project={flowMatrix} />}

          {/* Flagship Project 3: CELESTIAL X (placed right after FlowMatrix) */}
          {celestialX && <CelestialXCard project={celestialX} />}

          {/* Additional Systems Grid */}
          {otherProjects.length > 0 && (
            <div className="mt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mb-3">
                Additional Open Source &amp; Hackathon Projects
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {otherProjects.map((p) => (
                  <StandardProjectCard key={p.id} project={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
