import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { useAuth } from '../AuthContext';
import { toast } from 'sonner@2.0.3';
import { HandMetal, Sparkles, Star, Heart, Smile } from 'lucide-react';

export default function LoginPage() {
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [signupData, setSignupData] = useState({ name: '', email: '', password: '' });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const success = await login(loginData.email, loginData.password);
      if (success) {
        toast.success('Welcome back! 🎉', {
          description: "Let's learn some sign language!",
        });
      } else {
        toast.error('Oops! 😅', {
          description: 'Please check your email and password!',
        });
      }
    } catch (error) {
      console.error('Login error:', error);
      toast.error('Something went wrong!', {
        description: 'Please try again!',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const success = await login(signupData.email, signupData.password, signupData.name);
      if (success) {
        toast.success('Account created! 🎊', {
          description: "You're ready to start learning!",
        });
      } else {
        toast.error('Oops! 😅', {
          description: 'Please fill in all fields!',
        });
      }
    } catch (error) {
      console.error('Signup error:', error);
      toast.error('Something went wrong!', {
        description: 'Please try again!',
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Floating animation elements
  const floatingElements = [
    { emoji: '⭐', delay: 0, duration: 3 },
    { emoji: '✨', delay: 0.5, duration: 4 },
    { emoji: '🌈', delay: 1, duration: 5 },
    { emoji: '💫', delay: 1.5, duration: 3.5 },
    { emoji: '🎨', delay: 2, duration: 4.5 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-blue-100 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Floating decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {floatingElements.map((element, index) => (
          <motion.div
            key={index}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.sin(index) * 20, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: element.duration,
              repeat: Infinity,
              delay: element.delay,
            }}
            className="absolute text-4xl opacity-30"
            style={{
              left: `${15 + index * 20}%`,
              top: `${10 + index * 15}%`,
            }}
          >
            {element.emoji}
          </motion.div>
        ))}
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo and Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-flex items-center justify-center mb-4"
          >
            <div className="bg-white rounded-full p-6 shadow-2xl">
              <HandMetal className="w-16 h-16 text-pink-500" />
            </div>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent mb-2"
          >
            Welcome to SignLearn!
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-purple-600 text-lg flex items-center justify-center gap-2"
          >
            Let's learn together!
            <Sparkles className="w-5 h-5" />
          </motion.p>
        </motion.div>

        {/* Login/Signup Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <Card className="border-4 border-purple-300 shadow-2xl bg-white/95 backdrop-blur">
            <CardContent className="pt-6">
              <Tabs defaultValue="login" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6 bg-purple-100 p-1 h-auto">
                  <TabsTrigger
                    value="login"
                    className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-500 data-[state=active]:text-white py-3 rounded-lg text-base"
                  >
                    <span className="mr-2">🔑</span>
                    Login
                  </TabsTrigger>
                  <TabsTrigger
                    value="signup"
                    className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-500 data-[state=active]:text-white py-3 rounded-lg text-base"
                  >
                    <span className="mr-2">✨</span>
                    Sign Up
                  </TabsTrigger>
                </TabsList>

                {/* Login Tab */}
                <TabsContent value="login">
                  <form onSubmit={handleLogin} className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="login-email" className="text-purple-700 text-base flex items-center gap-2">
                        <span className="text-xl">📧</span>
                        Email
                      </Label>
                      <Input
                        id="login-email"
                        type="email"
                        placeholder="your.email@example.com"
                        value={loginData.email}
                        onChange={(e) =>
                          setLoginData({ ...loginData, email: e.target.value })
                        }
                        required
                        className="border-2 border-purple-200 focus:border-purple-400 text-base py-6 rounded-xl"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="login-password" className="text-purple-700 text-base flex items-center gap-2">
                        <span className="text-xl">🔒</span>
                        Password
                      </Label>
                      <Input
                        id="login-password"
                        type="password"
                        placeholder="Enter your password"
                        value={loginData.password}
                        onChange={(e) =>
                          setLoginData({ ...loginData, password: e.target.value })
                        }
                        required
                        className="border-2 border-purple-200 focus:border-purple-400 text-base py-6 rounded-xl"
                      />
                    </div>

                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-lg py-6 rounded-xl shadow-lg"
                      >
                        {isLoading ? (
                          <>
                            <motion.span
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                              className="text-2xl mr-2"
                            >
                              ⏳
                            </motion.span>
                            Logging in...
                          </>
                        ) : (
                          <>
                            <span className="text-2xl mr-2">🚀</span>
                            Let's Go!
                          </>
                        )}
                      </Button>
                    </motion.div>
                  </form>
                </TabsContent>

                {/* Signup Tab */}
                <TabsContent value="signup">
                  <form onSubmit={handleSignup} className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="signup-name" className="text-purple-700 text-base flex items-center gap-2">
                        <span className="text-xl">👤</span>
                        Your Name
                      </Label>
                      <Input
                        id="signup-name"
                        type="text"
                        placeholder="What's your name?"
                        value={signupData.name}
                        onChange={(e) =>
                          setSignupData({ ...signupData, name: e.target.value })
                        }
                        required
                        className="border-2 border-purple-200 focus:border-purple-400 text-base py-6 rounded-xl"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signup-email" className="text-purple-700 text-base flex items-center gap-2">
                        <span className="text-xl">📧</span>
                        Email
                      </Label>
                      <Input
                        id="signup-email"
                        type="email"
                        placeholder="your.email@example.com"
                        value={signupData.email}
                        onChange={(e) =>
                          setSignupData({ ...signupData, email: e.target.value })
                        }
                        required
                        className="border-2 border-purple-200 focus:border-purple-400 text-base py-6 rounded-xl"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signup-password" className="text-purple-700 text-base flex items-center gap-2">
                        <span className="text-xl">🔒</span>
                        Password
                      </Label>
                      <Input
                        id="signup-password"
                        type="password"
                        placeholder="Create a password"
                        value={signupData.password}
                        onChange={(e) =>
                          setSignupData({ ...signupData, password: e.target.value })
                        }
                        required
                        className="border-2 border-purple-200 focus:border-purple-400 text-base py-6 rounded-xl"
                      />
                    </div>

                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-lg py-6 rounded-xl shadow-lg"
                      >
                        {isLoading ? (
                          <>
                            <motion.span
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                              className="text-2xl mr-2"
                            >
                              ⏳
                            </motion.span>
                            Creating account...
                          </>
                        ) : (
                          <>
                            <span className="text-2xl mr-2">🎉</span>
                            Join the Fun!
                          </>
                        )}
                      </Button>
                    </motion.div>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </motion.div>

        {/* Fun Facts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-6"
        >
          <Card className="border-3 border-yellow-200 bg-gradient-to-r from-yellow-50 to-orange-50 shadow-lg">
            <CardContent className="pt-5 pb-5">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl">💡</span>
                <h3 className="text-orange-700">Did You Know?</h3>
              </div>
              <p className="text-orange-800 text-sm">
                Sign language is used by millions of people around the world! Learning it helps you make new friends! 🌍✨
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
