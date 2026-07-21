import React, { useState } from "react";
import { Course, Instructor, CourseDifficulty } from "../types";
import { COURSES, INSTRUCTORS } from "../data";
import { Zap, Database, Shield, Code, Clock, GraduationCap, Search, FileDown, BookOpenCheck } from "lucide-react";

interface CatalogViewProps {
  enrolledCourses: string[];
  onEnroll: (courseId: string) => void;
  onSelectCourse: (course: Course) => void;
}

// Map dynamic string icons to actual components
const IconMap: { [key: string]: any } = {
  Zap: Zap,
  Database: Database,
  Shield: Shield,
  Code: Code
};

export default function CatalogView({ enrolledCourses, onEnroll, onSelectCourse }: CatalogViewProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<CourseDifficulty | "Todos">("Todos");

  // Filters logic
  const filteredCourses = COURSES.filter((course) => {
    const matchesSearch = 
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesDifficulty = 
      selectedDifficulty === "Todos" || course.difficulty === selectedDifficulty;

    return matchesSearch && matchesDifficulty;
  });

  return (
    <div id="catalog-view" className="space-y-12 py-10">
      
      {/* Catalog Header with Search and Filters */}
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-sans text-3xl font-extrabold tracking-tight text-tertiary">
            Especializaciones en Inteligencia Artificial
          </h2>
          <p className="font-sans text-sm text-on-surface-variant mt-2 leading-relaxed">
            Syllabus formativo curado por científicos de datos e ingenieros de Telefónica para impulsar el desarrollo tecnológico corporativo.
          </p>
        </div>

        {/* Search Bar & Filter Chips */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 max-w-5xl mx-auto bg-white p-4 rounded-xl border border-border-light shadow-sm">
          
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-on-surface-variant" />
            <input
              type="text"
              placeholder="Buscar por curso, habilidad o tecnología..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-border-light rounded-lg text-sm bg-bg-base/50 focus:bg-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>

          {/* Difficulty Chips */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(["Todos", "Principiante", "Intermedio", "Avanzado", "Ejecutivo"] as const).map((diff) => (
              <button
                key={diff}
                onClick={() => setSelectedDifficulty(diff)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                  selectedDifficulty === diff
                    ? "bg-primary text-white shadow-sm shadow-primary/25"
                    : "bg-bg-base text-on-surface-variant hover:bg-border-light/60 hover:text-tertiary"
                }`}
              >
                {diff}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Courses Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => {
            const IconComponent = IconMap[course.iconName] || GraduationCap;
            const isEnrolled = enrolledCourses.includes(course.id);

            return (
              <div 
                key={course.id}
                className="group relative flex flex-col justify-between bg-white rounded-2xl p-6 border border-border-light hover:border-primary/30 shadow-sm hover:shadow-lg transition-all duration-300"
              >
                {/* 4px Top Border Indicator */}
                <div className={`absolute top-0 left-0 right-0 h-1.5 rounded-t-2xl transition-colors ${
                  isEnrolled ? "bg-secondary" : "bg-primary"
                }`} />

                {/* Card Main Info */}
                <div>
                  <div className="flex items-start justify-between mt-2 mb-4">
                    {/* Course icon */}
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl transition-all ${
                      isEnrolled 
                        ? "bg-secondary/10 text-secondary" 
                        : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white"
                    }`}>
                      <IconComponent className="h-5 w-5" />
                    </div>

                    {/* Metadata tags */}
                    <div className="flex items-center space-x-2">
                      <span className="flex items-center text-[11px] font-medium text-on-surface-variant font-mono">
                        <Clock className="h-3.5 w-3.5 mr-1" />
                        {course.duration}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase ${
                        course.difficulty === "Principiante" ? "bg-blue-50 text-blue-700" :
                        course.difficulty === "Intermedio" ? "bg-green-50 text-green-700" :
                        course.difficulty === "Avanzado" ? "bg-purple-50 text-purple-700" :
                        "bg-amber-50 text-amber-700"
                      }`}>
                        {course.difficulty}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-sans text-xl font-bold text-tertiary group-hover:text-primary transition-colors">
                    {course.title}
                  </h3>
                  
                  <p className="font-sans text-xs text-on-surface-variant mt-2 leading-relaxed">
                    {course.description}
                  </p>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {course.skills.map((skill) => (
                      <span 
                        key={skill}
                        className="bg-bg-base/80 text-on-surface-variant text-[10px] font-semibold tracking-wide px-2 py-0.5 rounded border border-border-light/30"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="flex items-center gap-3 mt-6 pt-4 border-t border-border-light/50">
                  
                  <button
                    onClick={() => onSelectCourse(course)}
                    className="flex-1 flex items-center justify-center space-x-1.5 rounded-lg border border-border-light hover:border-slate-300 hover:bg-bg-base px-3 py-2 text-xs font-semibold text-tertiary transition-all cursor-pointer"
                  >
                    <span>Temas y Clases ({course.lessons.length})</span>
                  </button>

                  {isEnrolled ? (
                    <button
                      onClick={() => onSelectCourse(course)}
                      className="flex-1 flex items-center justify-center space-x-1.5 rounded-lg bg-primary hover:bg-primary-dark px-3 py-2 text-xs font-bold text-white shadow-sm transition-all cursor-pointer"
                    >
                      <BookOpenCheck className="h-3.5 w-3.5" />
                      <span>Estudiar Ahora</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => onEnroll(course.id)}
                      className="flex-1 flex items-center justify-center space-x-1.5 rounded-lg bg-secondary hover:bg-secondary-dark px-3 py-2 text-xs font-bold text-white shadow-sm shadow-secondary/15 transition-all cursor-pointer"
                    >
                      <span>Inscribirme Gratis</span>
                    </button>
                  )}
                  
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-2 text-center py-12 bg-white rounded-2xl border border-border-light">
            <GraduationCap className="h-12 w-12 text-on-surface-variant mx-auto opacity-40 mb-3" />
            <h3 className="text-lg font-bold text-tertiary">No encontramos resultados</h3>
            <p className="text-sm text-on-surface-variant mt-1">Prueba redefiniendo tus criterios de búsqueda o filtros.</p>
          </div>
        )}
      </div>

      {/* Instructors Section (Incorporating images with high visual style) */}
      <section id="instructors-section" className="bg-white/80 rounded-3xl p-8 border border-border-light/60 shadow-sm max-w-6xl mx-auto space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="font-mono text-xs font-bold text-primary tracking-widest uppercase">CONOCE A NUESTRO EQUIPO</span>
          <h2 className="font-sans text-2xl font-bold text-tertiary">Mentores y Catedráticos Oficiales</h2>
          <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
            Nuestros líderes de aprendizaje son consultores activos con sólida trayectoria técnica y de negocios en redes de telecomunicaciones.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {INSTRUCTORS.map((instructor) => (
            <div 
              key={instructor.id}
              className="flex flex-col bg-bg-base/40 rounded-2xl border border-border-light/40 overflow-hidden hover:shadow-md transition-all duration-300"
            >
              {/* Photo */}
              <div className="relative h-64 overflow-hidden bg-slate-100">
                <img 
                  src={instructor.imageUrl} 
                  alt={instructor.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                <span className="absolute bottom-4 left-4 rounded bg-primary px-2 py-0.5 font-mono text-[10px] font-bold text-white uppercase tracking-wider">
                  Telefónica Faculty
                </span>
              </div>

              {/* Bio details */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <h3 className="font-sans text-lg font-bold text-tertiary">{instructor.name}</h3>
                  <p className="font-sans text-xs font-semibold text-primary">{instructor.role}</p>
                </div>
                
                <p className="font-sans text-xs text-on-surface-variant leading-relaxed flex-1">
                  {instructor.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
