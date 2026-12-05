export type Level = 'початковий' | 'середній' | 'просунутий';

export interface Course {
  id: number;
  title: string;
  teacher: string;
  hours: number;
  level: Level;
  price: number;
}