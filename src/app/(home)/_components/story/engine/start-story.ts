import { DirectionalLight, MathUtils, NeutralToneMapping, PerspectiveCamera, Scene, WebGLRenderer } from 'three';
import { clamp, follow, mix, smooth } from './easing';
import { loadFilm } from './film';
import { OPENING_SHARE } from './film-parts';
import { makeFilmSheet } from './film-sheet';
import { makePoses, type Pose } from './poses';
import { HANDOVER, SHOTS, type Box, type Shot } from './shots';
import { makeStudio } from './studio';
import { makeTube, TUBE_LENGTH } from './tube';

export interface StoryElements {
  section: HTMLElement;
  stage: HTMLElement;
  canvas: HTMLCanvasElement;
  /** The still picture that stands in for the film until the film is there. */
  poster: HTMLElement;
  /** The words of each scene, in order. */
  texts: HTMLElement[];
  /** The result, the report and the phone, with the number of their scene in `data-scene`. */
  things: HTMLElement[];
}

const FIRST_TUBE_SCENE = 2;
const LAST_SCENE = 6;
const END = LAST_SCENE + 0.35;
/** The film gets 45% of the way, because it needs more scroll than a scene that only moves the tube. */
const FILM_END = 2.6;
const FILM_SHARE = 0.45;
/** The film starts by itself, so nobody takes the first view for a photo. */
const OPENING_SECONDS = 3.2;
const CORNER = 26;

const progressOf = (scrolled: number) =>
  scrolled < FILM_SHARE ? mix(0, FILM_END, scrolled / FILM_SHARE) : mix(FILM_END, END, (scrolled - FILM_SHARE) / (1 - FILM_SHARE));

const timeIn = (shot: Shot, progress: number) => clamp((progress - shot.from) / (shot.to - shot.from));

/** The words over the film come and go faster than the others: the film behind them changes. */
function textOpacity(scene: number, distance: number): number {
  if (scene === 1 && distance < 0) return smooth(-0.16, -0.04, distance);
  if (scene === 2) return distance < 0 ? smooth(-0.16, -0.05, distance) : 1 - smooth(0.06, 0.2, distance);
  return 1 - smooth(0.24, 0.46, Math.abs(distance));
}

/** How far a thing has left: 0 in place, 1 gone. The last one stays. */
function awayness(scene: number, distance: number): number {
  if (distance < 0) return smooth(0.12, 0.72, -distance);
  return scene === LAST_SCENE ? 0 : smooth(0.28, 0.8, distance);
}

const place = (element: HTMLElement, opacity: number, transform: string) => {
  element.style.opacity = String(opacity);
  element.style.visibility = opacity > 0.01 ? 'visible' : 'hidden';
  element.style.transform = transform;
};

