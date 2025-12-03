import { QuestNode, Question, LearningContent } from '../types';

// --- CONTENT DATABASE (Full P7 Curriculum) ---
const CONTENT_DB: LearningContent[] = [
  // TERM 1: SETS
  { id: 'LG-001', type: 'Glossary', text: 'Set – A well-defined collection of distinct objects.', imagePrompt: 'Curly braces with items: {apple, banana, cat}.', deeperExplanation: 'Objects can be numbers, letters, shapes. Must be clear who belongs.' },
  { id: 'LG-002', type: 'Glossary', text: 'Finite Set – A set with a countable number of elements.', imagePrompt: 'Box with 5 marbles.', deeperExplanation: 'You can list and count all members.', examples: ['{a, e, i, o, u}'] },
  { id: 'LG-003', type: 'Glossary', text: 'Infinite Set – A set with uncountable elements; no end.', imagePrompt: 'Line of dots with … at both ends.', deeperExplanation: 'Use three dots (…) to show continuation.', examples: ['{2, 3, 5, 7, …}'] },
  { id: 'LG-004', type: 'Glossary', text: 'Subset – Any set formed by selecting some or all elements from a given set.', imagePrompt: 'Large circle A with smaller sets inside.', deeperExplanation: 'Includes empty set and full set.', examples: ['{2,3} is a subset of {2,3,4}'] },
  { id: 'LG-005', type: 'Glossary', text: 'Proper Subset – A subset that is not equal to the original set.', imagePrompt: 'Small circle B fully inside A, not touching edge.', deeperExplanation: 'Symbol: ⊂. Excludes the full set.', examples: ['{1,2} ⊂ {1,2,3}'] },
  { id: 'LG-006', type: 'Glossary', text: 'Improper Subset – The subset that is exactly the original set.', imagePrompt: 'Two identical overlapping circles.', deeperExplanation: 'Only one per set — the set itself.', examples: ['{1,2} ⊆ {1,2}'] },
  { id: 'LG-007', type: 'Glossary', text: 'Empty Set (Null Set) – A set with no elements.', imagePrompt: 'Empty circle with ∅ or {}.', deeperExplanation: 'Subset of every set.', examples: ['{}'] },
  { id: 'LG-008', type: 'Glossary', text: 'Universal Set (ɛ) – The set of all possible elements in a context.', imagePrompt: 'Large rectangle containing sets A and B.', deeperExplanation: 'Changes per problem.' },
  { id: 'LG-009', type: 'Glossary', text: 'Intersection (A ∩ B) – Elements common to both A and B.', imagePrompt: 'Overlapping region shaded.', deeperExplanation: 'Only in both sets.', examples: ['A={1,2}, B={2,3} -> A ∩ B = {2}'] },
  { id: 'LG-010', type: 'Glossary', text: 'Union (A ∪ B) – All elements in A, B, or both.', imagePrompt: 'Both circles and overlap shaded.', deeperExplanation: 'Combines unique elements.', examples: ['A={1}, B={2} -> A ∪ B = {1,2}'] },
  { id: 'LG-011', type: 'Glossary', text: 'Complement (Aᶜ) – Elements in ɛ but not in A.', imagePrompt: 'Area outside circle A shaded.', deeperExplanation: '“Everything except A”.' },
  { id: 'LG-012', type: 'Glossary', text: 'Venn Diagram – Circles showing set relationships.', imagePrompt: 'Two overlapping circles in rectangle ɛ.', deeperExplanation: 'Visual tool for ∩, ∪, subsets.' },
  { id: 'LG-013', type: 'Glossary', text: 'Disjoint Sets – Sets with no common elements.', imagePrompt: 'Two separate circles.', deeperExplanation: 'A ∩ B = ∅' },
  { id: 'LG-014', type: 'Glossary', text: 'Only in A (A – B) – Elements in A but not in B.', imagePrompt: 'Left-only part of A shaded.', deeperExplanation: 'A excluding overlap.', examples: ['A={1,2}, B={2} -> A-B={1}'] },
  { id: 'LG-017', type: 'Formula', text: 'Number of Subsets – Total = 2ⁿ.', imagePrompt: 'Branching tree: 2 choices per element.', deeperExplanation: 'Each element: in or out. n = number of elements.', examples: ['n=3 -> 2³ = 8 subsets'] },
  { id: 'LC-001', type: 'Summary', text: 'Finite sets have countable elements. Infinite sets do not.', deeperExplanation: 'Finite: list all → count. Infinite: use … to show no end.' },
  { id: 'LC-002', type: 'Concept', text: 'Use three dots (…) to show infinite sets.', deeperExplanation: 'Shows continuation without listing all.', examples: ['{1, 2, 3, …}'] },
  { id: 'LC-004', type: 'Formula', text: 'Number of subsets = 2ⁿ.', deeperExplanation: 'For set with n elements. Includes empty set.' },
  { id: 'LC-009', type: 'Concept', text: 'Solving Venn Problems: Let intersection = x.', deeperExplanation: 'Sum of all regions = universal set. Use algebraic equation to solve for x.' },

  // TERM 1: NUMERACY
  { id: 'LC-301', type: 'Concept', text: 'Numerals are formed from digits 0–9.', deeperExplanation: 'Building blocks of numbers. Base 10 system.' },
  { id: 'LC-302', type: 'Concept', text: 'Place Value – Value of digit by position.', deeperExplanation: 'Each column to the left is ×10 more.', examples: ['3,456 → 3 thousands'] },
  { id: 'LC-307', type: 'Glossary', text: 'Roman Numerals – Ancient system using I, V, X, etc.', deeperExplanation: 'Additive/subtractive system.', examples: ['IV=4', 'VI=6', 'XL=40', 'XC=90'] },
  { id: 'LC-308', type: 'Concept', text: 'Bases: number of digits used. Base 10 uses 0–9.', deeperExplanation: 'Base 2 uses 0,1. Place values are powers of the base.', examples: ['101₂ = 1×4 + 0×2 + 1×1 = 5'] },
  { id: 'LC-310', type: 'Concept', text: 'Decimal to Base Conversion: repeated division.', deeperExplanation: 'Divide by the base and record remainders from bottom to top.', examples: ['13 to base 2 -> 1101'] },
  { id: 'LC-312', type: 'Concept', text: 'Addition in Bases: carry when sum ≥ base.', deeperExplanation: 'Like decimal carry, but grouped by base.', examples: ['1+1=10 in binary'] },

  // TERM 2: FRACTIONS
  { id: 'LG-201', type: 'Glossary', text: 'Fraction – A part of a whole; numerator over denominator.', deeperExplanation: 'Represents division.', examples: ['3/4'] },
  { id: 'LG-202', type: 'Glossary', text: 'Proper Fraction – Numerator < denominator.', deeperExplanation: 'Value < 1.', examples: ['2/3'] },
  { id: 'LG-203', type: 'Glossary', text: 'Improper Fraction – Numerator ≥ denominator.', deeperExplanation: 'Value ≥ 1.', examples: ['5/4'] },
  { id: 'LG-204', type: 'Glossary', text: 'Mixed Number – Whole number + proper fraction.', deeperExplanation: 'Easier for large values.', examples: ['1 1/4'] },
  { id: 'LC-205', type: 'Concept', text: 'Addition: same denominator → add numerators.', examples: ['2/8 + 3/8 = 5/8'] },
  { id: 'LC-206', type: 'Concept', text: 'Addition: different denominators → find LCM.', deeperExplanation: 'Convert to equivalent fractions then add.', examples: ['1/3 + 1/4 -> 4/12 + 3/12 = 7/12'] },
  { id: 'LC-209', type: 'Concept', text: 'Multiplication: Top × Top, Bottom × Bottom.', examples: ['2/3 × 3/4 = 6/12 = 1/2'] },
  { id: 'LC-210', type: 'Concept', text: '“Of” means multiply.', examples: ['1/2 of 8 = 4'] },
  { id: 'LC-211', type: 'Concept', text: 'Division: Multiply by reciprocal.', deeperExplanation: 'Flip the second fraction.', examples: ['1/2 ÷ 1/4 = 1/2 × 4/1 = 2'] },
  { id: 'LC-212', type: 'Concept', text: 'BODMAS Rule', deeperExplanation: 'Brackets, Of, Division, Multiplication, Addition, Subtraction.', examples: ['1/2 + 1/4 × 2 = 1/2 + 1/2 = 1'] },

  // TERM 2: DECIMALS
  { id: 'LG-211', type: 'Glossary', text: 'Decimal – Fraction with base 10.', examples: ['0.1 = 1/10', '0.01 = 1/100'] },
  { id: 'LC-219', type: 'Concept', text: 'Addition: align decimal points.', examples: ['0.3 + 0.25 = 0.55'] },
  { id: 'LC-221', type: 'Concept', text: 'Multiplication: count decimal places.', deeperExplanation: 'Multiply as whole numbers, then place point.', examples: ['0.2 × 0.3 = 0.06 (2 places)'] },
  { id: 'LC-222', type: 'Concept', text: 'Division: move decimal point.', deeperExplanation: 'Make divisor a whole number.', examples: ['0.6 ÷ 0.2 = 6 ÷ 2 = 3'] },

  // TERM 3: MEASUREMENT
  { id: 'PQ-T3-001-C', type: 'Concept', text: 'Length: Standard unit is meter.', examples: ['1 km = 1000 m', '1 m = 100 cm'] },
  { id: 'PQ-T3-004-C', type: 'Formula', text: 'Area of Rectangle = Length × Width', examples: ['5m × 4m = 20 m²'] },
  { id: 'PQ-T3-005-C', type: 'Formula', text: 'Volume of Cuboid = Length × Width × Height', examples: ['V = l × w × h'] },
  { id: 'PQ-T3-007-C', type: 'Formula', text: 'Capacity: 1 Liter = 1000 mL', examples: ['0.5 L = 500 mL'] },
  { id: 'PQ-T3-010-C', type: 'Formula', text: 'Mass: 1 kg = 1000 g', examples: ['2.5 kg = 2500 g'] },

  // TERM 3: ALGEBRA
  { id: 'PQ-T3-013-C', type: 'Concept', text: 'Like Terms: Terms with same variable.', examples: ['3x + 2x = 5x', '2a + 3b (cannot add)'] },
  { id: 'PQ-T3-016-C', type: 'Concept', text: 'Substitution: Replace letter with number.', examples: ['If x=2, 3x = 6'] },
  { id: 'LC-319', type: 'Concept', text: 'Inequalities: < (less), > (greater), ≤ (less/equal).', examples: ['x > 5 means 6, 7, 8...'] },
  { id: 'LC-320', type: 'Concept', text: 'Solving Equations: Balance both sides.', examples: ['x + 4 = 10 -> x = 6'] }
];

