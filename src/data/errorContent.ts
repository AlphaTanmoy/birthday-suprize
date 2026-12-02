
export interface ErrorContent {
  gif: string;
  emoji: string;
  message: string;
  subtitle: string;
}

export const errorContents: ErrorContent[] = [
  {
    gif: "/assets/gifs/angry-1.gif",
    emoji: "😡",
    message: "HOW DARE YOU!",
    subtitle: "You really clicked NO?!",
  },
  {
    gif: "/assets/gifs/angry-2.gif",
    emoji: "😭",
    message: "WAIT A MINUTE!",
    subtitle: "That wasn't the right answer!",
  },
  {
    gif: "/assets/gifs/angry-3.gif",
    emoji: "🥺",
    message: "PLEASE THINK AGAIN!",
    subtitle: "I worked hard on this surprise!",
  },
  {
    gif: "/assets/gifs/angry-4.gif",
    emoji: "😤",
    message: "NO IS NOT AN OPTION!",
    subtitle: "Come on, give it another try!",
  },
  {
    gif: "/assets/gifs/angry-5.gif",
    emoji: "🙄",
    message: "EXCUSE ME?!",
    subtitle: "I think you clicked the wrong button!",
  },
  {
    gif: "/assets/gifs/angry-6.gif",
    emoji: "🥹",
    message: "ONE MORE CHANCE?",
    subtitle: "Please say YES this time!",
  },
];

export function getRandomErrorContent(
  previousIndex: number = -1
): number {
  if (errorContents.length <= 1) return 0;

  let nextIndex: number;

  do {
    nextIndex = Math.floor(
      Math.random() * errorContents.length
    );
  } while (nextIndex === previousIndex);

  return nextIndex;
}
