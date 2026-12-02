export interface Gift {
  id: number;
  title: string;
  image: string;
  emoji: string;
  description: string;
}

export const gifts: Gift[] = [
  {
    id: 1,
    title: "First Surprise",
    image: "/assets/images/gifts/gift-1.svg",
    emoji: "💝",
    description: "A little surprise just for you!",
  },
  {
    id: 2,
    title: "Second Surprise",
    image: "/assets/images/gifts/gift-2.svg",
    emoji: "🌹",
    description: "Because you deserve something special!",
  },
  {
    id: 3,
    title: "Third Surprise",
    image: "/assets/images/gifts/gift-3.svg",
    emoji: "🎀",
    description: "And here's one more reason to smile!",
  },
];