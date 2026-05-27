"use client";

import React, { useState } from "react";
import { INITIAL_EXPERIENCE, Experience as ExpType } from "../../data/portfolioData";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Calendar, ChevronDown, ChevronUp, Radio } from "lucide-react";

export const Experience: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>("e1"); // Expand the first item by default

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="experience" className="relative py-24 px-6 overflow-hidden">
      {/* Separator cyber line */}
      <div className="max-w-7xl mx-auto mb-10">
        <div className="cyber-line-horizontal" />
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Title */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-white/5 border border-white/10 text-xs font-mono text-slate-400 mb-4">
            <Briefcase className="w-3.5 h-3.5 text-primary-purple" />
            <span>CORE_ENGINE: TIMELINE_JOURNAL</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold font-outfit tracking-tight text-white mb-4">
            Professional Chronology
          </h2>
          <p className="text-slate-400 text-sm max-w-md mx-auto">
            Click on any nodes to toggle detailed job accomplishments and technical impact metrics.
          </p>
        </div>

        {/* Timeline Path Structure */}
        <div className="relative border-l border-white/10 pl-6 sm:pl-10 ml-4 sm:ml-8 flex flex-col gap-10">
          {/* Neon vertical connection track */}
          <div className="absolute top-0 bottom-0 left-0 w-[2px] bg-gradient-to-b from-primary-cyan via-primary-purple to-transparent pointer-events-none" />

          {INITIAL_EXPERIENCE.map((exp, idx) => {
            const isExpanded = expandedId === exp.id;
            return (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={exp.id}
                className="relative"
              >
                {/* Glowing Node Button on the line */}
                <button
                  onClick={() => toggleExpand(exp.id)}
                  className={`absolute -left-[37px] sm:-left-[53px] top-1.5 w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center border font-mono text-[10px] font-bold transition-all z-10 cursor-default ${
                    isExpanded
                      ? "bg-primary-cyan border-primary-cyan text-slate-900 shadow-[0_0_15px_#00F5FF]"
                      : "bg-[#030406] border-white/20 text-slate-400 hover:border-primary-cyan/50 hover:text-white"
                  }`}
                >
                  {exp.iconText}
                </button>

                {/* Card body */}
                <div
                  onClick={() => toggleExpand(exp.id)}
                  className={`glass-panel rounded-xl p-5 sm:p-6 cursor-default transition-all duration-300 ${
                    isExpanded
                      ? "border-primary-cyan/20 bg-primary-cyan/[0.02]"
                      : "hover:border-white/10"
                  }`}
                >
                  {/* Header info */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-lg font-bold font-outfit text-white flex items-center gap-2">
                        {exp.role}
                        {idx === 0 && (
                          <span className="inline-flex items-center gap-1 text-[9px] font-mono font-bold bg-primary-mint/10 border border-primary-mint/20 text-primary-mint px-1.5 py-0.5 rounded">
                            <Radio className="w-2.5 h-2.5 animate-ping" />
                            ACTIVE
                          </span>
                        )}
                      </h3>
                      <p className="text-sm text-primary-cyan font-mono mt-0.5">
                        {exp.company}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 text-slate-400 font-mono text-xs">
                      <Calendar className="w-3.5 h-3.5 text-primary-purple" />
                      <span>{exp.duration}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 ml-1 text-slate-500" />
                      ) : (
                        <ChevronDown className="w-4 h-4 ml-1 text-slate-500" />
                      )}
                    </div>
                  </div>

                  {/* Expandable points */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <ul className="flex flex-col gap-3 mt-4 pt-4 border-t border-white/5 text-slate-300 text-sm leading-relaxed list-none">
                          {exp.points.map((pt, pIdx) => (
                            <li key={pIdx} className="flex gap-2.5 items-start">
                              <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary-purple mt-2 flex-shrink-0" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
