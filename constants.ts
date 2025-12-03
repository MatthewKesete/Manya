import { LevelNode, Question, LeaderboardEntry } from './types';

export const MOCK_QUESTIONS: Question[] = [
  { id: '1', text: "What is 12 + 8?", options: ["18", "20", "22", "24"], correctAnswer: "20" },
  { id: '2', text: "Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Jupiter", "Venus"], correctAnswer: "Mars" },
  { id: '3', text: "5 x 6 = ?", options: ["30", "36", "25", "35"], correctAnswer: "30" },
  { id: '4', text: "What is the opposite of 'Hot'?", options: ["Cold", "Warm", "Dry", "Wet"], correctAnswer: "Cold" },
  { id: '5', text: "Which is a mammal?", options: ["Shark", "Eagle", "Whale", "Frog"], correctAnswer: "Whale" },
];

// Extended for a "Long Journey"
export const WORLD_MAP_NODES: LevelNode[] = [
  { id: 1, name: "Number Nook", status: 'completed', position: 'center' },
  { id: 2, name: "Addition Alley", status: 'completed', position: 'left' },
  { id: 3, name: "Subtraction Swamp", status: 'current', position: 'right' },
  { id: 4, name: "Velocity Valley", status: 'locked', position: 'center' },
  { id: 5, name: "The Data Volcano", status: 'locked', position: 'left' },
  { id: 6, name: "Algebra Alps", status: 'locked', position: 'right' },
  { id: 7, name: "Geometry Jungle", status: 'locked', position: 'center' },
  { id: 8, name: "Fraction Falls", status: 'locked', position: 'left' },
  { id: 9, name: "Decimal Desert", status: 'locked', position: 'right' },
  { id: 10, name: "Equation Estuary", status: 'locked', position: 'center' },
  { id: 11, name: "Variable Valley", status: 'locked', position: 'left' },
  { id: 12, name: "Logic Lake", status: 'locked', position: 'right' },
  { id: 13, name: "Polygon Plateau", status: 'locked', position: 'center' },
  { id: 14, name: "Ratio Ridge", status: 'locked', position: 'left' },
  { id: 15, name: "Percentage Peaks", status: 'locked', position: 'right' },
  { id: 16, name: "Measurement Mountain", status: 'locked', position: 'center' },
  { id: 17, name: "Probability Plains", status: 'locked', position: 'left' },
  { id: 18, name: "Stats Sky", status: 'locked', position: 'right' },
  { id: 19, name: "Calculus Cloud", status: 'locked', position: 'center' },
  { id: 20, name: "Final Castle", status: 'locked', position: 'center' },
];

export const LEADERBOARD_DATA: LeaderboardEntry[] = [
  { rank: 1, name: "Sarah K.", xp: 2850, avatarChar: "🎨" },
  { rank: 2, name: "David M.", xp: 2720, avatarChar: "🚀" },
  { rank: 3, name: "Emma W.", xp: 2650, avatarChar: "🌟" },
  { rank: 4, name: "James L.", xp: 2420, avatarChar: "⚡" },
  { rank: 5, name: "You", xp: 2180, avatarChar: "🦁", isUser: true },
  { rank: 6, name: "Olivia P.", xp: 2050, avatarChar: "🎯" },
  { rank: 7, name: "Michael R.", xp: 1940, avatarChar: "🔥" },
  { rank: 8, name: "Sophia T.", xp: 1820, avatarChar: "💍" },
  { rank: 9, name: "Daniel H.", xp: 1750, avatarChar: "🎪" },
  { rank: 10, name: "Ava N.", xp: 1680, avatarChar: "🌈" },
];