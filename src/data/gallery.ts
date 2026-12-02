export interface GalleryPhoto {
  id: number;
  image: string;
  caption: string;
  rotation: number;
}

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: 1,
    image: "/assets/images/gallery/photo-1.svg",
    caption: "A moment to remember ❤️",
    rotation: -3,
  },
  {
    id: 2,
    image: "/assets/images/gallery/photo-2.svg",
    caption: "Your beautiful smile!",
    rotation: 2,
  },
  {
    id: 3,
    image: "/assets/images/gallery/photo-3.svg",
    caption: "Little moments, big memories",
    rotation: -2,
  },
  {
    id: 4,
    image: "/assets/images/gallery/photo-4.svg",
    caption: "Happiness looks like this!",
    rotation: 3,
  },
  {
    id: 5,
    image: "/assets/images/gallery/photo-5.svg",
    caption: "Another favourite memory",
    rotation: -2,
  },
  {
    id: 6,
    image: "/assets/images/gallery/photo-6.svg",
    caption: "Forever worth remembering ❤️",
    rotation: 2,
  },
];