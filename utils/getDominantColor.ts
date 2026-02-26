/**
 * Extracts the average (dominant) RGB color from an image.
 *
 * Samples at 50×50 (tiny) for zero performance cost.
 * Used to tint the ambient background glow with the hero image's color palette.
 *
 * @returns { r, g, b } averaged pixel values (0–255)
 */
export function getDominantColor(img: HTMLImageElement): { r: number; g: number; b: number } {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    if (!ctx) return { r: 255, g: 255, b: 255 };

    // 50×50 sample — intentionally tiny, we want a blended average, not a precise pixel
    canvas.width = 50;
    canvas.height = 50;

    ctx.drawImage(img, 0, 0, 50, 50);

    const imageData = ctx.getImageData(0, 0, 50, 50);
    const data = imageData.data;
    const pixelCount = data.length / 4;

    let r = 0, g = 0, b = 0;

    for (let i = 0; i < data.length; i += 4) {
        r += data[i];
        g += data[i + 1];
        b += data[i + 2];
    }

    return {
        r: Math.floor(r / pixelCount),
        g: Math.floor(g / pixelCount),
        b: Math.floor(b / pixelCount),
    };
}
