import { LinearFilter, SRGBColorSpace, Texture } from 'three';
import { FRAME_COUNT, OPENING_FRAMES, type FilmSize } from './film-parts';

const LAST_FRAME = FRAME_COUNT - 1;
const UNPACK_AHEAD = 5;
const KEEP_NEAR = 8;
const DOWNLOADS_AT_ONCE = 4;

const every = (step: number) => Array.from({ length: Math.ceil(FRAME_COUNT / step) }, (_, index) => index * step);

/** Frame 0 comes first of all. Then what a visitor who does not scroll needs: the opening. Beside it a rough film for a quick scroll, and the last frame, because the 3D tube takes over from it. */
const BEFORE_SCROLL = new Set([...Array.from({ length: OPENING_FRAMES - 1 }, (_, index) => index + 1), LAST_FRAME, ...every(16).slice(1)]);
/** The rest from rough to fine, so the film is whole early and gets smoother. */
const AFTER_SCROLL = new Set([8, 4, 2, 1].flatMap(every).filter((frame) => frame > 0 && !BEFORE_SCROLL.has(frame)));

export interface Film {
  textures: readonly [Texture, Texture];
  /** Puts two frames on the screen, or the nearest ones that are ready. */
  show(first: number, second: number): void;
  /** True once the frame that the 3D tube takes over from is on the screen. */
  hasEnded(): boolean;
  dispose(): void;
}

/**
 * Film that follows the scroll, as still frames. The files stay packed in memory and only the frames near the current one are
 * unpacked, because all of them together would need hundreds of megabytes.
 */
export async function loadFilm(size: FilmSize): Promise<Film> {
  const stop = new AbortController();
  const packed: (Blob | undefined)[] = [];
  const open = new Map<number, ImageBitmap>();
  const unpacking = new Set<number>();

  const download = async (frame: number) => {
    const response = await fetch(`/story/${size}/${String(frame).padStart(3, '0')}.webp`, { signal: stop.signal });
    if (!response.ok) throw new Error(`Frame ${frame} of the film: ${response.status}`);
    packed[frame] = await response.blob();
  };
  const unpack = async (frame: number) => {
    const file = packed[frame];
    if (!file || open.has(frame) || unpacking.has(frame)) return;
    unpacking.add(frame);
    const picture = await createImageBitmap(file);
    unpacking.delete(frame);
    if (stop.signal.aborted) picture.close();
    else open.set(frame, picture);
  };

  await download(0);
  await unpack(0);

  const downloadAll = (frames: Set<number>) => {
    const queue = [...frames];
    const work = async () => {
      for (let frame = queue.shift(); frame !== undefined && !stop.signal.aborted; frame = queue.shift()) {
        await download(frame).catch(() => undefined); // A missing frame is no fault: the nearest one stands in for it.
      }
    };
    for (let i = 0; i < DOWNLOADS_AT_ONCE; i++) void work();
  };
  downloadAll(BEFORE_SCROLL);
  if (scrollY > 0) downloadAll(AFTER_SCROLL);
  else addEventListener('scroll', () => downloadAll(AFTER_SCROLL), { once: true, signal: stop.signal });

  const slots = [0, 1].map(() => {
    const texture = new Texture(open.get(0));
    Object.assign(texture, { colorSpace: SRGBColorSpace, flipY: false, generateMipmaps: false, minFilter: LinearFilter, needsUpdate: true });
    return { texture, shown: 0 };
  });

  const nearestOpen = (frame: number) => [...open.keys()].reduce((best, key) => (Math.abs(key - frame) < Math.abs(best - frame) ? key : best));

  return {
    textures: [slots[0].texture, slots[1].texture],
    show(...frames) {
      for (const frame of frames) for (let step = -UNPACK_AHEAD; step <= UNPACK_AHEAD; step++) void unpack(frame + step);
      slots.forEach((slot, index) => {
        const frame = nearestOpen(frames[index]);
        const picture = open.get(frame);
        if (slot.shown === frame || !picture) return;
        slot.texture.image = picture;
        slot.texture.needsUpdate = true;
        slot.shown = frame;
      });
      for (const [frame, picture] of open) {
        if (frame === 0 || frames.some((wanted) => Math.abs(wanted - frame) < KEEP_NEAR) || slots.some(({ shown }) => shown === frame)) continue;
        picture.close();
        open.delete(frame);
      }
    },
    hasEnded: () => slots[0].shown === LAST_FRAME,
    dispose() {
      stop.abort();
      slots.forEach(({ texture }) => texture.dispose());
      open.forEach((picture) => picture.close());
    },
  };
}
