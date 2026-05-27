"use client";

import React, { useState } from "react";
import { usePortfolio } from "../../context/PortfolioContext";
import { Modal } from "../ui/Modal";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Edit2, Trash2, Cpu, Settings, Sliders } from "lucide-react";
import * as Icons from "lucide-react";

export const Skills: React.FC = () => {
  const {
    skills,
    skillCategories,
    isAdminMode,
    addSkill,
    editSkill,
    deleteSkill,
    addSkillCategory,
  } = usePortfolio();

  const [activeCategory, setActiveCategory] = useState<string>("all");
  
  // Modals state
  const [isSkillModalOpen, setIsSkillModalOpen] = useState(false);
  const [isCatModalOpen, setIsCatModalOpen] = useState(false);
  const [editingSkillId, setEditingSkillId] = useState<string | null>(null);

  // Skill Form states
  const [skillName, setSkillName] = useState("");
  const [skillCat, setSkillCat] = useState("");
  const [skillLevel, setSkillLevel] = useState(80);
  const [skillIcon, setSkillIcon] = useState("Cpu");

  // Category Form states
  const [catName, setCatName] = useState("");

  const iconOptions = [
    "Cpu", "Network", "Shuffle", "Database", "Layers", "Atom", 
    "Code2", "FileCode", "Palette", "Server", "Terminal", "Zap", 
    "Flame", "Cloud", "Box", "Repeat", "HardDrive", "Sliders"
  ];

  const handleOpenAddSkill = () => {
    setEditingSkillId(null);
    setSkillName("");
    setSkillCat(skillCategories[0]?.id || "");
    setSkillLevel(80);
    setSkillIcon("Cpu");
    setIsSkillModalOpen(true);
  };

  const handleOpenEditSkill = (id: string) => {
    const s = skills.find((skill) => skill.id === id);
    if (!s) return;
    setEditingSkillId(id);
    setSkillName(s.name);
    setSkillCat(s.category);
    setSkillLevel(s.level);
    setSkillIcon(s.iconName);
    setIsSkillModalOpen(true);
  };

  const handleSkillSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!skillName || !skillCat) return;

    const data = {
      name: skillName,
      category: skillCat,
      level: Number(skillLevel),
      iconName: skillIcon,
    };

    if (editingSkillId) {
      editSkill(editingSkillId, data);
    } else {
      addSkill(data);
    }
    setIsSkillModalOpen(false);
  };

  const handleCatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName) return;
    addSkillCategory({ name: catName });
    setCatName("");
    setIsCatModalOpen(false);
  };

  // Helper to render dynamic Lucide icons
  const renderIcon = (iconName: string) => {
    const IconComp = (Icons as any)[iconName];
    if (IconComp) return <IconComp className="w-5 h-5" />;
    return <Cpu className="w-5 h-5" />;
  };

  const filteredSkills =
    activeCategory === "all"
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="relative py-24 px-6 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6">
          <div className="text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-white/5 border border-white/10 text-xs font-mono text-slate-400 mb-4">
              <Settings className="w-3.5 h-3.5 text-primary-mint" />
              <span>CORE_ENGINE: SKILLSET_REGISTRY</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold font-outfit tracking-tight text-white">
              Dynamic Tech Matrix
            </h2>
          </div>

          {/* Admin Controls */}
          {isAdminMode && (
            <div className="flex items-center gap-3">
              <button
                onClick={handleOpenAddSkill}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-mono rounded bg-primary-cyan/10 border border-primary-cyan/20 text-primary-cyan hover:bg-primary-cyan/20 transition-all cursor-default"
              >
                <Plus className="w-4 h-4" />
                <span>ADD_SKILL</span>
              </button>
              <button
                onClick={() => setIsCatModalOpen(true)}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-mono rounded bg-primary-purple/10 border border-primary-purple/20 text-primary-purple hover:bg-primary-purple/20 transition-all cursor-default"
              >
                <Plus className="w-4 h-4" />
                <span>ADD_CATEGORY</span>
              </button>
            </div>
          )}
        </div>

        {/* Category Tabs Filter */}
        <div className="flex flex-wrap gap-2 mb-10 overflow-x-auto pb-2 no-scrollbar justify-start border-b border-white/5">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-2 text-xs font-mono rounded-t transition-all border-b-2 cursor-default ${
              activeCategory === "all"
                ? "border-primary-cyan text-primary-cyan bg-primary-cyan/5 font-semibold"
                : "border-transparent text-slate-400 hover:text-white"
            }`}
          >
            ALL_MATRICES
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 text-xs font-mono rounded-t transition-all border-b-2 cursor-default ${
                activeCategory === cat.id
                  ? "border-primary-cyan text-primary-cyan bg-primary-cyan/5 font-semibold"
                  : "border-transparent text-slate-400 hover:text-white"
              }`}
            >
              {cat.name.toUpperCase().replace(" & ", "_").replace(" ", "_")}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                layout
                key={skill.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -3 }}
                className="glass-panel rounded-xl p-5 relative overflow-hidden group transition-all duration-300 hover:border-primary-cyan/20"
              >
                {/* Visual glow background inside card */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/1 to-white/3 pointer-events-none" />
                <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-primary-cyan/5 blur-xl group-hover:bg-primary-cyan/10 transition-colors pointer-events-none" />

                {/* Skill Header */}
                <div className="flex items-center justify-between mb-4 relative z-10">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded bg-white/5 border border-white/10 text-slate-400 group-hover:text-primary-cyan group-hover:border-primary-cyan/20 group-hover:bg-primary-cyan/5 transition-colors">
                      {renderIcon(skill.iconName)}
                    </div>
                    <span className="font-outfit font-semibold text-slate-100 group-hover:text-glow-cyan transition-all">
                      {skill.name}
                    </span>
                  </div>

                  {/* Skill level display */}
                  <span className="text-xs font-mono text-primary-cyan bg-primary-cyan/10 px-2 py-0.5 rounded border border-primary-cyan/20">
                    {skill.level}%
                  </span>
                </div>

                {/* Level Progress Bar */}
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden mb-2 relative z-10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-primary-cyan to-primary-purple"
                  />
                </div>

                {/* Category label indicator */}
                <div className="text-[10px] font-mono text-slate-500 relative z-10">
                  REF: {skillCategories.find((c) => c.id === skill.category)?.name.toUpperCase() || "UNKNOWN"}
                </div>

                {/* Edit/Delete Admin Controls */}
                {isAdminMode && (
                  <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                    <button
                      onClick={() => handleOpenEditSkill(skill.id)}
                      className="p-1 text-slate-400 hover:text-primary-cyan hover:bg-white/5 rounded transition-all cursor-default"
                      title="Edit skill"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => deleteSkill(skill.id)}
                      className="p-1 text-slate-400 hover:text-red-400 hover:bg-white/5 rounded transition-all cursor-default"
                      title="Delete skill"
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

      {/* SKILL ADD/EDIT MODAL */}
      <Modal
        isOpen={isSkillModalOpen}
        onClose={() => setIsSkillModalOpen(false)}
        title={editingSkillId ? "UPDATE_SKILL_NODE" : "REGISTER_NEW_SKILL"}
      >
        <form onSubmit={handleSkillSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-mono text-slate-400">SKILL_NAME</label>
            <input
              type="text"
              required
              value={skillName}
              onChange={(e) => setSkillName(e.target.value)}
              className="px-3 py-2 rounded bg-black/40 border border-white/10 text-slate-200 text-sm focus:border-primary-cyan outline-none transition-colors"
              placeholder="e.g. Python, LangGraph"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-mono text-slate-400">CATEGORY_GROUP</label>
            <select
              value={skillCat}
              onChange={(e) => setSkillCat(e.target.value)}
              className="px-3 py-2 rounded bg-black/40 border border-white/10 text-slate-200 text-sm focus:border-primary-cyan outline-none transition-colors"
            >
              {skillCategories.map((cat) => (
                <option key={cat.id} value={cat.id} className="bg-[#030406] text-slate-200">
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center">
              <label className="text-xs font-mono text-slate-400">PROFICIENCY_LEVEL</label>
              <span className="text-xs font-mono text-primary-cyan">{skillLevel}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={skillLevel}
              onChange={(e) => setSkillLevel(Number(e.target.value))}
              className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary-cyan"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-mono text-slate-400">ICON_GLYPH</label>
            <div className="grid grid-cols-6 gap-2 max-h-[140px] overflow-y-auto border border-white/5 p-2.5 rounded bg-black/40">
              {iconOptions.map((icon) => (
                <button
                  key={icon}
                  type="button"
                  onClick={() => setSkillIcon(icon)}
                  className={`p-2 rounded border flex justify-center items-center hover:border-primary-cyan/40 hover:bg-primary-cyan/5 transition-all ${
                    skillIcon === icon
                      ? "border-primary-cyan bg-primary-cyan/10 text-primary-cyan"
                      : "border-white/10 text-slate-400"
                  }`}
                >
                  {renderIcon(icon)}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="mt-2 w-full py-2.5 rounded bg-gradient-to-r from-primary-cyan to-primary-purple text-slate-900 font-semibold font-outfit text-sm hover:shadow-[0_0_15px_rgba(0,245,255,0.3)] transition-all cursor-default"
          >
            {editingSkillId ? "UPDATE_NODE" : "REGISTER_NODE"}
          </button>
        </form>
      </Modal>

      {/* CATEGORY ADD MODAL */}
      <Modal
        isOpen={isCatModalOpen}
        onClose={() => setIsCatModalOpen(false)}
        title="REGISTER_NEW_CATEGORY"
      >
        <form onSubmit={handleCatSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-mono text-slate-400">CATEGORY_NAME</label>
            <input
              type="text"
              required
              value={catName}
              onChange={(e) => setCatName(e.target.value)}
              className="px-3 py-2 rounded bg-black/40 border border-white/10 text-slate-200 text-sm focus:border-primary-cyan outline-none transition-colors"
              placeholder="e.g. Web3, Security, Testing"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded bg-gradient-to-r from-primary-cyan to-primary-purple text-slate-900 font-semibold font-outfit text-sm hover:shadow-[0_0_15px_rgba(0,245,255,0.3)] transition-all cursor-default"
          >
            CREATE_CATEGORY
          </button>
        </form>
      </Modal>
    </section>
  );
};
