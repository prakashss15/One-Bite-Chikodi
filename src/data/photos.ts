export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
  small?: string;
  group?: string;
}
const captures: [number, string, number, number, string][] = [
  [
    3,
    "Pop-art murals and neon wings beside the yellow booths",
    900,
    900,
    "Interior and ambience",
  ],
  [
    2,
    "Illuminated One Bite sign above the yellow and black lounge seating",
    640,
    480,
    "Seating area",
  ],
  [
    4,
    "The service counter, menu boards and wall of guest notes",
    1600,
    901,
    "Interior and ambience",
  ],
  [
    1,
    "Yellow booth beneath the One Bite sign and pendant light",
    577,
    1024,
    "Seating area",
  ],
  [5, "Café tables beside the colourful mural wall", 768, 1024, "Seating area"],
];
export const photos: Photo[] = captures.map(
  ([id, alt, width, height, group]) => ({
    src: `/images/restaurant/inside${id}.webp`,
    small: `/images/restaurant/inside${id}-480.webp`,
    alt,
    width,
    height,
    group,
  }),
);
export const cards: Photo[] = Array.from({ length: 6 }, (_, i) => ({
  src: `/images/menu/menu${i + 1}.jpg`,
  alt: `Original printed menu, page ${i + 1} of 6`,
  width: i === 1 ? 904 : 723,
  height: i === 1 ? 1280 : 1024,
}));
