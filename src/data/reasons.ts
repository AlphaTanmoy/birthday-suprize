export interface Reason {
  id: number;
  emoji: string;
  title: string;
  description: string;
}

export const reasons: Reason[] = [
  {
    id: 1,
    emoji: "😊",
    title: "Your Smile",
    description: "Because your smile can make even an ordinary day beautiful.",
  },
  {
    id: 2,
    emoji: "💖",
    title: "Your Heart",
    description: "Because you have a beautiful heart and a way of making people feel special.",
  },
  {
    id: 3,
    emoji: "🌸",
    title: "Your Personality",
    description: "Because being yourself is one of the most wonderful things about you.",
  },
  {
    id: 4,
    emoji: "🥰",
    title: "The Little Things",
    description: "Because even the smallest moments with you become precious memories.",
  },
  {
    id: 5,
    emoji: "✨",
    title: "Your Energy",
    description: "Because you bring your own special sparkle wherever you go.",
  },
  {
    id: 6,
    emoji: "❤️",
    title: "Simply You",
    description: "Because there is no one else quite like you, and that's what makes you special.",
  },
];