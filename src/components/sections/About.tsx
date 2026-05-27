"use client";

import React from "react";
import { motion } from "framer-motion";
import { Brain, Database, Cpu, Layout, Server, Sparkles } from "lucide-react";

export const About: React.FC = () => {
  const cards = [
    {
      title: "Agentic AI Orchestration",
      description:
        "Building autonomous, multi-agent systems using LangGraph, LangChain, and Model Context Protocol (MCP). Specialized in complex decision routing and memory-augmented RAG structures.",
      icon: Brain,
      color: "from-primary-cyan to-primary-purple",
      glow: "rgba(0, 245, 255, 0.15)",
    },
    {
      title: "Cloud & Big Data Pipelines",
      description:
        "Developing scalable data lakehouses on Azure and Databricks. Creating stream processing pipelines using PySpark, Kafka, and Delta Lake schemas for low-latency BI reports.",
      icon: Database,
      color: "from-primary-purple to-primary-mint",
      glow: "rgba(124, 58, 237, 0.15)",
    },
    {
      title: "Full Stack Engineering",
      description:
        "Crafting responsive interfaces in Next.js, React, and TypeScript. Designing modular state components, Tailwind compositions, and securing them with backend API gateways.",
      icon: Layout,
      color: "from-primary-mint to-primary-cyan",
      glow: "rgba(0, 255, 163, 0.15)",
    },
  ];

  return (
    <section id="about" className="relative py-24 px-6 overflow-hidden bg-[#030406]/40">
      {/* Decorative horizontal lines */}
      <div className="max-w-7xl mx-auto mb-10">
        <div className="cyber-line-horizontal" />
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Detail */}
          <div className="lg:col-span-5 text-left">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-white/5 border border-white/10 text-xs font-mono text-slate-400 mb-4">
                <Sparkles className="w-3.5 h-3.5 text-primary-cyan" />
                <span>CORE_ENGINE: PROFILE_OVERVIEW</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold font-outfit mb-6 tracking-tight">
                Engineering at the
                <span className="block mt-1 bg-gradient-to-r from-primary-cyan to-primary-purple bg-clip-text text-transparent">
                  Intersection of AI & Data
                </span>
              </h2>
              <p className="text-slate-400 leading-relaxed mb-6">
                As a hybrid Engineer, I bridge the gap between machine intelligence pipelines and web-scale applications. My background spans data aggregation, cloud-native orchestration, and interactive application development.
              </p>
              <p className="text-slate-400 leading-relaxed">
                Currently, at **ListenFirst Media**, I construct intelligent multi-agent workspaces that automate raw social analytics, creating semantic agents that query knowledge graphs. I specialize in designing structures that are modular, testable, and ready to scale.
              </p>
            </motion.div>
          </div>

          {/* Right Cards Showcase Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, staggerChildren: 0.15 }}
              className="flex flex-col gap-6"
            >
              {cards.map((card, idx) => {
                const IconComponent = card.icon;
                return (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -4, scale: 1.01 }}
                    className="glass-panel glass-panel-hover rounded-xl p-6 relative flex flex-col sm:flex-row gap-5 items-start group transition-all duration-300"
                    style={{
                      boxShadow: `inset 0 0 12px rgba(255,255,255,0.01)`,
                    }}
                  >
                    {/* Floating Side Light Indicator */}
                    <div className="absolute top-0 left-0 bottom-0 w-[3px] rounded-l-xl bg-gradient-to-b from-primary-cyan to-primary-purple opacity-40 group-hover:opacity-100 transition-opacity" />

                    {/* Icon Container */}
                    <div className="p-3.5 rounded-lg bg-gradient-to-tr from-white/5 to-white/10 border border-white/10 group-hover:border-primary-cyan/20 group-hover:bg-primary-cyan/5 transition-all text-slate-300 group-hover:text-primary-cyan flex-shrink-0">
                      <IconComponent className="w-6 h-6" />
                    </div>

                    {/* Content Detail */}
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold font-outfit text-white tracking-wide mb-2 flex items-center gap-2">
                        {card.title}
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-cyan opacity-0 group-hover:opacity-100 transition-opacity" />
                      </h3>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
