import { ImageSource } from '../types';

/**
 * Parse srcset attribute to extract URLs and width descriptors
 * Example: "url1 640w, url2 720w, url3 1400w"
 */
export function parseSrcset(srcset: string): ImageSource[] {
  if (!srcset || srcset.trim() === '') {
    return [];
  }

  const sources: ImageSource[] = [];
  const entries = srcset.split(',').map(s => s.trim());

  for (const entry of entries) {
    const parts = entry.split(/\s+/);
    if (parts.length === 0) continue;

    const url = parts[0];
    const widthMatch = parts.find(p => p.endsWith('w'));
    const width = widthMatch ? parseInt(widthMatch.slice(0, -1)) : undefined;

    sources.push({
      url,
      width,
      format: getImageFormat(url)
    });
  }

  return sources;
}

/**
 * Extract image format from URL
 */
export function getImageFormat(url: string): ImageSource['format'] {
  const lowerUrl = url.toLowerCase();

  if (lowerUrl.includes('format:webp') || lowerUrl.includes('format=webp') || lowerUrl.endsWith('.webp')) {
    return 'webp';
  }
  if (lowerUrl.endsWith('.png')) {
    return 'png';
  }
  if (lowerUrl.endsWith('.jpg') || lowerUrl.endsWith('.jpeg')) {
    return 'jpeg';
  }

  return 'unknown';
}

/**
 * Extract a meaningful base name from URL
 * Example: "https://miro.medium.com/.../1*YBuGF8y6GF61y-LQPZ9tgw.png" -> "YBuGF8y6GF61y-LQPZ9tgw"
 */
export function extractBaseName(url: string): string {
  try {
    const urlObj = new URL(url);
    const pathname = urlObj.pathname;
    const filename = pathname.split('/').pop() || 'image';

    // Remove extension
    const nameWithoutExt = filename.replace(/\.(webp|png|jpe?g)$/i, '');

    // For Medium-style URLs like "1*YBuGF8y6GF61y-LQPZ9tgw"
    // Extract the part after "*"
    const parts = nameWithoutExt.split('*');
    if (parts.length > 1) {
      return parts[parts.length - 1];
    }

    return nameWithoutExt;
  } catch {
    return 'image';
  }
}

/**
 * Generate filename with width descriptor
 */
export function generateFilename(baseName: string, width: number | undefined, format: string): string {
  const widthSuffix = width ? `-${width}w` : '';
  const extension = format === 'unknown' ? 'png' : format;
  return `${baseName}${widthSuffix}.${extension}`;
}
