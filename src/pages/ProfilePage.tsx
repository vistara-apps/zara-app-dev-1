import React from 'react';
import { motion } from 'framer-motion';
import { User, MapPin, Globe, Users, Plus, Trash2, Edit } from 'lucide-react';
import { useAppStore } from '../stores/appStore';
import { US_STATES } from '../utils/states';
import { TrustedContact } from '../types';

export function ProfilePage() {
  const { 
    currentState, 
    preferredLanguage, 
    trustedContacts,
    setCurrentState,
    setPreferredLanguage,
    addTrustedContact,
    removeTrustedContact,
    updateTrustedContact
  } = useAppStore();

  const [isEditing, setIsEditing] = React.useState(false);
  const [newContact, setNewContact] = React.useState<Omit<TrustedContact, 'contactId' | 'userId' | 'createdAt'>>({
    name: '',
    phoneNumber: '',
    notificationPreference: 'both',
    isEmergencyContact: true,
  });

  const stateInfo = US_STATES.find(s => s.code === currentState);

  const handleAddContact = () => {
    if (newContact.name && newContact.phoneNumber) {
      addTrustedContact(newContact);
      setNewContact({
        name: '',
        phoneNumber: '',
        notificationPreference: 'both',
        isEmergencyContact: true,
      });
    }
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
          <User size={24} className="text-bg" />
        </div>
        <h1 className="text-2xl font-bold text-textPrimary">
          {preferredLanguage === 'es' ? 'Mi Perfil' : 'My Profile'}
        </h1>
        <p className="text-textSecondary">
          {preferredLanguage === 'es' 
            ? 'Administra tu configuración y contactos'
            : 'Manage your settings and contacts'
          }
        </p>
      </motion.div>

      {/* Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-surface rounded-lg border border-primary/20 shadow-card p-6"
      >
        <h2 className="text-lg font-semibold text-textPrimary mb-4">
          {preferredLanguage === 'es' ? 'Configuración' : 'Settings'}
        </h2>
        
        <div className="space-y-4">
          {/* State Selection */}
          <div>
            <label className="block text-sm font-medium text-textPrimary mb-2">
              <MapPin size={16} className="inline mr-2" />
              {preferredLanguage === 'es' ? 'Estado' : 'State'}
            </label>
            <select
              value={currentState}
              onChange={(e) => setCurrentState(e.target.value)}
              className="w-full bg-primary border border-primary/40 rounded-lg px-3 py-2 text-textPrimary focus:outline-none focus:ring-2 focus:ring-accent"
            >
              {US_STATES.map((state) => (
                <option key={state.code} value={state.code}>
                  {state.name}
                </option>
              ))}
            </select>
            {stateInfo && (
              <p className="text-xs text-textSecondary mt-1">
                {preferredLanguage === 'es' 
                  ? `Última actualización: ${stateInfo.lastUpdated.toLocaleDateString()}`
                  : `Last updated: ${stateInfo.lastUpdated.toLocaleDateString()}`
                }
              </p>
            )}
          </div>

          {/* Language Selection */}
          <div>
            <label className="block text-sm font-medium text-textPrimary mb-2">
              <Globe size={16} className="inline mr-2" />
              {preferredLanguage === 'es' ? 'Idioma' : 'Language'}
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  value="en"
                  checked={preferredLanguage === 'en'}
                  onChange={(e) => setPreferredLanguage(e.target.value as 'en' | 'es')}
                  className="text-accent focus:ring-accent"
                />
                <span className="text-textPrimary">English</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  value="es"
                  checked={preferredLanguage === 'es'}
                  onChange={(e) => setPreferredLanguage(e.target.value as 'en' | 'es')}
                  className="text-accent focus:ring-accent"
                />
                <span className="text-textPrimary">Español</span>
              </label>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Trusted Contacts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-surface rounded-lg border border-primary/20 shadow-card p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-textPrimary">
            <Users size={20} className="inline mr-2" />
            {preferredLanguage === 'es' ? 'Contactos de Confianza' : 'Trusted Contacts'}
          </h2>
          <span className="text-sm text-textSecondary">
            {trustedContacts.length} {preferredLanguage === 'es' ? 'contactos' : 'contacts'}
          </span>
        </div>

        {/* Existing Contacts */}
        <div className="space-y-3 mb-4">
          {trustedContacts.map((contact) => (
            <motion.div
              key={contact.contactId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-primary/30 rounded-lg p-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-textPrimary">{contact.name}</h4>
                  <p className="text-sm text-textSecondary">{contact.phoneNumber}</p>
                  <p className="text-xs text-textSecondary">
                    {contact.notificationPreference === 'both' 
                      ? (preferredLanguage === 'es' ? 'SMS y Llamada' : 'SMS & Call')
                      : contact.notificationPreference === 'sms'
                      ? 'SMS'
                      : (preferredLanguage === 'es' ? 'Llamada' : 'Call')
                    }
                  </p>
                </div>
                <button
                  onClick={() => removeTrustedContact(contact.contactId)}
                  className="text-danger hover:text-red-400 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Add New Contact */}
        <div className="border-t border-primary/20 pt-4">
          <h3 className="text-sm font-medium text-textPrimary mb-3">
            {preferredLanguage === 'es' ? 'Agregar Nuevo Contacto' : 'Add New Contact'}
          </h3>
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder={preferredLanguage === 'es' ? 'Nombre' : 'Name'}
                value={newContact.name}
                onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                className="bg-primary border border-primary/40 rounded-lg px-3 py-2 text-textPrimary placeholder-textSecondary focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <input
                type="tel"
                placeholder={preferredLanguage === 'es' ? 'Teléfono' : 'Phone'}
                value={newContact.phoneNumber}
                onChange={(e) => setNewContact({ ...newContact, phoneNumber: e.target.value })}
                className="bg-primary border border-primary/40 rounded-lg px-3 py-2 text-textPrimary placeholder-textSecondary focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
            <select
              value={newContact.notificationPreference}
              onChange={(e) => setNewContact({ ...newContact, notificationPreference: e.target.value as any })}
              className="w-full bg-primary border border-primary/40 rounded-lg px-3 py-2 text-textPrimary focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="sms">
                {preferredLanguage === 'es' ? 'Solo SMS' : 'SMS Only'}
              </option>
              <option value="call">
                {preferredLanguage === 'es' ? 'Solo Llamada' : 'Call Only'}
              </option>
              <option value="both">
                {preferredLanguage === 'es' ? 'SMS y Llamada' : 'SMS & Call'}
              </option>
            </select>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAddContact}
              disabled={!newContact.name || !newContact.phoneNumber}
              className="w-full bg-accent hover:bg-accent/90 disabled:bg-gray-600 disabled:cursor-not-allowed text-bg font-medium py-2 px-4 rounded-lg flex items-center justify-center space-x-2 transition-colors"
            >
              <Plus size={16} />
              <span>
                {preferredLanguage === 'es' ? 'Agregar Contacto' : 'Add Contact'}
              </span>
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* App Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-surface rounded-lg border border-primary/20 shadow-card p-6"
      >
        <h2 className="text-lg font-semibold text-textPrimary mb-4">
          {preferredLanguage === 'es' ? 'Información de la App' : 'App Information'}
        </h2>
        <div className="space-y-2 text-sm text-textSecondary">
          <p>
            <span className="font-medium">
              {preferredLanguage === 'es' ? 'Versión:' : 'Version:'}
            </span> 1.0.0
          </p>
          <p>
            <span className="font-medium">
              {preferredLanguage === 'es' ? 'Última actualización:' : 'Last updated:'}
            </span> {new Date().toLocaleDateString()}
          </p>
          <p className="text-xs mt-4">
            {preferredLanguage === 'es' 
              ? 'Esta aplicación es solo para fines educativos y no constituye asesoramiento legal. Siempre consulta con un abogado para asuntos legales específicos.'
              : 'This app is for educational purposes only and does not constitute legal advice. Always consult with an attorney for specific legal matters.'
            }
          </p>
        </div>
      </motion.div>
    </div>
  );
}
