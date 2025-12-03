
import { Question } from './types';

// --- ACT 1: LOADOUT (Hook & Glossary) ---
export interface GlossaryItem {
  id: string;
  term: string;
  definition: string;
  icon?: string; // emoji or lucide icon name
}

export interface Act1Data {
  hook: string; // The "Call to Adventure" text
  glossary: GlossaryItem[];
}

// --- ACT 2: EXPLORATION (Learning Cards) ---
export interface LearningCard {
  id: string;
  type: 'text' | 'image' | 'concept';
  title?: string;
  content: string; // Text content or Image URL
  voiceoverUrl?: string;
  duration?: number; // Minimum time in seconds before "Next" enables
}

export interface Act2Data {
  cards: LearningCard[];
}

// --- ACT 3: THE LAB (Simulation) ---
export interface SimulationConfig {
  id: string; // e.g., 'SIM_EARTH_ROTATION'
  title: string;
  instructions: string;
  params?: Record<string, any>;
}

export interface Act3Data {
  simulation?: SimulationConfig;
}

// --- ACT 4: BOSS FIGHT (Quiz) ---
export interface Act4Data {
  questions: Question[];
}

// --- MASTER NODE TYPE ---
export interface QuestData {
  id: number;
  worldId: 'Math' | 'English' | 'Science' | 'Social';
  title: string;
  topic: string;
  subTopic: string;
  description: string;
  position: 'left' | 'center' | 'right';
  status: 'locked' | 'unlocked' | 'completed' | 'current';
  
  // The 4 Acts
  act1: Act1Data;
  act2: Act2Data;
  act3: Act3Data;
  act4: Act4Data;
}
