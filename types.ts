
export interface Message {
  role: 'user' | 'model';
  text: string;
}

export type ImageSize = '1K' | '2K' | '4K';

export interface GeneratedImage {
  url: string;
  prompt: string;
  size: ImageSize;
}

export enum AppTab {
  DASHBOARD = 'dashboard',
  TRAININGS = 'trainings',
  CHAT = 'chat',
  IMAGES = 'images',
  PROFILE = 'profile'
}

export interface WorkoutExercise {
  name: string;
  reps: string;
  sets: string;
  rest: string;
}

export interface WorkoutPlan {
  title: string;
  description: string;
  exercises: WorkoutExercise[];
}
