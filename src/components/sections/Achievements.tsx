"use client";

import React, { useEffect, useState, useRef } from "react";
import { INITIAL_ACHIEVEMENTS } from "../../data/portfolioData";
import { motion } from "framer-motion";
import { Trophy, Award, Binary, Flame, ShieldCheck } from "lucide-react";
import * as Icons from "lucide-react";

// Helper component for counting up numbers
const CountUpText: React.FC<{ value: string }> = ({ value }) => {
  const [displayValue, setDisplayValue] = useState("0");
  const elementRef = useRef<HTMLSpanElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) observer.observe(elementRef.current);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    // Check if the value contains numbers
    const numMatch = value.match(/\d+/);
    if (!numMatch) {
      setDisplayValue(value);
      return;
    }

    const targetNum = parseInt(numMatch[0]);
    const suffix = value.replace(numMatch[0], "");
    const startTime = performance.now();
    const duration = 2000; // 2 seconds

    let frameId: number;

    const updateCount = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing out quadratic
      const easeProgress = progress * (2 - progress);
      const currentVal = Math.floor(easeProgress * targetNum);

      setDisplayValue(`${currentVal}${suffix}`);

      if (progress < 1) {
        frameId = requestAnimationFrame(updateCount);
      } else {
        setDisplayValue(value);
      }
    };

    frameId = requestAnimationFrame(updateCount);

    return () => cancelAnimationFrame(frameId);
  }, [hasStarted, value]);

  return <span ref={elementRef}>{displayValue}</span>;
};

export const Achievements: React.FC = () => {
  const renderIcon = (name: string) => {
    const IconComp = (Icons as any)[name];
    if (IconComp) return <IconComp className="w-8 h-8" />;
    return <Trophy className="w-8 h-8" />;
  };

  return (
    <section id="achievements" className="relative py-24 px-6 overflow-hidden bg-[#030406]/40">
      {/* Separator Line */}
      <div className="max-w-7xl mx-auto mb-10">
        <div className="cyber-line-horizontal" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-left mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-white/5 border border-white/10 text-xs font-mono text-slate-400 mb-4">
            <Trophy className="w-3.5 h-3.5 text-primary-mint" />
            <span>CORE_ENGINE: ACHIEVEMENTS_SHOWCASE</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold font-outfit tracking-tight text-white">
            Honors & Milestones
          </h2>
        </div>

        {/* Showcase Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {INITIAL_ACHIEVEMENTS.map((ach, idx) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6, rotate: 0.5 }}
              key={ach.id}
              className="glass-panel rounded-xl p-6 flex flex-col items-center text-center relative overflow-hidden group hover:border-primary-mint/30 hover:shadow-[0_10px_25px_-10px_rgba(0,255,163,0.2)]"
            >
              {/* Radial gradient background */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/1 to-white/2 pointer-events-none" />
              <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-primary-mint/5 blur-xl group-hover:bg-primary-mint/10 transition-colors pointer-events-none" />

              {/* Glowing Icon Wrapper */}
              <div className="p-4 rounded-full bg-white/5 border border-white/10 text-slate-400 group-hover:text-primary-mint group-hover:border-primary-mint/20 group-hover:bg-primary-mint/5 transition-all mb-6">
                {renderIcon(ach.iconName)}
              </div>

              {/* Big Stat Count */}
              <div className="text-3xl font-extrabold font-outfit text-white mb-2 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-glow-mint">
                <CountUpText value={ach.stat} />
              </div>

              {/* Title */}
              <h3 className="text-base font-semibold font-outfit text-slate-200 mb-3">
                {ach.title}
              </h3>

              {/* Description */}
              <p className="text-xs text-slate-400 leading-relaxed max-w-[200px]">
                {ach.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
