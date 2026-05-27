"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, User, Radio, Sparkles } from "lucide-react";

interface Message {
  sender: "bot" | "user";
  text: string;
  timestamp: string;
}

const FAQ_PROMPTS = [
  { text: "Overview of Himanshu's AI experience", key: "ai" },
  { text: "What is his LeetCode record?", key: "leetcode" },
  { text: "Show his core web tech stack", key: "stack" },
  { text: "How can I contact him?", key: "contact" },
];

const BOT_RESPONSES: Record<string, string> = {
  ai: "Himanshu specializes in **Agentic AI systems** using **LangGraph** and **LangChain** for orchestrating complex multi-agent workflows. He has built automated pipelines, hybrid dense-sparse RAG searches, Pinecone vector database indexers, and custom tools utilizing the **Model Context Protocol (MCP)**. At ListenFirst Media, he automated analytics workflows, raising operational speeds by 40%!",
  leetcode: "Himanshu is an algorithm specialist. He has successfully coded over **3000+ data structures and algorithm problems** across LeetCode, Codeforces, and GeeksforGeeks. He is a CSE Gold Medalist and SIH Hackathon winner.",
  stack: "His core tech stack includes:\n- **AI:** LangChain, LangGraph, MCP, Pinecone/Chroma\n- **Frontend:** React, Next.js (App Router), TypeScript, Tailwind CSS\n- **Backend & Cloud:** Python, Node.js, FastAPI\n- **Data Engineering:** PySpark, Azure Data Factory, Databricks, Apache Kafka",
  contact: "You can reach Himanshu via:\n- **Email:** himanshu.gahlot.cse@gmail.com (mock)\n- **LinkedIn:** linkedin.com/in/himanshu-gahlot\n- **GitHub:** github.com/himanshu-gahlot\n- Feel free to fill out the contact form below to drop a message!",
};

export const AIChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Initial bot message
    setMessages([
      {
        sender: "bot",
        text: "System initialized. I am Himanshu's virtual AI agent. What metrics or skills would you like to query?",
        timestamp: getTimestamp(),
      },
    ]);
  }, []);

  useEffect(() => {
    // Scroll to bottom
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const getTimestamp = () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const handleSelectPrompt = (text: string, key: string) => {
    // Append user message
    const userMsg: Message = { sender: "user", text, timestamp: getTimestamp() };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const botMsg: Message = {
        sender: "bot",
        text: BOT_RESPONSES[key] || "I'm sorry, I don't have specifications for that query.",
        timestamp: getTimestamp(),
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 1000);
  };

  return (
    <>
      {/* Floating trigger button */}
      <div className="fixed bottom-6 right-6 z-40">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(!isOpen)}
          className="relative w-14 h-14 rounded-full bg-gradient-to-tr from-primary-cyan to-primary-purple flex items-center justify-center text-slate-900 shadow-[0_0_20px_rgba(0,245,255,0.4)] border border-primary-cyan/20 group cursor-default"
        >
          {isOpen ? <X className="w-6 h-6 text-slate-900" /> : <Bot className="w-6 h-6 text-slate-900" />}
          
          {/* Subtle surrounding radar ring */}
          <span className="absolute inset-0 rounded-full border border-primary-cyan/40 animate-ping opacity-75" />
        </motion.button>
      </div>

      {/* Chat window panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 50 }}
            className="fixed bottom-24 right-6 w-[360px] sm:w-[380px] h-[500px] glass-modal rounded-xl shadow-2xl flex flex-col overflow-hidden z-40 border border-primary-cyan/20"
          >
            {/* Header */}
            <div className="bg-[#050608]/90 px-4 py-3 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="relative w-7 h-7 rounded-full bg-primary-cyan/10 border border-primary-cyan/20 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-primary-cyan" />
                  <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-primary-mint border border-slate-950 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-xs font-bold font-outfit text-white tracking-wide">
                    HG_ORCHESTRATOR_v1.0
                  </h3>
                  <p className="text-[9px] font-mono text-slate-500 flex items-center gap-1">
                    <Radio className="w-2.5 h-2.5 text-primary-mint" />
                    ONLINE
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-1 text-[9px] font-mono text-primary-cyan bg-primary-cyan/5 border border-primary-cyan/10 px-2 py-0.5 rounded">
                <Sparkles className="w-2.5 h-2.5" />
                <span>AI_AGENT</span>
              </div>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 no-scrollbar bg-[#030406]/20">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex gap-3 max-w-[85%] ${
                    msg.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-slate-300 border ${
                      msg.sender === "user"
                        ? "bg-primary-purple/10 border-primary-purple/30"
                        : "bg-primary-cyan/10 border-primary-cyan/30"
                    }`}
                  >
                    {msg.sender === "user" ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                  </div>

                  <div className="flex flex-col gap-1">
                    <div
                      className={`text-xs px-3.5 py-2.5 rounded-xl leading-relaxed whitespace-pre-line ${
                        msg.sender === "user"
                          ? "bg-primary-purple/10 border border-primary-purple/20 text-slate-200 rounded-tr-none"
                          : "bg-white/5 border border-white/5 text-slate-300 rounded-tl-none"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="text-[9px] font-mono text-slate-600 px-1">
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-3 max-w-[80%] mr-auto items-center">
                  <div className="w-6 h-6 rounded-full bg-primary-cyan/10 border border-primary-cyan/30 flex items-center justify-center text-slate-300">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                  <div className="bg-white/5 border border-white/5 px-3 py-2 rounded-xl rounded-tl-none flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-cyan animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-cyan animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-cyan animate-bounce" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Prompt Selector options */}
            <div className="p-3 bg-[#050608]/90 border-t border-white/5 flex flex-col gap-2">
              <span className="text-[10px] font-mono text-slate-500 mb-1">
                QUICK_QUERIES:
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {FAQ_PROMPTS.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectPrompt(prompt.text, prompt.key)}
                    className="text-left text-[10px] px-2 py-1.5 rounded border border-white/5 bg-white/2 hover:bg-primary-cyan/5 hover:border-primary-cyan/25 hover:text-white text-slate-400 transition-all cursor-default"
                  >
                    {prompt.text}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
