import type { User } from './types';

export const USERS: User[] = [
  { id: 'user1', name: 'Aisha', avatar: 'https://picsum.photos/seed/aisha/150/150' },
  { id: 'user2', name: 'Bilal', avatar: 'https://picsum.photos/seed/bilal/150/150' },
];

export const PAST_REFLECTIONS: Record<string, string[]> = {
  user1: [
    "Reflecting on patience and trust in Allah's plan.",
    "I learned about the importance of gratitude for small blessings.",
    "This verse about charity reminds me to be more generous.",
  ],
  user2: [
    "Thinking about the concept of justice and fairness in Islam.",
    "The description of Jannah is truly inspiring.",
    "I need to work on my humility after reading this Ayah.",
  ],
};
