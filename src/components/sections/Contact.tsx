"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin } from "../ui/BrandIcons";
import { Mail, Send, CheckCircle, Award, MessageSquare } from "lucide-react";
import confetti from "canvas-confetti";

export const Contact: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Name is required";
    if (!email.trim()) {
      errs.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errs.email = "Please input a valid email";
    }
    if (!message.trim()) errs.message = "Message cannot be empty";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);

      // Trigger premium celebration confetti burst!
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ["#00F5FF", "#7C3AED", "#00FFA3"],
      });

      // Reset
      setName("");
      setEmail("");
      setMessage("");

      // Fade out success state after 5 seconds
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    }, 1800);
  };

  return (
    <section id="contact" className="relative py-24 px-6 overflow-hidden">
      {/* Separator line */}
      <div className="max-w-7xl mx-auto mb-10">
        <div className="cyber-line-horizontal" />
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Details Info */}
          <div className="lg:col-span-5 text-left flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-white/5 border border-white/10 text-xs font-mono text-slate-400 mb-4">
                <Mail className="w-3.5 h-3.5 text-primary-cyan" />
                <span>CORE_ENGINE: COMMUNICATIONS_NODE</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold font-outfit mb-6 tracking-tight">
                Initiate
                <span className="block mt-1 bg-gradient-to-r from-primary-cyan to-primary-purple bg-clip-text text-transparent">
                  Transmission
                </span>
              </h2>
              <p className="text-slate-400 leading-relaxed mb-8 max-w-sm">
                Have an inquiry about agentic LLM systems, PySpark workflows, or looking to team up on a full-stack project? Fill out the portal parameters.
              </p>
            </div>

            {/* Glassmorphism details card */}
            <div className="glass-panel rounded-xl p-5 border border-white/5 space-y-4 max-w-sm">
              <h3 className="text-xs font-mono text-slate-500 uppercase tracking-widest">
                Direct Channels
              </h3>
              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center gap-3 text-slate-300">
                  <span className="p-1.5 rounded bg-white/5 text-primary-cyan">
                    <Mail className="w-3.5 h-3.5" />
                  </span>
                  <span>[EMAIL_ADDRESS]</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <span className="p-1.5 rounded bg-white/5 text-primary-purple">
                    <Linkedin className="w-3.5 h-3.5" />
                  </span>
                  <a href="https://linkedin.com" className="hover:text-primary-purple hover:underline">
                    linkedin.com/in/himanshu-gahlot
                  </a>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <span className="p-1.5 rounded bg-white/5 text-primary-mint">
                    <Github className="w-3.5 h-3.5" />
                  </span>
                  <a href="https://github.com" className="hover:text-primary-mint hover:underline">
                    github.com/himanshu-gahlot
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-xl p-6 sm:p-8 border border-white/5 relative overflow-hidden">
              {/* Blur backdrop overlay */}
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-primary-purple/5 blur-2xl pointer-events-none" />

              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <CheckCircle className="w-14 h-14 text-primary-mint mb-4 animate-bounce" />
                    <h3 className="text-xl font-bold font-outfit text-white mb-2">
                      TRANSMISSION_SUCCESSFUL
                    </h3>
                    <p className="text-xs font-mono text-slate-500 max-w-sm mb-1">
                      Your packet has been routed through our channels.
                    </p>
                    <p className="text-xs font-mono text-primary-cyan">
                      ACK // RESPONSE_PENDING
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name input */}
                      <div className="flex flex-col gap-1.5 text-left">
                        <label className="text-xs font-mono text-slate-400">SENDER_NAME</label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
                          }}
                          className={`px-3.5 py-2.5 rounded-lg bg-black/40 border text-slate-200 text-sm focus:border-primary-cyan outline-none transition-colors ${errors.name ? "border-red-500/50" : "border-white/10"
                            }`}
                          placeholder="e.g. Tony Stark"
                        />
                        {errors.name && (
                          <span className="text-[10px] font-mono text-red-400 mt-1">{errors.name}</span>
                        )}
                      </div>

                      {/* Email input */}
                      <div className="flex flex-col gap-1.5 text-left">
                        <label className="text-xs font-mono text-slate-400">SENDER_EMAIL</label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
                          }}
                          className={`px-3.5 py-2.5 rounded-lg bg-black/40 border text-slate-200 text-sm focus:border-primary-cyan outline-none transition-colors ${errors.email ? "border-red-500/50" : "border-white/10"
                            }`}
                          placeholder="e.g. tony@stark.com"
                        />
                        {errors.email && (
                          <span className="text-[10px] font-mono text-red-400 mt-1">{errors.email}</span>
                        )}
                      </div>
                    </div>

                    {/* Message input */}
                    <div className="flex flex-col gap-1.5 text-left">
                      <label className="text-xs font-mono text-slate-400">DATA_PACKET_CONTENT</label>
                      <textarea
                        rows={5}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (errors.message) setErrors((prev) => ({ ...prev, message: "" }));
                        }}
                        className={`px-3.5 py-2.5 rounded-lg bg-black/40 border text-slate-200 text-sm focus:border-primary-cyan outline-none transition-colors resize-none ${errors.message ? "border-red-500/50" : "border-white/10"
                          }`}
                        placeholder="Detail your request, project scopes, or greetings..."
                      />
                      {errors.message && (
                        <span className="text-[10px] font-mono text-red-400 mt-1">{errors.message}</span>
                      )}
                    </div>

                    {/* Send Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-gradient-to-r from-primary-cyan to-primary-purple text-slate-900 font-semibold font-outfit text-sm hover:shadow-[0_0_20px_rgba(0,245,255,0.4)] transition-all transform hover:-translate-y-0.5 disabled:opacity-50 disabled:transform-none cursor-default"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
                          <span>SENDING_PACKET...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>INITIATE_HANDSHAKE</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
