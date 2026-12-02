
export interface ErrorContent {
  gif: string;
  emoji: string;
  message: string;
  subtitle: string;
}

export const errorContents: ErrorContent[] = [
  {
    gif: "/assets/gifs/s5.gif",
    emoji: "😡",
    message: "HOW DARE YOU!",
    subtitle: "You really clicked NO?!",
  },
  {
    gif: "/assets/gifs/s12.gif",
    emoji: "😭",
    message: "WAIT A MINUTE!",
    subtitle: "That wasn't the right answer!",
  },
  {
    gif: "/assets/gifs/s9.gif",
    emoji: "🥺",
    message: "PLEASE THINK AGAIN!",
    subtitle: "I worked hard on this surprise!",
  },
  {
    gif: "/assets/gifs/s7.gif",
    emoji: "😤",
    message: "NO IS NOT AN OPTION!",
    subtitle: "Come on, give it another try!",
  },
  {
    gif: "/assets/gifs/s5.gif",
    emoji: "🙄",
    message: "EXCUSE ME?!",
    subtitle: "I think you clicked the wrong button!",
  },
  {
    gif: "/assets/gifs/s4.gif",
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
