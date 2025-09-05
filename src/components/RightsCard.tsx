import React from 'react';
import { motion } from 'framer-motion';
import { 
  Share2, 
  Bookmark, 
  BookmarkCheck, 
  Copy, 
  ExternalLink,
  Volume2
} from 'lucide-react';
import { RightsCard as RightsCardType, ComponentVariant } from '../types';
import { cn } from '../utils/cn';
import { useAppStore } from '../stores/appStore';

interface RightsCardProps extends ComponentVariant {
  card: RightsCardType;
  onSave?: (card: RightsCardType) => void;
  onShare?: (card: RightsCardType) => void;
  className?: string;
}

export function RightsCard({ 
  card, 
  onSave, 
  onShare, 
  variant = 'default',
  className 
}: RightsCardProps) {
  const { savedRightsCards, saveRightsCard, removeSavedRightsCard, preferredLanguage } = useAppStore();
  const [isReading, setIsReading] = React.useState(false);
  const [copiedScript, setCopiedScript] = React.useState(false);

  const isSaved = savedRightsCards.some(c => c.cardId === card.cardId);
  const isShareable = variant === 'shareable';

  const handleSave = () => {
    if (isSaved) {
      removeSavedRightsCard(card.cardId);
    } else {
      saveRightsCard(card);
      onSave?.(card);
    }
  };

  const handleShare = () => {
    onShare?.(card);
    
    // Copy sharing URL to clipboard
    if (card.sharingURL) {
      navigator.clipboard.writeText(card.sharingURL);
    }
  };

  const handleCopyScript = async () => {
    await navigator.clipboard.writeText(card.script);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2000);
  };

  const handleReadAloud = () => {
    if (isReading) {
      speechSynthesis.cancel();
      setIsReading(false);
      return;
    }

    const text = `${card.title}. ${card.content}. Script: ${card.script}`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = preferredLanguage === 'es' ? 'es-ES' : 'en-US';
    utterance.rate = 0.9;
    
    utterance.onstart = () => setIsReading(true);
    utterance.onend = () => setIsReading(false);
    utterance.onerror = () => setIsReading(false);

    speechSynthesis.speak(utterance);
  };

  const getInteractionTypeColor = (type: string) => {
    const colors = {
      traffic_stop: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
      home_visit: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
      street_encounter: 'bg-green-500/20 text-green-300 border-green-500/30',
      arrest: 'bg-red-500/20 text-red-300 border-red-500/30',
      search: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
    };
    return colors[type as keyof typeof colors] || 'bg-gray-500/20 text-gray-300 border-gray-500/30';
  };

  const getInteractionTypeLabel = (type: string) => {
    const labels = {
      en: {
        traffic_stop: 'Traffic Stop',
        home_visit: 'Home Visit',
        street_encounter: 'Street Encounter',
        arrest: 'Arrest',
        search: 'Search',
      },
      es: {
        traffic_stop: 'Parada de Tráfico',
        home_visit: 'Visita Domiciliaria',
        street_encounter: 'Encuentro Callejero',
        arrest: 'Arresto',
        search: 'Registro',
      },
    };
    return labels[preferredLanguage][type as keyof typeof labels.en] || type;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className={cn(
        'bg-surface rounded-lg border border-primary/20 shadow-card overflow-hidden',
        isShareable && 'border-accent/50 shadow-lg',
        className
      )}
    >
      {/* Header */}
      <div className="p-4 border-b border-primary/20">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-textPrimary mb-2">
              {card.title}
            </h3>
            <div className="flex items-center space-x-2">
              <span className={cn(
                'px-2 py-1 rounded-md text-xs font-medium border',
                getInteractionTypeColor(card.interactionType)
              )}>
                {getInteractionTypeLabel(card.interactionType)}
              </span>
              <span className="text-xs text-textSecondary">
                {card.state}
              </span>
            </div>
          </div>
          
          <div className="flex items-center space-x-1 ml-4">
            {/* Read Aloud Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleReadAloud}
              className={cn(
                'p-2 rounded-md transition-colors',
                isReading 
                  ? 'bg-accent text-bg' 
                  : 'text-textSecondary hover:text-textPrimary hover:bg-primary/50'
              )}
              title={preferredLanguage === 'es' ? 'Leer en voz alta' : 'Read aloud'}
            >
              <Volume2 size={16} />
            </motion.button>

            {/* Save Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleSave}
              className={cn(
                'p-2 rounded-md transition-colors',
                isSaved 
                  ? 'text-accent' 
                  : 'text-textSecondary hover:text-textPrimary hover:bg-primary/50'
              )}
              title={preferredLanguage === 'es' ? 'Guardar tarjeta' : 'Save card'}
            >
              {isSaved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
            </motion.button>

            {/* Share Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleShare}
              className="p-2 rounded-md text-textSecondary hover:text-textPrimary hover:bg-primary/50 transition-colors"
              title={preferredLanguage === 'es' ? 'Compartir tarjeta' : 'Share card'}
            >
              <Share2 size={16} />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Rights Information */}
        <div className="mb-4">
          <h4 className="text-sm font-medium text-textPrimary mb-2">
            {preferredLanguage === 'es' ? 'Tus Derechos:' : 'Your Rights:'}
          </h4>
          <div className="text-sm text-textSecondary whitespace-pre-line leading-relaxed">
            {card.content}
          </div>
        </div>

        {/* Script Section */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm font-medium text-textPrimary">
              {preferredLanguage === 'es' ? 'Qué Decir:' : 'What to Say:'}
            </h4>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCopyScript}
              className={cn(
                'flex items-center space-x-1 px-2 py-1 rounded-md text-xs transition-colors',
                copiedScript
                  ? 'bg-accent text-bg'
                  : 'text-textSecondary hover:text-textPrimary hover:bg-primary/50'
              )}
            >
              <Copy size={12} />
              <span>
                {copiedScript 
                  ? (preferredLanguage === 'es' ? 'Copiado' : 'Copied')
                  : (preferredLanguage === 'es' ? 'Copiar' : 'Copy')
                }
              </span>
            </motion.button>
          </div>
          <div className="bg-primary/30 rounded-md p-3 border border-primary/40">
            <p className="text-sm text-textPrimary font-medium italic">
              "{card.script}"
            </p>
          </div>
        </div>

        {/* Full Law Link */}
        {card.linkToFullLaw && (
          <div className="pt-3 border-t border-primary/20">
            <a
              href={card.linkToFullLaw}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-sm text-accent hover:text-accent/80 transition-colors"
            >
              <ExternalLink size={14} />
              <span>
                {preferredLanguage === 'es' ? 'Ver ley completa' : 'View full law'}
              </span>
            </a>
          </div>
        )}
      </div>

      {/* Footer (for shareable variant) */}
      {isShareable && (
        <div className="px-4 py-3 bg-primary/20 border-t border-primary/20">
          <div className="flex items-center justify-between">
            <div className="text-xs text-textSecondary">
              KnowYourRights Cards
            </div>
            <div className="text-xs text-textSecondary">
              {new Date(card.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
