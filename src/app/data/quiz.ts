export type Element = 'fire' | 'water' | 'air' | 'earth';

export interface Answer {
  text: string;
  element: Element;
  emoji: string;
}

export interface Question {
  id: number;
  text: string;
  answers: Answer[];
}

export const questions: Question[] = [
  {
    id: 1,
    text: "You arrive at the festival, what do you do first?",
    answers: [
      { text: "Check the vibe", element: 'water', emoji: '💧' },
      { text: "Find your spot and settle", element: 'earth', emoji: '🌿' },
      { text: "Explore everywhere like a lost tourist", element: 'air', emoji: '💨' },
      { text: "Run to the stage like it's urgent", element: 'fire', emoji: '🔥' },
    ],
  },
  {
    id: 2,
    text: "Your natural energy is like…",
    answers: [
      { text: "Chill but drama possible", element: 'water', emoji: '💧' },
      { text: "Nothing moves you (not even 40°)", element: 'earth', emoji: '🌿' },
      { text: "Everywhere, never in the same place", element: 'air', emoji: '💨' },
      { text: "Battery but 200% intensity", element: 'fire', emoji: '🔥' },
    ],
  },
  {
    id: 3,
    text: "If your soul was a landscape:",
    answers: [
      { text: "Moonlight reflecting quietly", element: 'water', emoji: '💧' },
      { text: "Zen desert version \"don't talk to me\"", element: 'earth', emoji: '🌿' },
      { text: "Sky clouds + weird ideas", element: 'air', emoji: '💨' },
      { text: "Full August sun with no sunscreen", element: 'fire', emoji: '🔥' },
    ],
  },
  {
    id: 4,
    text: "At a party you're the one who:",
    answers: [
      { text: "Laughing at everything for no reason", element: 'water', emoji: '💧' },
      { text: "Just chilling in one spot", element: 'earth', emoji: '🌿' },
      { text: "Disappears then comes back with 5 new friends", element: 'air', emoji: '💨' },
      { text: "Starts \"ARE WE MOVING OR WHAT??\" every 10 min", element: 'fire', emoji: '🔥' },
    ],
  },
  {
    id: 5,
    text: "Your relationship with music:",
    answers: [
      { text: "Eyes closed, living the moment", element: 'water', emoji: '💧' },
      { text: "You nod seriously like a DJ", element: 'earth', emoji: '🌿' },
      { text: "You dance weirdly but with confidence", element: 'air', emoji: '💨' },
      { text: "You jump like the floor insulted you", element: 'fire', emoji: '🔥' },
    ],
  },
  {
    id: 6,
    text: "You make decisions with:",
    answers: [
      { text: "Your heart first, logic later", element: 'water', emoji: '💧' },
      { text: "A mental Excel sheet", element: 'earth', emoji: '🌿' },
      { text: "Your mystical kinda weird intuition", element: 'air', emoji: '💨' },
      { text: "Let's go, we'll see what happens", element: 'fire', emoji: '🔥' },
    ],
  },
  {
    id: 7,
    text: "Your festival outfit:",
    answers: [
      { text: "Take a Pinterest look and bring it to life", element: 'water', emoji: '💧' },
      { text: "Simple but clean", element: 'earth', emoji: '🌿' },
      { text: "No one understands today, trend tomorrow", element: 'air', emoji: '💨' },
      { text: "Full main character energy", element: 'fire', emoji: '🔥' },
    ],
  },
  {
    id: 8,
    text: "Your bag contains:",
    answers: [
      { text: "Snacks + random useful stuff", element: 'water', emoji: '💧' },
      { text: "Powerbank + everything organized", element: 'earth', emoji: '🌿' },
      { text: "Random unexplained objects", element: 'air', emoji: '💨' },
      { text: "Nothing. You live dangerously.", element: 'fire', emoji: '🔥' },
    ],
  },
  {
    id: 9,
    text: "What you're really looking for at the festival:",
    answers: [
      { text: "Connections + soft memories", element: 'water', emoji: '💧' },
      { text: "Peace + not too much chaos", element: 'earth', emoji: '🌿' },
      { text: "Adventure + \"you never know\"", element: 'air', emoji: '💨' },
      { text: "Adrenaline + losing 3% of your hearing", element: 'fire', emoji: '🔥' },
    ],
  },
  {
    id: 10,
    text: "Your festival energy:",
    answers: [
      { text: "Super chill", element: 'water', emoji: '💧' },
      { text: "Easy going", element: 'earth', emoji: '🌿' },
      { text: "Chaotic fun", element: 'air', emoji: '💨' },
      { text: "Full energy", element: 'fire', emoji: '🔥' },
    ],
  },
  {
    id: 11,
    text: "Your role in the group:",
    answers: [
      { text: "Free therapist", element: 'water', emoji: '💧' },
      { text: "Responsible parent", element: 'earth', emoji: '🌿' },
      { text: "Permanent tourist", element: 'air', emoji: '💨' },
      { text: "War chief", element: 'fire', emoji: '🔥' },
    ],
  },
  {
    id: 12,
    text: "At the end of the night you want to be:",
    answers: [
      { text: "Emotionally fulfilled", element: 'water', emoji: '💧' },
      { text: "Proud you survived", element: 'earth', emoji: '🌿' },
      { text: "Inspired + wild ideas", element: 'air', emoji: '💨' },
      { text: "Destroyed but legendary.", element: 'fire', emoji: '🔥' },
    ],
  },
];

