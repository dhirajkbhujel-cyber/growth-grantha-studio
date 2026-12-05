import type {Look} from './Person';

/**
 * Recurring Growth Grantha cast - reuse these so characters stay identical
 * across scenes and videos.
 */
export const CAST = {
  /** generic young office employee (the "you" of the story) */
  employee: {skin: '#C98D60', hair: '#1D1410', hairStyle: 'short', shirt: '#F2F4F7', collar: '#FFFFFF', pants: '#2D3A4A', shoes: '#1B1B1B', tie: '#0E9F6E'} as Look,
  /** Ramesh - blue shirt */
  ramesh: {skin: '#BF8256', hair: '#17110D', hairStyle: 'short', shirt: '#2F6FD6', collar: '#DCE8FB', pants: '#2B2F3A', shoes: '#3A2414'} as Look,
  /** Suresh - emerald-green shirt */
  suresh: {skin: '#C48A5E', hair: '#1A120E', hairStyle: 'side', shirt: '#0E9F6E', collar: '#D5F2E4', pants: '#3B3428', shoes: '#22160E'} as Look,
  /** Ramesh variant: light-blue shirt, dark trousers (Mental Accounting video) */
  rameshLight: {skin: '#BF8256', hair: '#17110D', hairStyle: 'short', shirt: '#7FB3EA', collar: '#EAF3FD', pants: '#232B38', shoes: '#3A2414'} as Look,
  /** young Nepali man, casual (hooks / "you") */
  youth: {skin: '#C68B5E', hair: '#140E0A', hairStyle: 'side', shirt: '#3B4A5A', shirtStyle: 'tshirt', pants: '#4A5D7A', shoes: '#F2F2F2'} as Look,
  /** family members */
  wife: {skin: '#C99066', hair: '#120C09', hairStyle: 'long', shirt: '#C2417A', shirtStyle: 'kurta', pants: '#F1E6D2', shoes: '#7A3B22'} as Look,
  child: {skin: '#CD9468', hair: '#18110C', hairStyle: 'kid', shirt: '#E3A008', shirtStyle: 'tshirt', pants: '#2F6FD6', shoes: '#FFFFFF'} as Look,
} as const;
