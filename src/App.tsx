import React, { useState, useEffect } from "react";
import { Course, Lesson, StudentState } from "./types";
import { COURSES } from "./data";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CatalogView from "./components/CatalogView";
import DashboardView from "./components/DashboardView";
import AITutorView from "./components/AITutorView";
import QuizView from "./components/QuizView";
import PathSimulatorView from "./components/PathSimulatorView";
import FloatingChatbot from "./components/FloatingChatbot";
import { 
  Compass, 
  Sparkles, 
  BookOpen, 
  Award, 
  ArrowLeft, 
  CheckCircle, 
  Clock, 
  ChevronRight, 
  Eye, 
  HelpCircle,
  GraduationCap
} from "lucide-react";

const LOCAL_STORAGE_KEY = "telefonica_edge_student_state_3";

const DEFAULT_STUDENT_STATE: StudentState = {
  enrolledCourses: ["ia-productividad"],
  completedLessons: ["ia-prod-1"],
  hoursCompleted: 3,
  streakDays: 4,
  certifiedSkills: ["Prompt Engineering"],
  quizzesPassed: {}
};

export default function App() {
  const [activeView, setActiveView] = useState<string>("home");
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [quizCourseId, setQuizCourseId] = useState<string | null>(null);

  // Persistence State
  const [student, setStudent] = useState<StudentState>(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error("Error reading student state:", e);
    }
    return DEFAULT_STUDENT_STATE;
  });

  // Save student state to localStorage on state changes
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(student));
    } catch (e) {
      console.error("Error saving student state:", e);
    }
  }, [student]);

  // Handler: Enroll in a course
  const handleEnroll = (courseId: string) => {
    if (student.enrolledCourses.includes(courseId)) return;
    
    setStudent((prev) => ({
      ...prev,
      enrolledCourses: [...prev.enrolledCourses, courseId]
    }));
  };

  // Handler: Toggle complete state of a lesson
  const handleToggleLesson = (lessonId: string) => {
    const isCompleted = student.completedLessons.includes(lessonId);
    let newCompletedLessons = [...student.completedLessons];
    let hoursAdjustment = 0;

    if (isCompleted) {
      newCompletedLessons = newCompletedLessons.filter(id => id !== lessonId);
      hoursAdjustment = -3; // Deduct simulated study hours
    } else {
      newCompletedLessons.push(lessonId);
      hoursAdjustment = 3; // Add simulated study hours
    }

    setStudent((prev) => ({
      ...prev,
      completedLessons: newCompletedLessons,
      hoursCompleted: Math.max(0, prev.hoursCompleted + hoursAdjustment)
    }));
  };

  // Handler: Pass exam quiz
  const handlePassQuiz = (courseId: string, score: number) => {
    const targetCourse = COURSES.find(c => c.id === courseId);
    if (!targetCourse) return;

    // Union current skills with new ones
    const newCertifiedSkills = Array.from(new Set([
      ...student.certifiedSkills,
      ...targetCourse.skills
    ]));

    setStudent((prev) => ({
      ...prev,
      quizzesPassed: {
        ...prev.quizzesPassed,
        [courseId]: score
      },
      certifiedSkills: newCertifiedSkills,
      // Automatically enroll in next course for natural progression if available
      enrolledCourses: prev.enrolledCourses.includes(courseId) 
        ? prev.enrolledCourses 
        : [...prev.enrolledCourses, courseId]
    }));

    setQuizCourseId(null);
    setActiveView("dashboard");
  };

  // Safe navigation helpers
  const handleExploreCourses = () => {
    setSelectedCourse(null);
    setActiveLesson(null);
    setQuizCourseId(null);
    setActiveView("catalog");
  };

  const handleSimulatePath = () => {
    setSelectedCourse(null);
    setActiveLesson(null);
    setQuizCourseId(null);
    setActiveView("path");
  };

  const handleSelectCourse = (course: Course) => {
    setSelectedCourse(course);
    // Auto open first lesson
    if (course.lessons && course.lessons.length > 0) {
      setActiveLesson(course.lessons[0]);
    } else {
      setActiveLesson(null);
    }
    setActiveView("course-detail");
  };

  // Custom Quiz Navigation Launcher
  const handleLaunchQuiz = (courseId: string) => {
    setQuizCourseId(courseId);
    setActiveView("quiz");
  };

  return (
    <div id="app-root-container" className="min-h-screen bg-bg-base flex flex-col font-sans text-on-surface select-none">
      
      {/* Navigation Top Header Bar */}
      <Navbar 
        activeView={activeView} 
        setActiveView={(view) => {
          setActiveView(view);
          setSelectedCourse(null);
          setActiveLesson(null);
          setQuizCourseId(null);
        }} 
        student={student} 
      />

      {/* Main View Port router */}
      <main id="view-viewport" className="flex-1 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        
        {activeView === "home" && (
          <div className="space-y-12 pb-16">
            <Hero 
              onExploreCourses={handleExploreCourses} 
              onSimulatePath={handleSimulatePath} 
            />
            
            {/* Quick entry board */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              <div className="bg-white p-6 rounded-2xl border border-border-light shadow-sm space-y-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <h4 className="text-base font-bold text-tertiary">Módulos Especializados</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Accede a temarios minuciosamente diseñados para cubrir RAG, prompt engineering, mitigación de sesgos y APIs.
                </p>
                <button 
                  onClick={handleExploreCourses}
                  className="flex items-center text-xs font-bold text-primary hover:text-primary-dark transition-all cursor-pointer"
                >
                  <span>Ver Módulos</span>
                  <ChevronRight className="h-3.5 w-3.5 ml-1" />
                </button>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-border-light shadow-sm space-y-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                  <Award className="h-5 w-5" />
                </div>
                <h4 className="text-base font-bold text-tertiary">Insignia e Historial</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Supera cuestionarios técnicos oficiales de la academia y descarga certificados digitales para tu perfil institucional.
                </p>
                <button 
                  onClick={() => setActiveView("dashboard")}
                  className="flex items-center text-xs font-bold text-primary hover:text-primary-dark transition-all cursor-pointer"
                >
                  <span>Ir a Mi Progreso</span>
                  <ChevronRight className="h-3.5 w-3.5 ml-1" />
                </button>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-border-light shadow-sm space-y-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600 border border-purple-100">
                  <Sparkles className="h-5 w-5" />
                </div>
                <h4 className="text-base font-bold text-tertiary">Consultas con Tutor IA</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Resuelve dudas puntuales al estudiar o solicita laboratorios de código interactuando directamente con Gemini 3.5.
                </p>
                <button 
                  onClick={() => setActiveView("tutor")}
                  className="flex items-center text-xs font-bold text-primary hover:text-primary-dark transition-all cursor-pointer"
                >
                  <span>Chatear Ahora</span>
                  <ChevronRight className="h-3.5 w-3.5 ml-1" />
                </button>
              </div>
            </div>
          </div>
        )}

        {activeView === "catalog" && (
          <CatalogView 
            enrolledCourses={student.enrolledCourses} 
            onEnroll={handleEnroll} 
            onSelectCourse={handleSelectCourse} 
          />
        )}

        {activeView === "dashboard" && (
          <DashboardView 
            student={student} 
            onSelectCourse={handleSelectCourse} 
            onToggleLesson={handleToggleLesson}
            onTakeQuiz={handleLaunchQuiz}
          />
        )}

        {activeView === "tutor" && (
          <AITutorView activeCourse={selectedCourse} />
        )}

        {activeView === "path" && (
          <PathSimulatorView />
        )}

        {activeView === "quiz" && quizCourseId && (
          <QuizView 
            course={COURSES.find(c => c.id === quizCourseId)!} 
            onPassQuiz={handlePassQuiz}
            onBackToDashboard={() => {
              setQuizCourseId(null);
              setActiveView("dashboard");
            }}
          />
        )}

        {/* Detailed Lesson Study View */}
        {activeView === "course-detail" && selectedCourse && (
          <div id="course-detail-view" className="py-10 space-y-8 animate-fade-in">
            
            {/* Header controls back to catalog */}
            <div className="flex items-center justify-between border-b border-border-light/60 pb-4">
              <button
                onClick={handleExploreCourses}
                className="flex items-center space-x-1.5 text-xs font-semibold text-on-surface-variant hover:text-tertiary transition-all cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Volver al Catálogo</span>
              </button>

              <div className="flex items-center space-x-2">
                <span className="font-mono text-[10px] text-on-surface-variant bg-slate-100 px-2 py-0.5 rounded font-bold uppercase">
                  {selectedCourse.difficulty}
                </span>
                <span className="text-xs text-on-surface-variant font-mono">{selectedCourse.duration} total</span>
              </div>
            </div>

            {/* Sub content grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Course Syllabus lessons list (4 Columns) */}
              <div className="lg:col-span-4 bg-white rounded-2xl border border-border-light shadow-sm p-5 space-y-4 h-fit max-h-[600px] overflow-y-auto">
                <div className="space-y-1">
                  <h3 className="font-sans text-base font-bold text-tertiary">{selectedCourse.title}</h3>
                  <p className="text-[11px] text-on-surface-variant">Índice temático formativo</p>
                </div>

                <div className="flex flex-col gap-2">
                  {selectedCourse.lessons.map((lesson) => {
                    const isCompleted = student.completedLessons.includes(lesson.id);
                    const isActive = activeLesson?.id === lesson.id;

                    return (
                      <div
                        key={lesson.id}
                        onClick={() => setActiveLesson(lesson)}
                        className={`p-3 rounded-xl border text-left text-xs transition-all cursor-pointer flex items-start justify-between gap-3 ${
                          isActive 
                            ? "border-primary bg-primary/5 text-primary-dark font-semibold" 
                            : "border-border-light hover:border-slate-300 hover:bg-bg-base/30 text-on-surface-variant"
                        }`}
                      >
                        <div className="space-y-1 shrink-0 flex-1 truncate">
                          <p className="truncate">{lesson.title}</p>
                          <div className="flex items-center space-x-2 text-[10px] text-on-surface-variant/80 font-mono">
                            <span className="uppercase">{lesson.type}</span>
                            <span>•</span>
                            <span>{lesson.duration}</span>
                          </div>
                        </div>

                        {/* Status Checkbox icon */}
                        <div className="flex items-center space-x-1 mt-0.5 shrink-0">
                          {isCompleted ? (
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-secondary text-white">
                              ✓
                            </span>
                          ) : (
                            <span className="flex h-5 w-5 items-center justify-center rounded-full border border-gray-300 bg-white" />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Direct Exam CTA inside curriculum list */}
                <button
                  onClick={() => handleLaunchQuiz(selectedCourse.id)}
                  className="w-full flex items-center justify-center space-x-1.5 py-2.5 rounded-lg bg-secondary hover:bg-secondary-dark text-white font-bold text-xs shadow-sm transition-all cursor-pointer mt-4"
                >
                  <HelpCircle className="h-4 w-4" />
                  <span>Tomar Examen del Curso</span>
                </button>
              </div>

              {/* Right Active Lesson text content block (8 Columns) */}
              <div className="lg:col-span-8 space-y-6">
                {activeLesson ? (
                  <div className="bg-white rounded-2xl border border-border-light shadow-sm p-6 sm:p-8 space-y-6">
                    
                    {/* Lesson Header title */}
                    <div className="border-b border-border-light/60 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <span className="font-mono text-[9px] font-bold text-primary uppercase tracking-wider">MÓDULO DE CLASE ACTIVADO</span>
                        <h2 className="font-sans text-xl font-bold text-tertiary">{activeLesson.title}</h2>
                      </div>

                      {/* Complete state toggler */}
                      <button
                        onClick={() => handleToggleLesson(activeLesson.id)}
                        className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-xs font-bold shadow-sm transition-all cursor-pointer border ${
                          student.completedLessons.includes(activeLesson.id)
                            ? "bg-secondary text-white border-secondary"
                            : "bg-white text-on-surface-variant border-border-light hover:bg-bg-base/40 hover:text-tertiary"
                        }`}
                      >
                        <CheckCircle className="h-4 w-4" />
                        <span>
                          {student.completedLessons.includes(activeLesson.id) 
                            ? "Completada" 
                            : "Marcar Completada"}
                        </span>
                      </button>
                    </div>

                    {/* Rich text Content (Custom high typography layout) */}
                    <div className="prose prose-slate max-w-none text-xs sm:text-sm text-on-surface-variant leading-relaxed font-sans whitespace-pre-line space-y-4">
                      {activeLesson.content}
                    </div>

                    {/* AI Assistance Quick contextual block */}
                    <div className="pt-6 border-t border-border-light flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-primary/5 p-4 rounded-xl border-dashed border-primary/20">
                      <div className="space-y-1">
                        <h4 className="font-sans text-xs font-bold text-primary-dark flex items-center">
                          <Sparkles className="h-3.5 w-3.5 mr-1.5 text-primary" />
                          ¿Tienes dudas sobre esta lección?
                        </h4>
                        <p className="text-[11px] text-on-surface-variant leading-relaxed max-w-md">
                          Puedes preguntarle a nuestro Tutor Inteligente de Gemini para que te proporcione laboratorios de código, plantillas de prompts o explicaciones detalladas.
                        </p>
                      </div>

                      <button
                        onClick={() => setActiveView("tutor")}
                        className="flex items-center space-x-1.5 px-3.5 py-2 rounded-lg bg-primary hover:bg-primary-dark text-white font-bold text-xs shadow-sm shadow-primary/10 transition-all cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>Consultar al Tutor</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                  </div>
                ) : (
                  <div className="bg-white rounded-2xl border border-border-light shadow-sm p-12 text-center">
                    <BookOpen className="h-12 w-12 text-on-surface-variant mx-auto opacity-30 mb-3" />
                    <h3 className="text-lg font-bold text-tertiary">Selecciona una lección</h3>
                    <p className="text-sm text-on-surface-variant mt-1">Haz clic en cualquiera de los temas del índice temático para cargar su contenido académico.</p>
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

      </main>

      {/* Elegant Corporate Footer */}
      <footer id="app-footer" className="bg-[#030e16] text-slate-400 py-10 mt-16 border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <span className="font-sans text-base font-bold text-white tracking-wide">Telefónica Digital Edge</span>
            </div>
            <p className="font-sans text-[11px] text-slate-500 leading-relaxed max-w-xs">
              Portal corporativo exclusivo para colaboradores de Movistar y asociados en soluciones tecnológicas inteligentes.
            </p>
          </div>

          <div className="space-y-2">
            <h5 className="font-sans text-xs font-bold text-white uppercase tracking-wider">Enlaces Útiles</h5>
            <div className="flex flex-col gap-1.5 text-[11px]">
              <button onClick={() => { setActiveView("home"); setSelectedCourse(null); }} className="text-left text-slate-400 hover:text-white transition-colors cursor-pointer">Inicio</button>
              <button onClick={() => { setActiveView("catalog"); setSelectedCourse(null); }} className="text-left text-slate-400 hover:text-white transition-colors cursor-pointer">Catálogo de Especializaciones</button>
              <button onClick={() => { setActiveView("dashboard"); setSelectedCourse(null); }} className="text-left text-slate-400 hover:text-white transition-colors cursor-pointer">Mi Progreso Académico</button>
              <button onClick={() => { setActiveView("tutor"); setSelectedCourse(null); }} className="text-left text-slate-400 hover:text-white transition-colors cursor-pointer">Consultar Mentor Digital</button>
            </div>
          </div>

          <div className="space-y-2">
            <h5 className="font-sans text-xs font-bold text-white uppercase tracking-wider">Regulación y Ética</h5>
            <p className="font-sans text-[11px] text-slate-500 leading-relaxed">
              Todos nuestros contenidos curriculares se rigen bajo las directrices éticas de Telefónica y la normativa europea sobre Inteligencia Artificial (EU AI Act).
            </p>
          </div>

        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 mt-8 border-t border-slate-800/60 text-center text-[10px] text-slate-600 font-mono">
          <span>© {new Date().getFullYear()} Telefónica S.A. Todos los derechos reservados. Digital Edge es una marca registrada.</span>
        </div>
      </footer>

      {/* Persistent Floating Chatbot Assist */}
      <FloatingChatbot activeCourse={selectedCourse} />

    </div>
  );
}
