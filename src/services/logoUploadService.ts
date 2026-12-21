export interface LogoProcessingResult {
  success: boolean;
  dataUrl?: string;
  error?: string;
}

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const TARGET_SIZE_PX = 360;

export class LogoUploadService {
  async processLogoFile(file: File): Promise<LogoProcessingResult> {
    if (!file.type.startsWith('image/')) {
      return { success: false, error: 'Please select a valid PNG, JPG, WebP, or SVG image.' };
    }

    if (file.size > MAX_FILE_BYTES) {
      return { success: false, error: 'Image must be smaller than 5 MB.' };
    }

    try {
      const rawDataUrl = await this.readAsDataUrl(file);
      if (file.type === 'image/svg+xml') {
        return { success: true, dataUrl: rawDataUrl };
      }
      const optimized = await this.resizeSquareCover(rawDataUrl, TARGET_SIZE_PX);
      return { success: true, dataUrl: optimized };
    } catch {
      return { success: false, error: 'Could not process the selected image.' };
    }
  }

  private readAsDataUrl(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('File read failed'));
      reader.readAsDataURL(file);
    });
  }

  private resizeSquareCover(dataUrl: string, size: number): Promise<string> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        resolve(canvas.toDataURL('image/png', 0.92));
      };
      img.onerror = () => reject(new Error('Image decode failed'));
      img.src = dataUrl;
    });
  }
}
