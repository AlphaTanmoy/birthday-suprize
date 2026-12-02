
export interface Memory {
  id: number;
  image: string;
  caption: string;
  date?: string;
}

export const memories: Memory[] = [
  {
    id: 1,
    image: "/assets/memories/img3.jpeg",
    caption: "A beautiful moment worth remembering ❤️",
    date: "Our First Memory",
  },
  {
    id: 2,
    image: "/assets/memories/img2.jpeg",
    caption: "Every moment becomes special with you! 🥰",
    date: "Precious Moments",
  },
  {
    id: 3,
    image: "/assets/memories/img4.jpeg",
    caption: "And here's to many more memories together! 💖",
    date: "Forever Memories",
  },
];
