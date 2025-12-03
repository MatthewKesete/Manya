export enum AvatarStyle {
  CASUAL = 'Casual',
  SPORT = 'Sport',
  SMART = 'Smart',
  COOL = 'Cool'
}

export interface UserProfile {
  name: string;
  parentContact: string;
  avatar: {
    skinTone: string;
    hairStyle: string;
    outfit: AvatarStyle;
    companion: string;
  };
  stats: {
    level: number;
    streak: number;
    xp: number;
    gems: number;
    completedNodes: number[]; // IDs of completed nodes
  };
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: string;
  hint?: string;
  explanation?: string;
  difficulty?: 'E' | 'M' | 'H';
}

export interface LearningContent {
  id: string;
  type: 'Glossary' | 'Summary' | 'Concept' | 'Formula';
  text: string;
  imagePrompt?: string;
  deeperExplanation?: string;
  examples?: string[];
}

export interface LevelNode {
  id: number;
  name: string;
  status: 'locked' | 'unlocked' | 'completed' | 'current';
  position: 'left' | 'center' | 'right';
}

export interface QuestNode {
  id: number;
  title: string;
  topic: string; // e.g., "Sets", "Numeracy"
  subTopic: string;
  description: string;
  position: 'left' | 'center' | 'right';
  status: 'locked' | 'unlocked' | 'completed' | 'current';
  questions: Question[]; // All available questions for this topic
  learningContent: LearningContent[]; // Remediation content
  videoUrl?: string; // Remediation video
  iconKey?: string; // For specific map icons
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  xp: number;
  avatarChar: string; // emoji or char
  isUser?: boolean;
}