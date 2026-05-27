"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal as TermIcon, X, CornerDownLeft } from "lucide-react";

interface LogLine {
  text: string;
  type: "input" | "output" | "error" | "success" | "info";
  timestamp: string;
}

interface CommandCenterProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandCenter: React.FC<CommandCenterProps> = ({ isOpen, onClose }) => {
  const [inputVal, setInputVal] = useState("");
  const [logs, setLogs] = useState<LogLine[]>([]);
  const consoleEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Initialize terminal message
  useEffect(() => {
    if (logs.length === 0) {
      setLogs([
        {
          text: "Welcome to HG COMMAND SYSTEM v1.3.5",
          type: "success",
          timestamp: getTimestamp(),
        },
        {
          text: "Type /help to query system parameters, skills, or portfolio repositories.",
          type: "info",
          timestamp: getTimestamp(),
        },
      ]);
    }
  }, [logs.length]);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  // Handle Ctrl+K shortcut and Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // Toggled by parent trigger
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Auto scroll to bottom
  useEffect(() => {
    consoleEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  const getTimestamp = () => {
    return new Date().toLocaleTimeString([], { hour12: false });
  };

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const command = inputVal.trim().toLowerCase();
    if (!command) return;

    // Append input line
    const inputLine: LogLine = {
      text: `guest@himanshu.ai:~$ ${inputVal}`,
      type: "input",
      timestamp: getTimestamp(),
    };
    setLogs((prev) => [...prev, inputLine]);
    setInputVal("");

    // Process output
    setTimeout(() => {
      executeCommand(command);
    }, 150);
  };

  const executeCommand = (cmd: string) => {
    let output: LogLine[] = [];

    switch (cmd) {
      case "/help":
        output = [
          { text: "--------------------------------------------------", type: "info", timestamp: getTimestamp() },
          { text: "AVAILABLE UTILITIES:", type: "success", timestamp: getTimestamp() },
          { text: "  /about    - Overview of Himanshu's profile credentials", type: "info", timestamp: getTimestamp() },
          { text: "  /skills   - Query loaded skill metrics from matrix store", type: "info", timestamp: getTimestamp() },
          { text: "  /projects - Inspect compiled code base projects catalog", type: "info", timestamp: getTimestamp() },
          { text: "  /contact  - Display contact nodes and socials", type: "info", timestamp: getTimestamp() },
          { text: "  /clear    - Clear console display buffer", type: "info", timestamp: getTimestamp() },
          { text: "--------------------------------------------------", type: "info", timestamp: getTimestamp() },
        ];
        break;

      case "/about":
        output = [
          { text: ">>> PROFILE_QUERY: HIMANSHU GAHLOT", type: "success", timestamp: getTimestamp() },
          { text: "ROLE: AI Engineer | Data Engineer | Full Stack Specialist", type: "info", timestamp: getTimestamp() },
          { text: "FOCUS: Autonomous Agents, Vector Indices, Distributed Spark streams, Cloud Orchestration", type: "info", timestamp: getTimestamp() },
          { text: "DEGREES: B.Tech in CSE (Department Gold Medalist)", type: "info", timestamp: getTimestamp() },
          { text: "HONORS: Poornima Ratna, Smart India Hackathon Winner", type: "info", timestamp: getTimestamp() },
        ];
        break;

      case "/skills":
        output = [
          { text: ">>> STORAGE_QUERY: TECH_MATRIX", type: "success", timestamp: getTimestamp() },
          { text: "• [AI Systems]: LangChain, LangGraph, RAG, MCP Servers", type: "info", timestamp: getTimestamp() },
          { text: "• [Frontend]: React, Next.js, TypeScript, Tailwind CSS", type: "info", timestamp: getTimestamp() },
          { text: "• [Backend]: Python, Node.js, FastAPI, SQL", type: "info", timestamp: getTimestamp() },
          { text: "• [Data & Cloud]: Azure, Databricks, PySpark, Kafka, Docker", type: "info", timestamp: getTimestamp() },
        ];
        break;

      case "/projects":
        output = [
          { text: ">>> CATALOG_QUERY: COMPILED_REPOSITORIES", type: "success", timestamp: getTimestamp() },
          { text: "1. MULTI-AGENT COORDINATION HUB (LangGraph, MCP, TS)", type: "info", timestamp: getTimestamp() },
          { text: "2. FARMSETU (Agritech IoT, React, MongoDB, Node)", type: "info", timestamp: getTimestamp() },
          { text: "3. HYBRID RAG SEARCH (LangChain, Cohere Reranking, Pinecone)", type: "info", timestamp: getTimestamp() },
          { text: "4. EV SALES GRID (Azure ADF, Databricks, Spark SQL)", type: "info", timestamp: getTimestamp() },
          { text: "5. MOVIZES (Next.js, OpenAI Embeddings, Framer Motion)", type: "info", timestamp: getTimestamp() },
        ];
        break;

      case "/contact":
        output = [
          { text: ">>> COMMUNICATIONS_CHANNEL_OPEN", type: "success", timestamp: getTimestamp() },
          { text: "• EMAIL: himanshu.gahlot.cse@gmail.com (mock)", type: "info", timestamp: getTimestamp() },
          { text: "• LINKEDIN: linkedin.com/in/himanshu-gahlot", type: "info", timestamp: getTimestamp() },
          { text: "• GITHUB: github.com/himanshu-gahlot", type: "info", timestamp: getTimestamp() },
          { text: "• LEETCODE: Solved 3000+ problems (Handle: himanshu-gahlot)", type: "info", timestamp: getTimestamp() },
        ];
        break;

      case "/clear":
        setLogs([]);
        return;

      default:
        output = [
          { text: `sys_error: Command '${cmd}' not recognized.`, type: "error", timestamp: getTimestamp() },
          { text: "Type /help to view valid commands list.", type: "info", timestamp: getTimestamp() },
        ];
        break;
    }

    setLogs((prev) => [...prev, ...output]);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-md"
          />

          {/* Console Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative w-full max-w-2xl bg-[#050608]/95 border border-primary-cyan/30 rounded-xl shadow-2xl overflow-hidden z-10 flex flex-col h-[400px]"
          >
            {/* Holographic Glowing Header Line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary-cyan via-primary-purple to-primary-mint" />

            {/* Console Header */}
            <div className="bg-[#0a0b10] px-4 py-3 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TermIcon className="w-4 h-4 text-primary-cyan" />
                <span className="font-mono text-xs text-slate-300 font-semibold tracking-wide">
                  SYSTEM_TERMINAL: guest@himanshu.ai
                </span>
              </div>
              <button
                onClick={onClose}
                className="text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 p-1 rounded transition-colors border border-white/5 cursor-default"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Logs Area */}
            <div className="flex-1 p-5 overflow-y-auto font-mono text-xs leading-relaxed space-y-2 no-scrollbar bg-[#030406]/60">
              {logs.map((log, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <span className="text-slate-600 select-none">[{log.timestamp}]</span>
                  <p
                    className={
                      log.type === "input"
                        ? "text-primary-purple font-semibold"
                        : log.type === "success"
                        ? "text-primary-mint font-semibold"
                        : log.type === "error"
                        ? "text-red-400 font-semibold"
                        : log.type === "info"
                        ? "text-slate-300"
                        : "text-primary-cyan"
                    }
                  >
                    {log.text}
                  </p>
                </div>
              ))}
              <div ref={consoleEndRef} />
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleCommandSubmit}
              className="bg-[#0a0b10] border-t border-white/5 p-3 flex items-center gap-2"
            >
              <span className="font-mono text-xs text-primary-cyan pl-2 select-none">
                guest@himanshu.ai:~$
              </span>
              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                className="flex-1 bg-transparent border-none outline-none font-mono text-xs text-slate-200"
                placeholder="type /help or commands..."
                autoFocus
              />
              <button
                type="submit"
                className="p-1 rounded bg-white/5 text-slate-400 border border-white/10 flex items-center justify-center hover:text-primary-cyan hover:border-primary-cyan/20 cursor-default"
                title="Execute command"
              >
                <CornerDownLeft className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
