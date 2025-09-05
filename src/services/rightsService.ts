import { RightsCard, APIResponse } from '../types';

/**
 * Service for managing rights cards and legal information
 */
class RightsService {
  private baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

  /**
   * Generate a rights card using OpenAI API
   */
  async generateRightsCard(
    state: string,
    interactionType: string,
    language: 'en' | 'es' = 'en'
  ): Promise<APIResponse<RightsCard>> {
    try {
      const response = await fetch(`${this.baseURL}/rights/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          state,
          interactionType,
          language,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error generating rights card:', error);
      
      // Fallback to mock data for demo purposes
      return this.getMockRightsCard(state, interactionType, language);
    }
  }

  /**
   * Get rights cards by state and interaction type
   */
  async getRightsCards(
    state: string,
    interactionType?: string
  ): Promise<APIResponse<RightsCard[]>> {
    try {
      const params = new URLSearchParams({ state });
      if (interactionType) {
        params.append('interactionType', interactionType);
      }

      const response = await fetch(`${this.baseURL}/rights?${params}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching rights cards:', error);
      
      // Fallback to mock data
      return this.getMockRightsCards(state, interactionType);
    }
  }

  /**
   * Share a rights card and get shareable URL
   */
  async shareRightsCard(cardId: string): Promise<APIResponse<{ sharingURL: string }>> {
    try {
      const response = await fetch(`${this.baseURL}/rights/${cardId}/share`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error sharing rights card:', error);
      return {
        success: false,
        error: 'Failed to share rights card',
      };
    }
  }

  /**
   * Mock data for demo purposes
   */
  private getMockRightsCard(
    state: string,
    interactionType: string,
    language: 'en' | 'es'
  ): APIResponse<RightsCard> {
    const mockCard: RightsCard = {
      cardId: `mock_${state}_${interactionType}_${Date.now()}`,
      state,
      interactionType: interactionType as any,
      title: language === 'es' 
        ? `Tus Derechos Durante ${this.getInteractionTypeLabel(interactionType, 'es')}` 
        : `Your Rights During ${this.getInteractionTypeLabel(interactionType, 'en')}`,
      content: language === 'es' 
        ? this.getMockContentSpanish(interactionType)
        : this.getMockContentEnglish(interactionType),
      script: language === 'es'
        ? this.getMockScriptSpanish(interactionType)
        : this.getMockScriptEnglish(interactionType),
      linkToFullLaw: `https://example.com/laws/${state}/${interactionType}`,
      sharingURL: `https://knowyourrights.app/cards/${state}/${interactionType}`,
      createdAt: new Date(),
    };

    return {
      success: true,
      data: mockCard,
    };
  }

  private getMockRightsCards(
    state: string,
    interactionType?: string
  ): APIResponse<RightsCard[]> {
    const interactionTypes = interactionType 
      ? [interactionType]
      : ['traffic_stop', 'home_visit', 'street_encounter', 'arrest', 'search'];

    const mockCards: RightsCard[] = interactionTypes.map(type => ({
      cardId: `mock_${state}_${type}_${Date.now()}`,
      state,
      interactionType: type as any,
      title: `Your Rights During ${this.getInteractionTypeLabel(type, 'en')}`,
      content: this.getMockContentEnglish(type),
      script: this.getMockScriptEnglish(type),
      linkToFullLaw: `https://example.com/laws/${state}/${type}`,
      sharingURL: `https://knowyourrights.app/cards/${state}/${type}`,
      createdAt: new Date(),
    }));

    return {
      success: true,
      data: mockCards,
    };
  }

  private getInteractionTypeLabel(type: string, language: 'en' | 'es'): string {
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

    return labels[language][type as keyof typeof labels.en] || type;
  }

  private getMockContentEnglish(interactionType: string): string {
    const content = {
      traffic_stop: `• You have the right to remain silent\n• You are not required to consent to a search\n• You can ask if you are free to leave\n• You have the right to record the interaction\n• Ask for a lawyer if arrested`,
      home_visit: `• Police need a warrant to enter your home\n• You do not have to let them in without a warrant\n• You can speak through the door\n• Ask to see the warrant before opening\n• You have the right to remain silent`,
      street_encounter: `• You have the right to remain silent\n• You can ask if you are being detained\n• If not detained, you can walk away\n• You do not have to show ID unless required by state law\n• You can record the interaction`,
      arrest: `• You have the right to remain silent\n• You have the right to an attorney\n• Do not resist, even if you believe the arrest is unfair\n• Ask for a lawyer immediately\n• Do not sign anything without legal counsel`,
      search: `• You do not have to consent to a search\n• Clearly state "I do not consent to a search"\n• Do not physically resist\n• You can ask what they are looking for\n• Ask for a warrant if they don't have one`,
    };

    return content[interactionType as keyof typeof content] || 'General rights information not available.';
  }

  private getMockContentSpanish(interactionType: string): string {
    const content = {
      traffic_stop: `• Tienes derecho a permanecer en silencio\n• No estás obligado a consentir un registro\n• Puedes preguntar si eres libre de irte\n• Tienes derecho a grabar la interacción\n• Pide un abogado si eres arrestado`,
      home_visit: `• La policía necesita una orden para entrar a tu casa\n• No tienes que dejarlos entrar sin una orden\n• Puedes hablar a través de la puerta\n• Pide ver la orden antes de abrir\n• Tienes derecho a permanecer en silencio`,
      street_encounter: `• Tienes derecho a permanecer en silencio\n• Puedes preguntar si estás siendo detenido\n• Si no estás detenido, puedes irte\n• No tienes que mostrar identificación a menos que la ley estatal lo requiera\n• Puedes grabar la interacción`,
      arrest: `• Tienes derecho a permanecer en silencio\n• Tienes derecho a un abogado\n• No resistas, aunque creas que el arresto es injusto\n• Pide un abogado inmediatamente\n• No firmes nada sin asesoría legal`,
      search: `• No tienes que consentir a un registro\n• Di claramente "No consiento a un registro"\n• No resistas físicamente\n• Puedes preguntar qué están buscando\n• Pide una orden si no la tienen`,
    };

    return content[interactionType as keyof typeof content] || 'Información general de derechos no disponible.';
  }

  private getMockScriptEnglish(interactionType: string): string {
    const scripts = {
      traffic_stop: `"Officer, I am exercising my right to remain silent. I do not consent to any searches. Am I free to leave?"`,
      home_visit: `"I am exercising my right to remain silent. I do not consent to you entering my home. Do you have a warrant?"`,
      street_encounter: `"I am exercising my right to remain silent. Am I being detained or am I free to leave?"`,
      arrest: `"I am exercising my right to remain silent. I want to speak to a lawyer immediately."`,
      search: `"I do not consent to a search. I am exercising my right to remain silent."`,
    };

    return scripts[interactionType as keyof typeof scripts] || 'Script not available.';
  }

  private getMockScriptSpanish(interactionType: string): string {
    const scripts = {
      traffic_stop: `"Oficial, estoy ejerciendo mi derecho a permanecer en silencio. No consiento a ningún registro. ¿Soy libre de irme?"`,
      home_visit: `"Estoy ejerciendo mi derecho a permanecer en silencio. No consiento que entren a mi casa. ¿Tienen una orden?"`,
      street_encounter: `"Estoy ejerciendo mi derecho a permanecer en silencio. ¿Estoy siendo detenido o soy libre de irme?"`,
      arrest: `"Estoy ejerciendo mi derecho a permanecer en silencio. Quiero hablar con un abogado inmediatamente."`,
      search: `"No consiento a un registro. Estoy ejerciendo mi derecho a permanecer en silencio."`,
    };

    return scripts[interactionType as keyof typeof scripts] || 'Guión no disponible.';
  }
}

export const rightsService = new RightsService();
