import React, { useState } from 'react';
import { Lesson } from './predefinedLessons';

interface LessonQuizProps {
  lesson: Lesson;
  language: 'tenglish' | 'english';
  onComplete: () => void;
}

const LessonQuiz: React.FC<LessonQuizProps> = ({ lesson, language, onComplete }) => {
  const [answers, setAnswers] = useState<(string | null)[]>(Array(lesson.quiz.length).fill(null));
  const [submitted, setSubmitted] = useState(false);
  const [allCorrect, setAllCorrect] = useState(false);

  const handleOptionChange = (qIdx: number, value: string) => {
    const newAnswers = [...answers];
    newAnswers[qIdx] = value;
    setAnswers(newAnswers);
  };

  const handleSubmit = () => {
    setSubmitted(true);
    const correct = lesson.quiz.every((q, idx) => answers[idx] === q.answer);
    setAllCorrect(correct);
    if (correct) {
      onComplete();
    }
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">📝 Quick Quiz:</h2>
      {lesson.quiz.map((q, qIdx) => (
        <div key={qIdx} className="mb-4">
          <div className="font-medium mb-1">{q.question[language]}</div>
          <ul className="list-none text-gray-700 dark:text-gray-300 mb-1">
            {q.options.map((opt, oIdx) => {
              const isSelected = answers[qIdx] === opt[language];
              const isCorrect = submitted && opt[language] === q.answer;
              const isIncorrect = submitted && isSelected && !isCorrect;
              return (
                <li key={oIdx}>
                  <label
                    className={`flex items-center gap-2 cursor-pointer rounded px-2 py-1 transition-colors
                      ${isSelected ? 'bg-blue-100 dark:bg-blue-900' : ''}
                      ${isCorrect ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' : ''}
                      ${isIncorrect ? 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300' : ''}
                    `}
                  >
                    <input
                      type="radio"
                      name={`q${qIdx}`}
                      value={opt[language]}
                      checked={isSelected}
                      onChange={() => handleOptionChange(qIdx, opt[language])}
                      disabled={submitted && allCorrect}
                    />
                    {opt[language]}
                  </label>
                </li>
              );
            })}
          </ul>
          {submitted && answers[qIdx] !== q.answer && (
            <div className="text-red-500 text-xs">Incorrect</div>
          )}
        </div>
      ))}
      <button
        className="px-4 py-2 bg-blue-600 text-white rounded-lg mt-2 disabled:opacity-60"
        onClick={handleSubmit}
        disabled={submitted && allCorrect}
      >
        {allCorrect ? 'Completed!' : 'Submit Answers'}
      </button>
      {submitted && allCorrect && (
        <div className="text-green-600 mt-2">All answers correct! Lesson completed.</div>
      )}
      {submitted && !allCorrect && (
        <div className="text-red-600 mt-2">Please try again. All answers must be correct to unlock the next topic.</div>
      )}
    </div>
  );
};

export default LessonQuiz; 