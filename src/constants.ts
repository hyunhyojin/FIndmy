export interface Memory {
  id: string;
  imageUrl: string;
  note: string;
  x: number; // initial relative x (0-100)
  y: number; // initial relative y (0-100)
  scale: number;
}

export const MEMORIES: Memory[] = [
  {
    id: '1',
    imageUrl: 'https://picsum.photos/seed/memory1/800/1000?blur=10',
    note: 'the light was different that morning.',
    x: 15,
    y: 20,
    scale: 1.1,
  },
  {
    id: '2',
    imageUrl: 'https://picsum.photos/seed/memory2/800/800?blur=8',
    note: 'a scent of rain on dry pavement.',
    x: 65,
    y: 15,
    scale: 0.9,
  },
  {
    id: '3',
    imageUrl: 'https://picsum.photos/seed/memory3/1000/800?blur=12',
    note: 'forgotten keys on a wooden table.',
    x: 40,
    y: 45,
    scale: 1.2,
  },
  {
    id: '4',
    imageUrl: 'https://picsum.photos/seed/memory4/800/1200?blur=15',
    note: 'the sound of a door closing softly.',
    x: 10,
    y: 60,
    scale: 0.8,
  },
  {
    id: '5',
    imageUrl: 'https://picsum.photos/seed/memory5/900/900?blur=10',
    note: 'shadows stretching across the hallway.',
    x: 75,
    y: 55,
    scale: 1.0,
  },
  {
    id: '6',
    imageUrl: 'https://picsum.photos/seed/memory6/800/1000?blur=12',
    note: 'a reflection in a window that wasn\'t mine.',
    x: 30,
    y: 80,
    scale: 1.1,
  },
  {
    id: '7',
    imageUrl: 'https://picsum.photos/seed/memory7/1000/1000?blur=10',
    note: 'traces of a conversation left in the air.',
    x: 60,
    y: 85,
    scale: 0.9,
  },
  {
    id: '8',
    imageUrl: 'https://picsum.photos/seed/memory8/800/800?blur=15',
    note: 'the weight of a silence between words.',
    x: 85,
    y: 30,
    scale: 1.2,
  },
];
