/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Trophy, Play } from 'lucide-react';

type InputDef = {
  id: string;
  label?: string;
};

type QuestionDef = {
  id: number;
  title: string;
  text: React.ReactNode;
  inputs: InputDef[];
  validate: (answers: Record<string, string>) => boolean;
  correctAnswersDisplay: string;
};

const QUESTIONS: QuestionDef[] = [
  {
    id: 1,
    title: 'Задача 1',
    text: 'Запиши числа по описанию:',
    inputs: [
      { id: '1a', label: 'а) двузначное число, у которого число единиц на 8 больше числа десятков' },
      { id: '1b', label: 'б) наибольшее двузначное число, у которого число единиц — это удвоенное число десятков' },
      { id: '1c', label: 'в) наименьшее двузначное число, у которого число десятков на 2 больше числа единиц' }
    ],
    validate: (answers) => answers['1a']?.trim() === '19' && answers['1b']?.trim() === '48' && answers['1c']?.trim() === '20',
    correctAnswersDisplay: 'а) 19, б) 48, в) 20'
  },
  {
    id: 2,
    title: 'Задача 2',
    text: 'Выписаны натуральные числа от 1 до 95 включительно.\nСколько раз записана цифра 0?',
    inputs: [
      { id: '2' }
    ],
    validate: (answers) => answers['2']?.trim() === '9',
    correctAnswersDisplay: '9'
  },
  {
    id: 3,
    title: 'Задача 3',
    text: 'Выписаны натуральные числа от 1 до 29 включительно.\nСколько всего записано цифр?',
    inputs: [
      { id: '3' }
    ],
    validate: (answers) => answers['3']?.trim() === '49',
    correctAnswersDisplay: '49'
  },
  {
    id: 4,
    title: 'Задача 4',
    text: 'Ивен задумала два последовательных числа. Известно, что сумма этих чисел равна 17. Какие числа задумала Ивен?',
    inputs: [
      { id: '4a', label: 'Первое число' },
      { id: '4b', label: 'Второе число' }
    ],
    validate: (answers) => {
      const a = answers['4a']?.trim();
      const b = answers['4b']?.trim();
      return (a === '8' && b === '9') || (a === '9' && b === '8');
    },
    correctAnswersDisplay: '8 и 9'
  },
  {
    id: 5,
    title: 'Задача 5',
    text: 'Одд начал читать книгу и в первый день прочитал 40 страниц.\nСколько листов прочитал Одд в первый день?',
    inputs: [
      { id: '5' }
    ],
    validate: (answers) => answers['5']?.trim() === '20',
    correctAnswersDisplay: '20'
  }
];

const MAX_ATTEMPTS = 2;

