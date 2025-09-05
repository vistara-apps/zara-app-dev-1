import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Shield, 
  Video, 
  BookOpen, 
  Users, 
  MapPin,
  Clock,
  AlertTriangle,
  TrendingUp
} from 'lucide-react';
import { useAppStore } from '../stores/appStore';
import { SOSButton } from '../components/SOSButton';
import { RightsCard } from '../components/RightsCard';
import { rightsService } from '../services/rightsService';
import { RightsCard as RightsCardType } from '../types';
import { getStateByCode } from '../utils/states';

export function HomePage() {
  const navigate = useNavigate();
  const { 
    currentState, 
    preferredLanguage, 
    trustedContacts, 
    savedRightsCards,
    interactionLogs 
  } = useAppStore();

  const [featuredCard, setFeaturedCard] = React.useState<RightsCardType | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  const stateInfo = getStateByCode(currentState);

  // Load featured rights card
  React.useEffect(() => {
    const loadFeaturedCard = async () => {
      if (!currentState) return;
      
      setIsLoading(true);
      try {
        const result = await rightsService.generateRightsCard(
          currentState,
          'traffic_stop',
          preferredLanguage
        );
        
        if (result.success && result.data) {
          setFeaturedCard(result.data);
        }
      } catch (error) {
        console.error('Failed to load featured card:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadFeaturedCard();
  }, [currentState, preferredLanguage]);

  const quickActions = [
    {
      icon: Shield,
      title: preferredLanguage === 'es' ? 'Ver Derechos' : 'View Rights',
      description: preferredLanguage === 'es' 
        ? 'Accede a información específica de tu estado'
        : 'Access state-specific information',
      color: 'bg-blue-500',
      onClick: () => navigate('/rights'),
    },
    {
      icon: Video,
      title: preferredLanguage === 'es' ? 'Grabar Interacción' : 'Record Interaction',
      description: preferredLanguage === 'es' 
        ? 'Inicia grabación de emergencia'
        : 'Start emergency recording',
      color: 'bg-red-500',
      onClick: () => navigate('/recording'),
    },
    {
      icon: BookOpen,
      title: preferredLanguage === 'es' ? 'Aprender' : 'Learn',
      description: preferredLanguage === 'es' 
        ? 'Contenido educativo y mejores prácticas'
        : 'Educational content and best practices',
      color: 'bg-green-500',
      onClick: () => navigate('/education'),
    },
  ];

  const stats = [
    {
      icon: Shield,
      label: preferredLanguage === 'es' ? 'Tarjetas Guardadas' : 'Saved Cards',
      value: savedRightsCards.length,
      color: 'text-blue-400',
    },
    {
      icon: Users,
      label: preferredLanguage === 'es' ? 'Contactos de Confianza' : 'Trusted Contacts',
      value: trustedContacts.length,
      color: 'text-green-400',
    },
    {
      icon: Clock,
      label: preferredLanguage === 'es' ? 'Interacciones Registradas' : 'Logged Interactions',
      value: interactionLogs.length,
      color: 'text-purple-400',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-2"
      >
        <h1 className="text-2xl font-bold text-textPrimary">
          {preferredLanguage === 'es' ? '¡Bienvenido!' : 'Welcome!'}
        </h1>
        <div className="flex items-center justify-center space-x-2 text-textSecondary">
          <MapPin size={16} />
          <span>{stateInfo?.name || currentState}</span>
        </div>
      </motion.div>

      {/* Emergency SOS Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-surface rounded-lg border border-primary/20 shadow-card p-6"
      >
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-2 text-danger">
            <AlertTriangle size={20} />
            <h2 className="text-lg font-semibold">
              {preferredLanguage === 'es' ? 'Emergencia' : 'Emergency'}
            </h2>
          </div>
          <p className="text-textSecondary text-sm">
            {preferredLanguage === 'es' 
              ? 'En caso de una interacción policial, mantén presionado el botón SOS para alertar a tus contactos de confianza.'
              : 'In case of a police interaction, hold the SOS button to alert your trusted contacts.'
            }
          </p>
          <SOSButton size="lg" variant="pulsing" />
        </div>
      </motion.div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {quickActions.map((action, index) => (
          <motion.button
            key={action.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={action.onClick}
            className="bg-surface rounded-lg border border-primary/20 shadow-card p-4 text-left hover:border-accent/30 transition-colors"
          >
            <div className="flex items-start space-x-3">
              <div className={`w-10 h-10 ${action.color} rounded-lg flex items-center justify-center`}>
                <action.icon size={20} className="text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-textPrimary mb-1">
                  {action.title}
                </h3>
                <p className="text-sm text-textSecondary">
                  {action.description}
                </p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            className="bg-surface rounded-lg border border-primary/20 shadow-card p-4 text-center"
          >
            <div className={`inline-flex items-center justify-center w-8 h-8 rounded-lg mb-2 ${stat.color}`}>
              <stat.icon size={16} />
            </div>
            <div className="text-2xl font-bold text-textPrimary mb-1">
              {stat.value}
            </div>
            <div className="text-xs text-textSecondary">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Featured Rights Card */}
      {featuredCard && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-textPrimary">
              {preferredLanguage === 'es' ? 'Tarjeta Destacada' : 'Featured Card'}
            </h2>
            <button
              onClick={() => navigate('/rights')}
              className="text-accent hover:text-accent/80 text-sm font-medium transition-colors"
            >
              {preferredLanguage === 'es' ? 'Ver Todas' : 'View All'}
            </button>
          </div>
          <RightsCard card={featuredCard} />
        </motion.div>
      )}

      {/* Loading State */}
      {isLoading && !featuredCard && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-surface rounded-lg border border-primary/20 shadow-card p-6"
        >
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-primary/30 rounded w-1/4"></div>
            <div className="space-y-2">
              <div className="h-3 bg-primary/30 rounded"></div>
              <div className="h-3 bg-primary/30 rounded w-5/6"></div>
              <div className="h-3 bg-primary/30 rounded w-4/6"></div>
            </div>
            <div className="h-20 bg-primary/30 rounded"></div>
          </div>
        </motion.div>
      )}

      {/* Recent Activity */}
      {interactionLogs.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="space-y-4"
        >
          <h2 className="text-lg font-semibold text-textPrimary">
            {preferredLanguage === 'es' ? 'Actividad Reciente' : 'Recent Activity'}
          </h2>
          <div className="bg-surface rounded-lg border border-primary/20 shadow-card p-4">
            <div className="space-y-3">
              {interactionLogs.slice(0, 3).map((log) => (
                <div key={log.logId} className="flex items-center space-x-3 py-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <div className="flex-1">
                    <div className="text-sm text-textPrimary">
                      {preferredLanguage === 'es' ? 'Interacción registrada' : 'Interaction logged'}
                    </div>
                    <div className="text-xs text-textSecondary">
                      {new Date(log.timestamp).toLocaleDateString()} - {log.duration ? `${Math.floor(log.duration / 60)}:${(log.duration % 60).toString().padStart(2, '0')}` : 'N/A'}
                    </div>
                  </div>
                  <TrendingUp size={14} className="text-textSecondary" />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Tips Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0 }}
        className="bg-accent/10 border border-accent/20 rounded-lg p-4"
      >
        <div className="flex items-start space-x-3">
          <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-bg text-xs font-bold">💡</span>
          </div>
          <div>
            <h3 className="font-medium text-textPrimary mb-1">
              {preferredLanguage === 'es' ? 'Consejo del Día' : 'Tip of the Day'}
            </h3>
            <p className="text-sm text-textSecondary">
              {preferredLanguage === 'es' 
                ? 'Siempre mantén la calma durante las interacciones policiales. Usa frases claras como "Estoy ejerciendo mi derecho a permanecer en silencio" para comunicar tus derechos de manera respetuosa.'
                : 'Always remain calm during police interactions. Use clear phrases like "I am exercising my right to remain silent" to communicate your rights respectfully.'
              }
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
