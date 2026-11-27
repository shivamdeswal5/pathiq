export async function preloadCinemaBitmaps(
  frameUrls: readonly string[],
  onFrameReady: () => void,
  isCancelled: () => boolean,
): Promise<(ImageBitmap | HTMLImageElement)[]> {
  const loadedItems: (ImageBitmap | HTMLImageElement)[] = [];

  await Promise.all(
    frameUrls.map(async (url, idx) => {
      const img = new window.Image();
      img.decoding = 'async';
      img.src = url;
      await new Promise<void>((resolve) => {
        img.onload = () => resolve();
        img.onerror = () => resolve();
      });

      if (isCancelled()) return;

      let item: ImageBitmap | HTMLImageElement = img;
      if ('createImageBitmap' in window && img.naturalWidth > 0) {
        try {
          item = await createImageBitmap(img);
        } catch {
          item = img;
        }
      }
      loadedItems[idx] = item;
      if (!isCancelled()) {
        onFrameReady();
      }
    }),
  );

  return loadedItems;
}

export function releaseCinemaBitmaps(items: readonly (ImageBitmap | HTMLImageElement)[]): void {
  for (const item of items) {
    if (item && 'close' in item) {
      item.close();
    }
  }
}
