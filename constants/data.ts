import { PassportStop, MemoryCard, StatItem, QuizQuestion, RandomMemory } from "@/types";

export const PASSPORT_STOPS: PassportStop[] = [
  { id: "welcome", label: "Boarding", emoji: "👋" },
  { id: "loading", label: "Takeoff", emoji: "🛫" },
  { id: "warning", label: "Turbulence", emoji: "⚠️" },
  { id: "reasons", label: "Confessions", emoji: "😅" },
  { id: "gallery", label: "Memory Lane", emoji: "📸" },
  { id: "stats", label: "The Numbers", emoji: "📊" },
  { id: "generator", label: "Time Machine", emoji: "🎲" },
  { id: "quiz", label: "The Quiz", emoji: "🧠" },
  { id: "promise", label: "The Pact", emoji: "🤝" },
  { id: "final", label: "Landing", emoji: "🌟" },
];

export const WARNING_ITEMS: string[] = [
  "Unlimited cringe, no refunds",
  "Too many memories to fit on one page",
  "Bad jokes, told with full confidence",
  "One (1) certified idiot friendship",
];

export const REASONS_YOURE_ANNOYING: { text: string; emoji: string }[] = [
  { text: "Replies to texts three days late", emoji: "📵" },
  { text: "Bullies me for sport, not survival", emoji: "😤" },
  { text: "Steals fries and calls it a 'tax'", emoji: "🍟" },
  { text: "Makes fun of me in front of people", emoji: "🎭" },
  { text: "Acts completely innocent right after", emoji: "😇" },
];

export const MEMORY_GALLERY: MemoryCard[] = [
  {
    id: "m1",
    
    title: "Main Character Energy 😎",
    subtitle: "Looking innocent while secretly planning absolute chaos.",
    emoji: "🎩",
    image: "/gifs/smart1.gif",
  },
  {
    id: "m2",
    title: "Always Had My Back 🤍",
    subtitle: "No matter what happened, I always knew you were there.",
    emoji: "🤗",
    image: "/gifs/hug.gif",
  },
  {
    id: "m3",
    title: "Randomly Appearing ✨",
    subtitle: "You somehow make an ordinary day feel better just by showing up.",
    emoji: "👋",
    image: "/gifs/hi.gif",
  },
  {
    id: "m4",
    title: "When Life Gets Tough 🥺",
    subtitle: "Even on difficult days, our friendship stayed strong.",
    emoji: "💙",
    image: "/gifs/sad.gif",
  },
  {
    id: "m5",
    title: "Waiting for Your Reply 😂",
    subtitle: "Last seen... 4 hours ago. Worth the wait though.",
    emoji: "🪟",
    image: "/gifs/window.gif",
  },
  //  {
  //    id: "m6",
  //    title: "Certified Bestie Affection 😂",
  //    subtitle: "Don't overthink it... this is just how our friendship works 🤝",
  //    emoji: "😘",
  //    image: "/gifs/kiss.gif",
  //  },
  {
  id: "m7",
  title: "Too Cool for This World 😌",
  subtitle: "Confidence level: 1000%. Humility level: still loading...",
  emoji: "😎",
  image: "/gifs/handsome.gif",
},
];
export const FRIENDSHIP_STATS: StatItem[] = [
  {
    label: "Days Together",
    value: "Every Day",
    emoji: "📅",
    subtitle: "Why count them when every day became a memory?",
    count: false,
  },
  {
    label: "Laughs Shared",
    value: "∞",
    emoji: "😂",
    subtitle: "Still laughing... still counting.",
    count: false,
  },
  {
    label: "Arguments",
    value: 37,
    emoji: "🍕",
    subtitle: "Every one ended with snacks or memes.",
    count: true,
  },
  {
    label: "Memes Sent",
    value: "∞",
    emoji: "🖼️",
    subtitle: "Our meme folder deserves its own cloud storage.",
    count: false,
  },
  {
    label: "Late Replies",
    value: 412,
    emoji: "⏰",
    subtitle: "Late replies, never late friendship.",
    count: true,
  },
  {
    label: "Inside Jokes",
    value: "∞",
    emoji: "🤭",
    subtitle: "Nobody else will ever understand.",
    count: false,
  },
];

export const RANDOM_MEMORIES: RandomMemory[] = [
  { text: "That one road trip playlist we played on repeat until it stopped being funny.", emoji: "🎶" },
  { text: "The group project where you did nothing and still took credit.", emoji: "📚" },
  { text: "The time we planned to leave 'early' and left four hours late.", emoji: "🚪" },
  { text: "That restaurant we walked out of because the wait was 'too long' (12 minutes).", emoji: "🍜" },
  { text: "The voice note that was 4 minutes of pure nonsense.", emoji: "🎙️" },
  { text: "The costume idea that seemed great until we were actually wearing it.", emoji: "🎃" },
  { text: "That rainy day we still insisted on going outside for 'the vibes'.", emoji: "☔" },
  { text: "The nickname that started as a joke and never left.", emoji: "🏷️" },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  { question: "Who's more annoying?", answers: ["Me", "You", "Both, obviously"] },
  { question: "Who's always right?", answers: ["You", "Obviously you", "Still you"] },
  { question: "Who starts the inside jokes?", answers: ["You", "Also you", "It's always you"] },
  { question: "Who owes who a meal?", answers: ["Me", "You", "We're both broke"] },
];

export const KEYBOARD_SHORTCUT_MESSAGES: Record<string, string> = {
  b: "BESTIEEEEEEE 🎉",
  h: "Sending a virtual hug 🤗",
  m: "Here's a random meme placeholder 🖼️",
};

export const FINAL_MESSAGE_LINES: string[] = [
  "Life became better the day you became my bestie.",
  "Thank you for always being you.",
  "Keep smiling, keep shining, and keep being amazing.",
  "Stay happy, keep smiling, and never change.",
  "Stay my Besties forever. ❤️🤝",
];