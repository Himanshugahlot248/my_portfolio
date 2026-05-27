"use client";

import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="relative py-12 px-6 overflow-hidden mt-auto bg-[#030406]">
      {/* Glowing Divider */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-[10px] text-slate-500">
        {/* Left Side details */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <p>© {new Date().getFullYear()} HG_SYSTEMS. ALL RIGHTS RESERVED.</p>
          <p className="text-slate-600">DESIGNED FOR FUTURISTIC_AGENTS // LATENCY: OPTIMAL</p>
        </div>

        {/* Center Tech badges */}
        <div className="flex items-center gap-1.5 flex-wrap justify-center">
          <span className="text-slate-600">STACK:</span>
          {["Next.js_16", "Tailwind_v4", "Framer_Motion", "Canvas_2D"].map((tech, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded border border-white/5 bg-white/2 text-slate-400"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Right Social links */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-primary-cyan transition-colors"
          >
            GITHUB
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-primary-purple transition-colors"
          >
            LINKEDIN
          </a>
          <a
            href="https://leetcode.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-primary-mint transition-colors"
          >
            LEETCODE
          </a>
        </div>
      </div>
    </footer>
  );
};
