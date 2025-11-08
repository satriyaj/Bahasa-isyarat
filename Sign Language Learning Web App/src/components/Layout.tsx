import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { BookOpen, ClipboardList, TrendingUp, MessageSquare, HandMetal, Sparkles, LogOut } from 'lucide-react';
import { useAuth } from './AuthContext';
import { Button } from './ui/button';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const { user, logout } = useAuth();
  
  const navItems = [
    { path: '/learn', label: 'Learn', icon: BookOpen, emoji: '📚', color: 'from-blue-400 to-blue-500' },
    { path: '/quiz', label: 'Quiz', icon: ClipboardList, emoji: '🎯', color: 'from-purple-400 to-purple-500' },
    { path: '/progress', label: 'Stars', icon: TrendingUp, emoji: '⭐', color: 'from-yellow-400 to-orange-400' },
    { path: '/feedback', label: 'Share', icon: MessageSquare, emoji: '💌', color: 'from-pink-400 to-rose-400' },
  ];

  const isActive = (path: string) => {
    return location.pathname === path || (path === '/learn' && location.pathname === '/');
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-blue-100">
      {/* Floating decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-20 left-10 text-4xl"
        >
          ⭐
        </motion.div>
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute top-40 right-20 text-3xl"
        >
          🌈
        </motion.div>
        <motion.div
          animate={{
            y: [0, -15, 0],
            rotate: [0, 10, 0],
          }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute bottom-20 left-1/4 text-4xl"
        >
          ✨
        </motion.div>
      </div>

      <nav className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 shadow-lg sticky top-0 z-50" role="navigation" aria-label="Main navigation">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group" aria-label="SignLearn Home">
              <motion.div
                whileHover={{ rotate: 15, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-white rounded-full p-2 shadow-md"
              >
                <HandMetal className="w-8 h-8 text-pink-500" aria-hidden="true" />
              </motion.div>
              <div>
                <span className="text-white text-xl flex items-center gap-2">
                  SignLearn
                  <Sparkles className="w-5 h-5" />
                </span>
                <span className="text-pink-100 text-xs">Learn & Have Fun!</span>
              </div>
            </Link>

            {/* Navigation Links */}
            <div className="flex items-center gap-2" role="menubar">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                
                return (
                  <motion.div
                    key={item.path}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link
                      to={item.path}
                      className={`relative px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 ${
                        active
                          ? 'bg-white text-purple-600 shadow-lg'
                          : 'bg-white/20 text-white hover:bg-white/30'
                      }`}
                      role="menuitem"
                      aria-current={active ? 'page' : undefined}
                    >
                      <span className="text-xl" aria-hidden="true">{item.emoji}</span>
                      <span className="hidden sm:inline">{item.label}</span>
                      {active && (
                        <motion.div
                          layoutId="activeIndicator"
                          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-yellow-300 rounded-full"
                        />
                      )}
                    </Link>
                  </motion.div>
                );
              })}
              
              {/* User Info and Logout */}
              <div className="hidden md:flex items-center gap-3 ml-2 pl-3 border-l-2 border-white/30">
                <div className="text-white text-sm">
                  <div className="flex items-center gap-1">
                    <span>👋</span>
                    <span>{user?.name}</span>
                  </div>
                </div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    onClick={handleLogout}
                    variant="ghost"
                    size="sm"
                    className="bg-white/20 text-white hover:bg-white/30 rounded-xl"
                  >
                    <LogOut className="w-4 h-4 mr-1" />
                    <span className="hidden lg:inline">Logout</span>
                  </Button>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10" role="main">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {children}
        </motion.div>
      </main>

      <footer className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 mt-16 relative z-10" role="contentinfo">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-white">
          <p className="flex items-center justify-center gap-2">
            <span>Made with</span>
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              ❤️
            </motion.span>
            <span>for awesome kids!</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
