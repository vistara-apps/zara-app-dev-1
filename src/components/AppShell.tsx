import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Home, 
  Shield, 
  Video, 
  BookOpen, 
  User, 
  Menu,
  X
} from 'lucide-react';
import { cn } from '../utils/cn';
import { useAppStore } from '../stores/appStore';
import { ComponentVariant } from '../types';

interface AppShellProps extends ComponentVariant {
  children: React.ReactNode;
}

const navigationItems = [
  { path: '/', icon: Home, label: 'Home', labelEs: 'Inicio' },
  { path: '/rights', icon: Shield, label: 'Rights', labelEs: 'Derechos' },
  { path: '/recording', icon: Video, label: 'Record', labelEs: 'Grabar' },
  { path: '/education', icon: BookOpen, label: 'Learn', labelEs: 'Aprender' },
  { path: '/profile', icon: User, label: 'Profile', labelEs: 'Perfil' },
];

export function AppShell({ children, variant = 'default' }: AppShellProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { preferredLanguage, currentState } = useAppStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const isCompact = variant === 'compact';

  return (
    <div className="min-h-screen bg-bg text-textPrimary">
      {/* Header */}
      <header className="bg-surface border-b border-primary/20 sticky top-0 z-50">
        <div className="px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-3"
            >
              <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
                <span className="text-bg font-bold text-sm">⚖️</span>
              </div>
              <div>
                <h1 className="text-lg font-semibold text-textPrimary">
                  KnowYourRights
                </h1>
                {currentState && (
                  <p className="text-xs text-textSecondary">
                    {currentState}
                  </p>
                )}
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              {navigationItems.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                const label = preferredLanguage === 'es' ? item.labelEs : item.label;

                return (
                  <motion.button
                    key={item.path}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate(item.path)}
                    className={cn(
                      'flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-accent text-bg'
                        : 'text-textSecondary hover:text-textPrimary hover:bg-primary/50'
                    )}
                  >
                    <Icon size={16} />
                    {!isCompact && <span>{label}</span>}
                  </motion.button>
                );
              })}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-md text-textSecondary hover:text-textPrimary hover:bg-primary/50"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-primary/20 bg-surface"
          >
            <nav className="px-4 py-2 space-y-1">
              {navigationItems.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                const label = preferredLanguage === 'es' ? item.labelEs : item.label;

                return (
                  <button
                    key={item.path}
                    onClick={() => {
                      navigate(item.path);
                      setIsMobileMenuOpen(false);
                    }}
                    className={cn(
                      'flex items-center space-x-3 w-full px-3 py-2 rounded-md text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-accent text-bg'
                        : 'text-textSecondary hover:text-textPrimary hover:bg-primary/50'
                    )}
                  >
                    <Icon size={18} />
                    <span>{label}</span>
                  </button>
                );
              })}
            </nav>
          </motion.div>
        )}
      </header>

      {/* Main Content */}
      <main className={cn(
        'flex-1',
        isCompact ? 'p-2' : 'px-4 py-6 sm:px-6 lg:px-8'
      )}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="max-w-7xl mx-auto"
        >
          {children}
        </motion.div>
      </main>

      {/* Emergency Quick Access (Floating Action Button) */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => navigate('/recording')}
        className="fixed bottom-6 right-6 w-14 h-14 bg-danger text-white rounded-full shadow-card flex items-center justify-center z-40"
        aria-label={preferredLanguage === 'es' ? 'Grabación de emergencia' : 'Emergency Recording'}
      >
        <Video size={24} />
      </motion.button>

      {/* Status Bar (if recording) */}
      <RecordingStatusBar />
    </div>
  );
}

function RecordingStatusBar() {
  const { isRecording, currentRecording } = useAppStore();
  const { preferredLanguage } = useAppStore();

  if (!isRecording || !currentRecording) return null;

  const duration = Math.floor((Date.now() - currentRecording.startTime.getTime()) / 1000);
  const minutes = Math.floor(duration / 60);
  const seconds = duration % 60;

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 bg-danger text-white p-4 z-50"
    >
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
          <span className="font-medium">
            {preferredLanguage === 'es' ? 'Grabando' : 'Recording'}
          </span>
          <span className="font-mono">
            {minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}
          </span>
        </div>
        <div className="text-sm opacity-90">
          {preferredLanguage === 'es' 
            ? 'Toca el botón rojo para detener' 
            : 'Tap red button to stop'
          }
        </div>
      </div>
    </motion.div>
  );
}
