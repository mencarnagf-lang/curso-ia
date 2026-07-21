import React from "react";
import { Award, Compass, BrainCircuit, User, Sparkles, Flame, GraduationCap } from "lucide-react";
import { StudentState } from "../types";

interface NavbarProps {
  activeView: string;
  setActiveView: (view: string) => void;
  student: StudentState;
}

export default function Navbar({ activeView, setActiveView, student }: NavbarProps) {
  return (
    <header id="app-header" className="sticky top-0 z-50 w-full border-b border-border-light bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo and Brand */}
        <div 
          id="logo-container" 
          className="flex cursor-pointer items-center space-x-2.5"
          onClick={() => setActiveView("home")}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white shadow-md shadow-primary/20 transition-all hover:scale-105">
            <BrainCircuit className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-sans text-lg font-bold tracking-tight text-tertiary">Telefónica</span>
              <span className="rounded bg-primary-dark/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-primary-dark">EDGE</span>
            </div>
            <p className="font-sans text-[10px] tracking-wide text-on-surface-variant uppercase font-semibold">Digital Academy</p>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav id="main-navigation" className="hidden md:flex items-center space-x-1">
          <button
            id="nav-home"
            onClick={() => setActiveView("home")}
            className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeView === "home" 
                ? "bg-primary-dark/5 text-primary-dark" 
                : "text-on-surface-variant hover:bg-bg-base hover:text-tertiary"
            }`}
          >
            <Compass className="h-4 w-4" />
            <span>Inicio</span>
          </button>
          
          <button
            id="nav-catalog"
            onClick={() => setActiveView("catalog")}
            className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeView === "catalog" 
                ? "bg-primary-dark/5 text-primary-dark" 
                : "text-on-surface-variant hover:bg-bg-base hover:text-tertiary"
            }`}
          >
            <GraduationCap className="h-4 w-4" />
            <span>Cursos</span>
          </button>

          <button
            id="nav-dashboard"
            onClick={() => setActiveView("dashboard")}
            className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeView === "dashboard" 
                ? "bg-primary-dark/5 text-primary-dark" 
                : "text-on-surface-variant hover:bg-bg-base hover:text-tertiary"
            }`}
          >
            <Award className="h-4 w-4" />
            <span>Mi Progreso</span>
          </button>

          <button
            id="nav-tutor"
            onClick={() => setActiveView("tutor")}
            className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeView === "tutor" 
                ? "bg-primary-dark/5 text-primary-dark" 
                : "text-on-surface-variant hover:bg-bg-base hover:text-tertiary"
            }`}
          >
            <Sparkles className="h-4 w-4" />
            <span>Tutor Inteligente</span>
          </button>
        </nav>

        {/* Right Action Bar (Student status and Profile icon) */}
        <div id="user-actions-bar" className="flex items-center space-x-4">
          {/* Streak Indicator */}
          <div 
            id="streak-badge" 
            className="flex items-center space-x-1 rounded-full bg-orange-50 px-3 py-1 text-orange-600 border border-orange-100"
            title="Días de racha de aprendizaje activos"
          >
            <Flame className="h-4 w-4 fill-orange-500 text-orange-500" />
            <span className="font-mono text-sm font-bold">{student.streakDays}d Racha</span>
          </div>

          {/* User Profile Info */}
          <div id="profile-card" className="flex items-center space-x-2 border-l border-border-light pl-4">
            <div className="hidden lg:block text-right">
              <p className="font-sans text-sm font-semibold text-tertiary">Colaborador Movistar</p>
              <p className="font-mono text-[10px] text-on-surface-variant">{student.certifiedSkills.length} Habilidades</p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-dark/10 text-primary-dark font-bold hover:bg-primary hover:text-white transition-all cursor-pointer">
              <User className="h-4 w-4" />
            </div>
          </div>
        </div>

      </div>
    </header>
  );
}
