
import { QuestData } from '../types/db';
import { MOCK_QUESTIONS } from '../constants';

// This service mocks a Firestore connection. 
// In production, this would use import { db } from './firebaseConfig';

const MOCK_DB: QuestData[] = [
  // --- MATH NODE 101 ---
  {
    id: 101,
    worldId: 'Math',
    title: "The Gate of Sets",
    topic: "Sets",
    subTopic: "Introduction",
    description: "Begin your journey by identifying collections.",
    position: 'center',
    status: 'unlocked',
    act1: {
      hook: "Imagine a messy room. To clean it, you group things: toys in the box, clothes in the closet. That's exactly what Sets are in Math!",
      glossary: [
        { id: 'g1', term: 'Set', definition: 'A collection of distinct objects.', icon: '📦' },
        { id: 'g2', term: 'Element', definition: 'A single member of a set.', icon: '🧩' },
        { id: 'g3', term: 'Empty Set', definition: 'A set with no elements.', icon: '∅' }
      ]
    },
    act2: {
      cards: [
        { id: 'c1', type: 'text', title: 'What is a Set?', content: 'A set is simply a collection of well-defined objects. We use curly braces {} to group them.', duration: 3 },
        { id: 'c2', type: 'concept', title: 'The Rules', content: '1. Objects must be distinct (no duplicates).\n2. Order does not matter.', duration: 4 },
        { id: 'c3', type: 'text', title: 'Example', content: 'A set of vowels: V = {a, e, i, o, u}. The letter "a" is an element of V.', duration: 3 }
      ]
    },
    act3: {
      // No simulation for this basic node
      simulation: undefined 
    },
    act4: {
      questions: MOCK_QUESTIONS.slice(0, 3).map(q => ({...q, explanation: "A set is a well-defined collection of distinct objects."}))
    }
  },
  // --- SCIENCE NODE 301 (With Simulation) ---
  {
    id: 600, // Science Start ID
    worldId: 'Science',
    title: "Day & Night",
    topic: "Space",
    subTopic: "Earth Rotation",
    description: "Why does the sun rise and set?",
    position: 'center',
    status: 'unlocked',
    act1: {
      hook: "Have you ever wondered why we sleep when it's dark? It's not the Sun moving—it's us!",
      glossary: [
        { id: 'g1', term: 'Axis', definition: 'An imaginary line the Earth spins around.', icon: '🌐' },
        { id: 'g2', term: 'Rotation', definition: 'The spinning of Earth on its axis.', icon: '🔄' },
        { id: 'g3', term: 'Orbit', definition: 'The path Earth takes around the Sun.', icon: '☀️' }
      ]
    },
    act2: {
      cards: [
        { id: 'c1', type: 'text', title: 'The Spinning Earth', content: 'Earth spins like a top. One full spin takes 24 hours. This causes Day and Night.', duration: 4 },
        { id: 'c2', type: 'concept', title: 'Facing the Light', content: 'When your side of Earth faces the Sun, it is Day. When it faces away, it is Night.', duration: 4 }
      ]
    },
    act3: {
      simulation: {
        id: 'SIM_EARTH_ROTATION',
        title: 'Planetary Lab',
        instructions: 'Drag the slider to rotate the Earth. Observe how the Sun illuminates different sides.'
      }
    },
    act4: {
      questions: [
        { id: 'sq1', text: "What causes Day and Night?", options: ["The Sun moving", "The Moon blocking the Sun", "Earth's rotation", "Earth's orbit"], correctAnswer: "Earth's rotation", explanation: "As Earth spins, different parts face the Sun." },
        { id: 'sq2', text: "How long is one rotation?", options: ["12 Hours", "24 Hours", "365 Days", "1 Month"], correctAnswer: "24 Hours", explanation: "It takes 24 hours for Earth to complete one full spin." },
        { id: 'sq3', text: "The imaginary line Earth spins on is called?", options: ["The Equator", "The Axis", "The Belt", "The Pole"], correctAnswer: "The Axis", explanation: "The axis runs from the North Pole to the South Pole." }
      ]
    }
  }
];

export const firebaseService = {
  getCurriculum: async (worldId: string): Promise<QuestData[]> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 600));
    
    // Filter and return nodes for specific world (or all for demo if needed)
    // For demo purposes, we return relevant nodes.
    // In real app, we would query Firestore.
    if (worldId === 'Science') {
        return MOCK_DB.filter(n => n.worldId === 'Science');
    }
    // Default Math return plus any generic ones for structure
    // We generate dummy locked nodes to fill the map if needed, 
    // but for now let's just return the Math 101 node and a few dummies.
    const mathNodes = MOCK_DB.filter(n => n.worldId === 'Math');
    
    // Generate some locked dummy nodes to make the map look full
    const dummyNodes: QuestData[] = [
        { ...mathNodes[0], id: 102, title: "Finite Forest", position: 'left', status: 'locked' },
        { ...mathNodes[0], id: 103, title: "Subset Stream", position: 'right', status: 'locked' },
        { ...mathNodes[0], id: 104, title: "Venn Village", position: 'center', status: 'locked' }
    ];
    
    return [mathNodes[0], ...dummyNodes];
  },

  getNodeDetails: async (nodeId: number): Promise<QuestData | undefined> => {
     await new Promise(resolve => setTimeout(resolve, 400));
     // Check our mock DB
     const found = MOCK_DB.find(n => n.id === nodeId);
     // If looking for a dummy node, return a generic structure
     if (!found) {
         return MOCK_DB[0]; // Fallback for demo
     }
     return found;
  },

  updateProgress: async (userId: string, nodeId: number, score: number) => {
    console.log(`[Firebase] Updating progress for user ${userId}: Node ${nodeId} Score ${score}`);
    // In production: await setDoc(doc(db, 'users', userId), { ... }, { merge: true });
    return true;
  }
};
