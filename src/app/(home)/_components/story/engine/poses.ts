import { Vector4 } from 'three';
import { TUBE_IN_LAST_FRAME, type FilmSize } from './film-parts';
import { SHOTS, type Box } from './shots';

/** Where the tube stands: `x` and `y` are parts of the screen, `length` is a part of its height, `lean` and `turn` are angles. */
export interface Pose {
  x: number;
  y: number;
  lean: number;
  turn: number;
  length: number;
}

/** One for each scene after the film, from the sticker to the patient's phone. */
const LANDSCAPE: readonly Pose[] = [
  { x: 0.72, y: 0.53, lean: -0.2, turn: -0.1, length: 0.8 },
  { x: 0.505, y: 0.56, lean: 0.13, turn: 0.5, length: 0.74 },
  { x: 0.5, y: 0.55, lean: -0.12, turn: 1.4, length: 0.7 },
  { x: 0.86, y: 0.56, lean: 0.1, turn: 0.12, length: 0.74 },
];
const PORTRAIT: readonly Pose[] = [
  { x: 0.56, y: 0.37, lean: -0.16, turn: -0.1, length: 0.54 },
  { x: 0.84, y: 0.56, lean: -0.3, turn: 0.5, length: 0.4 },
  { x: 0.9, y: 0.6, lean: 0.24, turn: 1.1, length: 0.36 },
  { x: 0.88, y: 0.42, lean: 0.16, turn: 0.15, length: 0.46 },
];

/** The part of the screen between the menu and the words, for which PORTRAIT was drawn (390 x 844). */
const PORTRAIT_ROOM = { top: 0.085, bottom: 0.7 };
const MENU_HEIGHT = 72;

/** On a short phone the words take more of the screen, so the tube gets smaller and moves up. */
function fitAbove(textTop: number, height: number): (pose: Pose) => Pose {
  const top = MENU_HEIGHT / height;
  const share = (textTop / height - top) / (PORTRAIT_ROOM.bottom - PORTRAIT_ROOM.top);
  return (pose) => (share < 1 ? { ...pose, y: top + (pose.y - PORTRAIT_ROOM.top) * share, length: pose.length * share } : pose);
}

/** `textTop` is where the highest words begin, in pixels. The first pose is the real tube in the last frame of the film, wherever that lies on this screen. */
export function makePoses(screen: Box, size: FilmSize, textTop: number): Pose[] {
  const lift = SHOTS[SHOTS.length - 1];
  const film = lift.look({ out: new Vector4(), box: screen, size, time: 1, opened: 1 });
  const inFilm = {
    x: (film.x + TUBE_IN_LAST_FRAME.x * film.scale) / screen.width,
    y: (film.y + TUBE_IN_LAST_FRAME.y * film.scale) / screen.height,
    lean: TUBE_IN_LAST_FRAME.lean,
    turn: 0,
    length: (TUBE_IN_LAST_FRAME.length * film.scale) / screen.height,
  };
  return [inFilm, ...(screen.height > screen.width ? PORTRAIT.map(fitAbove(textTop, screen.height)) : LANDSCAPE)];
}
