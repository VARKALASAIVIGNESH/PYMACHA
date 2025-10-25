// src/components/lessons/LessonDetail.tsx

import React, { useState } from 'react';
import { Lesson, MCQ } from './predefinedLessons';
import { ArrowLeft } from 'lucide-react';
import LessonExplanation from './LessonExplanation';
import LessonQuiz from './LessonQuiz';

interface LessonDetailProps {
  lesson: Lesson;
  goBack: () => void;
  onComplete: () => void;
  language: 'tenglish' | 'english';
}

const LessonDetail: React.FC<LessonDetailProps> = ({ lesson, goBack, onComplete, language }) => {
  const [step, setStep] = useState<'explanation' | 'quiz'>('explanation');

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white dark:bg-gray-900 rounded-xl shadow-md">
      <button
        onClick={goBack}
        className="mb-4 flex items-center text-blue-600 hover:underline"
      >
        <ArrowLeft className="mr-2" size={18} />
        Back to Roadmap
      </button>

      <div className="mb-4 flex justify-between items-center">
        <h1 className="text-3xl font-bold mb-2">{lesson.title[language]}</h1>
        <div>
          <button
            className={`px-2 py-1 rounded text-xs mr-2 ${language === 'tenglish' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
            onClick={() => window.dispatchEvent(new CustomEvent('toggle-language', { detail: 'tenglish' }))}
          >Tenglish</button>
          <button
            className={`px-2 py-1 rounded text-xs ${language === 'english' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
            onClick={() => window.dispatchEvent(new CustomEvent('toggle-language', { detail: 'english' }))}
          >English</button>
        </div>
      </div>
      <p className="text-gray-700 dark:text-gray-300 text-lg mb-4">{lesson.description[language]}</p>

      {/* Tab/stepper navigation */}
      <div className="flex mb-6 gap-2">
        <button
          className={`flex-1 py-2 rounded-t-lg font-semibold border-b-2 transition-colors ${step === 'explanation' ? 'border-blue-600 text-blue-600 bg-blue-50 dark:bg-gray-800' : 'border-transparent text-gray-500 bg-gray-100 dark:bg-gray-900'}`}
          onClick={() => setStep('explanation')}
        >
          Explanation
        </button>
        <button
          className={`flex-1 py-2 rounded-t-lg font-semibold border-b-2 transition-colors ${step === 'quiz' ? 'border-blue-600 text-blue-600 bg-blue-50 dark:bg-gray-800' : 'border-transparent text-gray-500 bg-gray-100 dark:bg-gray-900'}`}
          onClick={() => setStep('quiz')}
          disabled={step === 'explanation'}
        >
          Quiz
        </button>
      </div>

      {/* Step content */}
      {step === 'explanation' && (
        <>
          <LessonExplanation lesson={lesson} language={language} />
          <div className="flex justify-end mt-6">
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded-lg"
              onClick={() => setStep('quiz')}
            >
              Next: Quiz
            </button>
          </div>
        </>
      )}
      {step === 'quiz' && (
        <LessonQuiz lesson={lesson} language={language} onComplete={onComplete} />
      )}
    </div>
  );
};

export default LessonDetail;
