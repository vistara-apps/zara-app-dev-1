import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, Star } from 'lucide-react';
import { useAppStore } from '../stores/appStore';

const educationalContent = [
  {
    id: 1,
    titleEn: 'Understanding Your Constitutional Rights',
    titleEs: 'Entendiendo Tus Derechos Constitucionales',
    contentEn: 'Learn about the Fourth and Fifth Amendments and how they protect you during police encounters.',
    contentEs: 'Aprende sobre las Enmiendas Cuarta y Quinta y cómo te protegen durante encuentros policiales.',
    readTime: 5,
    difficulty: 'beginner' as const,
    category: 'rights' as const,
  },
  {
    id: 2,
    titleEn: 'Traffic Stop Best Practices',
    titleEs: 'Mejores Prácticas en Paradas de Tráfico',
    contentEn: 'Step-by-step guide on how to handle traffic stops safely and know your rights.',
    contentEs: 'Guía paso a paso sobre cómo manejar paradas de tráfico de manera segura y conocer tus derechos.',
    readTime: 7,
    difficulty: 'intermediate' as const,
    category: 'scenarios' as const,
  },
  {
    id: 3,
    titleEn: 'Recording Police Interactions',
    titleEs: 'Grabando Interacciones Policiales',
    contentEn: 'Legal guidelines and best practices for recording police interactions in public spaces.',
    contentEs: 'Pautas legales y mejores prácticas para grabar interacciones policiales en espacios públicos.',
    readTime: 6,
    difficulty: 'intermediate' as const,
    category: 'best_practices' as const,
  },
  {
    id: 4,
    titleEn: 'Know Your State Laws',
    titleEs: 'Conoce las Leyes de Tu Estado',
    contentEn: 'Understanding how laws vary by state and what specific protections you have.',
    contentEs: 'Entendiendo cómo varían las leyes por estado y qué protecciones específicas tienes.',
    readTime: 8,
    difficulty: 'advanced' as const,
    category: 'laws' as const,
  },
];

export function EducationPage() {
  const { preferredLanguage } = useAppStore();

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'text-green-400 bg-green-400/20';
      case 'intermediate': return 'text-yellow-400 bg-yellow-400/20';
      case 'advanced': return 'text-red-400 bg-red-400/20';
      default: return 'text-gray-400 bg-gray-400/20';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    const labels = {
      en: { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' },
      es: { beginner: 'Principiante', intermediate: 'Intermedio', advanced: 'Avanzado' },
    };
    return labels[preferredLanguage][difficulty as keyof typeof labels.en] || difficulty;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-2"
      >
        <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
          <BookOpen size={24} className="text-bg" />
        </div>
        <h1 className="text-2xl font-bold text-textPrimary">
          {preferredLanguage === 'es' ? 'Contenido Educativo' : 'Educational Content'}
        </h1>
        <p className="text-textSecondary">
          {preferredLanguage === 'es' 
            ? 'Aprende sobre tus derechos y mejores prácticas'
            : 'Learn about your rights and best practices'
          }
        </p>
      </motion.div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {educationalContent.map((content, index) => (
          <motion.div
            key={content.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -2 }}
            className="bg-surface rounded-lg border border-primary/20 shadow-card p-6 cursor-pointer hover:border-accent/30 transition-colors"
          >
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-start justify-between">
                <h3 className="text-lg font-semibold text-textPrimary">
                  {preferredLanguage === 'es' ? content.titleEs : content.titleEn}
                </h3>
                <div className="flex items-center space-x-1">
                  <Star size={14} className="text-accent" />
                  <span className="text-xs text-textSecondary">4.8</span>
                </div>
              </div>

              {/* Content */}
              <p className="text-textSecondary text-sm">
                {preferredLanguage === 'es' ? content.contentEs : content.contentEn}
              </p>

              {/* Meta */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Clock size={14} className="text-textSecondary" />
                  <span className="text-xs text-textSecondary">
                    {content.readTime} {preferredLanguage === 'es' ? 'min' : 'min'}
                  </span>
                </div>
                <span className={`px-2 py-1 rounded-md text-xs font-medium ${getDifficultyColor(content.difficulty)}`}>
                  {getDifficultyLabel(content.difficulty)}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Coming Soon */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-accent/10 border border-accent/20 rounded-lg p-6 text-center"
      >
        <h3 className="text-lg font-semibold text-textPrimary mb-2">
          {preferredLanguage === 'es' ? 'Próximamente' : 'Coming Soon'}
        </h3>
        <p className="text-textSecondary">
          {preferredLanguage === 'es' 
            ? 'Más contenido educativo, videos interactivos y escenarios de práctica estarán disponibles pronto.'
            : 'More educational content, interactive videos, and practice scenarios will be available soon.'
          }
        </p>
      </motion.div>
    </div>
  );
}
