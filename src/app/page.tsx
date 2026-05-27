"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "../components/ui/Navbar";
import { Hero } from "../components/sections/Hero";
import { About } from "../components/sections/About";
import { Skills } from "../components/sections/Skills";
import { Projects } from "../components/sections/Projects";
import { Experience } from "../components/sections/Experience";
import { Achievements } from "../components/sections/Achievements";
import { Contact } from "../components/sections/Contact";
import { Footer } from "../components/ui/Footer";
import { AIChatbot } from "../components/ai/AIChatbot";
import { CommandCenter } from "../components/ai/CommandCenter";
import { Cpu, ShieldCheck } from "lucide-react";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [loadLog, setLoadLog] = useState("HG_OS [v1.0.0] Boot Sequence Initialized...");
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  // Boot Loading sequence simulator
  useEffect(() => {
    const timer = setInterval(() => {
      setLoadProgress((prev) => {
        const next = prev + Math.floor(Math.random() * 15) + 5;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsLoading(false), 500);
          return 100;
        }
        return next;
      });
    }, 150);

    return () => clearInterval(timer);
  }, []);

  // Update log messages based on progress
  useEffect(() => {
    if (loadProgress >= 15 && loadProgress < 40) {
      setLoadLog("Initializing neural network node connections...");
    } else if (loadProgress >= 40 && loadProgress < 65) {
      setLoadLog("Synthesizing Agentic workspaces and memory schemas...");
    } else if (loadProgress >= 65 && loadProgress < 85) {
      setLoadLog("Retrieving project catalog hashes from Pinecone Vector index...");
    } else if (loadProgress >= 85 && loadProgress < 100) {
      setLoadLog("Establishing Model Context Protocol (MCP) tool loops...");
    } else if (loadProgress === 100) {
      setLoadLog("Access Granted. Systems fully operational.");
    }
  }, [loadProgress]);

  return (
    <>
      {/* Boot Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-[99999] bg-[#030406] flex flex-col items-center justify-center p-6 text-left select-none"
          >
            <div className="w-full max-w-sm font-mono text-xs text-primary-cyan flex flex-col gap-4">
              {/* Logo / Icon */}
              <div className="flex items-center gap-3 justify-center mb-4">
                <div className="p-3 rounded-xl bg-primary-cyan/10 border border-primary-cyan/20 animate-pulse text-primary-cyan">
                  <Cpu className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="text-sm font-bold font-outfit text-white tracking-widest uppercase">
                    HG_OS SYSTEMS
                  </h1>
                  <p className="text-[10px] text-slate-500 font-mono">INITIATING_KERNEL_BOOT</p>
                </div>
              </div>

              {/* Progress bar */}
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/10">
                <div
                  className="h-full bg-gradient-to-r from-primary-cyan to-primary-purple transition-all duration-100"
                  style={{ width: `${loadProgress}%` }}
                />
              </div>

              {/* Status and logs */}
              <div className="flex justify-between items-center text-[10px] text-slate-500 font-semibold mt-1">
                <span>STAGE: LOADING_CORE</span>
                <span>{loadProgress}%</span>
              </div>

              <div className="mt-4 p-3 rounded border border-white/5 bg-[#0a0b10]/80 min-h-[50px] flex items-center">
                <p className="text-[10px] leading-relaxed text-slate-400">
                  <span className="text-primary-cyan animate-pulse">{">"} </span>
                  {loadLog}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main App Layout */}
      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col flex-grow"
        >
          {/* Top Navigation */}
          <Navbar onOpenTerminal={() => setIsTerminalOpen(true)} />

          {/* Sections */}
          <main className="flex-grow flex flex-col">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Achievements />
            <Contact />
          </main>

          {/* Bottom Footer */}
          <Footer />

          {/* Dialog Overlays / Chatbots */}
          <AIChatbot />
          <CommandCenter isOpen={isTerminalOpen} onClose={() => setIsTerminalOpen(false)} />
        </motion.div>
      )}
    </>
  );
}
