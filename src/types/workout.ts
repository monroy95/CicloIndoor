export type Intensity =
  | 'Muy Ligera'
  | 'Ligera'
  | 'Moderada'
  | 'Intensa'
  | 'Muy Intensa'
  | 'Recuperación';

export type Position = 'Sentado' | 'De Pie';

export interface Interval {
  name: string;
  duration: number; // seconds
  intensity: Intensity;
  color: string; // hex
  position: Position;
  block: string;
}

export interface Workout {
  id: string;
  title: string;
  subtitle: string;
  description?: string;
  intervals: Interval[];
}
