// User Management Types
export interface User {
  userId: string;
  walletAddress?: string;
  darkModeEnabled: boolean;
  preferredLanguage: 'en' | 'es';
  currentState?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Rights Card Types
export interface RightsCard {
  cardId: string;
  state: string;
  interactionType: 'traffic_stop' | 'home_visit' | 'street_encounter' | 'arrest' | 'search';
  title: string;
  content: string;
  script: string;
  linkToFullLaw?: string;
  sharingURL?: string;
  createdAt: Date;
}

// Trusted Contacts Types
export interface TrustedContact {
  contactId: string;
  userId: string;
  name: string;
  phoneNumber: string;
  notificationPreference: 'sms' | 'call' | 'both';
  isEmergencyContact: boolean;
  createdAt: Date;
}

// Interaction Log Types
export interface InteractionLog {
  logId: string;
  userId: string;
  timestamp: Date;
  location?: {
    latitude: number;
    longitude: number;
    address?: string;
  };
  interactionType: 'traffic_stop' | 'home_visit' | 'street_encounter' | 'arrest' | 'search';
  recordingURL?: string;
  notes?: string;
  duration?: number; // in seconds
  alertsSent: boolean;
  createdAt: Date;
}

// Saved Rights Cards Types
export interface SavedRightsCard {
  id: string;
  userId: string;
  cardId: string;
  savedAt: Date;
  customNotes?: string;
}

// Educational Content Types
export interface EducationalContent {
  id: string;
  title: string;
  content: string;
  category: 'rights' | 'best_practices' | 'laws' | 'scenarios';
  state?: string; // null for general content
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedReadTime: number; // in minutes
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

// Recording Types
export interface RecordingSession {
  id: string;
  userId: string;
  startTime: Date;
  endTime?: Date;
  status: 'recording' | 'stopped' | 'processing' | 'completed' | 'error';
  fileURL?: string;
  fileSize?: number;
  duration?: number;
  location?: {
    latitude: number;
    longitude: number;
    address?: string;
  };
  alertsSent: boolean;
  metadata?: Record<string, any>;
}

// API Response Types
export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// State Information Types
export interface StateInfo {
  code: string;
  name: string;
  hasSpecificLaws: boolean;
  lastUpdated: Date;
}

// Component Props Types
export interface ComponentVariant {
  variant?: 'default' | 'compact' | 'shareable' | 'active' | 'idle' | 'pulsing';
}

// Form Types
export interface OnboardingData {
  currentState: string;
  preferredLanguage: 'en' | 'es';
  trustedContacts: Omit<TrustedContact, 'contactId' | 'userId' | 'createdAt'>[];
  acceptedTerms: boolean;
}

// Notification Types
export interface NotificationPayload {
  type: 'emergency' | 'recording_started' | 'recording_stopped' | 'location_update';
  userId: string;
  message: string;
  location?: {
    latitude: number;
    longitude: number;
    address?: string;
  };
  timestamp: Date;
  metadata?: Record<string, any>;
}
