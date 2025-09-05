import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, TrustedContact, RightsCard, InteractionLog, RecordingSession } from '../types';

interface AppState {
  // User & Onboarding
  user: User | null;
  isOnboarded: boolean;
  currentState: string;
  preferredLanguage: 'en' | 'es';
  
  // Trusted Contacts
  trustedContacts: TrustedContact[];
  
  // Rights Cards
  savedRightsCards: RightsCard[];
  
  // Recording
  currentRecording: RecordingSession | null;
  isRecording: boolean;
  
  // Interaction Logs
  interactionLogs: InteractionLog[];
  
  // UI State
  darkMode: boolean;
  
  // Actions
  setUser: (user: User | null) => void;
  completeOnboarding: (data: { currentState: string; preferredLanguage: 'en' | 'es' }) => void;
  addTrustedContact: (contact: Omit<TrustedContact, 'contactId' | 'createdAt'>) => void;
  removeTrustedContact: (contactId: string) => void;
  updateTrustedContact: (contactId: string, updates: Partial<TrustedContact>) => void;
  saveRightsCard: (card: RightsCard) => void;
  removeSavedRightsCard: (cardId: string) => void;
  startRecording: (session: RecordingSession) => void;
  stopRecording: () => void;
  updateRecording: (updates: Partial<RecordingSession>) => void;
  addInteractionLog: (log: InteractionLog) => void;
  toggleDarkMode: () => void;
  setCurrentState: (state: string) => void;
  setPreferredLanguage: (language: 'en' | 'es') => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      isOnboarded: false,
      currentState: '',
      preferredLanguage: 'en',
      trustedContacts: [],
      savedRightsCards: [],
      currentRecording: null,
      isRecording: false,
      interactionLogs: [],
      darkMode: true,

      // Actions
      setUser: (user) => set({ user }),

      completeOnboarding: (data) => set({
        isOnboarded: true,
        currentState: data.currentState,
        preferredLanguage: data.preferredLanguage,
      }),

      addTrustedContact: (contact) => {
        const newContact: TrustedContact = {
          ...contact,
          contactId: `contact_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          createdAt: new Date(),
        };
        set((state) => ({
          trustedContacts: [...state.trustedContacts, newContact],
        }));
      },

      removeTrustedContact: (contactId) => set((state) => ({
        trustedContacts: state.trustedContacts.filter(c => c.contactId !== contactId),
      })),

      updateTrustedContact: (contactId, updates) => set((state) => ({
        trustedContacts: state.trustedContacts.map(c =>
          c.contactId === contactId ? { ...c, ...updates } : c
        ),
      })),

      saveRightsCard: (card) => set((state) => {
        const exists = state.savedRightsCards.some(c => c.cardId === card.cardId);
        if (exists) return state;
        return {
          savedRightsCards: [...state.savedRightsCards, card],
        };
      }),

      removeSavedRightsCard: (cardId) => set((state) => ({
        savedRightsCards: state.savedRightsCards.filter(c => c.cardId !== cardId),
      })),

      startRecording: (session) => set({
        currentRecording: session,
        isRecording: true,
      }),

      stopRecording: () => {
        const { currentRecording } = get();
        if (currentRecording) {
          const completedSession: RecordingSession = {
            ...currentRecording,
            endTime: new Date(),
            status: 'stopped',
          };
          
          // Add to interaction logs
          const interactionLog: InteractionLog = {
            logId: `log_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            userId: currentRecording.userId,
            timestamp: currentRecording.startTime,
            location: currentRecording.location,
            interactionType: 'street_encounter', // Default, can be updated
            recordingURL: currentRecording.fileURL,
            duration: currentRecording.duration,
            alertsSent: currentRecording.alertsSent,
            createdAt: new Date(),
          };

          set((state) => ({
            currentRecording: null,
            isRecording: false,
            interactionLogs: [...state.interactionLogs, interactionLog],
          }));
        }
      },

      updateRecording: (updates) => set((state) => ({
        currentRecording: state.currentRecording
          ? { ...state.currentRecording, ...updates }
          : null,
      })),

      addInteractionLog: (log) => set((state) => ({
        interactionLogs: [...state.interactionLogs, log],
      })),

      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),

      setCurrentState: (currentState) => set({ currentState }),

      setPreferredLanguage: (preferredLanguage) => set({ preferredLanguage }),
    }),
    {
      name: 'knowyourrights-app-storage',
      partialize: (state) => ({
        user: state.user,
        isOnboarded: state.isOnboarded,
        currentState: state.currentState,
        preferredLanguage: state.preferredLanguage,
        trustedContacts: state.trustedContacts,
        savedRightsCards: state.savedRightsCards,
        interactionLogs: state.interactionLogs,
        darkMode: state.darkMode,
      }),
    }
  )
);
