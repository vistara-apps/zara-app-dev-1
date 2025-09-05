import React from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { 
  Shield, 
  MapPin, 
  Users, 
  Phone, 
  Plus, 
  Trash2,
  ChevronRight,
  Check,
  Globe
} from 'lucide-react';
import { cn } from '../utils/cn';
import { useAppStore } from '../stores/appStore';
import { US_STATES } from '../utils/states';
import { OnboardingData, TrustedContact } from '../types';

interface OnboardingFormData {
  currentState: string;
  preferredLanguage: 'en' | 'es';
  acceptedTerms: boolean;
}

export function OnboardingPage() {
  const { completeOnboarding, addTrustedContact } = useAppStore();
  const [step, setStep] = React.useState(1);
  const [trustedContacts, setTrustedContacts] = React.useState<Omit<TrustedContact, 'contactId' | 'userId' | 'createdAt'>[]>([]);
  const [language, setLanguage] = React.useState<'en' | 'es'>('en');

  const { register, handleSubmit, formState: { errors }, watch } = useForm<OnboardingFormData>({
    defaultValues: {
      preferredLanguage: 'en',
      acceptedTerms: false,
    },
  });

  const watchedState = watch('currentState');
  const watchedLanguage = watch('preferredLanguage');

  React.useEffect(() => {
    setLanguage(watchedLanguage);
  }, [watchedLanguage]);

  const addContact = () => {
    setTrustedContacts([
      ...trustedContacts,
      {
        name: '',
        phoneNumber: '',
        notificationPreference: 'both',
        isEmergencyContact: true,
      },
    ]);
  };

  const removeContact = (index: number) => {
    setTrustedContacts(trustedContacts.filter((_, i) => i !== index));
  };

  const updateContact = (index: number, field: keyof typeof trustedContacts[0], value: any) => {
    const updated = [...trustedContacts];
    updated[index] = { ...updated[index], [field]: value };
    setTrustedContacts(updated);
  };

  const onSubmit = (data: OnboardingFormData) => {
    // Add trusted contacts to store
    trustedContacts.forEach(contact => {
      if (contact.name && contact.phoneNumber) {
        addTrustedContact(contact);
      }
    });

    // Complete onboarding
    completeOnboarding({
      currentState: data.currentState,
      preferredLanguage: data.preferredLanguage,
    });
  };

  const getStepTitle = (stepNumber: number) => {
    const titles = {
      en: {
        1: 'Welcome to KnowYourRights',
        2: 'Select Your State',
        3: 'Add Trusted Contacts',
        4: 'Review & Complete',
      },
      es: {
        1: 'Bienvenido a KnowYourRights',
        2: 'Selecciona Tu Estado',
        3: 'Agregar Contactos de Confianza',
        4: 'Revisar y Completar',
      },
    };
    return titles[language][stepNumber as keyof typeof titles.en];
  };

  const getStepDescription = (stepNumber: number) => {
    const descriptions = {
      en: {
        1: 'Your pocket guide to police encounters with state-specific rights and safety features.',
        2: 'We\'ll provide you with rights information specific to your state\'s laws.',
        3: 'These contacts will be notified if you activate the emergency SOS feature.',
        4: 'Review your settings and start using the app.',
      },
      es: {
        1: 'Tu guía de bolsillo para encuentros policiales con derechos específicos del estado y características de seguridad.',
        2: 'Te proporcionaremos información de derechos específica a las leyes de tu estado.',
        3: 'Estos contactos serán notificados si activas la función SOS de emergencia.',
        4: 'Revisa tu configuración y comienza a usar la aplicación.',
      },
    };
    return descriptions[language][stepNumber as keyof typeof descriptions.en];
  };

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            {[1, 2, 3, 4].map((stepNumber) => (
              <div
                key={stepNumber}
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors',
                  step >= stepNumber
                    ? 'bg-accent text-bg'
                    : 'bg-primary text-textSecondary'
                )}
              >
                {step > stepNumber ? <Check size={16} /> : stepNumber}
              </div>
            ))}
          </div>
          <div className="w-full bg-primary rounded-full h-2">
            <motion.div
              initial={{ width: '25%' }}
              animate={{ width: `${(step / 4) * 100}%` }}
              className="bg-accent h-2 rounded-full transition-all duration-300"
            />
          </div>
        </div>

        {/* Content Card */}
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-surface rounded-lg border border-primary/20 shadow-card p-6"
        >
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Step 1: Welcome & Language */}
            {step === 1 && (
              <div className="text-center space-y-6">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto">
                  <Shield size={32} className="text-bg" />
                </div>
                
                <div>
                  <h1 className="text-2xl font-bold text-textPrimary mb-2">
                    {getStepTitle(1)}
                  </h1>
                  <p className="text-textSecondary">
                    {getStepDescription(1)}
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-textPrimary mb-2">
                      <Globe size={16} className="inline mr-2" />
                      {language === 'es' ? 'Idioma Preferido' : 'Preferred Language'}
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <label className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="radio"
                          value="en"
                          {...register('preferredLanguage')}
                          className="text-accent focus:ring-accent"
                        />
                        <span className="text-textPrimary">English</span>
                      </label>
                      <label className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="radio"
                          value="es"
                          {...register('preferredLanguage')}
                          className="text-accent focus:ring-accent"
                        />
                        <span className="text-textPrimary">Español</span>
                      </label>
                    </div>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-full bg-accent hover:bg-accent/90 text-bg font-medium py-3 px-4 rounded-lg flex items-center justify-center space-x-2 transition-colors"
                >
                  <span>{language === 'es' ? 'Continuar' : 'Continue'}</span>
                  <ChevronRight size={16} />
                </motion.button>
              </div>
            )}

            {/* Step 2: State Selection */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPin size={24} className="text-bg" />
                  </div>
                  <h2 className="text-xl font-bold text-textPrimary mb-2">
                    {getStepTitle(2)}
                  </h2>
                  <p className="text-textSecondary">
                    {getStepDescription(2)}
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-2">
                    {language === 'es' ? 'Tu Estado' : 'Your State'}
                  </label>
                  <select
                    {...register('currentState', { required: true })}
                    className="w-full bg-primary border border-primary/40 rounded-lg px-3 py-2 text-textPrimary focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="">
                      {language === 'es' ? 'Selecciona un estado...' : 'Select a state...'}
                    </option>
                    {US_STATES.map((state) => (
                      <option key={state.code} value={state.code}>
                        {state.name}
                      </option>
                    ))}
                  </select>
                  {errors.currentState && (
                    <p className="text-danger text-sm mt-1">
                      {language === 'es' ? 'Por favor selecciona un estado' : 'Please select a state'}
                    </p>
                  )}
                </div>

                <div className="flex space-x-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 bg-primary hover:bg-primary/80 text-textPrimary font-medium py-3 px-4 rounded-lg transition-colors"
                  >
                    {language === 'es' ? 'Atrás' : 'Back'}
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => setStep(3)}
                    disabled={!watchedState}
                    className="flex-1 bg-accent hover:bg-accent/90 disabled:bg-gray-600 disabled:cursor-not-allowed text-bg font-medium py-3 px-4 rounded-lg flex items-center justify-center space-x-2 transition-colors"
                  >
                    <span>{language === 'es' ? 'Continuar' : 'Continue'}</span>
                    <ChevronRight size={16} />
                  </motion.button>
                </div>
              </div>
            )}

            {/* Step 3: Trusted Contacts */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users size={24} className="text-bg" />
                  </div>
                  <h2 className="text-xl font-bold text-textPrimary mb-2">
                    {getStepTitle(3)}
                  </h2>
                  <p className="text-textSecondary">
                    {getStepDescription(3)}
                  </p>
                </div>

                <div className="space-y-4">
                  {trustedContacts.map((contact, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-primary/30 rounded-lg p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-medium text-textPrimary">
                          {language === 'es' ? 'Contacto' : 'Contact'} {index + 1}
                        </h4>
                        <button
                          type="button"
                          onClick={() => removeContact(index)}
                          className="text-danger hover:text-red-400 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder={language === 'es' ? 'Nombre' : 'Name'}
                          value={contact.name}
                          onChange={(e) => updateContact(index, 'name', e.target.value)}
                          className="bg-primary border border-primary/40 rounded-lg px-3 py-2 text-textPrimary placeholder-textSecondary focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                        <input
                          type="tel"
                          placeholder={language === 'es' ? 'Teléfono' : 'Phone'}
                          value={contact.phoneNumber}
                          onChange={(e) => updateContact(index, 'phoneNumber', e.target.value)}
                          className="bg-primary border border-primary/40 rounded-lg px-3 py-2 text-textPrimary placeholder-textSecondary focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                      </div>

                      <select
                        value={contact.notificationPreference}
                        onChange={(e) => updateContact(index, 'notificationPreference', e.target.value)}
                        className="w-full bg-primary border border-primary/40 rounded-lg px-3 py-2 text-textPrimary focus:outline-none focus:ring-2 focus:ring-accent"
                      >
                        <option value="sms">
                          {language === 'es' ? 'Solo SMS' : 'SMS Only'}
                        </option>
                        <option value="call">
                          {language === 'es' ? 'Solo Llamada' : 'Call Only'}
                        </option>
                        <option value="both">
                          {language === 'es' ? 'SMS y Llamada' : 'SMS & Call'}
                        </option>
                      </select>
                    </motion.div>
                  ))}

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={addContact}
                    className="w-full border-2 border-dashed border-primary/40 rounded-lg py-4 flex items-center justify-center space-x-2 text-textSecondary hover:text-textPrimary hover:border-accent/40 transition-colors"
                  >
                    <Plus size={20} />
                    <span>
                      {language === 'es' ? 'Agregar Contacto' : 'Add Contact'}
                    </span>
                  </motion.button>
                </div>

                <div className="flex space-x-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => setStep(2)}
                    className="flex-1 bg-primary hover:bg-primary/80 text-textPrimary font-medium py-3 px-4 rounded-lg transition-colors"
                  >
                    {language === 'es' ? 'Atrás' : 'Back'}
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => setStep(4)}
                    className="flex-1 bg-accent hover:bg-accent/90 text-bg font-medium py-3 px-4 rounded-lg flex items-center justify-center space-x-2 transition-colors"
                  >
                    <span>{language === 'es' ? 'Continuar' : 'Continue'}</span>
                    <ChevronRight size={16} />
                  </motion.button>
                </div>
              </div>
            )}

            {/* Step 4: Review & Complete */}
            {step === 4 && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check size={24} className="text-bg" />
                  </div>
                  <h2 className="text-xl font-bold text-textPrimary mb-2">
                    {getStepTitle(4)}
                  </h2>
                  <p className="text-textSecondary">
                    {getStepDescription(4)}
                  </p>
                </div>

                {/* Summary */}
                <div className="bg-primary/20 rounded-lg p-4 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-textSecondary">
                      {language === 'es' ? 'Estado:' : 'State:'}
                    </span>
                    <span className="text-textPrimary font-medium">
                      {US_STATES.find(s => s.code === watchedState)?.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-textSecondary">
                      {language === 'es' ? 'Idioma:' : 'Language:'}
                    </span>
                    <span className="text-textPrimary font-medium">
                      {watchedLanguage === 'es' ? 'Español' : 'English'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-textSecondary">
                      {language === 'es' ? 'Contactos de Confianza:' : 'Trusted Contacts:'}
                    </span>
                    <span className="text-textPrimary font-medium">
                      {trustedContacts.filter(c => c.name && c.phoneNumber).length}
                    </span>
                  </div>
                </div>

                {/* Terms & Conditions */}
                <div className="space-y-3">
                  <label className="flex items-start space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      {...register('acceptedTerms', { required: true })}
                      className="mt-1 text-accent focus:ring-accent"
                    />
                    <span className="text-sm text-textSecondary">
                      {language === 'es' 
                        ? 'Acepto los términos y condiciones y la política de privacidad. Entiendo que esta aplicación es solo para fines educativos y no constituye asesoramiento legal.'
                        : 'I accept the terms and conditions and privacy policy. I understand this app is for educational purposes only and does not constitute legal advice.'
                      }
                    </span>
                  </label>
                  {errors.acceptedTerms && (
                    <p className="text-danger text-sm">
                      {language === 'es' 
                        ? 'Debes aceptar los términos y condiciones'
                        : 'You must accept the terms and conditions'
                      }
                    </p>
                  )}
                </div>

                <div className="flex space-x-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => setStep(3)}
                    className="flex-1 bg-primary hover:bg-primary/80 text-textPrimary font-medium py-3 px-4 rounded-lg transition-colors"
                  >
                    {language === 'es' ? 'Atrás' : 'Back'}
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="flex-1 bg-accent hover:bg-accent/90 text-bg font-medium py-3 px-4 rounded-lg flex items-center justify-center space-x-2 transition-colors"
                  >
                    <span>{language === 'es' ? 'Completar Configuración' : 'Complete Setup'}</span>
                    <Check size={16} />
                  </motion.button>
                </div>
              </div>
            )}
          </form>
        </motion.div>
      </motion.div>
    </div>
  );
}
