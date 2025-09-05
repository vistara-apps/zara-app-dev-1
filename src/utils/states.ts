import { StateInfo } from '../types';

/**
 * US States data with legal information availability
 */
export const US_STATES: StateInfo[] = [
  { code: 'AL', name: 'Alabama', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'AK', name: 'Alaska', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'AZ', name: 'Arizona', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'AR', name: 'Arkansas', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'CA', name: 'California', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'CO', name: 'Colorado', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'CT', name: 'Connecticut', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'DE', name: 'Delaware', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'FL', name: 'Florida', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'GA', name: 'Georgia', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'HI', name: 'Hawaii', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'ID', name: 'Idaho', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'IL', name: 'Illinois', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'IN', name: 'Indiana', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'IA', name: 'Iowa', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'KS', name: 'Kansas', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'KY', name: 'Kentucky', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'LA', name: 'Louisiana', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'ME', name: 'Maine', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'MD', name: 'Maryland', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'MA', name: 'Massachusetts', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'MI', name: 'Michigan', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'MN', name: 'Minnesota', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'MS', name: 'Mississippi', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'MO', name: 'Missouri', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'MT', name: 'Montana', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'NE', name: 'Nebraska', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'NV', name: 'Nevada', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'NH', name: 'New Hampshire', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'NJ', name: 'New Jersey', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'NM', name: 'New Mexico', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'NY', name: 'New York', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'NC', name: 'North Carolina', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'ND', name: 'North Dakota', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'OH', name: 'Ohio', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'OK', name: 'Oklahoma', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'OR', name: 'Oregon', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'PA', name: 'Pennsylvania', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'RI', name: 'Rhode Island', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'SC', name: 'South Carolina', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'SD', name: 'South Dakota', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'TN', name: 'Tennessee', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'TX', name: 'Texas', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'UT', name: 'Utah', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'VT', name: 'Vermont', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'VA', name: 'Virginia', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'WA', name: 'Washington', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'WV', name: 'West Virginia', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'WI', name: 'Wisconsin', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'WY', name: 'Wyoming', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
  { code: 'DC', name: 'District of Columbia', hasSpecificLaws: true, lastUpdated: new Date('2024-01-01') },
];

/**
 * Get state information by code
 */
export function getStateByCode(code: string): StateInfo | undefined {
  return US_STATES.find(state => state.code === code);
}

/**
 * Get state information by name
 */
export function getStateByName(name: string): StateInfo | undefined {
  return US_STATES.find(state => 
    state.name.toLowerCase() === name.toLowerCase()
  );
}

/**
 * Search states by partial name
 */
export function searchStates(query: string): StateInfo[] {
  const lowercaseQuery = query.toLowerCase();
  return US_STATES.filter(state =>
    state.name.toLowerCase().includes(lowercaseQuery) ||
    state.code.toLowerCase().includes(lowercaseQuery)
  );
}
