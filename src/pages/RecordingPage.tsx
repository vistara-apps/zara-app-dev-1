import React from 'react';
import { motion } from 'framer-motion';
import { Video, AlertTriangle } from 'lucide-react';
import { useAppStore } from '../stores/appStore';
import { InteractionRecorder } from '../components/InteractionRecorder';
import { SOSButton } from '../components/SOSButton';

export function RecordingPage() {
  const { preferredLanguage, trustedContacts } = useAppStore();

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-2"
      >
        <div className="w-12 h-12 bg-danger rounded-full flex items-center justify-center mx-auto mb-4">
          <Video size={24} className="text-white" />
        </div>
        <h1 className="text-2xl font-bold text-textPrimary">
          {preferredLanguage === 'es' ? 'Grabación de Emergencia' : 'Emergency Recording'}
        </h1>
        <p className="text-textSecondary">
          {preferredLanguage === 'es' 
            ? 'Graba interacciones y alerta a contactos de confianza'
            : 'Record interactions and alert trusted contacts'
          }
        </p>
      </motion.div>

      {/* Warning Notice */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4"
      >
        <div className="flex items-start space-x-3">
          <AlertTriangle size={20} className="text-yellow-500 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-medium text-textPrimary mb-1">
              {preferredLanguage === 'es' ? 'Aviso Importante' : 'Important Notice'}
            </h3>
            <p className="text-sm text-textSecondary">
              {preferredLanguage === 'es' 
                ? 'Las leyes sobre grabación varían por estado. En algunos estados, es legal grabar interacciones policiales en espacios públicos. Siempre mantén la calma y sé respetuoso durante las interacciones.'
                : 'Recording laws vary by state. In most states, it is legal to record police interactions in public spaces. Always remain calm and respectful during interactions.'
              }
            </p>
          </div>
        </div>
      </motion.div>

      {/* SOS Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-surface rounded-lg border border-primary/20 shadow-card p-6"
      >
        <div className="text-center space-y-4">
          <h2 className="text-lg font-semibold text-textPrimary">
            {preferredLanguage === 'es' ? 'Alerta de Emergencia' : 'Emergency Alert'}
          </h2>
          <p className="text-textSecondary text-sm">
            {preferredLanguage === 'es' 
              ? 'Mantén presionado el botón SOS para alertar inmediatamente a tus contactos de confianza con tu ubicación.'
              : 'Hold the SOS button to immediately alert your trusted contacts with your location.'
            }
          </p>
          <SOSButton size="lg" />
          {trustedContacts.length === 0 && (
            <p className="text-danger text-sm">
              {preferredLanguage === 'es' 
                ? 'Agrega contactos de confianza en tu perfil para usar esta función.'
                : 'Add trusted contacts in your profile to use this feature.'
              }
            </p>
          )}
        </div>
      </motion.div>

      {/* Recording Interface */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <InteractionRecorder />
      </motion.div>

      {/* Tips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-accent/10 border border-accent/20 rounded-lg p-4"
      >
        <h3 className="font-medium text-textPrimary mb-3">
          {preferredLanguage === 'es' ? 'Consejos para Grabar' : 'Recording Tips'}
        </h3>
        <ul className="space-y-2 text-sm text-textSecondary">
          <li className="flex items-start space-x-2">
            <span className="text-accent">•</span>
            <span>
              {preferredLanguage === 'es' 
                ? 'Mantén tu teléfono visible y estable durante la grabación'
                : 'Keep your phone visible and steady during recording'
              }
            </span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="text-accent">•</span>
            <span>
              {preferredLanguage === 'es' 
                ? 'Anuncia claramente que estás grabando si es seguro hacerlo'
                : 'Clearly announce that you are recording if it\'s safe to do so'
              }
            </span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="text-accent">•</span>
            <span>
              {preferredLanguage === 'es' 
                ? 'No interfiera con las actividades policiales mientras grabas'
                : 'Do not interfere with police activities while recording'
              }
            </span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="text-accent">•</span>
            <span>
              {preferredLanguage === 'es' 
                ? 'La grabación se guarda automáticamente cuando se detiene'
                : 'Recording is automatically saved when stopped'
              }
            </span>
          </li>
        </ul>
      </motion.div>
    </div>
  );
}
