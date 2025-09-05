import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Phone, Users } from 'lucide-react';
import { cn } from '../utils/cn';
import { ComponentVariant } from '../types';
import { useAppStore } from '../stores/appStore';
import { recordingService } from '../services/recordingService';

interface SOSButtonProps extends ComponentVariant {
  onAlert?: () => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function SOSButton({ 
  variant = 'default', 
  onAlert, 
  className,
  size = 'lg'
}: SOSButtonProps) {
  const { trustedContacts, preferredLanguage } = useAppStore();
  const [isPressed, setIsPressed] = React.useState(false);
  const [countdown, setCountdown] = React.useState(0);
  const [alertSent, setAlertSent] = React.useState(false);
  const countdownRef = React.useRef<NodeJS.Timeout>();

  const isPulsing = variant === 'pulsing';

  const sizeClasses = {
    sm: 'w-12 h-12 text-sm',
    md: 'w-16 h-16 text-base',
    lg: 'w-20 h-20 text-lg',
  };

  const handlePress = () => {
    if (alertSent) return;

    setIsPressed(true);
    setCountdown(3);

    // Start countdown
    countdownRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          sendAlert();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleRelease = () => {
    if (countdownRef.current) {
      clearInterval(countdownRef.current);
    }
    setIsPressed(false);
    setCountdown(0);
  };

  const sendAlert = async () => {
    if (countdownRef.current) {
      clearInterval(countdownRef.current);
    }

    setAlertSent(true);
    onAlert?.();

    try {
      // Get current location
      const locationResult = await recordingService.getCurrentLocation();
      const location = locationResult.success ? locationResult.data : undefined;

      // Send emergency alert to trusted contacts
      const alertResult = await recordingService.sendEmergencyAlert(
        'current-user', // In real app, get from user context
        trustedContacts.map(contact => ({
          name: contact.name,
          phoneNumber: contact.phoneNumber,
        })),
        location
      );

      if (alertResult.success) {
        console.log(`Emergency alert sent to ${alertResult.data?.alertsSent} contacts`);
      }
    } catch (error) {
      console.error('Failed to send emergency alert:', error);
    }

    // Reset after 5 seconds
    setTimeout(() => {
      setAlertSent(false);
    }, 5000);
  };

  const getButtonText = () => {
    if (alertSent) {
      return preferredLanguage === 'es' ? 'Alerta Enviada' : 'Alert Sent';
    }
    if (countdown > 0) {
      return countdown.toString();
    }
    return preferredLanguage === 'es' ? 'SOS' : 'SOS';
  };

  const getButtonSubtext = () => {
    if (alertSent) {
      return preferredLanguage === 'es' 
        ? `Enviado a ${trustedContacts.length} contactos`
        : `Sent to ${trustedContacts.length} contacts`;
    }
    if (isPressed && countdown > 0) {
      return preferredLanguage === 'es' ? 'Suelta para cancelar' : 'Release to cancel';
    }
    return preferredLanguage === 'es' ? 'Mantén presionado' : 'Hold to activate';
  };

  return (
    <div className={cn('flex flex-col items-center space-y-2', className)}>
      <motion.button
        onMouseDown={handlePress}
        onMouseUp={handleRelease}
        onMouseLeave={handleRelease}
        onTouchStart={handlePress}
        onTouchEnd={handleRelease}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          scale: isPulsing ? [1, 1.1, 1] : 1,
          boxShadow: isPulsing 
            ? [
                '0 0 0 0 rgba(239, 68, 68, 0.7)',
                '0 0 0 10px rgba(239, 68, 68, 0)',
                '0 0 0 0 rgba(239, 68, 68, 0)'
              ]
            : '0 0 0 0 rgba(239, 68, 68, 0)',
        }}
        transition={{
          duration: isPulsing ? 2 : 0.25,
          repeat: isPulsing ? Infinity : 0,
          ease: 'easeInOut',
        }}
        className={cn(
          'rounded-full font-bold text-white shadow-lg transition-all duration-200 flex flex-col items-center justify-center relative overflow-hidden',
          sizeClasses[size],
          alertSent 
            ? 'bg-green-600 hover:bg-green-700' 
            : isPressed
            ? 'bg-red-700'
            : 'bg-danger hover:bg-red-600',
          'active:scale-95'
        )}
        disabled={alertSent}
      >
        {/* Background pulse effect */}
        {isPressed && countdown > 0 && (
          <motion.div
            initial={{ scale: 0, opacity: 0.8 }}
            animate={{ scale: 2, opacity: 0 }}
            transition={{ duration: 1, repeat: Infinity }}
            className="absolute inset-0 bg-white rounded-full"
          />
        )}

        {/* Icon and text */}
        <div className="relative z-10 flex flex-col items-center">
          {alertSent ? (
            <Phone size={size === 'sm' ? 16 : size === 'md' ? 20 : 24} />
          ) : (
            <AlertTriangle size={size === 'sm' ? 16 : size === 'md' ? 20 : 24} />
          )}
          <span className={cn(
            'font-bold',
            size === 'sm' ? 'text-xs' : size === 'md' ? 'text-sm' : 'text-base'
          )}>
            {getButtonText()}
          </span>
        </div>
      </motion.button>

      {/* Subtext */}
      <div className="text-center">
        <p className={cn(
          'text-textSecondary font-medium',
          size === 'sm' ? 'text-xs' : 'text-sm'
        )}>
          {getButtonSubtext()}
        </p>
        
        {trustedContacts.length === 0 && !alertSent && (
          <p className="text-xs text-danger mt-1">
            {preferredLanguage === 'es' 
              ? 'Agrega contactos de confianza en tu perfil'
              : 'Add trusted contacts in your profile'
            }
          </p>
        )}

        {trustedContacts.length > 0 && !alertSent && (
          <div className="flex items-center justify-center space-x-1 mt-1 text-xs text-textSecondary">
            <Users size={12} />
            <span>
              {trustedContacts.length} {preferredLanguage === 'es' ? 'contactos' : 'contacts'}
            </span>
          </div>
        )}
      </div>

      {/* Progress indicator during countdown */}
      {isPressed && countdown > 0 && (
        <motion.div
          initial={{ width: '100%' }}
          animate={{ width: '0%' }}
          transition={{ duration: 3, ease: 'linear' }}
          className="h-1 bg-danger rounded-full"
          style={{ width: `${(countdown / 3) * 100}%` }}
        />
      )}
    </div>
  );
}
