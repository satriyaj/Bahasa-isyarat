import { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { toast } from 'sonner@2.0.3';
import { Send, CheckCircle2, MessageSquare } from 'lucide-react';

export default function FeedbackPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    type: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleTypeChange = (value: string) => {
    setFormData((prev) => ({ ...prev, type: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validate form
    if (!formData.name || !formData.email || !formData.type || !formData.message) {
      toast.error('Please fill in all fields');
      setIsSubmitting(false);
      return;
    }

    // Simulate API call to mock endpoint
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      // Mock successful response
      const mockResponse = {
        success: true,
        message: 'Feedback submitted successfully',
        data: {
          id: Math.random().toString(36).substr(2, 9),
          ...formData,
          timestamp: new Date().toISOString(),
        },
      };

      console.log('Feedback submitted to /api/suggestions:', mockResponse);
      
      toast.success('Thank you for your feedback!', {
        description: 'We appreciate your input and will review it soon.',
      });
      
      setSubmitted(true);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({ name: '', email: '', type: '', message: '' });
        setSubmitted(false);
      }, 3000);
    } catch (error) {
      console.error('Error submitting feedback:', error);
      toast.error('Failed to submit feedback', {
        description: 'Please try again later.',
      });
    } finally {
      setIsSubmitting(false);
    }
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
          animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="inline-block text-6xl mb-4"
        >
          💌
        </motion.div>
        <h1 className="bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 bg-clip-text text-transparent mb-2">
          Share Your Thoughts!
        </h1>
        <p className="text-purple-600 text-lg">
          Tell us what you think! We love to hear from you! 🌟
        </p>
      </motion.div>

      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="border-4 border-pink-200 shadow-xl bg-gradient-to-br from-white to-pink-50">
            <CardHeader className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-t-lg">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-5xl">📝</span>
                <CardTitle className="text-purple-700 text-xl">Your Message</CardTitle>
              </div>
              <CardDescription className="text-base text-gray-700">
                We want to make SignLearn even better for you!
              </CardDescription>
            </CardHeader>
            <CardContent>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1], rotate: [0, 360] }}
                    transition={{ duration: 1 }}
                    className="text-8xl mb-6"
                  >
                    ✅
                  </motion.div>
                  <h3 className="bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent text-2xl mb-3">
                    Thank You So Much!
                  </h3>
                  <p className="text-purple-600 text-lg">You're awesome for sharing! 🌟</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-purple-700 text-base">
                      <span className="text-xl mr-2">👤</span>
                      Your Name <span className="text-pink-500">*</span>
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="What's your name?"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      aria-required="true"
                      className="border-2 border-purple-200 focus:border-purple-400 text-base py-6 rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-purple-700 text-base">
                      <span className="text-xl mr-2">📧</span>
                      Email Address <span className="text-pink-500">*</span>
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      aria-required="true"
                      className="border-2 border-purple-200 focus:border-purple-400 text-base py-6 rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="type" className="text-purple-700 text-base">
                      <span className="text-xl mr-2">🏷️</span>
                      What's this about? <span className="text-pink-500">*</span>
                    </Label>
                    <Select
                      value={formData.type}
                      onValueChange={handleTypeChange}
                      required
                    >
                      <SelectTrigger id="type" aria-label="Select feedback type" className="border-2 border-purple-200 focus:border-purple-400 text-base py-6 rounded-xl">
                        <SelectValue placeholder="Pick one!" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bug" className="text-base">🐛 Something's not working</SelectItem>
                        <SelectItem value="feature" className="text-base">💡 Cool idea!</SelectItem>
                        <SelectItem value="improvement" className="text-base">✨ How to make it better</SelectItem>
                        <SelectItem value="content" className="text-base">📚 About the lessons</SelectItem>
                        <SelectItem value="other" className="text-base">💬 Something else</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-purple-700 text-base">
                      <span className="text-xl mr-2">✍️</span>
                      Your Message <span className="text-pink-500">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell us what you're thinking! We love to hear from you! 😊"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={6}
                      required
                      aria-required="true"
                      className="border-2 border-purple-200 focus:border-purple-400 text-base rounded-xl"
                    />
                  </div>

                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-lg py-6"
                      size="lg"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <motion.span
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="text-2xl mr-2"
                          >
                            ⏳
                          </motion.span>
                          Sending...
                        </>
                      ) : (
                        <>
                          <span className="text-2xl mr-2">📨</span>
                          Send My Message!
                        </>
                      )}
                    </Button>
                  </motion.div>
                </form>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Additional Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6"
        >
          <Card className="border-3 border-yellow-200 bg-gradient-to-r from-yellow-50 to-orange-50 shadow-lg">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-4xl">💡</span>
                <h3 className="text-orange-700 text-lg">Did You Know?</h3>
              </div>
              <ul className="space-y-3 text-base text-orange-800">
                <li className="flex items-start gap-2">
                  <span>🌟</span>
                  <span>Your ideas help make SignLearn better!</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>💌</span>
                  <span>We read every message you send us!</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>🎨</span>
                  <span>Many cool features came from kids like you!</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>🔒</span>
                  <span>Your information is always safe with us!</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
