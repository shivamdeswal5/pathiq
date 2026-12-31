import { CanvasTexture, SRGBColorSpace } from 'three';

function draw(width: number, height: number, paint: (context: CanvasRenderingContext2D) => void): CanvasTexture {
  const canvas = Object.assign(document.createElement('canvas'), { width, height });
  paint(canvas.getContext('2d') as CanvasRenderingContext2D);
  return new CanvasTexture(canvas);
}

/** The sticker as the lab app prints it, for the same made-up patient as the report further down. Written along the tube, from the bottom up. */
export function makeSticker(fontFamily: string, anisotropy: number): CanvasTexture {
  const sticker = draw(1150, 1024, (context) => {
    const write = (text: string, weight: number, size: number, y: number) => {
      context.font = `${weight} ${size}px ${fontFamily}`;
      context.fillText(text, 60, y);
    };
    context.fillStyle = '#fdfdfc';
    context.fillRect(0, 0, 1150, 1024);
    context.translate(0, 1024);
    context.rotate(-Math.PI / 2);
    context.fillStyle = '#10262b';
    write('Grace Okafor', 600, 84, 400);
    write('34 yrs, female. Blood count', 500, 50, 472);
    write('R-20261231-0014', 500, 50, 755);
    // Bars that only look like a barcode
    for (let x = 60, step = 11; x < 930; ) {
      step = (step * 73 + 41) % 101;
      const width = 5 + (step % 4) * 5;
      context.fillRect(x, 515, width, 170);
      x += width + 6 + (step % 3) * 6;
    }
  });
  sticker.colorSpace = SRGBColorSpace;
  sticker.anisotropy = anisotropy;
  return sticker;
}

/** Only the blurred shadow of a shape that is drawn outside the picture: Safari has no blur filter for drawings. */
export const makeShadow = (): CanvasTexture =>
  draw(256, 512, (context) => {
    context.shadowColor = '#06323a';
    context.shadowBlur = 52;
    context.shadowOffsetX = 1000;
    context.beginPath();
    context.roundRect(84 - 1000, 70, 88, 372, 44);
    context.fill();
  });
