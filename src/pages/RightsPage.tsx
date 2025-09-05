import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Search, Filter } from 'lucide-react';
import { useAppStore } from '../stores/appStore';
import { RightsCard } from '../components/RightsCard';
import { rightsService } from '../services/rightsService';
import { RightsCard as RightsCardType } from '../types';

const interactionTypes = [
  { value: 'traffic_stop', labelEn: 'Traffic Stop', labelEs: 'Parada de Tráfico' },
  { value: 'home_visit', labelEn: 'Home Visit', labelEs: 'Visita Domiciliaria' },
  { value: 'street_encounter', labelEn: 'Street Encounter', labelEs: 'Encuentro Callejero' },
  { value: 'arrest', labelEn: 'Arrest', labelEs: 'Arresto' },
  { value: 'search', labelEn: 'Search', labelEs: 'Registro' },
];

export function RightsPage() {
  const { currentState, preferredLanguage } = useAppStore();
  const [cards, setCards] = React.useState<RightsCardType[]>([]);
  const [filteredCards, setFilteredCards] = React.useState<RightsCardType[]>([]);
  const [selectedType, setSelectedType] = React.useState<string>('');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(true);

  // Load rights cards
  React.useEffect(() => {
    const loadCards = async () => {
      if (!currentState) return;
      
      setIsLoading(true);
      try {
        const result = await rightsService.getRightsCards(currentState);
        if (result.success && result.data) {
          setCards(result.data);
          setFilteredCards(result.data);
        }
      } catch (error) {
        console.error('Failed to load rights cards:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadCards();
  }, [currentState]);

  // Filter cards
  React.useEffect(() => {
    let filtered = cards;

    if (selectedType) {
      filtered = filtered.filter(card => card.interactionType === selectedType);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(card =>
        card.title.toLowerCase().includes(query) ||
        card.content.toLowerCase().includes(query) ||
        card.script.toLowerCase().includes(query)
      );
    }

    setFilteredCards(filtered);
  }, [cards, selectedType, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-2"
      >
        <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
          <Shield size={24} className="text-bg" />
        </div>
        <h1 className="text-2xl font-bold text-textPrimary">
          {preferredLanguage === 'es' ? 'Tus Derechos' : 'Your Rights'}
        </h1>
        <p className="text-textSecondary">
          {preferredLanguage === 'es' 
            ? 'Información específica de derechos para tu estado'
            : 'State-specific rights information'
          }
        </p>
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-surface rounded-lg border border-primary/20 shadow-card p-4"
      >
        <div className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-textSecondary" />
            <input
              type="text"
              placeholder={preferredLanguage === 'es' ? 'Buscar derechos...' : 'Search rights...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-primary border border-primary/40 rounded-lg text-textPrimary placeholder-textSecondary focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>

          {/* Filter by Interaction Type */}
          <div className="flex items-center space-x-2">
            <Filter size={16} className="text-textSecondary" />
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="bg-primary border border-primary/40 rounded-lg px-3 py-2 text-textPrimary focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="">
                {preferredLanguage === 'es' ? 'Todos los tipos' : 'All types'}
              </option>
              {interactionTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {preferredLanguage === 'es' ? type.labelEs : type.labelEn}
                </option>
              ))}
            </select>
          </div>
        </div>
      </motion.div>

      {/* Results Count */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-sm text-textSecondary"
      >
        {preferredLanguage === 'es' 
          ? `${filteredCards.length} tarjeta${filteredCards.length !== 1 ? 's' : ''} encontrada${filteredCards.length !== 1 ? 's' : ''}`
          : `${filteredCards.length} card${filteredCards.length !== 1 ? 's' : ''} found`
        }
      </motion.div>

      {/* Cards Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(4)].map((_, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-surface rounded-lg border border-primary/20 shadow-card p-6"
            >
              <div className="animate-pulse space-y-4">
                <div className="h-4 bg-primary/30 rounded w-3/4"></div>
                <div className="space-y-2">
                  <div className="h-3 bg-primary/30 rounded"></div>
                  <div className="h-3 bg-primary/30 rounded w-5/6"></div>
                  <div className="h-3 bg-primary/30 rounded w-4/6"></div>
                </div>
                <div className="h-16 bg-primary/30 rounded"></div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : filteredCards.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCards.map((card, index) => (
            <motion.div
              key={card.cardId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <RightsCard card={card} />
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-12"
        >
          <div className="w-16 h-16 bg-primary/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search size={24} className="text-textSecondary" />
          </div>
          <h3 className="text-lg font-medium text-textPrimary mb-2">
            {preferredLanguage === 'es' ? 'No se encontraron resultados' : 'No results found'}
          </h3>
          <p className="text-textSecondary">
            {preferredLanguage === 'es' 
              ? 'Intenta ajustar tus filtros de búsqueda'
              : 'Try adjusting your search filters'
            }
          </p>
        </motion.div>
      )}
    </div>
  );
}
