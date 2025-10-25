import React from 'react';
import { Lesson } from './predefinedLessons';

interface LessonExplanationProps {
  lesson: Lesson;
  language: 'tenglish' | 'english';
}

const LessonExplanation: React.FC<LessonExplanationProps> = ({ lesson, language }) => {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">📘 Explanation:</h2>
      <p className="text-gray-600 dark:text-gray-400 whitespace-pre-line mb-4">
        {lesson.content[language]}
      </p>
      <h2 className="text-xl font-semibold mb-2">🧪 Examples:</h2>
      {lesson.examples && lesson.examples.length > 0 ? (
        lesson.examples.map((ex, idx) => (
          <div key={idx} className="mb-2">
            <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-md font-mono text-sm overflow-x-auto">
              {ex.code}
            </div>
            <div className="text-gray-500 dark:text-gray-400 text-xs mb-2">{ex.note[language]}</div>
          </div>
        ))
      ) : (
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-md font-mono text-sm overflow-x-auto">
          print("Hello, Python!")
        </div>
      )}
    </div>
  );
};

export default LessonExplanation; 