import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Label } from '../ui/label';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { CheckCircle2, XCircle, RotateCcw, Trophy } from 'lucide-react';

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

const questions: Question[] = [
  {
    id: 'q1',
    question: 'What is the first letter in the sign language alphabet?',
    options: ['A closed fist', 'An open palm', 'A thumbs up', 'A pointing finger'],
    correctAnswer: 0,
  },
  {
    id: 'q2',
    question: 'How do you sign "Hello" in ASL?',
    options: [
      'Wave your hand side to side',
      'Touch your forehead and move hand forward',
      'Clap your hands twice',
      'Point to yourself then the other person',
    ],
    correctAnswer: 1,
  },
  {
    id: 'q3',
    question: 'What does touching your chin with your fingertips mean?',
    options: ['Thank you', 'Please', 'Sorry', 'Welcome'],
    correctAnswer: 0,
  },
  {
    id: 'q4',
    question: 'How many basic handshapes are in ASL?',
    options: ['Around 30', 'Around 45', 'Around 60', 'Around 75'],
    correctAnswer: 1,
  },
  {
    id: 'q5',
    question: 'What is the sign for "I love you" in ASL?',
    options: [
      'Crossed arms over chest',
      'Extended thumb, index, and pinky finger',
      'Two hands forming a heart',
      'Peace sign with both hands',
    ],
    correctAnswer: 1,
  },
];

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(
    new Array(questions.length).fill(null)
  );
  const [showResults, setShowResults] = useState(false);
  const [quizStartTime, setQuizStartTime] = useState<number>(Date.now());

  useEffect(() => {
    setQuizStartTime(Date.now());
  }, []);

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    setShowResults(true);
    
    // Save quiz result to localStorage
    const quizHistory = JSON.parse(localStorage.getItem('signlearn-quiz-history') || '[]');
    const score = calculateScore();
    const newResult = {
      date: new Date().toISOString(),
      score: score,
      total: questions.length,
      percentage: Math.round((score / questions.length) * 100),
      timeSpent: Math.round((Date.now() - quizStartTime) / 1000), // in seconds
    };
    quizHistory.push(newResult);
    localStorage.setItem('signlearn-quiz-history', JSON.stringify(quizHistory));
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswers(new Array(questions.length).fill(null));
    setShowResults(false);
    setQuizStartTime(Date.now());
  };

  const calculateScore = () => {
    return selectedAnswers.reduce((score, answer, index) => {
      if (answer === questions[index].correctAnswer) {
        return score + 1;
      }
      return score;
    }, 0);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (showResults) {
    const score = calculateScore();
    const percentage = Math.round((score / questions.length) * 100);
    
    const getEncouragement = () => {
      if (percentage === 100) return { text: "WOW! You're a SUPERSTAR! 🌟", emoji: "🎉", color: "from-yellow-400 to-orange-400" };
      if (percentage >= 80) return { text: "Amazing Job! You Rock! 🎸", emoji: "🏆", color: "from-green-400 to-emerald-500" };
      if (percentage >= 60) return { text: "Great Work! Keep Learning! 💪", emoji: "👍", color: "from-blue-400 to-cyan-500" };
      return { text: "Good Try! Practice Makes Perfect! 🌈", emoji: "⭐", color: "from-purple-400 to-pink-500" };
    };
    
    const encouragement = getEncouragement();
    
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="max-w-3xl mx-auto border-4 border-purple-300 shadow-2xl bg-gradient-to-br from-white to-purple-50">
          <CardHeader className="text-center">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="flex justify-center mb-4"
            >
              <div className="text-8xl">
                {encouragement.emoji}
              </div>
            </motion.div>
            <CardTitle className={`bg-gradient-to-r ${encouragement.color} bg-clip-text text-transparent text-3xl`}>
              {encouragement.text}
            </CardTitle>
            <CardDescription className="text-lg mt-2">Check your answers below!</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.4, type: "spring" }}
                className="inline-flex items-center gap-4 bg-gradient-to-r from-pink-100 to-purple-100 rounded-3xl px-8 py-6 mb-4"
              >
                <div className="text-7xl" role="status" aria-live="polite">
                  {score}
                </div>
                <div className="text-5xl text-gray-400">/</div>
                <div className="text-7xl text-gray-600">{questions.length}</div>
              </motion.div>
              <div className="flex justify-center gap-2 mt-4">
                {[...Array(questions.length)].map((_, i) => (
                  <motion.span
                    key={i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    className="text-4xl"
                  >
                    {i < score ? '⭐' : '⚪'}
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="space-y-4 mb-6">
              {questions.map((question, index) => {
                const userAnswer = selectedAnswers[index];
                const isCorrect = userAnswer === question.correctAnswer;

                return (
                  <motion.div
                    key={question.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-5 rounded-2xl border-3 ${
                      isCorrect
                        ? 'border-green-300 bg-gradient-to-r from-green-50 to-emerald-50'
                        : 'border-orange-300 bg-gradient-to-r from-orange-50 to-yellow-50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-4xl flex-shrink-0">
                        {isCorrect ? '✅' : '📝'}
                      </span>
                      <div className="flex-1">
                        <div className="mb-2 text-lg">
                          <strong className="text-purple-700">Question {index + 1}:</strong> {question.question}
                        </div>
                        <div className="text-base space-y-1">
                          <div className={`flex items-center gap-2 ${isCorrect ? 'text-green-700' : 'text-orange-700'}`}>
                            <span>{isCorrect ? '😊' : '🤔'}</span>
                            <span>You said: {question.options[userAnswer!]}</span>
                          </div>
                          {!isCorrect && (
                            <div className="text-green-700 flex items-center gap-2 mt-1">
                              <span>💡</span>
                              <span>Right answer: {question.options[question.correctAnswer]}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button 
                onClick={handleRestart} 
                className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-lg py-6" 
                size="lg"
              >
                <span className="text-2xl mr-2">🔄</span>
                Try Quiz Again!
              </Button>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  const currentQ = questions[currentQuestion];
  const selectedAnswer = selectedAnswers[currentQuestion];
  const allAnswered = selectedAnswers.every((answer) => answer !== null);

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-6xl mb-3"
        >
          🎯
        </motion.div>
        <h1 className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent mb-3">
          Quiz Time!
        </h1>
        <div className="flex items-center justify-center gap-3 mb-4">
          <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-lg px-4 py-2">
            Question {currentQuestion + 1} of {questions.length}
          </Badge>
        </div>
        <Progress value={progress} className="h-4 max-w-md mx-auto bg-purple-100" aria-label="Quiz progress" />
        <p className="text-purple-600 mt-2">You're doing great! Keep going! 🌟</p>
      </motion.div>

      <Card className="max-w-3xl mx-auto border-4 border-purple-200 shadow-xl bg-gradient-to-br from-white to-purple-50">
        <CardHeader className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-t-lg">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl">🤔</span>
            <CardTitle className="text-purple-700 text-xl">Question {currentQuestion + 1}</CardTitle>
          </div>
          <CardDescription className="text-lg text-gray-700">{currentQ.question}</CardDescription>
        </CardHeader>
        <CardContent>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <RadioGroup
                value={selectedAnswer !== null ? selectedAnswer.toString() : undefined}
                onValueChange={(value) => handleAnswerSelect(parseInt(value))}
              >
                <div className="space-y-3">
                  {currentQ.options.map((option, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      className={`flex items-center space-x-3 p-5 rounded-xl border-3 transition-all cursor-pointer ${
                        selectedAnswer === index
                          ? 'border-purple-500 bg-gradient-to-r from-purple-100 to-pink-100 shadow-lg'
                          : 'border-purple-200 hover:border-purple-400 bg-white'
                      }`}
                      onClick={() => handleAnswerSelect(index)}
                    >
                      <RadioGroupItem value={index.toString()} id={`option-${index}`} className="w-6 h-6" />
                      <Label
                        htmlFor={`option-${index}`}
                        className="flex-1 cursor-pointer text-lg text-gray-700"
                      >
                        {option}
                      </Label>
                      {selectedAnswer === index && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="text-2xl"
                        >
                          👉
                        </motion.span>
                      )}
                    </motion.div>
                  ))}
                </div>
              </RadioGroup>

              <div className="flex gap-3 mt-6">
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
                  <Button
                    onClick={handlePrevious}
                    disabled={currentQuestion === 0}
                    variant="outline"
                    className="w-full border-2 border-purple-300 text-purple-700 hover:bg-purple-50 py-6 text-lg"
                  >
                    <span className="text-xl mr-2">⬅️</span>
                    Back
                  </Button>
                </motion.div>
                {currentQuestion === questions.length - 1 ? (
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
                    <Button
                      onClick={handleSubmit}
                      disabled={!allAnswered}
                      className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 py-6 text-lg"
                    >
                      <span className="text-xl mr-2">🎉</span>
                      See Results!
                    </Button>
                  </motion.div>
                ) : (
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
                    <Button
                      onClick={handleNext}
                      disabled={selectedAnswer === null}
                      className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 py-6 text-lg"
                    >
                      Next
                      <span className="text-xl ml-2">➡️</span>
                    </Button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </CardContent>
      </Card>
    </div>
  );
}
