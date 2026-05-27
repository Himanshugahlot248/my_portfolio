"use client";

import React, { useState } from "react";
import { usePortfolio } from "../../context/PortfolioContext";
import { Modal } from "../ui/Modal";
import { motion, AnimatePresence } from "framer-motion";
import { Github } from "../ui/BrandIcons";
import {
  ExternalLink,
  Plus,
  Edit2,
  Trash2,
  ChevronUp,
  ChevronDown,
  FolderKanban,
  Eye,
  Layers,
} from "lucide-react";

export const Projects: React.FC = () => {
  const {
    projects,
    isAdminMode,
    addProject,
    editProject,
    deleteProject,
    reorderProjects,
  } = usePortfolio();

  // Detail Modal states
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  
  // Edit/Add Modal states
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingProjId, setEditingProjId] = useState<string | null>(null);

  // Project Form states
  const [projTitle, setProjTitle] = useState("");
  const [projDesc, setProjDesc] = useState("");
  const [projLongDesc, setProjLongDesc] = useState("");
  const [projThumbnail, setProjThumbnail] = useState("");
  const [projTags, setProjTags] = useState("");
  const [projGithub, setProjGithub] = useState("");
  const [projLive, setProjLive] = useState("");

  const selectedProject = projects.find((p) => p.id === selectedProjectId);

  const handleOpenAddProject = () => {
    setEditingProjId(null);
    setProjTitle("");
    setProjDesc("");
    setProjLongDesc("");
    // Default Unsplash agritech/AI imagery
    setProjThumbnail("https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60");
    setProjTags("");
    setProjGithub("");
    setProjLive("");
    setIsEditModalOpen(true);
  };

  const handleOpenEditProject = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid opening details modal
    const p = projects.find((proj) => proj.id === id);
    if (!p) return;
    setEditingProjId(id);
    setProjTitle(p.title);
    setProjDesc(p.description);
    setProjLongDesc(p.longDescription);
    setProjThumbnail(p.thumbnail);
    setProjTags(p.tags.join(", "));
    setProjGithub(p.githubUrl || "");
    setProjLive(p.liveUrl || "");
    setIsEditModalOpen(true);
  };

  const handleProjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projTitle || !projDesc) return;

    const data = {
      title: projTitle,
      description: projDesc,
      longDescription: projLongDesc || projDesc,
      thumbnail: projThumbnail || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60",
      tags: projTags.split(",").map((t) => t.trim()).filter((t) => t !== ""),
      githubUrl: projGithub || undefined,
      liveUrl: projLive || undefined,
    };

    if (editingProjId) {
      editProject(editingProjId, data);
    } else {
      addProject(data);
    }
    setIsEditModalOpen(false);
  };

  const handleDeleteProject = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Are you sure you want to delete this project?")) {
      deleteProject(id);
    }
  };

  const handleReorder = (id: string, direction: "up" | "down", e: React.MouseEvent) => {
    e.stopPropagation();
    reorderProjects(id, direction);
  };

  return (
    <section id="projects" className="relative py-24 px-6 overflow-hidden bg-[#030406]/20">
      {/* Decorative separating line */}
      <div className="max-w-7xl mx-auto mb-10">
        <div className="cyber-line-horizontal" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6">
          <div className="text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-white/5 border border-white/10 text-xs font-mono text-slate-400 mb-4">
              <FolderKanban className="w-3.5 h-3.5 text-primary-cyan" />
              <span>CORE_ENGINE: PROJECTS_REGISTRY</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold font-outfit tracking-tight text-white">
              Futuristic Showcase
            </h2>
          </div>

          {/* Add Project FAB / Control button */}
          {isAdminMode && (
            <button
              onClick={handleOpenAddProject}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-mono rounded bg-primary-cyan/10 border border-primary-cyan/20 text-primary-cyan hover:bg-primary-cyan/20 transition-all cursor-default"
            >
              <Plus className="w-4 h-4" />
              <span>REGISTER_PROJECT</span>
            </button>
          )}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {projects.map((project, idx) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                onClick={() => setSelectedProjectId(project.id)}
                className="group relative glass-panel rounded-xl overflow-hidden cursor-default transition-all duration-500 border border-white/5 hover:border-primary-cyan/30 hover:shadow-[0_10px_30px_rgba(0,245,255,0.1)] flex flex-col h-[420px]"
              >
                {/* Thumbnail Preview Area */}
                <div className="relative h-44 overflow-hidden bg-black/40">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b10] to-transparent z-10 opacity-60" />
                  
                  {/* Image hover zoom */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                  />

                  {/* High tech glow overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary-cyan/10 to-primary-purple/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />

                  {/* Click to expand hover eye indicator */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                    <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/80 text-xs text-primary-cyan border border-primary-cyan/30 backdrop-blur-sm">
                      <Eye className="w-3.5 h-3.5" />
                      EXPLORE_METRICS
                    </span>
                  </div>
                </div>

                {/* Content Details Area */}
                <div className="p-5 flex-1 flex flex-col justify-between relative bg-[#0a0b10]/40">
                  <div>
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.tags.slice(0, 3).map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-slate-400"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 3 && (
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-slate-500">
                          +{project.tags.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold font-outfit text-white mb-2 group-hover:text-primary-cyan transition-colors tracking-wide">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-4 relative z-20">
                    <div className="flex gap-3">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-white transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>CODE</span>
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-1 text-[11px] font-mono text-primary-cyan hover:text-glow-cyan transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>LIVE</span>
                        </a>
                      )}
                    </div>

                    <span className="text-[10px] font-mono text-slate-600">
                      ID_0{project.order}
                    </span>
                  </div>
                </div>

                {/* Admin Cards Overlays */}
                {isAdminMode && (
                  <div className="absolute top-2 left-2 z-30 flex items-center gap-1 bg-black/80 backdrop-blur-md px-2 py-1 rounded border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => handleReorder(project.id, "up", e)}
                      className="p-1 text-slate-400 hover:text-primary-cyan rounded hover:bg-white/5 cursor-default"
                      title="Move Up"
                    >
                      <ChevronUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => handleReorder(project.id, "down", e)}
                      className="p-1 text-slate-400 hover:text-primary-cyan rounded hover:bg-white/5 cursor-default"
                      title="Move Down"
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                    <div className="w-[1px] h-3 bg-white/10 mx-1" />
                    <button
                      onClick={(e) => handleOpenEditProject(project.id, e)}
                      className="p-1 text-slate-400 hover:text-primary-mint rounded hover:bg-white/5 cursor-default"
                      title="Edit project"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => handleDeleteProject(project.id, e)}
                      className="p-1 text-slate-400 hover:text-red-400 rounded hover:bg-white/5 cursor-default"
                      title="Delete project"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* PROJECT DETAILED EXPLORE SHEET */}
      <Modal
        isOpen={selectedProjectId !== null}
        onClose={() => setSelectedProjectId(null)}
        title={selectedProject?.title || "PROJECT_DETAILS"}
      >
        {selectedProject && (
          <div className="flex flex-col gap-6">
            {/* Thumbnail */}
            <div className="relative h-56 rounded-lg overflow-hidden border border-white/10 bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedProject.thumbnail}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-85" />
              <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                {selectedProject.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/75 border border-primary-cyan/20 text-primary-cyan"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="flex flex-col gap-2">
              <h4 className="text-xs font-mono text-slate-400 flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-primary-purple" />
                SYSTEM_SPECIFICATIONS
              </h4>
              <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-line">
                {selectedProject.longDescription}
              </p>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3 border-t border-white/5 pt-5 mt-2">
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-slate-100 text-sm font-semibold font-outfit transition-all cursor-default"
                >
                  <Github className="w-4 h-4" />
                  <span>REPOSITORY</span>
                </a>
              )}
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-gradient-to-r from-primary-cyan to-primary-purple text-slate-900 text-sm font-bold font-outfit hover:shadow-[0_0_15px_rgba(0,245,255,0.3)] transition-all cursor-default"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>LIVE_DEMO</span>
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* PROJECT ADD/EDIT MODAL */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title={editingProjId ? "UPDATE_PROJECT_SPEC" : "REGISTER_NEW_PROJECT"}
      >
        <form onSubmit={handleProjectSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-mono text-slate-400">PROJECT_TITLE</label>
            <input
              type="text"
              required
              value={projTitle}
              onChange={(e) => setProjTitle(e.target.value)}
              className="px-3 py-2 rounded bg-black/40 border border-white/10 text-slate-200 text-sm focus:border-primary-cyan outline-none transition-colors"
              placeholder="e.g. FarmSetu, EV Sales Dashboard"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-mono text-slate-400">SHORT_DESCRIPTION</label>
            <input
              type="text"
              required
              value={projDesc}
              onChange={(e) => setProjDesc(e.target.value)}
              className="px-3 py-2 rounded bg-black/40 border border-white/10 text-slate-200 text-sm focus:border-primary-cyan outline-none transition-colors"
              placeholder="Quick one-line hook for grid cards"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-mono text-slate-400">DETAILED_ARCHITECTURE_SPECS</label>
            <textarea
              rows={4}
              value={projLongDesc}
              onChange={(e) => setProjLongDesc(e.target.value)}
              className="px-3 py-2 rounded bg-black/40 border border-white/10 text-slate-200 text-sm focus:border-primary-cyan outline-none transition-colors resize-none"
              placeholder="Deep dive explanation detailing databases, data flow, pipeline architecture..."
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-mono text-slate-400">TECH_STACK_TAGS (COMMA_SEPARATED)</label>
            <input
              type="text"
              value={projTags}
              onChange={(e) => setProjTags(e.target.value)}
              className="px-3 py-2 rounded bg-black/40 border border-white/10 text-slate-200 text-sm focus:border-primary-cyan outline-none transition-colors"
              placeholder="e.g. Next.js, LangGraph, Azure, PySpark"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-mono text-slate-400">THUMBNAIL_PREVIEW_URL</label>
            <input
              type="text"
              value={projThumbnail}
              onChange={(e) => setProjThumbnail(e.target.value)}
              className="px-3 py-2 rounded bg-black/40 border border-white/10 text-slate-200 text-sm focus:border-primary-cyan outline-none transition-colors"
              placeholder="Unsplash or custom absolute URL image path"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-mono text-slate-400">GITHUB_URL</label>
              <input
                type="url"
                value={projGithub}
                onChange={(e) => setProjGithub(e.target.value)}
                className="px-3 py-2 rounded bg-black/40 border border-white/10 text-slate-200 text-sm focus:border-primary-cyan outline-none transition-colors"
                placeholder="https://github.com/..."
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-mono text-slate-400">LIVE_DEMO_URL</label>
              <input
                type="url"
                value={projLive}
                onChange={(e) => setProjLive(e.target.value)}
                className="px-3 py-2 rounded bg-black/40 border border-white/10 text-slate-200 text-sm focus:border-primary-cyan outline-none transition-colors"
                placeholder="https://..."
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-2 w-full py-2.5 rounded bg-gradient-to-r from-primary-cyan to-primary-purple text-slate-900 font-semibold font-outfit text-sm hover:shadow-[0_0_15px_rgba(0,245,255,0.3)] transition-all cursor-default"
          >
            {editingProjId ? "UPDATE_PROJECT" : "DEPLOY_PROJECT"}
          </button>
        </form>
      </Modal>
    </section>
  );
};