// --- QUESTIONS DATABASE (Expanded with P7 Content) ---
const QUESTIONS_DB: Question[] = [
  // --- TERM 1: SETS ---
  { id: 'PQ-T1-001', text: 'Which of the following collections has a fixed, countable number of items?', options: ['Days in a week', 'Months in a year', 'Stars visible in the night sky', 'Positive whole numbers'], correctAnswer: 'Days in a week', difficulty: 'E', hint: 'Can you list them all?' },
  { id: 'PQ-T1-002', text: 'Identify the collection that never ends when you try to list all its members.', options: ['Letters in the English alphabet', 'Planets in our solar system', 'Natural numbers starting from 1', 'Colours on a rainbow'], correctAnswer: 'Natural numbers starting from 1', difficulty: 'E' },
  { id: 'PQ-T1-003', text: 'Determine whether the collection of all factors of 36 is finite or infinite.', options: ['Finite', 'Infinite', 'Cannot decide', 'Depends on the day'], correctAnswer: 'Finite', difficulty: 'M' },
  { id: 'PQ-T1-004', text: 'How many members does the empty collection contain?', options: ['1', '0', 'Infinite', 'Unknown'], correctAnswer: '0', difficulty: 'E' },
  { id: 'PQ-T1-005', text: 'A collection has 4 distinct items. How many different sub-collections (including empty and itself) are possible?', options: ['8', '16', '4', '15'], correctAnswer: '16', difficulty: 'M', hint: 'Use the formula 2^n' },
  { id: 'PQ-T1-006', text: 'Given set P = {red, blue, green}, which is a proper sub-collection of P?', options: ['{red, blue, green}', '{red, blue}', '{yellow}', '{red, blue, green, yellow}'], correctAnswer: '{red, blue}', difficulty: 'M' },
  { id: 'PQ-T1-007', text: 'A set contains 5 elements. How many proper sub-collections does it have?', options: ['31', '32', '30', '16'], correctAnswer: '31', difficulty: 'H' },
  { id: 'PQ-T1-009', text: 'Let X = {1, 3, 5, 7, 9} and Y = {3, 6, 9, 12}. What is X ∩ Y?', options: ['{1, 5, 7}', '{3, 9}', '{6, 12}', '{1, 3, 5, 6, 7, 9, 12}'], correctAnswer: '{3, 9}', difficulty: 'M' },
  { id: 'PQ-T1-010', text: 'A Venn diagram shows: only X = 5 items, both = 3 items, only Y = 4 items. Find the total in X ∪ Y.', options: ['12', '15', '9', '8'], correctAnswer: '12', difficulty: 'M' },
  { id: 'PQ-T1-011', text: '50 learners took a survey. 35 like juice, 28 like soda, 10 like neither. How many like both?', options: ['13', '23', '15', '5'], correctAnswer: '13', difficulty: 'H', hint: 'Total = A + B - Both + Neither' },
  { id: 'PQ-T1-014', text: 'From a diagram: only A = 4, both = 2, only B = 3. What is n(A ∪ B)?', options: ['9', '7', '5', '11'], correctAnswer: '9', difficulty: 'M' },
  { id: 'PQ-T1-021', text: 'The collection with no items is called:', options: ['Null set', 'Universal set', 'Singleton', 'Infinite set'], correctAnswer: 'Null set', difficulty: 'E' },
  { id: 'PQ-T1-027', text: 'Which is an example of a finite collection?', options: ['Planets around the sun', 'Grains of sand on a beach', 'Pages in a book', 'Clouds in the sky'], correctAnswer: 'Pages in a book', difficulty: 'E' },
  { id: 'PQ-T1-031', text: 'A set has 6 elements. How many sub-collections in total?', options: ['64', '32', '12', '6'], correctAnswer: '64', difficulty: 'M', hint: '2 to the power of 6' },
  { id: 'PQ-T1-033', text: 'The region belonging to A but not to B is written as:', options: ['A ∩ B', 'A ∪ B', 'A – B', 'B – A'], correctAnswer: 'A – B', difficulty: 'E' },
  { id: 'PQ-T1-041', text: 'The region outside both circles represents:', options: ['A ∪ B', 'A ∩ B', 'Neither A nor B', 'Both A and B'], correctAnswer: 'Neither A nor B', difficulty: 'E' },
  { id: 'PQ-T1-067', text: 'Disjoint sets have:', options: ['Common elements', 'No common elements', 'One inside other', 'Same size'], correctAnswer: 'No common elements', difficulty: 'E' },
  { id: 'PQ-T1-085', text: 'The number of subsets of a set with n elements is:', options: ['n', '2n', 'n²', '2ⁿ'], correctAnswer: '2ⁿ', difficulty: 'M' },
  { id: 'PQ-T1-093', text: '250 people, 140 drink tea, 120 drink coffee, 40 drink neither. How many drink both?', options: ['50', '60', '70', '30'], correctAnswer: '50', difficulty: 'H' },

  // --- TERM 1: NUMERACY ---
  { id: 'PQ-T1-N01', text: 'Write 456 in words.', options: ['Four five six', 'Four hundred fifty-six', 'Forty five six', 'Four hundred and six'], correctAnswer: 'Four hundred fifty-six', difficulty: 'E' },
  { id: 'PQ-T1-N02', text: 'What is the place value of 5 in 3,520?', options: ['Tens', 'Hundreds', 'Thousands', 'Units'], correctAnswer: 'Hundreds', difficulty: 'E' },
  { id: 'PQ-T1-N03', text: 'Convert 13 (base 10) to base 2.', options: ['1101', '1011', '1110', '1001'], correctAnswer: '1101', difficulty: 'M', hint: 'Divide by 2 and read remainders up.' },
  { id: 'PQ-T1-N04', text: 'What is the next number in the sequence: 1, 4, 9, 16, ...?', options: ['20', '24', '25', '36'], correctAnswer: '25', difficulty: 'M', hint: 'These are square numbers.' },
  { id: 'PQ-T1-N05', text: 'Prime factors of 12 are:', options: ['1, 12', '2, 3', '2, 2, 3', '3, 4'], correctAnswer: '2, 2, 3', difficulty: 'M' },
  { id: 'PQ-T1-N06', text: 'XIV in Hindu Arabic numerals is:', options: ['14', '16', '13', '24'], correctAnswer: '14', difficulty: 'E' },
  { id: 'PQ-T1-N07', text: 'Solve: 101 (base 2) + 11 (base 2) = ?', options: ['1000', '1100', '1110', '112'], correctAnswer: '1000', difficulty: 'H' },
  { id: 'LC-301', text: 'Which numeral represents the number seven?', options: ['5', '7', 'V', '10'], correctAnswer: '7', difficulty: 'E' },
  { id: 'LC-308', text: 'Base 5 uses which digits?', options: ['0-5', '1-5', '0-4', '0-9'], correctAnswer: '0-4', difficulty: 'E' },

  // --- TERM 2: FRACTIONS ---
  { id: 'PQ-T2-001', text: 'Which fraction shows one part out of four equal parts?', options: ['1/2', '1/3', '1/4', '3/4'], correctAnswer: '1/4', difficulty: 'E' },
  { id: 'PQ-T2-002', text: 'Write the fraction for three shaded parts out of five equal parts.', options: ['5/3', '5/5', '4/5', '3/5'], correctAnswer: '3/5', difficulty: 'E' },
  { id: 'PQ-T2-003', text: 'Which is larger: 2/3 or 3/5?', options: ['2/3', '3/5', 'Equal', 'Cannot tell'], correctAnswer: '2/3', difficulty: 'M', hint: 'Cross multiply to compare.' },
  { id: 'PQ-T2-004', text: 'What is an equivalent fraction to 1/2?', options: ['3/5', '3/6', '3/4', '5/8'], correctAnswer: '3/6', difficulty: 'E' },
  { id: 'PQ-T2-005', text: 'Simplify 6/8 to lowest terms.', options: ['3/4', '3/5', '2/4', '8/6'], correctAnswer: '3/4', difficulty: 'M' },
  { id: 'PQ-T2-007', text: 'Add: 1/5 + 2/5', options: ['3/5', '2/5', '3/10', '1/5'], correctAnswer: '3/5', difficulty: 'E' },
  { id: 'PQ-T2-008', text: 'Add: 1/3 + 1/4', options: ['7/12', '2/7', '5/12', '1/12'], correctAnswer: '7/12', difficulty: 'M' },
  { id: 'PQ-T2-009', text: 'Add: 2/5 + 3/8', options: ['16/40', '13/40', '31/40', '19/40'], correctAnswer: '31/40', difficulty: 'H' },
  { id: 'PQ-T2-010', text: 'Subtract: 4/7 – 2/7', options: ['2/7', '6/7', '2/14', '1/7'], correctAnswer: '2/7', difficulty: 'E' },
  { id: 'PQ-T2-013', text: 'What is 1/2 of 8?', options: ['4', '6', '2', '8'], correctAnswer: '4', difficulty: 'E' },
  { id: 'PQ-T2-028', text: 'Multiply: 2/3 × 3/4', options: ['1/2', '6/12', '5/7', '1/4'], correctAnswer: '1/2', difficulty: 'M' },
  { id: 'PQ-T2-029', text: 'Multiply: 4/5 × 10', options: ['8', '40/5', '4', '2'], correctAnswer: '8', difficulty: 'M' },
  { id: 'PQ-T2-031', text: 'Divide: 1/2 ÷ 1/4', options: ['2', '4', '1/8', '1'], correctAnswer: '2', difficulty: 'E' },
  { id: 'PQ-T2-034', text: 'Add mixed: 2 1/2 + 1 1/2', options: ['4', '3 1/2', '2 1/2', '5'], correctAnswer: '4', difficulty: 'M' },
  { id: 'PQ-T2-040', text: 'Multiply mixed: 2 1/2 × 2', options: ['5', '4', '2 1/2', '10'], correctAnswer: '5', difficulty: 'M' },

  // --- TERM 2: DECIMALS ---
  { id: 'PQ-T2-043', text: 'Write 0.3 as fraction.', options: ['3/10', '3/100', '1/3', '30/100'], correctAnswer: '3/10', difficulty: 'E' },
  { id: 'PQ-T2-044', text: 'Write 0.25 as fraction.', options: ['1/4', '25/10', '1/5', '2/5'], correctAnswer: '1/4', difficulty: 'E' },
  { id: 'PQ-T2-046', text: 'Add: 0.6 + 0.3', options: ['0.9', '0.09', '0.63', '9.0'], correctAnswer: '0.9', difficulty: 'E' },
  { id: 'PQ-T2-047', text: 'Add: 1.25 + 0.8', options: ['2.05', '2.5', '1.33', '2.13'], correctAnswer: '2.05', difficulty: 'M' },
  { id: 'PQ-T2-052', text: 'Multiply: 0.2 × 3', options: ['0.6', '6.0', '0.02', '0.3'], correctAnswer: '0.6', difficulty: 'E' },
  { id: 'PQ-T2-053', text: 'Multiply: 1.5 × 0.4', options: ['0.6', '6.0', '0.15', '1.9'], correctAnswer: '0.6', difficulty: 'M' },
  { id: 'PQ-T2-056', text: 'Divide: 3.6 ÷ 0.9', options: ['4', '0.4', '40', '3.6'], correctAnswer: '4', difficulty: 'M' },
  { id: 'PQ-T2-064', text: 'Write 3/5 as a decimal.', options: ['0.6', '0.5', '0.3', '3.5'], correctAnswer: '0.6', difficulty: 'E' },
  { id: 'PQ-T2-079', text: '0.1 + 0.2 =', options: ['0.3', '0.12', '0.03', '3'], correctAnswer: '0.3', difficulty: 'E' },
  { id: 'PQ-T2-080', text: '2.5 – 1.7 =', options: ['0.8', '1.8', '0.7', '3.2'], correctAnswer: '0.8', difficulty: 'M' },

  // --- TERM 3: MEASUREMENT ---
  { id: 'PQ-T3-001', text: 'What is the length of a standard pencil in centimeters?', options: ['15', '20', '10', '25'], correctAnswer: '15', difficulty: 'E' },
  { id: 'PQ-T3-002', text: 'Convert 1 meter to centimeters.', options: ['100', '10', '1000', '1'], correctAnswer: '100', difficulty: 'E' },
  { id: 'PQ-T3-003', text: 'Find the perimeter of a square with side 8 cm.', options: ['32 cm', '16 cm', '64 cm', '24 cm'], correctAnswer: '32 cm', difficulty: 'M' },
  { id: 'PQ-T3-004', text: 'What is the area of a rectangle 5 cm long and 3 cm wide?', options: ['15 cm²', '8 cm²', '20 cm²', '10 cm²'], correctAnswer: '15 cm²', difficulty: 'E' },
  { id: 'PQ-T3-005', text: 'Calculate the volume of a box 4 cm × 3 cm × 2 cm.', options: ['24 cm³', '9 cm³', '36 cm³', '18 cm³'], correctAnswer: '24 cm³', difficulty: 'M' },
  { id: 'PQ-T3-007', text: '1 liter = how many milliliters?', options: ['1000', '100', '10', '1'], correctAnswer: '1000', difficulty: 'E' },
  { id: 'PQ-T3-008', text: 'Capacity of a tank is 2.5 liters. In milliliters?', options: ['2500', '250', '25', '2.5'], correctAnswer: '2500', difficulty: 'M' },
  { id: 'PQ-T3-010', text: 'Mass of 1 kg = how many grams?', options: ['1000', '100', '10', '1'], correctAnswer: '1000', difficulty: 'E' },
  { id: 'PQ-T3-012', text: 'A bag weighs 150 g. How many bags for 2 kg?', options: ['13.33', '13', '14', '1.5'], correctAnswer: '13.33', difficulty: 'H' },
  { id: 'PQ-T3-202', text: 'What is the perimeter of a triangle with sides 5 cm, 6 cm, 7 cm?', options: ['18 cm', '11 cm', '12 cm', '30 cm'], correctAnswer: '18 cm', difficulty: 'E' },
  { id: 'PQ-T3-222', text: 'Convert 750 mL to liters.', options: ['0.75 L', '7.5 L', '75 L', '0.075 L'], correctAnswer: '0.75 L', difficulty: 'E' },

  // --- TERM 3: ALGEBRA ---
  { id: 'PQ-T3-013', text: 'Simplify 3x + 2x.', options: ['5x', 'x', '6x', '5x²'], correctAnswer: '5x', difficulty: 'E' },
  { id: 'PQ-T3-014', text: 'Simplify 4a - a + 3b.', options: ['3a + 3b', '3a + b', '5a + 3b', '3a'], correctAnswer: '3a + 3b', difficulty: 'M' },
  { id: 'PQ-T3-016', text: 'Substitute x = 2 in 3x + 1.', options: ['7', '5', '6', '3'], correctAnswer: '7', difficulty: 'E' },
  { id: 'PQ-T3-021', text: 'Solve 2x + 3 < 11 for x.', options: ['x < 4', 'x > 4', 'x = 4', 'x < 3'], correctAnswer: 'x < 4', difficulty: 'H' },
  { id: 'PQ-T3-026', text: 'Simplify 4(2b + 3) - 2b.', options: ['6b + 12', '8b + 12', '6b + 6', '10b'], correctAnswer: '6b + 12', difficulty: 'M' },
  { id: 'PQ-T3-031', text: 'Is 2x > 8 true for x = 5?', options: ['Yes', 'No', 'Equal', 'Cannot tell'], correctAnswer: 'Yes', difficulty: 'E' },
  { id: 'PQ-T3-043', text: 'Is 5x < 20 true for x = 3?', options: ['Yes', 'No', 'Equal', 'Greater'], correctAnswer: 'Yes', difficulty: 'E' },
  { id: 'PQ-T3-081', text: 'Solve 6z + 4 ≥ 22 for z.', options: ['z ≥ 3', 'z ≤ 3', 'z = 3', 'z < 3'], correctAnswer: 'z ≥ 3', difficulty: 'H' },
  { id: 'PQ-T3-125', text: 'Substitute u = 6, v = 4 in u - v + 2.', options: ['4', '2', '8', '0'], correctAnswer: '4', difficulty: 'M' },
  { id: 'PQ-T3-066', text: 'Substitute g = 3, h = 2 in g² - h².', options: ['5', '7', '9', '1'], correctAnswer: '5', difficulty: 'H' },

  // --- SUPER HARD / CHALLENGE ---
  { id: 'PQ-ME-317', text: 'If x + 1/x = 3, find x³ + 1/x³.', options: ['18', '27', '9', '36'], correctAnswer: '18', difficulty: 'H' },
  { id: 'PQ-ME-316', text: 'Find the smallest number divisible by all integers from 1 to 15 inclusive.', options: ['360360', '3603600', '36036', '3600'], correctAnswer: '360360', difficulty: 'H' }
];

