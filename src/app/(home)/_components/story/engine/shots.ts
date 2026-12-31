import type { Vector4 } from 'three';
import { clamp, mix, smooth } from './easing';
import { CHAIR, FILLING, LIFT, type Crop, type FilmPart, type FilmSize } from './film-parts';

/** A place on the screen, in pixels. */
export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Where the clip lies on the screen: the screen position of the clip's corner, and how many screen pixels one clip pixel takes. */
export interface Placement {
  x: number;
  y: number;
  scale: number;
}

/** Lays a crop over a box. `centerX` and `centerY` are the point of the clip in the middle; `zoom` 1 just fills the box. */
export function lay(out: Vector4, box: Box, [x, y, width, height]: Crop, centerX: number, centerY: number, zoom: number): Placement {
  const scale = Math.max(box.width / width, box.height / height) * zoom;
  const halfWidth = box.width / scale / 2;
  const halfHeight = box.height / scale / 2;
  const left = box.x + box.width / 2 - clamp(centerX, x + halfWidth, x + width - halfWidth) * scale;
  const top = box.y + box.height / 2 - clamp(centerY, y + halfHeight, y + height - halfHeight) * scale;
  out.set(left + x * scale, top + y * scale, width * scale, height * scale);
  return { x: left, y: top, scale };
}

interface Look {
  out: Vector4;
  box: Box;
  size: FilmSize;
  /** 0 to 1 through this shot. */
  time: number;
  /** 0 while the film stands in its box at the top of the page, 1 when it fills the screen. */
  opened: number;
}

export interface Shot {
  part: FilmPart;
  /** Places in the story. A shot starts a little before the last one ends, and they fade into each other. */
  from: number;
  to: number;
  look(look: Look): Placement;
}

/** The place in the story where the 3D tube takes over from the film. */
export const HANDOVER = 2.24;
const FADE = 0.05;

/** The part of the first picture that the poster shows: the same share as `object-position` in the poster's classes. */
const POSTER_SHARE = { wide: 0.28, tall: 0.15 } satisfies Record<FilmSize, number>;

export const SHOTS: readonly Shot[] = [
  {
    part: CHAIR,
    from: 0,
    to: 1.46,
    look({ out, box, size, time, opened }) {
      const isTall = size === 'tall';
      const crop = CHAIR.crop[size];
      const seen = box.width / Math.max(box.width / crop[2], box.height / crop[3]);
      const poster = crop[0] + seen / 2 + POSTER_SHARE[size] * (crop[2] - seen);
      const near = smooth(isTall ? 0.66 : 0.35, 1, time);
      return lay(out, box, crop, mix(mix(poster, isTall ? 690 : 960, opened), isTall ? 1010 : 1080, near), mix(540, 640, near), 1 + near * 0.28);
    },
  },
  {
    part: FILLING,
    from: 1.46 - FADE,
    to: 1.9,
    look: ({ out, box, size, time }) =>
      lay(out, box, FILLING.crop[size], size === 'tall' ? 1390 : mix(1210, 1290, time), mix(545, 580, time), 1 + time * 0.14),
  },
  {
    part: LIFT,
    from: 1.9 - FADE,
    to: HANDOVER,
    look: ({ out, box, size, time }) =>
      lay(out, box, LIFT.crop[size], size === 'tall' ? 1147 : 1160, mix(400, 320, smooth(0.2, 1, time)), size === 'tall' ? 1 : 1 + smooth(0.1, 1, time) * 0.36),
  },
];
