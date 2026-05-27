"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin } from "../ui/BrandIcons";
import { Terminal, Download, ArrowRight, BrainCircuit, Code, Globe, Database } from "lucide-react";

const SUBHEADINGS = [
  "AI Engineer",
  "Agentic AI Developer",
  "Data Engineer",
  "Full Stack Developer",
  "LangChain Developer",
  "Cloud & Big Data Engineer",
];

const CODE_SNIPPETS = [
  `const agent = new Agent({\n  role: "AI Orchestrator",\n  tools: [MCP, RAG],\n  memory: new VectorMemory()\n});`,
  `// Ingesting big data streams\nspark.readStream\n  .format("kafka")\n  .load()\n  .writeStream\n  .format("delta")`,
  `const graph = new StateGraph()\n  .addNode("agent", runAgent)\n  .addNode("tools", executeTools)\n  .addEdge("agent", "tools");`
];

export const Hero: React.FC = () => {
  const [subheadingIdx, setSubheadingIdx] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing effect hook
  useEffect(() => {
    const fullText = SUBHEADINGS[subheadingIdx];
    let timer: NodeJS.Timeout;

    if (isDeleting) {
      // Deleting speed
      timer = setTimeout(() => {
        setTypedText(fullText.substring(0, typedText.length - 1));
      }, 30);
    } else {
      // Typing speed
      timer = setTimeout(() => {
        setTypedText(fullText.substring(0, typedText.length + 1));
      }, 70);
    }

    // Switch states
    if (!isDeleting && typedText === fullText) {
      // Pause at full text
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && typedText === "") {
      setIsDeleting(false);
      setSubheadingIdx((prev) => (prev + 1) % SUBHEADINGS.length);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, subheadingIdx]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden px-6">
      {/* Cyber Grid Overlays */}
      <div className="absolute inset-0 cyber-grid-cyan -z-10" />
      
      {/* Aurora glowing backgrounds */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-primary-cyan/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[450px] h-[450px] rounded-full bg-primary-purple/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side Info */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Top Pill Info */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary-cyan/30 bg-primary-cyan/5 text-primary-cyan text-xs font-mono mb-6"
          >
            <BrainCircuit className="w-3.5 h-3.5 animate-pulse" />
            <span>OPERATIONAL MODULE ENGAGED: AGENTIC_AI</span>
          </motion.div>

          {/* Glowing Name Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold font-outfit tracking-tight mb-4"
          >
            <span className="block text-slate-300">Himanshu Gahlot</span>
            <span className="block mt-2 bg-gradient-to-r from-primary-cyan via-primary-purple to-primary-mint bg-clip-text text-transparent text-glow-cyan">
              AI & Data Engineer
            </span>
          </motion.h1>

          {/* Rotating Subheading Animation */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-10 flex items-center mb-6"
          >
            <p className="text-xl md:text-2xl font-mono text-slate-300">
              <span className="text-primary-cyan">{">"} </span>
              <span>{typedText}</span>
              <span className="inline-block w-1.5 h-5 bg-primary-cyan ml-1 caret-blink" />
            </p>
          </motion.div>

          {/* Bio Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base md:text-lg text-slate-400 max-w-xl mb-8 leading-relaxed"
          >
            I build production-ready **Agentic workflows**, high-throughput **data engineering pipelines**, and full-stack software. Specialized in LangChain/LangGraph orchestration, custom MCP tools, vector indices, and cloud big data.
          </motion.p>

          {/* Floating tech stack badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-2.5 mb-10 max-w-xl"
          >
            {["LangChain", "LangGraph", "MCP", "RAG", "PySpark", "Azure", "React"].map((badge, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded bg-[#0a0b10] border border-white/5 text-xs text-slate-400 hover:text-white hover:border-primary-cyan/30 hover:bg-primary-cyan/5 transition-all cursor-default"
              >
                {badge}
              </span>
            ))}
          </motion.div>

          {/* Call to Action Controls */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap items-center gap-4 mb-10 w-full"
          >
            <a
              href="#contact"
              className="flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-primary-cyan to-primary-purple text-slate-900 font-semibold font-outfit hover:shadow-[0_0_20px_rgba(0,245,255,0.4)] transition-all transform hover:-translate-y-0.5 group"
            >
              <span>Connect with Me</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#contact"
              className="flex items-center gap-2 px-6 py-3 rounded-lg border border-white/10 bg-white/5 text-slate-200 font-semibold font-outfit hover:bg-white/10 hover:border-white/20 transition-all transform hover:-translate-y-0.5"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center gap-4"
          >
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full border border-white/10 bg-white/5 text-slate-400 hover:text-white hover:border-primary-cyan/30 hover:scale-115 transition-all"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full border border-white/10 bg-white/5 text-slate-400 hover:text-white hover:border-primary-purple/30 hover:scale-115 transition-all"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://leetcode.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full border border-white/10 bg-white/5 text-slate-400 hover:text-white hover:border-primary-mint/30 hover:scale-115 transition-all flex items-center justify-center font-mono text-xs font-bold w-[38px] h-[38px]"
              title="Leetcode"
            >
              LC
            </a>
          </motion.div>
        </div>

        {/* Right Side: Code Snippet Console Panel */}
        <div className="lg:col-span-5 relative w-full flex justify-center">
          {/* Glowing back decoration */}
          <div className="absolute inset-0 bg-gradient-to-tr from-primary-cyan/20 to-primary-purple/20 blur-[60px] opacity-70 pointer-events-none rounded-2xl" />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ type: "spring", duration: 0.8 }}
            className="w-full max-w-md glass-panel rounded-xl overflow-hidden border border-white/10 shadow-2xl relative"
          >
            {/* Header bar */}
            <div className="bg-[#050608]/90 px-4 py-3 flex items-center justify-between border-b border-white/5">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
              </div>
              <span className="text-[11px] font-mono text-slate-500 flex items-center gap-1">
                <Terminal className="w-3 h-3 text-primary-cyan" />
                orchestrator.ts
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-primary-cyan/10 text-primary-cyan font-mono border border-primary-cyan/20">
                ACTIVE
              </span>
            </div>

            {/* Carousel Code Slides */}
            <div className="p-5 font-mono text-[12px] leading-relaxed overflow-x-auto min-h-[170px] bg-[#030406]/30">
              <AnimatePresence mode="wait">
                <motion.pre
                  key={subheadingIdx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="text-slate-300 whitespace-pre"
                >
                  <code>{CODE_SNIPPETS[subheadingIdx % CODE_SNIPPETS.length]}</code>
                </motion.pre>
              </AnimatePresence>
            </div>

            {/* Bottom operational status bar */}
            <div className="bg-[#050608]/90 px-4 py-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-slate-500">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-mint animate-pulse" />
                <span>SYS_TEMP: 34°C</span>
              </div>
              <span>LINE: {subheadingIdx * 12 + 1}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