/** Draws the story and moves it with the scroll. Rejects when this device cannot draw it. Returns how to stop. */
export async function startStory({ section, stage, canvas, poster, texts, things }: StoryElements): Promise<() => void> {
  const isPortrait = () => stage.clientHeight > stage.clientWidth;
  const size = isPortrait() ? 'tall' : 'wide';
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = NeutralToneMapping;
  renderer.localClippingEnabled = true;

  const { fontFamily } = getComputedStyle(document.body);
  // Only our own font. Next.js adds a stand-in made of Arial after it, and asking for that fails on phones without Arial.
  const [ownFont] = fontFamily.split(',');
  const [film] = await Promise.all([loadFilm(size), document.fonts.load(`600 40px ${ownFont}`)]).catch((error: unknown) => {
    renderer.dispose();
    throw error;
  });

  const scene = new Scene();
  const camera = new PerspectiveCamera(24, 1, 0.1, 60);
  camera.position.z = 15;
  scene.environment = makeStudio(renderer);
  const lamp = new DirectionalLight('#ffffff', 1.7);
  lamp.position.set(3, 5, 6);
  const { mesh: sheet, uniforms } = makeFilmSheet(film.textures);
  const tube = makeTube(renderer, fontFamily, !isPortrait());
  scene.add(lamp, sheet, tube.group, tube.shadow);

  let screen: Box;
  let start: Box;
  let poses: Pose[];
  /** World units in one pixel, at the tube. */
  let unit: number;
  const measure = () => {
    const { clientWidth: width, clientHeight: height } = stage;
    const outer = stage.getBoundingClientRect();
    const inner = poster.getBoundingClientRect();
    screen = { x: 0, y: 0, width, height };
    start = { x: inner.left - outer.left, y: inner.top - outer.top, width: inner.width, height: inner.height };
    poses = makePoses(screen, size, Math.min(...texts.slice(FIRST_TUBE_SCENE + 1).map(({ offsetTop }) => offsetTop)));
    renderer.setPixelRatio(Math.min(devicePixelRatio, isPortrait() ? 1.5 : 1.75));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    unit = (2 * Math.tan(MathUtils.degToRad(camera.fov) / 2) * camera.position.z) / height;
    uniforms.size.value.set(width, height);
  };
  measure();

  /** How much of the story is scrolled, from 0 to 1. */
  const scrolled = () => clamp(-section.getBoundingClientRect().top / (section.offsetHeight - screen.height));
  let share = scrolled();
  let sectionHeight = section.offsetHeight;
  /** A turned phone makes the story longer or shorter. The visitor stays in the same scene. */
  const refit = () => {
    measure();
    if (section.offsetHeight !== sectionHeight && share > 0 && share < 1) {
      scrollTo({ top: section.offsetTop + share * (section.offsetHeight - screen.height), behavior: 'instant' });
    }
    sectionHeight = section.offsetHeight;
  };
  const pointer = { x: 0, y: 0, goalX: 0, goalY: 0 };
  let progress = progressOf(share);
  let opening = 0;
  let slosh = 0;
  let lastLean = 0;

  const drawFilm = (seconds: number, opened: number) => {
    const box = {
      x: mix(start.x, 0, opened),
      y: mix(start.y, 0, opened),
      width: mix(start.width, screen.width, opened),
      height: mix(start.height, screen.height, opened),
    };
    uniforms.box.value.set(box.x, box.y, box.width, box.height);
    uniforms.corner.value = mix(CORNER, 0, opened);

    opening = Math.min(1, opening + seconds / OPENING_SECONDS);
    const frameOf = (shot: Shot) => {
      const played = shot === SHOTS[0] ? OPENING_SHARE * (1 - (1 - opening) ** 2) : 0;
      return mix(shot.part.first, shot.part.last, mix(played, 1, timeIn(shot, progress)));
    };
    const look = (shot: Shot, view: 'firstView' | 'secondView') => shot.look({ out: uniforms[view].value, box, size, time: timeIn(shot, progress), opened });

    const index = SHOTS.findLastIndex(({ from }) => progress >= from);
    const shot = SHOTS[index];
    const before = index > 0 && progress < SHOTS[index - 1].to ? SHOTS[index - 1] : null;
    if (before) {
      // One shot fades into the next while both keep moving.
      film.show(Math.round(frameOf(before)), Math.round(frameOf(shot)));
      uniforms.blend.value = smooth(shot.from, before.to, progress);
      look(before, 'firstView');
      look(shot, 'secondView');
    } else {
      // Between two frames, mix them: this keeps slow scrolling smooth. When the scroll rests, only the nearest one stays, because two mixed pictures look blurred.
      const place = frameOf(shot);
      const moving = Math.max(smooth(0.001, 0.012, Math.abs(progressOf(share) - progress)), opening < 1 ? 1 : 0);
      const frame = mix(Math.round(place), place, moving);
      const first = Math.floor(frame);
      film.show(first, Math.min(first + 1, shot.part.last));
      uniforms.blend.value = smooth(0.25, 0.75, frame - first);
      look(shot, 'firstView');
      uniforms.secondView.value.copy(uniforms.firstView.value);
    }
  };

  const drawTube = (now: number, seconds: number, isFilmGone: boolean) => {
    const index = clamp(Math.floor(progress) - FIRST_TUBE_SCENE, 0, poses.length - 2);
    const from = poses[index];
    const to = poses[index + 1];
    const share = smooth(index === 0 ? 0.56 : 0.3, 1, progress - index - FIRST_TUBE_SCENE);
    const between = (key: keyof Pose) => mix(from[key], to[key], share);
    const free = smooth(2.56, 3, progress);
    const scale = (between('length') * screen.height * unit) / TUBE_LENGTH;
    const lean = between('lean') + (Math.sin(now / 2300) * 0.012 + pointer.x * 0.05) * free;

    tube.group.position.set((between('x') - 0.5) * screen.width * unit, (0.5 - between('y')) * screen.height * unit + Math.sin(now / 1900) * 0.035 * free, 0);
    tube.group.scale.setScalar(scale);
    tube.group.rotation.set((Math.sin(share * Math.PI) * 0.16 + pointer.y * 0.06) * free, 0, lean);
    tube.spin.rotation.y = between('turn') + ((progress - 3) * 0.16 + pointer.x * 0.25) * free;
    tube.fadeIn(film.hasEnded() || isFilmGone ? smooth(HANDOVER, HANDOVER + 0.07, progress) : 0);
    tube.wrapSticker(smooth(2.8, 3.06, progress));

    slosh = mix(slosh, ((lean - lastLean) / seconds) * 0.1, follow(5, seconds));
    lastLean = lean;
    tube.levelBlood(clamp(slosh, -0.3, 0.3) + Math.sin(now / 900) * 0.006 * free);

    tube.shadow.position.set(tube.group.position.x + 0.42 * scale, tube.group.position.y - 0.3 * scale, -1.2);
    tube.shadow.rotation.z = lean;
    tube.shadow.scale.setScalar(scale);
    tube.shadowMaterial.opacity = 0.3 * smooth(2.6, 2.95, progress);
  };

  const placeElements = () => {
    texts.forEach((text, index) => {
      const distance = progress - index;
      place(text, textOpacity(index, distance), `translateY(${-distance * 70}px)`);
    });
    for (const thing of things) {
      const distance = progress - Number(thing.dataset.scene);
      const away = awayness(Number(thing.dataset.scene), distance);
      const side = Math.sign(-distance);
      place(thing, 1 - smooth(0.72, 1, away), `perspective(1600px) translate3d(0, ${side * away * screen.height * 0.5}px, ${-away * 160}px) rotateX(${side * away * -16}deg)`);
    }
  };

  let request = 0;
  let last = 0;
  const frame = (now: number) => {
    request = requestAnimationFrame(frame);
    const seconds = clamp((now - last) / 1000, 0.001, 0.05);
    last = now;
    share = scrolled();
    progress = mix(progress, progressOf(share), follow(6.5, seconds));
    pointer.x = mix(pointer.x, pointer.goalX, follow(3, seconds));
    pointer.y = mix(pointer.y, pointer.goalY, follow(3, seconds));

    const gone = smooth(HANDOVER + 0.06, FILM_END, progress);
    uniforms.paper.value = gone;
    uniforms.shade.value = 0.82 * Math.max(smooth(0.66, 0.82, progress) * (1 - smooth(1.26, 1.46, progress)), smooth(1.78, 1.92, progress) * (1 - gone));
    if (gone < 1) drawFilm(seconds, smooth(0.12, 0.85, progress));
    drawTube(now, seconds, gone === 1);
    placeElements();
    document.documentElement.toggleAttribute('data-film', progress < FILM_END);
    renderer.render(scene, camera);
  };

  // Everything is drawn once before the first scroll, so nothing has to be prepared in the middle of the story.
  tube.fadeIn(1);
  tube.wrapSticker(1);
  renderer.render(scene, camera);

  const stop = new AbortController();
  addEventListener('resize', refit, { signal: stop.signal });
  if (matchMedia('(hover: hover)').matches) {
    const aim = ({ clientX, clientY }: PointerEvent) => Object.assign(pointer, { goalX: clientX / screen.width - 0.5, goalY: clientY / screen.height - 0.5 });
    addEventListener('pointermove', aim, { signal: stop.signal });
  }
  // Nothing is drawn while the story is out of sight.
  const watcher = new IntersectionObserver(([{ isIntersecting }]) => {
    cancelAnimationFrame(request);
    if (isIntersecting) request = requestAnimationFrame(frame);
    else document.documentElement.removeAttribute('data-film');
  });
  watcher.observe(section);
  stage.dataset.playing = '';

  return () => {
    watcher.disconnect();
    cancelAnimationFrame(request);
    stop.abort();
    document.documentElement.removeAttribute('data-film');
    delete stage.dataset.playing;
    film.dispose();
    renderer.dispose();
  };
}