export default function App() {
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [attempts, setAttempts] = useState<Record<number, number>>({});
  const [results, setResults] = useState<Record<number, 'correct' | 'failed'>>({});
  const [showSummary, setShowSummary] = useState(false);

  const currentQuestion = QUESTIONS[currentIndex];
  const currentAttempts = attempts[currentQuestion.id] || 0;
  const currentResult = results[currentQuestion.id];

  const handleInputChange = (id: string, value: string) => {
    if (currentResult) return;
    setAnswers(prev => ({ ...prev, [id]: value }));
  };

  const handleCheck = () => {
    const isCorrect = currentQuestion.validate(answers);
    const newAttempts = currentAttempts + 1;
    
    setAttempts(prev => ({ ...prev, [currentQuestion.id]: newAttempts }));

    if (isCorrect) {
      setResults(prev => ({ ...prev, [currentQuestion.id]: 'correct' }));
    } else if (newAttempts >= MAX_ATTEMPTS) {
      setResults(prev => ({ ...prev, [currentQuestion.id]: 'failed' }));
    }
  };

  const handleNext = () => {
    if (currentIndex < QUESTIONS.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setShowSummary(true);
    }
  };

  const handleRestart = () => {
    setStarted(false);
    setCurrentIndex(0);
    setAnswers({});
    setAttempts({});
    setResults({});
    setShowSummary(false);
  };

  if (!started) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-xl max-w-lg w-full p-8 text-center"
        >
          <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy size={40} />
          </div>
          <h1 className="text-3xl font-bold text-slate-800 mb-4">Математический тренажёр</h1>
          <p className="text-slate-600 mb-8 text-lg">
            3 класс. Реши 5 задач. У тебя есть 2 попытки на каждый ответ. Удачи!
          </p>
          <button 
            onClick={() => setStarted(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 px-8 rounded-2xl flex items-center justify-center gap-2 w-full transition-colors text-lg shadow-md shadow-indigo-200"
          >
            <Play size={24} fill="currentColor" />
            Начать тренировку
          </button>
        </motion.div>
      </div>
    );
  }

  if (showSummary) {
    const correctCount = Object.values(results).filter(r => r === 'correct').length;
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl shadow-xl max-w-lg w-full p-8 text-center"
        >
          <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy size={48} />
          </div>
          <h2 className="text-3xl font-bold text-slate-800 mb-2">Тренировка завершена!</h2>
          <p className="text-slate-600 mb-8 text-xl">
            Твой результат: <span className="font-bold text-indigo-600">{correctCount}</span> из {QUESTIONS.length}
          </p>
          
          <div className="space-y-3 mb-8 text-left">
            {QUESTIONS.map((q, i) => (
              <div key={q.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                <span className="font-medium text-slate-700">Задача {i + 1}</span>
                {results[q.id] === 'correct' ? (
                  <span className="flex items-center gap-2 text-emerald-600 font-medium">
                    <CheckCircle2 size={20} /> Верно
                  </span>
                ) : (
                  <span className="flex items-center gap-2 text-rose-500 font-medium">
                    <XCircle size={20} /> Ошибка
                  </span>
                )}
              </div>
            ))}
          </div>

          <button 
            onClick={handleRestart}
            className="bg-slate-800 hover:bg-slate-900 text-white font-semibold py-4 px-8 rounded-2xl flex items-center justify-center gap-2 w-full transition-colors text-lg"
          >
            <RotateCcw size={24} />
            Пройти ещё раз
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
      <div className="max-w-2xl w-full">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm font-medium text-slate-500 mb-2">
            <span>Вопрос {currentIndex + 1} из {QUESTIONS.length}</span>
            <span>{Math.round(((currentIndex) / QUESTIONS.length) * 100)}%</span>
          </div>
          <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-indigo-600 rounded-full"
              initial={{ width: `${(currentIndex / QUESTIONS.length) * 100}%` }}
              animate={{ width: `${((currentIndex + 1) / QUESTIONS.length) * 100}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-3xl shadow-xl p-6 sm:p-10"
          >
            <h2 className="text-2xl font-bold text-slate-800 mb-6">{currentQuestion.title}</h2>
            <div className="text-lg text-slate-700 mb-8 leading-relaxed whitespace-pre-wrap">
              {currentQuestion.text}
            </div>

            <div className="space-y-6 mb-10">
              {currentQuestion.inputs.map(input => (
                <div key={input.id} className="flex flex-col sm:flex-row sm:items-center gap-3">
                  {input.label && (
                    <label htmlFor={input.id} className="text-slate-700 font-medium sm:w-2/3">
                      {input.label}
                    </label>
                  )}
                  <input
                    id={input.id}
                    type="text"
                    inputMode="numeric"
                    value={answers[input.id] || ''}
                    onChange={(e) => handleInputChange(input.id, e.target.value)}
                    disabled={!!currentResult}
                    className={`flex-1 px-4 py-3 rounded-xl border-2 outline-none transition-colors text-lg font-medium
                      ${currentResult === 'correct' ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 
                        currentResult === 'failed' ? 'border-rose-200 bg-rose-50 text-rose-700' : 
                        'border-slate-200 focus:border-indigo-500 bg-slate-50'}`}
                    placeholder="Ответ..."
                  />
                </div>
              ))}
            </div>

            {/* Feedback & Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-100">
              <div className="flex-1">
                {!currentResult && (
                  <p className="text-slate-500 font-medium">
                    Попыток осталось: <span className="text-slate-700">{MAX_ATTEMPTS - currentAttempts}</span>
                  </p>
                )}
                
                {currentResult === 'correct' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-emerald-600 font-medium">
                    <CheckCircle2 size={24} />
                    Отлично! Верный ответ.
                  </motion.div>
                )}

                {currentResult === 'failed' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-rose-600 font-medium">
                    <div className="flex items-center gap-2 mb-1">
                      <XCircle size={24} />
                      Попытки закончились.
                    </div>
                    <div className="text-sm text-rose-500">
                      Правильный ответ: {currentQuestion.correctAnswersDisplay}
                    </div>
                  </motion.div>
                )}

                {!currentResult && currentAttempts > 0 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-amber-600 font-medium text-sm">
                    Ответ неверный, попробуй ещё раз!
                  </motion.div>
                )}
              </div>

              <div className="w-full sm:w-auto">
                {!currentResult ? (
                  <button
                    onClick={handleCheck}
                    disabled={currentQuestion.inputs.some(i => !(answers[i.id]?.trim()))}
                    className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-semibold py-3 px-8 rounded-xl transition-colors"
                  >
                    Проверить
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    className="w-full sm:w-auto bg-slate-800 hover:bg-slate-900 text-white font-semibold py-3 px-8 rounded-xl flex items-center justify-center gap-2 transition-colors"
                  >
                    {currentIndex < QUESTIONS.length - 1 ? 'Дальше' : 'Завершить'}
                    <ArrowRight size={20} />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
