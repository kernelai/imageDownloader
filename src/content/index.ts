import { ImageElement, ExtractedImages, ImageSource } from '../types';
import { parseSrcset, extractBaseName, getImageFormat } from '../utils/parser';

// Store element references for highlighting and scrolling
const elementMap = new Map<number, HTMLElement>();
let currentHighlight: HTMLElement | null = null;

/**
 * Extract images from picture elements
 */
function extractFromPicture(picture: HTMLPictureElement, elementIndex: number): ImageElement | null {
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

  // Store element reference
  elementMap.set(elementIndex, picture);

  return {
    id: generateId(),
    sources,
    baseName: baseName || 'image',
    element: 'picture',
    elementIndex
  };
}

/**
 * Extract images from standalone img elements (not inside picture)
 */
function extractFromImg(img: HTMLImageElement, elementIndex: number): ImageElement | null {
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

  // Store element reference
  elementMap.set(elementIndex, img);

  return {
    id: generateId(),
    sources,
    baseName: baseName || 'image',
    element: 'img',
    elementIndex
  };
}

/**
 * Extract all images from the current page
 */
function extractAllImages(): ExtractedImages {
  const images: ImageElement[] = [];
  let elementIndex = 0;

  // Clear previous element map
  elementMap.clear();

  // Extract from picture elements
  const pictures = document.querySelectorAll('picture');
  pictures.forEach(picture => {
    const extracted = extractFromPicture(picture, elementIndex);
    if (extracted) {
      images.push(extracted);
      elementIndex++;
    }
  });

  // Extract from standalone img elements (not inside picture)
  const allImgs = document.querySelectorAll('img');
  allImgs.forEach(img => {
    // Skip if img is inside a picture element
    if (img.closest('picture')) {
      return;
    }

    const extracted = extractFromImg(img, elementIndex);
    if (extracted) {
      images.push(extracted);
      elementIndex++;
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
 * Inject highlight styles
 */
function injectHighlightStyles() {
  if (document.getElementById('image-downloader-styles')) {
    return;
  }

  const style = document.createElement('style');
  style.id = 'image-downloader-styles';
  style.textContent = `
    .image-downloader-highlight {
      outline: 3px solid red !important;
      outline-offset: 2px !important;
      box-shadow: 0 0 10px rgba(255, 0, 0, 0.5) !important;
      position: relative !important;
      z-index: 10000 !important;
    }
  `;
  document.head.appendChild(style);
}

/**
 * Highlight an image element
 */
function highlightImage(elementIndex: number) {
  // Remove previous highlight
  removeHighlight();

  const element = elementMap.get(elementIndex);
  if (!element) {
    console.warn('Element not found for index:', elementIndex);
    return;
  }

  injectHighlightStyles();
  element.classList.add('image-downloader-highlight');
  currentHighlight = element;
}

/**
 * Remove highlight from current element
 */
function removeHighlight() {
  if (currentHighlight) {
    currentHighlight.classList.remove('image-downloader-highlight');
    currentHighlight = null;
  }
}

/**
 * Scroll to and highlight an image
 */
function scrollToImage(elementIndex: number) {
  const element = elementMap.get(elementIndex);
  if (!element) {
    console.warn('Element not found for index:', elementIndex);
    return;
  }

  // Scroll element into view
  element.scrollIntoView({
    behavior: 'smooth',
    block: 'center',
    inline: 'center'
  });

  // Highlight the element
  highlightImage(elementIndex);

  // Remove highlight after 5 seconds
  setTimeout(() => {
    removeHighlight();
  }, 5000);
}

/**
 * Listen for messages from popup
 */
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'extractImages') {
    const result = extractAllImages();
    sendResponse(result);
  } else if (request.action === 'scrollToImage') {
    scrollToImage(request.elementIndex);
    sendResponse({ success: true });
  } else if (request.action === 'removeHighlight') {
    removeHighlight();
    sendResponse({ success: true });
  }
  return true;
});

console.log('Image Downloader: Content script loaded');
