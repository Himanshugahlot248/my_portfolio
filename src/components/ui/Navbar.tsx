"use client";

import React, { useState, useEffect } from "react";
import { usePortfolio } from "../../context/PortfolioContext";
import { Menu, X, Terminal, Shield, ShieldAlert, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  onOpenTerminal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenTerminal }) => {
  const { isAdminMode, setIsAdminMode } = usePortfolio();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Background blur trigger
      setScrolled(window.scrollY > 20);

      // Scroll progress percentage calculation
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Achievements", href: "#achievements" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      {/* Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 right-0 h-[3px] bg-black/40 z-[100]">
        <div
          className="h-full bg-gradient-to-r from-primary-cyan via-primary-purple to-primary-mint transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <nav
        className={`fixed top-[3px] left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#030406]/85 backdrop-blur-md border-b border-white/5 py-3 shadow-lg"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group font-outfit text-xl font-bold tracking-wider">
            <div className="relative w-8 h-8 rounded-lg bg-gradient-to-tr from-primary-cyan to-primary-purple flex items-center justify-center overflow-hidden">
              <Cpu className="w-4 h-4 text-white group-hover:rotate-90 transition-transform duration-500" />
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              HIMANSHU
            </span>
            <span className="text-primary-cyan font-semibold text-xs tracking-widest px-1.5 py-0.5 rounded border border-primary-cyan/20 bg-primary-cyan/5">
              AI
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-slate-400 hover:text-white text-sm font-medium tracking-wide transition-colors relative py-1 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-primary-cyan transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Actions: Terminal & Admin System Mode Toggle */}
          <div className="hidden md:flex items-center gap-4">
            {/* Terminal Command Palette shortcut trigger */}
            <button
              onClick={onOpenTerminal}
              className="flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-primary-cyan hover:border-primary-cyan/30 hover:bg-primary-cyan/5 transition-all"
              title="Open Command Center"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>CMD</span>
              <kbd className="bg-white/10 px-1 rounded text-[10px] text-slate-400">Ctrl+K</kbd>
            </button>

            {/* Admin Systems Mode Toggle */}
            <button
              onClick={() => setIsAdminMode(!isAdminMode)}
              className={`flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-lg border transition-all ${
                isAdminMode
                  ? "border-primary-mint/30 bg-primary-mint/5 text-primary-mint hover:bg-primary-mint/10"
                  : "border-white/10 bg-white/5 text-slate-400 hover:text-white"
              }`}
            >
              {isAdminMode ? (
                <>
                  <Shield className="w-3.5 h-3.5 animate-pulse" />
                  <span>EDIT: ENGAGED</span>
                </>
              ) : (
                <>
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>EDIT: LOCK</span>
                </>
              )}
            </button>
          </div>

          {/* Mobile Menu Buttons */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={onOpenTerminal}
              className="p-2 text-slate-400 hover:text-primary-cyan bg-white/5 rounded-lg border border-white/10"
            >
              <Terminal className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsAdminMode(!isAdminMode)}
              className={`p-2 rounded-lg border ${
                isAdminMode
                  ? "border-primary-mint/30 bg-primary-mint/5 text-primary-mint"
                  : "border-white/10 bg-white/5 text-slate-400"
              }`}
            >
              {isAdminMode ? <Shield className="w-4 h-4" /> : <ShieldAlert className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-400 hover:text-white bg-white/5 rounded-lg border border-white/10"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-b border-white/5 bg-[#030406]/95 backdrop-blur-lg overflow-hidden"
            >
              <div className="flex flex-col px-6 py-4 gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-slate-300 hover:text-primary-cyan text-base font-medium py-1 transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};
