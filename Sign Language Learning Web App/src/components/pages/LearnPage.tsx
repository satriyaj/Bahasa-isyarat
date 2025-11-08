import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { CheckCircle2, Circle, PlayCircle } from 'lucide-react';

interface Lesson {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  completed: boolean;
}

interface Module {
  id: string;
  title: string;
  description: string;
  icon: string;
  lessons: Lesson[];
}

export default function LearnPage() {
  const [modules, setModules] = useState<Module[]>([
    {
      id: 'alphabet',
      title: 'Alphabet',
      description: 'Learn the sign language alphabet from A to Z',
      icon: '🔤',
      lessons: [
        {
          id: 'alphabet-1',
          title: 'Letters A-M',
          description: 'Master the first half of the alphabet with clear demonstrations',
          videoUrl: 'https://www.youtube.com/embed/v1dwPugACq4',
          completed: false,
        },
        {
          id: 'alphabet-2',
          title: 'Letters N-Z',
          description: 'Complete your alphabet knowledge with the remaining letters',
          videoUrl: 'https://www.youtube.com/embed/WpyHHJdekK0',
          completed: false,
        },
      ],
    },
    {
      id: 'greetings',
      title: 'Greetings',
      description: 'Essential greetings and polite expressions',
      icon: '👋',
      lessons: [
        {
          id: 'greetings-1',
          title: 'Basic Greetings',
          description: 'Learn how to say hello, goodbye, and nice to meet you',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          completed: false,
        },
        {
          id: 'greetings-2',
          title: 'Polite Phrases',
          description: 'Master please, thank you, and you\'re welcome',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          completed: false,
        },
      ],
    },
    {
      id: 'daily-words',
      title: 'Daily Words',
      description: 'Common words used in everyday conversations',
      icon: '💬',
      lessons: [
        {
          id: 'daily-1',
          title: 'Family & People',
          description: 'Signs for family members and important people in your life',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          completed: false,
        },
        {
          id: 'daily-2',
          title: 'Food & Drink',
          description: 'Essential signs for meals, snacks, and beverages',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          completed: false,
        },
      ],
    },
  ]);

  // Load progress from localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem('signlearn-progress');
    if (savedProgress) {
      try {
        const progress = JSON.parse(savedProgress);
        setModules((prevModules) =>
          prevModules.map((module) => ({
            ...module,
            lessons: module.lessons.map((lesson) => ({
              ...lesson,
              completed: progress[lesson.id] || false,
            })),
          }))
        );
      } catch (error) {
        console.error('Error loading progress:', error);
      }
    }
  }, []);

  const toggleLessonComplete = (moduleId: string, lessonId: string) => {
    setModules((prevModules) => {
      const updatedModules = prevModules.map((module) => {
        if (module.id === moduleId) {
          return {
            ...module,
            lessons: module.lessons.map((lesson) => {
              if (lesson.id === lessonId) {
                return { ...lesson, completed: !lesson.completed };
              }
              return lesson;
            }),
          };
        }
        return module;
      });

      // Save to localStorage
      const progress: Record<string, boolean> = {};
      updatedModules.forEach((module) => {
        module.lessons.forEach((lesson) => {
          progress[lesson.id] = lesson.completed;
        });
      });
      localStorage.setItem('signlearn-progress', JSON.stringify(progress));

      return updatedModules;
    });
  };

  const getModuleProgress = (module: Module) => {
    const completed = module.lessons.filter((l) => l.completed).length;
    return (completed / module.lessons.length) * 100;
  };

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="inline-block text-6xl mb-4"
        >
          👋
        </motion.div>
        <h1 className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent mb-2">
          Let's Learn Together!
        </h1>
        <p className="text-purple-600 text-lg">
          Pick a lesson and start your adventure! 🌟
        </p>
      </motion.div>

      <div className="grid gap-6">
        {modules.map((module, index) => {
          const progress = getModuleProgress(module);
          const completedLessons = module.lessons.filter((l) => l.completed).length;

          return (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <Card className="border-4 border-purple-200 shadow-xl bg-gradient-to-br from-white to-purple-50">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <motion.span
                        className="text-6xl"
                        role="img"
                        aria-label={module.title}
                        whileHover={{ scale: 1.2, rotate: 10 }}
                      >
                        {module.icon}
                      </motion.span>
                      <div>
                        <CardTitle className="text-purple-700 text-xl">{module.title}</CardTitle>
                        <CardDescription className="text-base">{module.description}</CardDescription>
                      </div>
                    </div>
                    <Badge 
                      variant={progress === 100 ? 'default' : 'secondary'}
                      className={progress === 100 ? 'bg-gradient-to-r from-yellow-400 to-orange-400 text-white' : ''}
                    >
                      {progress === 100 ? '🎉 Done!' : `${completedLessons}/${module.lessons.length}`}
                    </Badge>
                  </div>
                  <div className="mt-4">
                    <div className="text-sm mb-1 text-purple-600">
                      {progress === 100 ? '🌟 Amazing! You finished all lessons!' : '⭐ Keep going!'}
                    </div>
                    <Progress value={progress} className="h-3 bg-purple-100" aria-label={`${module.title} progress`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {module.lessons.map((lesson) => (
                      <AccordionItem key={lesson.id} value={lesson.id}>
                        <AccordionTrigger className="hover:no-underline hover:bg-purple-50 rounded-lg px-3">
                          <div className="flex items-center gap-3 text-left">
                            {lesson.completed ? (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1, rotate: 360 }}
                                className="flex-shrink-0"
                              >
                                <span className="text-3xl">✅</span>
                              </motion.div>
                            ) : (
                              <span className="text-3xl flex-shrink-0">⭕</span>
                            )}
                            <div>
                              <div className="text-lg text-purple-700">{lesson.title}</div>
                              <div className="text-sm text-gray-600">{lesson.description}</div>
                            </div>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="pt-4 space-y-4">
                            <div className="aspect-video w-full bg-gray-100 rounded-lg overflow-hidden">
                              <iframe
                                width="100%"
                                height="100%"
                                src={lesson.videoUrl}
                                title={lesson.title}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className="border-0"
                              />
                            </div>
                            <div className="flex items-center gap-3">
                              <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-full"
                              >
                                <Button
                                  onClick={() => toggleLessonComplete(module.id, lesson.id)}
                                  variant={lesson.completed ? 'outline' : 'default'}
                                  className={`w-full text-lg py-6 ${
                                    lesson.completed
                                      ? 'border-2 border-purple-300'
                                      : 'bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600'
                                  }`}
                                >
                                  {lesson.completed ? (
                                    <>
                                      <span className="text-2xl mr-2">↩️</span>
                                      Try Again
                                    </>
                                  ) : (
                                    <>
                                      <span className="text-2xl mr-2">🎉</span>
                                      I Finished This!
                                    </>
                                  )}
                                </Button>
                              </motion.div>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