// --- QUEST NODES (Mapped to Questions) ---
// EXPANDED PATH: 1 -> 36 Nodes
export const MATH_QUEST_PATH: QuestNode[] = [
  // --- TERM 1: SETS & NUMERACY ---
  {
    id: 101,
    title: "The Gate of Sets",
    topic: "Sets",
    subTopic: "Introduction",
    description: "Begin your journey by identifying collections.",
    position: 'center',
    status: 'unlocked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T1-001', 'PQ-T1-002', 'PQ-T1-003'].includes(q.id)),
    learningContent: CONTENT_DB.filter(c => ['LG-001', 'LG-002'].includes(c.id)),
    iconKey: 'Box'
  },
  {
    id: 102,
    title: "Finite Forest",
    topic: "Sets",
    subTopic: "Finite & Infinite",
    description: "Distinguish between countable and endless sets.",
    position: 'left',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T1-004', 'PQ-T1-027', 'PQ-T1-003'].includes(q.id)),
    learningContent: CONTENT_DB.filter(c => ['LG-002', 'LG-003'].includes(c.id)),
    iconKey: 'Trees'
  },
  {
    id: 103,
    title: "Subset Stream",
    topic: "Sets",
    subTopic: "Subsets",
    description: "Learn about groups within groups.",
    position: 'right',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T1-005', 'PQ-T1-006', 'PQ-T1-031'].includes(q.id)),
    learningContent: CONTENT_DB.filter(c => ['LG-004', 'LG-005', 'LG-017'].includes(c.id)),
    iconKey: 'Layers'
  },
  {
    id: 104,
    title: "Venn Village",
    topic: "Sets",
    subTopic: "Venn Diagrams",
    description: "Visualize relationships with circles.",
    position: 'center',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T1-009', 'PQ-T1-010', 'PQ-T1-033'].includes(q.id)),
    learningContent: CONTENT_DB.filter(c => ['LG-012', 'LG-009'].includes(c.id)),
    iconKey: 'Circles'
  },
  {
    id: 105,
    title: "Intersection Inn",
    topic: "Sets",
    subTopic: "Operations",
    description: "Master unions and intersections.",
    position: 'left',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T1-011', 'PQ-T1-014', 'PQ-T1-093'].includes(q.id)),
    learningContent: CONTENT_DB.filter(c => ['LG-010', 'LC-009'].includes(c.id)),
    iconKey: 'Combine'
  },
  {
    id: 106,
    title: "Checkpoint: Sets",
    topic: "Revision",
    subTopic: "Sets Mastery",
    description: "Prove your knowledge of Sets to advance.",
    position: 'center',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => q.id.startsWith('PQ-T1')),
    learningContent: [],
    iconKey: 'RefreshCcw'
  },
  {
    id: 107,
    title: "Place Value Port",
    topic: "Numeracy",
    subTopic: "Whole Numbers",
    description: "Understand the value of digits.",
    position: 'right',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T1-N01', 'PQ-T1-N02'].includes(q.id)),
    learningContent: CONTENT_DB.filter(c => ['LC-301', 'LC-302'].includes(c.id)),
    iconKey: 'Hash'
  },
  {
    id: 108,
    title: "Roman Ruins",
    topic: "Numeracy",
    subTopic: "Roman Numerals",
    description: "Decipher ancient numbers.",
    position: 'left',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T1-N06'].includes(q.id)),
    learningContent: CONTENT_DB.filter(c => ['LC-307'].includes(c.id)),
    iconKey: 'Landmark'
  },
  {
    id: 109,
    title: "Binary Base",
    topic: "Numeracy",
    subTopic: "Number Bases",
    description: "Speak the language of computers.",
    position: 'center',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T1-N03', 'LC-308'].includes(q.id)),
    learningContent: CONTENT_DB.filter(c => ['LC-308', 'LC-310'].includes(c.id)),
    iconKey: 'Binary'
  },
  {
    id: 110,
    title: "Operation Outpost",
    topic: "Numeracy",
    subTopic: "Base Operations",
    description: "Add and subtract in different bases.",
    position: 'right',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T1-N07'].includes(q.id)),
    learningContent: CONTENT_DB.filter(c => ['LC-312'].includes(c.id)),
    iconKey: 'Calculator'
  },
  {
    id: 111,
    title: "Pattern Plateau",
    topic: "Numeracy",
    subTopic: "Sequences",
    description: "Find the missing numbers.",
    position: 'left',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T1-N04'].includes(q.id)),
    learningContent: [],
    iconKey: 'TrendingUp'
  },
  {
    id: 112,
    title: "Checkpoint: Numeracy",
    topic: "Revision",
    subTopic: "Numbers Mastery",
    description: "Review everything about numbers.",
    position: 'center',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => q.id.startsWith('PQ-T1-N')),
    learningContent: [],
    iconKey: 'RefreshCcw'
  },

  // --- TERM 2: FRACTIONS & DECIMALS ---
  {
    id: 201,
    title: "Fraction Fields",
    topic: "Fractions",
    subTopic: "Concepts",
    description: "Identify parts of a whole.",
    position: 'right',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T2-001', 'PQ-T2-002'].includes(q.id)),
    learningContent: CONTENT_DB.filter(c => ['LG-201', 'LG-202'].includes(c.id)),
    iconKey: 'PieChart'
  },
  {
    id: 202,
    title: "Equivalent Estuary",
    topic: "Fractions",
    subTopic: "Equivalence",
    description: "Find fractions with the same value.",
    position: 'center',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T2-004', 'PQ-T2-005'].includes(q.id)),
    learningContent: [],
    iconKey: 'Scale'
  },
  {
    id: 203,
    title: "Improper Island",
    topic: "Fractions",
    subTopic: "Types",
    description: "Handle top-heavy fractions.",
    position: 'left',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T2-034', 'PQ-T2-040'].includes(q.id)),
    learningContent: CONTENT_DB.filter(c => ['LG-203', 'LG-204'].includes(c.id)),
    iconKey: 'AlertTriangle'
  },
  {
    id: 204,
    title: "Addition Ascent",
    topic: "Fractions",
    subTopic: "Adding",
    description: "Combine fractions together.",
    position: 'center',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T2-007', 'PQ-T2-008', 'PQ-T2-009'].includes(q.id)),
    learningContent: CONTENT_DB.filter(c => ['LC-205', 'LC-206'].includes(c.id)),
    iconKey: 'PlusCircle'
  },
  {
    id: 205,
    title: "Subtraction Slope",
    topic: "Fractions",
    subTopic: "Subtracting",
    description: "Take away fractional parts.",
    position: 'right',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T2-010'].includes(q.id)),
    learningContent: [],
    iconKey: 'MinusCircle'
  },
  {
    id: 206,
    title: "Multiplication Mine",
    topic: "Fractions",
    subTopic: "Multiplying",
    description: "Scale fractions up and down.",
    position: 'left',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T2-028', 'PQ-T2-029', 'PQ-T2-013'].includes(q.id)),
    learningContent: CONTENT_DB.filter(c => ['LC-209', 'LC-210'].includes(c.id)),
    iconKey: 'X'
  },
  {
    id: 207,
    title: "Division Dungeon",
    topic: "Fractions",
    subTopic: "Dividing",
    description: "Flip and multiply to divide.",
    position: 'center',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T2-031'].includes(q.id)),
    learningContent: CONTENT_DB.filter(c => ['LC-211'].includes(c.id)),
    iconKey: 'Divide'
  },
  {
    id: 208,
    title: "Checkpoint: Fractions",
    topic: "Revision",
    subTopic: "Fractions Mastery",
    description: "Prove you are a Fraction Master.",
    position: 'right',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => q.id.startsWith('PQ-T2')),
    learningContent: [],
    iconKey: 'RefreshCcw'
  },
  {
    id: 209,
    title: "Decimal Dunes",
    topic: "Decimals",
    subTopic: "Concepts",
    description: "Enter the world of base-10 fractions.",
    position: 'left',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T2-043', 'PQ-T2-044'].includes(q.id)),
    learningContent: CONTENT_DB.filter(c => ['LG-211'].includes(c.id)),
    iconKey: 'CircleDot'
  },
  {
    id: 210,
    title: "Point Precise",
    topic: "Decimals",
    subTopic: "Operations",
    description: "Align the dots to succeed.",
    position: 'center',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T2-046', 'PQ-T2-047', 'PQ-T2-079', 'PQ-T2-080'].includes(q.id)),
    learningContent: CONTENT_DB.filter(c => ['LC-219'].includes(c.id)),
    iconKey: 'Target'
  },
  {
    id: 211,
    title: "Multiplying Oasis",
    topic: "Decimals",
    subTopic: "Adv Operations",
    description: "Multiply and divide decimals.",
    position: 'right',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T2-052', 'PQ-T2-053', 'PQ-T2-056', 'PQ-T2-064'].includes(q.id)),
    learningContent: CONTENT_DB.filter(c => ['LC-221', 'LC-222'].includes(c.id)),
    iconKey: 'Asterisk'
  },

  // --- TERM 3: MEASUREMENT & ALGEBRA ---
  {
    id: 301,
    title: "Metric Meadow",
    topic: "Measurement",
    subTopic: "Length",
    description: "Measure the world in meters.",
    position: 'left',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T3-001', 'PQ-T3-002'].includes(q.id)),
    learningContent: CONTENT_DB.filter(c => ['PQ-T3-001-C'].includes(c.id)),
    iconKey: 'Ruler'
  },
  {
    id: 302,
    title: "Perimeter Path",
    topic: "Measurement",
    subTopic: "Perimeter",
    description: "Walk around the edges.",
    position: 'center',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T3-003', 'PQ-T3-202'].includes(q.id)),
    learningContent: [],
    iconKey: 'Square'
  },
  {
    id: 303,
    title: "Area Arena",
    topic: "Measurement",
    subTopic: "Area",
    description: "Calculate the space inside.",
    position: 'right',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T3-004'].includes(q.id)),
    learningContent: CONTENT_DB.filter(c => ['PQ-T3-004-C'].includes(c.id)),
    iconKey: 'Grid'
  },
  {
    id: 304,
    title: "Volume Volcano",
    topic: "Measurement",
    subTopic: "Volume",
    description: "Fill up the 3D shapes.",
    position: 'left',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T3-005'].includes(q.id)),
    learningContent: CONTENT_DB.filter(c => ['PQ-T3-005-C'].includes(c.id)),
    iconKey: 'Box'
  },
  {
    id: 305,
    title: "Capacity Canal",
    topic: "Measurement",
    subTopic: "Liquids",
    description: "Convert liters and milliliters.",
    position: 'center',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T3-007', 'PQ-T3-008', 'PQ-T3-222'].includes(q.id)),
    learningContent: CONTENT_DB.filter(c => ['PQ-T3-007-C'].includes(c.id)),
    iconKey: 'Droplet'
  },
  {
    id: 306,
    title: "Mass Mountain",
    topic: "Measurement",
    subTopic: "Weight",
    description: "Weigh grams and kilograms.",
    position: 'right',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T3-010', 'PQ-T3-012'].includes(q.id)),
    learningContent: CONTENT_DB.filter(c => ['PQ-T3-010-C'].includes(c.id)),
    iconKey: 'Weight'
  },
  {
    id: 307,
    title: "Checkpoint: Measure",
    topic: "Revision",
    subTopic: "Measurement Mastery",
    description: "Review length, area, and volume.",
    position: 'left',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => q.id.startsWith('PQ-T3-00') || q.id.startsWith('PQ-T3-2')),
    learningContent: [],
    iconKey: 'RefreshCcw'
  },
  {
    id: 308,
    title: "Algebra Alps",
    topic: "Algebra",
    subTopic: "Expressions",
    description: "Simplify the unknowns.",
    position: 'center',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T3-013', 'PQ-T3-014'].includes(q.id)),
    learningContent: CONTENT_DB.filter(c => ['PQ-T3-013-C'].includes(c.id)),
    iconKey: 'Variable'
  },
  {
    id: 309,
    title: "Substitution Station",
    topic: "Algebra",
    subTopic: "Solving",
    description: "Replace letters with numbers.",
    position: 'right',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T3-016', 'PQ-T3-125', 'PQ-T3-066'].includes(q.id)),
    learningContent: CONTENT_DB.filter(c => ['PQ-T3-016-C'].includes(c.id)),
    iconKey: 'Replace'
  },
  {
    id: 310,
    title: "Inequality Island",
    topic: "Algebra",
    subTopic: "Logic",
    description: "Solve greater than and less than.",
    position: 'center',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => ['PQ-T3-021', 'PQ-T3-031', 'PQ-T3-043', 'PQ-T3-081'].includes(q.id)),
    learningContent: CONTENT_DB.filter(c => ['LC-319'].includes(c.id)),
    iconKey: 'ArrowLeftRight'
  },
  {
    id: 311,
    title: "Algebra Apex",
    topic: "Revision",
    subTopic: "Algebra Mastery",
    description: "The final test before the castle.",
    position: 'left',
    status: 'locked',
    questions: QUESTIONS_DB.filter(q => q.id.startsWith('PQ-T3')),
    learningContent: [],
    iconKey: 'Zap'
  },

  // --- ENDGAME ---
  {
    id: 400,
    title: "The Final Kingdom",
    topic: "Mastery",
    subTopic: "PLE Final Exam",
    description: "The ultimate challenge covering all of P7 Math.",
    position: 'center',
    status: 'locked',
    questions: QUESTIONS_DB, 
    learningContent: [],
    iconKey: 'Crown'
  }
];

export const getNextNodeId = (currentId: number): number | null => {
  const index = MATH_QUEST_PATH.findIndex(n => n.id === currentId);
  if (index >= 0 && index < MATH_QUEST_PATH.length - 1) {
    return MATH_QUEST_PATH[index + 1].id;
  }
  return null;
}