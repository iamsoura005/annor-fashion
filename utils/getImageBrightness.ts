/**
 * Analyzes the perceived luminance of an image using the ITU-R BT.601 formula.
 *
 * Instead of reading the full image (expensive), we sample only the center 50%
 * of the image — the region where text actually overlaps. This is the Apple approach:
 * contrast adapts to what the viewer actually sees, not the edges.
 *
 * @returns brightness 0–255 (0 = black, 255 = white)
 */
export function getImageBrightness(img: HTMLImageElement): number {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    if (!ctx) return 128; // neutral fallback

    canvas.width = img.naturalWidth || img.width;
    canvas.height = img.naturalHeight || img.height;

    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    // Sample center 50% × 50% — where text sits (Apple-level precision)
    const sampleX = Math.floor(canvas.width * 0.25);
    const sampleY = Math.floor(canvas.height * 0.25);
    const sampleW = Math.floor(canvas.width * 0.5);
    const sampleH = Math.floor(canvas.height * 0.5);

    const imageData = ctx.getImageData(sampleX, sampleY, sampleW, sampleH);
    const data = imageData.data;

    let colorSum = 0;
    const pixelCount = sampleW * sampleH;

    for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        // ITU-R BT.601 luminance — perceptual, used in broadcast/film industry
        colorSum += 0.299 * r + 0.587 * g + 0.114 * b;
    }

    return colorSum / pixelCount;
}
