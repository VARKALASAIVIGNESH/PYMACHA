
import React, { useState, useEffect } from 'react';
import { lessonData, Lesson } from './predefinedLessons';
import LessonCard from './LessonCard';
import LessonDetail from './LessonDetail';

const Lessons: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [language, setLanguage] = useState<'tenglish' | 'english'>('tenglish');
  const [lessons, setLessons] = useState<Lesson[]>([]);

  useEffect(() => {
    const handler = (e: any) => {
      setLanguage(e.detail);
    };
    window.addEventListener('toggle-language', handler);
    return () => window.removeEventListener('toggle-language', handler);
  }, []);

  useEffect(() => {
    if (selectedDay) {
      // Deep copy to avoid mutating original data
      const roadmapLessons = JSON.parse(JSON.stringify(lessonData[selectedDay])) as Lesson[];
      // Sequential locking: only first lesson unlocked, others locked until previous completed
      for (let i = 0; i < roadmapLessons.length; i++) {
        roadmapLessons[i].locked = i === 0 ? false : !roadmapLessons[i - 1].completed;
      }
      setLessons(roadmapLessons);
    }
  }, [selectedDay]);

  // Helper to check if a lesson is unlocked
  const isUnlocked = (index: number, lessons: Lesson[]) =>
    index === 0 || lessons[index - 1].completed;

  const handleDaySelection = (day: number) => {
    setSelectedDay(day);
    setSelectedLesson(null);
  };

  const handleLessonClick = (lesson: Lesson, index: number) => {
    if (!lesson.locked && isUnlocked(index, lessons)) {
      setSelectedLesson(lesson);
    }
  };

  const handleBack = () => {
    setSelectedLesson(null);
  };

  const handleLessonComplete = () => {
    if (!selectedLesson) return;
    const idx = lessons.findIndex(l => l.id === selectedLesson.id);
    if (idx !== -1) {
      const updatedLessons = [...lessons];
      updatedLessons[idx].completed = true;
      // Unlock the next lesson if it exists
      if (updatedLessons[idx + 1]) {
        updatedLessons[idx + 1].locked = false;
      }
      setLessons(updatedLessons);
      setSelectedLesson(null);
    }
  };

  const progress = lessons.length > 0 ? (lessons.filter(l => l.completed).length / lessons.length) * 100 : 0;

  return (
    <div className="p-6 max-w-7xl mx-auto bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-xl shadow-2xl min-h-screen">
      <div className="mb-8">
        <div className="w-full bg-gray-300 dark:bg-gray-700 rounded-full h-6 mb-3 overflow-hidden relative">
          <div
            className="bg-gradient-to-r from-blue-500 to-indigo-600 h-6 rounded-full transition-all duration-500 ease-in-out transform"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white opacity-20 animate-shimmer"></div>
          </div>
        </div>
        <div className="text-sm font-medium text-gray-600 dark:text-gray-300 tracking-wide">
          Progress: <span className="font-bold text-indigo-600 dark:text-indigo-400">{Math.round(progress)}%</span> - Keep pushing, macha!
        </div>
      </div>
      <h1 className="text-3xl md:text-4xl font-extrabold mb-8 text-gray-900 dark:text-white tracking-tight">
        Choose Your Learning Path
      </h1>
      {/* Roadmap selection */}
      {!selectedDay && (
        <div className="flex flex-wrap gap-4 mb-10 justify-center">
          {[3, 5, 10].map((day) => (
            <button
              key={day}
              onClick={() => handleDaySelection(day)}
              className={`px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-600 shadow-md ${
                selectedDay === day
                  ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
              aria-label={`Select ${day}-day learning path`}
            >
              {day}-Day Journey
            </button>
          ))}
        </div>
      )}
      {/* Lesson Detail */}
      {selectedLesson ? (
        <LessonDetail
          lesson={selectedLesson}
          goBack={handleBack}
          onComplete={handleLessonComplete}
          language={language}
        />
      ) : (
        // Lesson List
        selectedDay && (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {lessons.map((lesson, idx) => (
              <div
                key={lesson.id}
                className="transform transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                <LessonCard
                  title={lesson.title[language]}
                  description={lesson.description[language]}
                  xp={lesson.xp}
                  completed={lesson.completed}
                  icon={lesson.icon}
                  onClick={() => handleLessonClick(lesson, idx)}
                  locked={lesson.locked || !isUnlocked(idx, lessons)}
                />
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
};

export default Lessons;