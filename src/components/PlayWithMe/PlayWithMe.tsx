import React, { useState, useRef } from 'react';
import { RefreshCw, Timer, Gift, Sparkles } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

const AI_AVATAR = '🤖';
const USER_AVATAR = '🧑‍💻';
const AI_NAME = 'Groq AI';
const USER_NAME = 'You';

const LEVELS = [
  { id: 1, name: 'Easy', aiDelay: [2, 4] },
  { id: 2, name: 'Medium', aiDelay: [3, 6] },
  { id: 3, name: 'Hard', aiDelay: [5, 8] }
];
const QUESTIONS_PER_LEVEL = 10;
const TOTAL_TIME = 300;
const PER_QUESTION_TIME = 30;

function shuffle<T>(array: T[]): T[] {
  let arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

interface MCQ {
  question: string;
  options: string[];
  answer: string;
  funFact?: string;
}

interface Result {
  userChoice: string | null;
  aiChoice: string | null;
  userCorrect: boolean;
  aiCorrect: boolean;
  userTime: number;
  aiTime: number;
  question: string;
  answer: string;
  options: string[];
  bonus: boolean;
  funFact?: string;
}

const GROQ_API_KEY = 'API KEY';
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

const PlayWithMe: React.FC = () => {
  const { isDark } = useTheme();
  const [step, setStep] = useState<'pick' | 'race' | 'summary'>('pick');
  const [level, setLevel] = useState(LEVELS[0]);
  const [mcq, setMcq] = useState<MCQ | null>(null);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [results, setResults] = useState<Result[]>([]);
  const [userChoice, setUserChoice] = useState<string | null>(null);
  const [aiChoice, setAiChoice] = useState<string | null>(null);
  const [userTime, setUserTime] = useState(0);
  const [aiTime, setAiTime] = useState(0);
  const [timer, setTimer] = useState(0);
  const [totalTimer, setTotalTimer] = useState(TOTAL_TIME);
  const [timerRunning, setTimerRunning] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showNext, setShowNext] = useState(false);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [bonusActive, setBonusActive] = useState(false);
  const [funFact, setFunFact] = useState<string | undefined>(undefined);
  const [previousQuestions, setPreviousQuestions] = useState<string[]>([]);
  const [suspense, setSuspense] = useState(false);
  const timerRef = useRef<number | null>(null);
  const totalTimerRef = useRef<number | null>(null);

  React.useEffect(() => {
    if (step === 'race') {
      setTotalTimer(TOTAL_TIME);
      totalTimerRef.current = window.setInterval(() => {
        setTotalTimer((t) => {
          if (t <= 1) {
            clearInterval(totalTimerRef.current!);
            setStep('summary');
            return 0;
          }
          return t - 1;
        });
      }, 1000);
      return () => clearInterval(totalTimerRef.current!);
    }
  }, [step]);

  React.useEffect(() => {
    if (timerRunning) {
      timerRef.current = window.setInterval(() => {
        setTimer((t) => {
          if (t >= PER_QUESTION_TIME) {
            clearInterval(timerRef.current!);
            handleUserTimeout();
            return t;
          }
          return t + 1;
        });
      }, 1000);
      return () => clearInterval(timerRef.current!);
    }
  }, [timerRunning]);

  const fetchMCQ = async () => {
    setLoading(true);
    setError(null);
    setMcq(null);
    setUserChoice(null);
    setAiChoice(null);
    setUserTime(0);
    setAiTime(0);
    setShowNext(false);
    setBonusActive(false);
    setFunFact(undefined);
    setSuspense(false);

    const isBonus = (questionIdx + 1) % 3 === 0;
    setBonusActive(isBonus);

    try {
      let prevQs = previousQuestions.slice(-10).map(q => `- ${q}`).join('\n');
      const prompt = `Generate a UNIQUE, scenario-based Python programming multiple choice question with 4 options and the correct answer. It must be strictly about Python programming (no general knowledge, no other languages). Make it engaging with a twist or fun fact. Do not repeat these questions:\n${prevQs}\nFormat strictly as JSON like this: {"question": "...", "options": ["...", "...", "...", "..."], "answer": "...", ${isBonus ? '"funFact": "...", ' : ''}}. No explanations or code blocks, only output JSON.`;

      const res = await fetch(GROQ_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${GROQ_API_KEY}`
        },
        body: JSON.stringify({
          model: 'llama-3.1-8b-instant',
          messages: [
            { role: 'system', content: 'You are a helpful coding assistant. Only output valid JSON.' },
            { role: 'user', content: prompt }
          ],
          max_tokens: 512,
          temperature: 0.7
        })
      });

      const data = await res.json();
      let content = data.choices?.[0]?.message?.content || '';
      content = content.replace(/``````/g, '').trim();
      const json = JSON.parse(content);

      if (!json || !json.question || !json.options || !json.answer) {
        setError('Invalid MCQ format from AI!');
        setLoading(false);
        return;
      }
      json.options = shuffle(json.options);
      setMcq(json);
      setPreviousQuestions(prev => [...prev, json.question]);
      setLoading(false);
      setTimer(0);
      setTimerRunning(true);
      if (isBonus && json.funFact) setFunFact(json.funFact);

    } catch (e: any) {
      setError('Failed to fetch MCQ from AI:\n' + (e?.message || e));
      setLoading(false);
    }
  };

  const startRace = (selectedLevel: typeof LEVELS[0]) => {
    setLevel(selectedLevel);
    setResults([]);
    setQuestionIdx(0);
    setPreviousQuestions([]);
    setStep('race');
    setTotalTimer(TOTAL_TIME);
    setStreak(0);
    setMaxStreak(0);
    fetchMCQ();
  };

  const handleUserAnswer = (option: string) => {
    setUserChoice(option);
    setUserTime(timer);
    setTimerRunning(false);
    setShowNext(false);
    setSuspense(true);
    const [minDelay, maxDelay] = level.aiDelay;
    const aiDelay = Math.floor(Math.random() * (maxDelay - minDelay + 1)) + minDelay;
    setTimeout(() => aiAnswer(option, aiDelay), aiDelay * 1000);
  };

  const handleUserTimeout = () => {
    setUserChoice(null);
    setUserTime(PER_QUESTION_TIME);
    setTimerRunning(false);
    setShowNext(false);
    setSuspense(true);
    const [minDelay, maxDelay] = level.aiDelay;
    const aiDelay = Math.floor(Math.random() * (maxDelay - minDelay + 1)) + minDelay;
    setTimeout(() => aiAnswer(null, aiDelay), aiDelay * 1000);
  };

  const aiAnswer = async (userOpt: string | null, aiDelay: number) => {
    if (!mcq) return;
    try {
      const aiShouldBeWrong = Math.random() < 0.1;
      let aiText = mcq.answer;
      if (aiShouldBeWrong) {
        const wrongOpts = mcq.options.filter(opt => opt !== mcq.answer);
        aiText = shuffle(wrongOpts)[0];
      }
      setAiChoice(aiText);
      setAiTime(aiDelay);
      setTimeout(() => {
        setSuspense(false);
        setShowNext(true);
        const userCorrect = userOpt === mcq.answer;
        const aiCorrect = aiText === mcq.answer;
        let newStreak = userCorrect ? streak + 1 : 0;
        setStreak(newStreak);
        setMaxStreak((prev) => Math.max(prev, newStreak));
        setResults((prev) => [
          ...prev,
          {
            userChoice: userOpt,
            aiChoice: aiText,
            userCorrect,
            aiCorrect,
            userTime,
            aiTime: aiDelay,
            question: mcq.question,
            answer: mcq.answer,
            options: mcq.options,
            bonus: bonusActive,
            funFact: funFact
          }
        ]);
      }, 1200);
    } catch (e) {
      setAiChoice('AI failed to answer.');
      setAiTime(aiDelay);
      setTimeout(() => {
        setSuspense(false);
        setShowNext(true);
        setResults((prev) => [
          ...prev,
          {
            userChoice: userOpt,
            aiChoice: 'AI failed to answer.',
            userCorrect: userOpt === mcq.answer,
            aiCorrect: false,
            userTime,
            aiTime: aiDelay,
            question: mcq.question,
            answer: mcq.answer,
            options: mcq.options,
            bonus: bonusActive,
            funFact: funFact
          }
        ]);
      }, 1200);
    }
  };

  const handleNext = () => {
    if (questionIdx + 1 < QUESTIONS_PER_LEVEL && totalTimer > 0) {
      setQuestionIdx(idx => idx + 1);
      setUserChoice(null);
      setAiChoice(null);
      setUserTime(0);
      setAiTime(0);
      setTimer(0);
      setShowNext(false);
      setBonusActive(false);
      setFunFact(undefined);
      setSuspense(false);
      fetchMCQ();
    } else {
      setStep('summary');
    }
  };

  const handleRematch = () => {
    setResults([]);
    setQuestionIdx(0);
    setUserChoice(null);
    setAiChoice(null);
    setUserTime(0);
    setAiTime(0);
    setTimer(0);
    setShowNext(false);
    setBonusActive(false);
    setFunFact(undefined);
    setSuspense(false);
    setPreviousQuestions([]);
    setStreak(0);
    setMaxStreak(0);
    setStep('pick');
  };

  const userScore = results.reduce((acc, r) => acc + (r.userCorrect ? (r.bonus ? 2 : 1) : 0), 0);
  const aiScore = results.reduce((acc, r) => acc + (r.aiCorrect ? (r.bonus ? 2 : 1) : 0), 0);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen py-12 relative">
      {loading && !error && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-2xl flex flex-col items-center">
            <RefreshCw className="h-10 w-10 animate-spin mb-4 text-blue-500" />
            <div className="text-lg font-bold text-blue-600 dark:text-blue-300 mb-2">
              Loading MCQ from AI...
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              This may take a few seconds.
            </div>
          </div>
        </div>
      )}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Play With Me</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Race against {AI_NAME} to answer Python questions!</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-300">
              <Timer className="h-5 w-5" />
              <span className="font-semibold">{formatTime(totalTimer)}</span>
            </div>
            <div className="hidden sm:flex items-center gap-1 text-sm">
              <span className="px-2 py-1 rounded-full bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300">You {userScore}</span>
              <span className="px-2 py-1 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300">{AI_NAME} {aiScore}</span>
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl border border-red-300 bg-red-50 dark:bg-red-900/30 dark:border-red-700 text-red-700 dark:text-red-300">{error}</div>
        )}

        {step === 'pick' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {LEVELS.map((lvl) => (
                <button
                  key={lvl.id}
                  onClick={() => startRace(lvl)}
                  className={`group relative overflow-hidden rounded-2xl p-6 text-left shadow hover:shadow-xl transition-all ${isDark ? 'bg-gray-800 hover:bg-gray-750' : 'bg-white hover:bg-gray-50'}`}
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10" />
                  <div className="relative">
                    <div className="text-sm uppercase tracking-wider text-gray-500 dark:text-gray-400">Level</div>
                    <div className="mt-1 text-2xl font-bold">{lvl.name}</div>
                    <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">AI answers in {lvl.aiDelay[0]}-{lvl.aiDelay[1]}s</div>
                  </div>
                </button>
              ))}
            </div>

            <div className="rounded-2xl p-4 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Sparkles className="h-4 w-4 text-yellow-500" />
                Every 3rd question is a bonus! Get +2 for correct answers and a fun fact.
              </div>
            </div>
          </div>
        )}

        {step === 'race' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className={`rounded-2xl p-4 ${isDark ? 'bg-gray-800' : 'bg-white'} shadow`}>
                <div className="text-xs text-gray-500 dark:text-gray-400">Question</div>
                <div className="text-lg font-semibold">{questionIdx + 1} / {QUESTIONS_PER_LEVEL}</div>
              </div>
              <div className={`rounded-2xl p-4 ${isDark ? 'bg-gray-800' : 'bg-white'} shadow`}>
                <div className="text-xs text-gray-500 dark:text-gray-400">Level</div>
                <div className="text-lg font-semibold">{level.name}</div>
              </div>
              <div className={`rounded-2xl p-4 ${isDark ? 'bg-gray-800' : 'bg-white'} shadow`}>
                <div className="text-xs text-gray-500 dark:text-gray-400">Streak</div>
                <div className="text-lg font-semibold">{streak}</div>
              </div>
              <div className={`rounded-2xl p-4 ${isDark ? 'bg-gray-800' : 'bg-white'} shadow`}>
                <div className="text-xs text-gray-500 dark:text-gray-400">Time</div>
                <div className="text-lg font-semibold">{PER_QUESTION_TIME - timer}s</div>
              </div>
            </div>

            <div className={`rounded-2xl p-6 shadow ${isDark ? 'bg-gray-900/60 border border-gray-700' : 'bg-white border border-gray-200'}`}>
              {!mcq && !error && (
                <div className="text-center text-sm text-gray-500 dark:text-gray-400">Fetching question...</div>
              )}
              {mcq && (
                <div className="space-y-4">
                  <div className="text-lg sm:text-xl font-bold leading-snug">{mcq.question}</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {mcq.options.map((opt) => {
                      const isSelected = userChoice === opt;
                      const isAnswer = mcq.answer === opt;
                      const canClick = !showNext && !suspense && timerRunning;
                      return (
                        <button
                          key={opt}
                          disabled={!canClick}
                          onClick={() => handleUserAnswer(opt)}
                          className={`rounded-xl border px-4 py-3 text-left transition-all ${isSelected ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/40' : (isDark ? 'border-gray-700 hover:border-gray-500' : 'border-gray-200 hover:border-gray-300')} ${!canClick ? 'opacity-70 cursor-not-allowed' : 'hover:shadow-md'}`}
                        >
                          <span className="block font-medium">{opt}</span>
                          {showNext && (
                            <span className={`text-xs ${isAnswer ? 'text-green-600 dark:text-green-400' : (isSelected ? 'text-red-600 dark:text-red-400' : 'text-gray-500 dark:text-gray-400')}`}>{isAnswer ? 'Correct answer' : (isSelected ? 'Your choice' : '')}</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className={`rounded-2xl p-4 ${isDark ? 'bg-gray-800' : 'bg-white'} shadow flex items-center justify-between`}>
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{USER_AVATAR}</div>
                  <div>
                    <div className="font-semibold">{USER_NAME}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{userChoice ? `${userTime}s` : '—'}</div>
                  </div>
                </div>
                <div className="text-sm font-medium">{userChoice ?? 'Waiting...'}</div>
              </div>
              <div className={`rounded-2xl p-4 ${isDark ? 'bg-gray-800' : 'bg-white'} shadow flex items-center justify-between`}>
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{AI_AVATAR}</div>
                  <div>
                    <div className="font-semibold">{AI_NAME}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{aiChoice ? `${aiTime}s` : '—'}</div>
                  </div>
                </div>
                <div className="text-sm font-medium">{suspense ? 'Thinking…' : (aiChoice ?? 'Waiting...')}</div>
              </div>
            </div>

            {bonusActive && (
              <div className={`rounded-2xl p-4 flex items-center gap-2 ${isDark ? 'bg-amber-900/30 border border-amber-700' : 'bg-amber-50 border border-amber-200'}`}>
                <Gift className="h-5 w-5 text-amber-500" />
                <div className="text-sm">Bonus round! Correct answers give +2{funFact ? ` — Fun fact: ${funFact}` : ''}</div>
              </div>
            )}

            <div className="flex items-center justify-between">
              <button
                onClick={handleNext}
                disabled={!showNext}
                className={`px-5 py-3 rounded-xl font-semibold transition ${showNext ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-300 dark:bg-gray-700 text-gray-600 dark:text-gray-300 cursor-not-allowed'}`}
              >
                Next
              </button>
              {!timerRunning && mcq && !showNext && (
                <button onClick={handleUserTimeout} className="text-sm text-gray-600 dark:text-gray-300 underline">I give up</button>
              )}
            </div>
          </div>
        )}

        {step === 'summary' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className={`rounded-2xl p-6 text-center ${isDark ? 'bg-gray-800' : 'bg-white'} shadow`}>
                <div className="text-sm text-gray-500 dark:text-gray-400">Your Score</div>
                <div className="mt-1 text-3xl font-extrabold text-green-600 dark:text-green-400">{userScore}</div>
              </div>
              <div className={`rounded-2xl p-6 text-center ${isDark ? 'bg-gray-800' : 'bg-white'} shadow`}>
                <div className="text-sm text-gray-500 dark:text-gray-400">{AI_NAME}</div>
                <div className="mt-1 text-3xl font-extrabold text-purple-600 dark:text-purple-400">{aiScore}</div>
              </div>
              <div className={`rounded-2xl p-6 text-center ${isDark ? 'bg-gray-800' : 'bg-white'} shadow`}>
                <div className="text-sm text-gray-500 dark:text-gray-400">Max Streak</div>
                <div className="mt-1 text-3xl font-extrabold">{maxStreak}</div>
              </div>
            </div>

            <div className={`rounded-2xl p-6 ${isDark ? 'bg-gray-900/60 border border-gray-700' : 'bg-white border border-gray-200'} shadow`}>
              <h2 className="text-lg font-bold mb-4">Review</h2>
              <div className="space-y-4">
                {results.map((r, i) => (
                  <div key={i} className={`rounded-xl p-4 border ${r.userCorrect ? 'border-green-300 dark:border-green-700' : 'border-red-300 dark:border-red-700'}`}>
                    <div className="font-semibold">Q{i + 1}. {r.question}</div>
                    <div className="mt-1 text-sm">Answer: <span className="font-semibold">{r.answer}</span>{r.bonus ? ' (+2)' : ''}</div>
                    {r.funFact && (<div className="mt-1 text-xs text-amber-700 dark:text-amber-300">Fun fact: {r.funFact}</div>)}
                    <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                      <div className={`rounded-lg p-2 ${r.userCorrect ? 'bg-green-50 dark:bg-green-900/30' : 'bg-red-50 dark:bg-red-900/30'}`}>You: {r.userChoice ?? '—'} ({r.userTime}s)</div>
                      <div className={`rounded-lg p-2 ${r.aiCorrect ? 'bg-purple-50 dark:bg-purple-900/30' : 'bg-gray-50 dark:bg-gray-800'}`}>{AI_NAME}: {r.aiChoice ?? '—'} ({r.aiTime}s)</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <button onClick={handleRematch} className="px-5 py-3 rounded-xl font-semibold transition bg-blue-600 text-white hover:bg-blue-700">Play Again</button>
              <button onClick={() => setStep('pick')} className="px-5 py-3 rounded-xl font-semibold transition bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600">Change Level</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlayWithMe;
