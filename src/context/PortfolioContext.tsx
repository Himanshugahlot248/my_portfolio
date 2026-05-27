"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import {
  Skill,
  SkillCategory,
  Project,
  INITIAL_SKILLS,
  INITIAL_SKILL_CATEGORIES,
  INITIAL_PROJECTS,
} from "../data/portfolioData";

interface PortfolioContextType {
  skills: Skill[];
  skillCategories: SkillCategory[];
  projects: Project[];
  isAdminMode: boolean;
  setIsAdminMode: (mode: boolean) => void;
  
  // Skills CRUD
  addSkill: (skill: Omit<Skill, "id">) => void;
  editSkill: (id: string, updated: Omit<Skill, "id">) => void;
  deleteSkill: (id: string) => void;
  addSkillCategory: (category: Omit<SkillCategory, "id">) => void;
  
  // Projects CRUD
  addProject: (project: Omit<Project, "id" | "order">) => void;
  editProject: (id: string, updated: Omit<Project, "id" | "order">) => void;
  deleteProject: (id: string) => void;
  reorderProjects: (draggedId: string, direction: "up" | "down") => void;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [skillCategories, setSkillCategories] = useState<SkillCategory[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [isAdminMode, setIsAdminMode] = useState<boolean>(true); // By default true to showcase the futuristic editing system

  // Load from localStorage on client-side mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedSkills = localStorage.getItem("portfolio_skills");
      const storedCategories = localStorage.getItem("portfolio_categories");
      const storedProjects = localStorage.getItem("portfolio_projects");
      const storedAdmin = localStorage.getItem("portfolio_admin_mode");

      setSkills(storedSkills ? JSON.parse(storedSkills) : INITIAL_SKILLS);
      setSkillCategories(storedCategories ? JSON.parse(storedCategories) : INITIAL_SKILL_CATEGORIES);
      
      if (storedProjects) {
        setProjects(JSON.parse(storedProjects));
      } else {
        // Sort initial projects by order ascending
        const sorted = [...INITIAL_PROJECTS].sort((a, b) => a.order - b.order);
        setProjects(sorted);
      }

      if (storedAdmin !== null) {
        setIsAdminMode(JSON.parse(storedAdmin));
      }
    }
  }, []);

  // Save updates to localStorage
  const saveSkills = (newSkills: Skill[]) => {
    setSkills(newSkills);
    localStorage.setItem("portfolio_skills", JSON.stringify(newSkills));
  };

  const saveCategories = (newCats: SkillCategory[]) => {
    setSkillCategories(newCats);
    localStorage.setItem("portfolio_categories", JSON.stringify(newCats));
  };

  const saveProjects = (newProjs: Project[]) => {
    // Reassign correct order values
    const ordered = newProjs.map((p, idx) => ({ ...p, order: idx + 1 }));
    setProjects(ordered);
    localStorage.setItem("portfolio_projects", JSON.stringify(ordered));
  };

  const updateAdminMode = (mode: boolean) => {
    setIsAdminMode(mode);
    localStorage.setItem("portfolio_admin_mode", JSON.stringify(mode));
  };

  // Skill actions
  const addSkill = (skill: Omit<Skill, "id">) => {
    const newSkill: Skill = {
      ...skill,
      id: "s_user_" + Date.now(),
    };
    saveSkills([...skills, newSkill]);
  };

  const editSkill = (id: string, updated: Omit<Skill, "id">) => {
    const nextSkills = skills.map((s) => (s.id === id ? { ...s, ...updated } : s));
    saveSkills(nextSkills);
  };

  const deleteSkill = (id: string) => {
    saveSkills(skills.filter((s) => s.id !== id));
  };

  const addSkillCategory = (category: Omit<SkillCategory, "id">) => {
    const newCat: SkillCategory = {
      ...category,
      id: "cat_user_" + Date.now(),
    };
    saveCategories([...skillCategories, newCat]);
  };

  // Project actions
  const addProject = (project: Omit<Project, "id" | "order">) => {
    const newProj: Project = {
      ...project,
      id: "p_user_" + Date.now(),
      order: projects.length + 1,
    };
    saveProjects([...projects, newProj]);
  };

  const editProject = (id: string, updated: Omit<Project, "id" | "order">) => {
    const nextProjs = projects.map((p) => (p.id === id ? { ...p, ...updated } : p));
    saveProjects(nextProjs);
  };

  const deleteProject = (id: string) => {
    saveProjects(projects.filter((p) => p.id !== id));
  };

  const reorderProjects = (draggedId: string, direction: "up" | "down") => {
    const idx = projects.findIndex((p) => p.id === draggedId);
    if (idx === -1) return;
    
    const targetIdx = direction === "up" ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= projects.length) return;

    const updatedList = [...projects];
    // Swap items
    const temp = updatedList[idx];
    updatedList[idx] = updatedList[targetIdx];
    updatedList[targetIdx] = temp;

    saveProjects(updatedList);
  };

  return (
    <PortfolioContext.Provider
      value={{
        skills,
        skillCategories,
        projects,
        isAdminMode,
        setIsAdminMode: updateAdminMode,
        addSkill,
        editSkill,
        deleteSkill,
        addSkillCategory,
        addProject,
        editProject,
        deleteProject,
        reorderProjects,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (context === undefined) {
    throw new Error("usePortfolio must be used within a PortfolioProvider");
  }
  return context;
};
