import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Trophy, Calendar, Target, TrendingUp, Award } from 'lucide-react';

interface QuizResult {
  date: string;
  score: number;
  total: number;
  percentage: number;
  timeSpent: number;
}

export default function ProgressPage() {
  const [quizHistory, setQuizHistory] = useState<QuizResult[]>([]);
  const [learningProgress, setLearningProgress] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // Load quiz history
    const history = JSON.parse(localStorage.getItem('signlearn-quiz-history') || '[]');
    setQuizHistory(history);

    // Load learning progress
    const progress = JSON.parse(localStorage.getItem('signlearn-progress') || '{}');
    setLearningProgress(progress);
  }, []);

  // Calculate statistics
  const totalQuizzes = quizHistory.length;
  const averageScore = quizHistory.length > 0
    ? Math.round(quizHistory.reduce((sum, result) => sum + result.percentage, 0) / quizHistory.length)
    : 0;
  const bestScore = quizHistory.length > 0
    ? Math.max(...quizHistory.map((r) => r.percentage))
    : 0;
  const completedLessons = Object.values(learningProgress).filter(Boolean).length;

  // Prepare chart data
  const chartData = quizHistory.slice(-10).map((result, index) => ({
    name: `Quiz ${quizHistory.length - 9 + index}`,
    score: result.percentage,
    date: new Date(result.date).toLocaleDateString(),
  }));

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="inline-block text-6xl mb-4"
        >
          ⭐
        </motion.div>
        <h1 className="bg-gradient-to-r from-yellow-500 via-orange-500 to-pink-500 bg-clip-text text-transparent mb-2">
          Your Star Collection!
        </h1>
        <p className="text-purple-600 text-lg">
          Look how much you've learned! 🎉
        </p>
      </motion.div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          whileHover={{ scale: 1.05, rotate: 2 }}
        >
          <Card className="border-3 border-blue-200 bg-gradient-to-br from-blue-50 to-cyan-50 shadow-lg">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-center flex-col">
                <span className="text-5xl mb-2">🎯</span>
                <CardTitle className="text-base text-center text-blue-700">Quizzes Done</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-center">
              <div className="text-5xl text-blue-600">{totalQuizzes}</div>
              <p className="text-sm text-blue-500 mt-1">Times played!</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.05, rotate: -2 }}
        >
          <Card className="border-3 border-green-200 bg-gradient-to-br from-green-50 to-emerald-50 shadow-lg">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-center flex-col">
                <span className="text-5xl mb-2">📊</span>
                <CardTitle className="text-base text-center text-green-700">Average Score</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-center">
              <div className="text-5xl text-green-600">{averageScore}%</div>
              <p className="text-sm text-green-500 mt-1">Great job!</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          whileHover={{ scale: 1.05, rotate: 2 }}
        >
          <Card className="border-3 border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50 shadow-lg">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-center flex-col">
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-5xl mb-2"
                >
                  🏆
                </motion.span>
                <CardTitle className="text-base text-center text-yellow-700">Best Score</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-center">
              <div className="text-5xl text-yellow-600">{bestScore}%</div>
              <p className="text-sm text-yellow-500 mt-1">You're awesome!</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.05, rotate: -2 }}
        >
          <Card className="border-3 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50 shadow-lg">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-center flex-col">
                <span className="text-5xl mb-2">✅</span>
                <CardTitle className="text-base text-center text-purple-700">Lessons Done</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-center">
              <div className="text-5xl text-purple-600">{completedLessons}/6</div>
              <p className="text-sm text-purple-500 mt-1">Keep learning!</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Quiz Performance Chart */}
      {chartData.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <Card className="border-4 border-purple-200 shadow-xl bg-gradient-to-br from-white to-purple-50">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-4xl">📈</span>
                <CardTitle className="text-purple-700">Your Progress Chart</CardTitle>
              </div>
              <CardDescription className="text-base">See how you're getting better!</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke="#A855F7"
                    strokeWidth={4}
                    name="Your Score ⭐"
                    dot={{ fill: '#EC4899', r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Quiz History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Quiz History</CardTitle>
            <CardDescription>Your recent quiz attempts and scores</CardDescription>
          </CardHeader>
          <CardContent>
            {quizHistory.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Calendar className="w-12 h-12 mx-auto mb-3 opacity-50" aria-hidden="true" />
                <p>No quiz attempts yet. Take a quiz to see your progress!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {quizHistory.slice().reverse().map((result, index) => {
                  const date = new Date(result.date);
                  const getStars = (percentage: number) => {
                    if (percentage === 100) return '⭐⭐⭐⭐⭐';
                    if (percentage >= 80) return '⭐⭐⭐⭐';
                    if (percentage >= 60) return '⭐⭐⭐';
                    if (percentage >= 40) return '⭐⭐';
                    return '⭐';
                  };

                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.02 }}
                      className="flex items-center justify-between p-5 border-3 border-purple-200 rounded-2xl bg-gradient-to-r from-white to-purple-50 hover:shadow-lg transition-all"
                    >
                      <div className="flex items-center gap-4">
                        <div className="text-center bg-white rounded-xl p-3 border-2 border-purple-200">
                          <div className="text-3xl text-purple-600">{result.percentage}%</div>
                          <div className="text-sm text-purple-500">
                            {result.score}/{result.total}
                          </div>
                        </div>
                        <div>
                          <div className="text-lg mb-1">{getStars(result.percentage)}</div>
                          <div className="text-sm text-gray-600">
                            {date.toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </div>
                        </div>
                      </div>
                      <Badge
                        className={`text-base px-4 py-2 ${
                          result.percentage >= 80
                            ? 'bg-gradient-to-r from-green-400 to-emerald-500 text-white'
                            : result.percentage >= 60
                            ? 'bg-gradient-to-r from-blue-400 to-cyan-500 text-white'
                            : 'bg-gradient-to-r from-orange-400 to-yellow-500 text-white'
                        }`}
                      >
                        {result.percentage >= 80
                          ? '🎉 Amazing!'
                          : result.percentage >= 60
                          ? '👍 Good Job!'
                          : '💪 Try Again!'}
                      </Badge>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
