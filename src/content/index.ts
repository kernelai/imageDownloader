import { ImageElement, ExtractedImages, ImageSource } from '../types';
import { parseSrcset, extractBaseName, getImageFormat } from '../utils/parser';

/**
 * Extract images from picture elements
 */
function extractFromPicture(picture: HTMLPictureElement): ImageElement | null {
  const sources: ImageSource[] = [];
  let baseName = '';

  // Extract from all source elements
  const sourceElements = picture.querySelectorAll('source');
  sourceElements.forEach(source => {
    const srcset = source.getAttribute('srcset');
    if (srcset) {
      const parsed = parseSrcset(srcset);
      sources.push(...parsed);

      // Extract base name from first URL
      if (!baseName && parsed.length > 0) {
        baseName = extractBaseName(parsed[0].url);
      }
    }
  });

  // Also check img element inside picture
  const img = picture.querySelector('img');
  if (img) {
    const src = img.getAttribute('src');
    const srcset = img.getAttribute('srcset');

    if (srcset) {
      const parsed = parseSrcset(srcset);
      sources.push(...parsed);
      if (!baseName && parsed.length > 0) {
        baseName = extractBaseName(parsed[0].url);
      }
    } else if (src) {
      sources.push({
        url: src,
        format: getImageFormat(src)
      });
      if (!baseName) {
        baseName = extractBaseName(src);
      }
    }
  }

  if (sources.length === 0) {
    return null;
  }

  return {
    id: generateId(),
    sources,
    baseName: baseName || 'image',
    element: 'picture'
  };
}

/**
 * Extract images from standalone img elements (not inside picture)
 */
function extractFromImg(img: HTMLImageElement): ImageElement | null {
  const sources: ImageSource[] = [];
  let baseName = '';

  const srcset = img.getAttribute('srcset');
  const src = img.getAttribute('src');

  if (srcset) {
    const parsed = parseSrcset(srcset);
    sources.push(...parsed);
    if (parsed.length > 0) {
      baseName = extractBaseName(parsed[0].url);
    }
  } else if (src) {
    sources.push({
      url: src,
      format: getImageFormat(src)
    });
    baseName = extractBaseName(src);
  }

  if (sources.length === 0) {
    return null;
  }

  return {
    id: generateId(),
    sources,
    baseName: baseName || 'image',
    element: 'img'
  };
}

/**
 * Extract all images from the current page
 */
function extractAllImages(): ExtractedImages {
  const images: ImageElement[] = [];

  // Extract from picture elements
  const pictures = document.querySelectorAll('picture');
  pictures.forEach(picture => {
    const extracted = extractFromPicture(picture);
    if (extracted) {
      images.push(extracted);
    }
  });

  // Extract from standalone img elements (not inside picture)
  const allImgs = document.querySelectorAll('img');
  allImgs.forEach(img => {
    // Skip if img is inside a picture element
    if (img.closest('picture')) {
      return;
    }

    const extracted = extractFromImg(img);
    if (extracted) {
      images.push(extracted);
    }
  });

  return {
    images,
    totalCount: images.length
  };
}

/**
 * Generate unique ID for image element
 */
function generateId(): string {
  return `img_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Listen for messages from popup
 */
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'extractImages') {
    const result = extractAllImages();
    sendResponse(result);
  }
  return true;
});

console.log('Image Downloader: Content script loaded');