export const elementData = {
  fire: {
    name: 'FIRE',
    tagline: 'You are Fire',
    description: "You bring the heat! Your energy is magnetic, bold, and unapologetically passionate. You light up every space you enter.",
    traits: [
      { emoji: '🔥', text: 'High Energy' },
      { emoji: '✨', text: 'Bold & Confident' },
      { emoji: '❤️', text: 'Passionate Vibes' },
    ],
    colors: {
      primary: '#A8185C',
      secondary: '#D4781A',
      tertiary: '#7A0E3F',
    },
    gradient: 'linear-gradient(to bottom, #A8185C, #D4781A, #7A0E3F, #1A1A1A)',
    powerColors: ['#A8185C', '#D4781A', '#7A0E3F', '#E05090', '#F0A050', '#FFFFFF'],
    outfitEssentials: [
      { name: 'Bold Prints', emoji: '🔥' },
      { name: 'Statement Pieces', emoji: '👗' },
      { name: 'Metallic Accents', emoji: '✨' },
      { name: 'High Energy Shoes', emoji: '👟' },
      { name: 'Layered Jewelry', emoji: '💎' },
      { name: 'Vibrant Accessories', emoji: '🎭' },
    ],
    styleKeywords: ['Bold', 'Energetic', 'Magenta', 'Metallic', 'Statement-Making', 'Confident', 'Dynamic', 'Fierce'],
  },
  water: {
    name: 'WATER',
    tagline: 'You are Water',
    description: "You flow with effortless grace. Deep, intuitive, and emotionally connected, you create ripples of genuine connection.",
    traits: [
      { emoji: '💧', text: 'Flowing Energy' },
      { emoji: '🌊', text: 'Deep & Intuitive' },
      { emoji: '✨', text: 'Emotionally Connected' },
    ],
    colors: {
      primary: '#00E5F0',
      secondary: '#2D7D6F',
      tertiary: '#006E7A',
    },
    gradient: 'linear-gradient(to bottom, #00E5F0, #2D7D6F, #006E7A, #0A1A1A)',
    powerColors: ['#00E5F0', '#2D7D6F', '#80F0E8', '#B0FAFA', '#A0D8D0', '#FFFFFF'],
    outfitEssentials: [
      { name: 'Flowy Fabrics', emoji: '💧' },
      { name: 'Iridescent Materials', emoji: '✨' },
      { name: 'Ocean Jewelry', emoji: '🐚' },
      { name: 'Sandals', emoji: '👡' },
      { name: 'Lightweight Layers', emoji: '🌊' },
      { name: 'Crystal Accessories', emoji: '💎' },
    ],
    styleKeywords: ['Ethereal', 'Flowing', 'Cyan', 'Iridescent', 'Ocean-Inspired', 'Graceful', 'Shimmery', 'Fluid'],
  },
  air: {
    name: 'AIR',
    tagline: 'You are Air',
    description: "You're the breeze that lifts everyone higher. Free-spirited, social, and endlessly curious, you bring lightness wherever you go.",
    traits: [
      { emoji: '🌪️', text: 'Free-Spirited' },
      { emoji: '☁️', text: 'Light & Social' },
      { emoji: '✨', text: 'Endless Curiosity' },
    ],
    colors: {
      primary: '#5B1DB8',
      secondary: '#8B5CF6',
      tertiary: '#A78BDA',
    },
    gradient: 'linear-gradient(to bottom, #5B1DB8, #8B5CF6, #A78BDA, #1A1A2E)',
    powerColors: ['#5B1DB8', '#8B5CF6', '#A78BDA', '#C4A8F0', '#DDD0FA', '#FFFFFF'],
    outfitEssentials: [
      { name: 'Airy Fabrics', emoji: '💨' },
      { name: 'Violet Tones', emoji: '🌸' },
      { name: 'Feather Details', emoji: '🪶' },
      { name: 'Light Footwear', emoji: '👟' },
      { name: 'Loose Silhouettes', emoji: '👕' },
      { name: 'Delicate Jewelry', emoji: '✨' },
    ],
    styleKeywords: ['Whimsical', 'Violet', 'Purple', 'Breezy', 'Playful', 'Ethereal', 'Free-Flowing', 'Delicate'],
  },
  earth: {
    name: 'EARTH',
    tagline: 'You are Earth',
    description: "You're the foundation everyone grounds to. Authentic, steady, and deeply connected to what matters most.",
    traits: [
      { emoji: '🌿', text: 'Grounded Energy' },
      { emoji: '🪨', text: 'Authentic & Steady' },
      { emoji: '🌍', text: 'Deeply Connected' },
    ],
    colors: {
      primary: '#2D7D6F',
      secondary: '#D4781A',
      tertiary: '#1A5248',
    },
    gradient: 'linear-gradient(to bottom, #2D7D6F, #D4781A, #1A5248, #1A1A1A)',
    powerColors: ['#2D7D6F', '#D4781A', '#1A5248', '#5DB8A0', '#F0A050', '#FFFFFF'],
    outfitEssentials: [
      { name: 'Natural Fabrics', emoji: '🌿' },
      { name: 'Teal & Orange', emoji: '🟤' },
      { name: 'Wood Accessories', emoji: '🪵' },
      { name: 'Sturdy Footwear', emoji: '🥾' },
      { name: 'Layered Textures', emoji: '🧶' },
      { name: 'Stone Jewelry', emoji: '💎' },
    ],
    styleKeywords: ['Grounded', 'Natural', 'Teal', 'Authentic', 'Textured', 'Organic', 'Warm', 'Rustic'],
  },
};