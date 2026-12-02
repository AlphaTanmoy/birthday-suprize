export interface GalleryPhoto {
  id: number;
  image: string;
  caption: string;
  rotation: number;
}

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: 1,
    image: "/assets/images/img1.jpeg",
    caption: "A moment to remember ❤️",
    rotation: -3,
  },
  {
    id: 2,
    image: "/assets/images/img5.jpeg",
    caption: "Your beautiful smile!",
    rotation: 2,
  },
  {
    id: 3,
    image: "/assets/images/img7.jpeg",
    caption: "Little moments, big memories",
    rotation: -2,
  },
  {
    id: 4,
    image: "/assets/images/img8.jpeg",
    caption: "Happiness looks like this!",
    rotation: 3,
  },
  {
    id: 5,
    image: "/assets/images/img9.jpeg",
    caption: "Another favourite memory",
    rotation: -2,
  },
  {
    id: 6,
    image: "/assets/images/img10.jpeg",
    caption: "Forever worth remembering ❤️",
    rotation: 2,
  },
];