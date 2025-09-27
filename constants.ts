import { User } from './types';

export const DISNEY_LOCATIONS: string[] = [
  'Polynesian Village Resort',
  'Grand Floridian Resort & Spa',
  'Contemporary Resort',
];

export const SHIFT_TIMES: string[] = [
    '5:00 AM - 1:30 PM',
    '6:00 AM - 2:30 PM',
    '11:00 AM - 7:00 PM',
    '1:00 PM - 9:30 PM',
];

export const COMMUNITY_MEMBERS: User[] = [
    { id: 1, name: 'Carlos Gandara', pernr: '123456', avatarUrl: 'https://picsum.photos/seed/Carlos/48/48', isOnline: true, bio: 'Ready to make a splash and help out with shifts!' },
];