/** x, y, width and height in pixels of the clip, counted as 1920 x 1080 (the files are 4K). */
export type Crop = readonly [x: number, y: number, width: number, height: number];
export type FilmSize = 'wide' | 'tall';

export interface FilmPart {
  first: number;
  last: number;
  crop: Record<FilmSize, Crop>;
}

/** Printed by scripts/cut-website-film.mjs, which makes the frames in public/story. */
export const CHAIR: FilmPart = { first: 0, last: 82, crop: { wide: [0, 0, 1920, 1080], tall: [380, 0, 1000, 1080] } };
export const FILLING: FilmPart = { first: 83, last: 130, crop: { wide: [600, 200, 1220, 686], tall: [1040, 0, 720, 1080] } };
export const LIFT: FilmPart = { first: 131, last: 160, crop: { wide: [480, 0, 1380, 776], tall: [810, 0, 720, 1080] } };
export const FRAME_COUNT = LIFT.last + 1;

/** The film plays this share of the first part by itself, before anyone scrolls. */
export const OPENING_SHARE = 0.24;
export const OPENING_FRAMES = Math.ceil(CHAIR.last * OPENING_SHARE) + 1;

/** The real tube in the last frame, measured in the clip. The 3D tube takes over from it exactly here. */
export const TUBE_IN_LAST_FRAME = { x: 1147, y: 293, length: 356, lean: Math.PI / 2 - 0.291 };
