import { ExtractedImages, ImageElement, ImageSource } from '../types';
import { generateFilename } from '../utils/parser';

let extractedData: ExtractedImages | null = null;
const selectedSources = new Map<string, Set<string>>(); // imageId -> Set of URLs

// DOM Elements
const loadingEl = document.getElementById('loading')!;
const contentEl = document.getElementById('content')!;
const errorEl = document.getElementById('error')!;
const imageCountEl = document.getElementById('imageCount')!;
const imageListEl = document.getElementById('imageList')!;
const downloadBtn = document.getElementById('downloadBtn') as HTMLButtonElement;
const selectedCountEl = document.getElementById('selectedCount')!;

// Filter buttons
const selectAllBtn = document.getElementById('selectAll')!;
const selectWebpBtn = document.getElementById('selectWebp')!;
const selectPngBtn = document.getElementById('selectPng')!;
const selectMaxSizeBtn = document.getElementById('selectMaxSize')!;

/**
 * Initialize the popup
 */
async function init() {
  try {
    // Get current active tab
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (!tab.id) {
      showError();
      return;
    }

    // Send message to content script to extract images
    chrome.tabs.sendMessage(
      tab.id,
      { action: 'extractImages' },
      (response: ExtractedImages) => {
        if (chrome.runtime.lastError) {
          console.error('Error:', chrome.runtime.lastError);
          showError();
          return;
        }

        extractedData = response;
        displayImages(response);
      }
    );
  } catch (error) {
    console.error('Init error:', error);
    showError();
  }
}

/**
 * Display extracted images in the UI
 */
function displayImages(data: ExtractedImages) {
  loadingEl.classList.add('hidden');

  if (data.totalCount === 0) {
    showError();
    return;
  }

  contentEl.classList.remove('hidden');
  imageCountEl.textContent = data.totalCount.toString();

  // Render each image element
  imageListEl.innerHTML = '';
  data.images.forEach(image => {
    const imageDiv = createImageElement(image);
    imageListEl.appendChild(imageDiv);
  });

  updateSelectedCount();
}

/**
 * Create HTML for an image element
 */
function createImageElement(image: ImageElement): HTMLElement {
  const div = document.createElement('div');
  div.className = 'image-item';

  const header = document.createElement('div');
  header.className = 'image-header';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.id = `img_${image.id}`;
  checkbox.addEventListener('change', (e) => {
    const checked = (e.target as HTMLInputElement).checked;
    toggleImageSources(image.id, checked);
  });

  const label = document.createElement('label');
  label.htmlFor = `img_${image.id}`;
  label.className = 'image-name';
  label.textContent = `${image.baseName} (${image.sources.length} files)`;

  header.appendChild(checkbox);
  header.appendChild(label);
  div.appendChild(header);

  // Create controls (custom name input + locate button)
  const controls = document.createElement('div');
  controls.className = 'image-controls';

  const nameInput = document.createElement('input');
  nameInput.type = 'text';
  nameInput.className = 'custom-name-input';
  nameInput.placeholder = 'Custom name (optional)';
  nameInput.id = `name_${image.id}`;
  nameInput.addEventListener('input', (e) => {
    image.customName = (e.target as HTMLInputElement).value || undefined;
  });
  // Prevent Enter key from interfering with other operations
  nameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      e.stopPropagation();
      (e.target as HTMLInputElement).blur(); // Remove focus to ensure subsequent clicks work
    }
  });

  const locateBtn = document.createElement('button');
  locateBtn.className = 'locate-btn';
  locateBtn.textContent = '📍 Locate';
  locateBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();

    // Defensive check for elementIndex
    if (image.elementIndex === undefined || image.elementIndex === null) {
      console.warn('Cannot locate image: elementIndex is missing', image);
      return;
    }

    locateImage(image.elementIndex);
  });

  controls.appendChild(nameInput);
  controls.appendChild(locateBtn);
  div.appendChild(controls);

  // Create source list
  const sourceList = document.createElement('div');
  sourceList.className = 'source-list';

  image.sources.forEach((source, index) => {
    const sourceDiv = createSourceElement(image.id, source, index, image.baseName);
    sourceList.appendChild(sourceDiv);
  });

  div.appendChild(sourceList);
  return div;
}

/**
 * Create HTML for a source element
 */
function createSourceElement(
  imageId: string,
  source: ImageSource,
  index: number,
  baseName: string
): HTMLElement {
  const div = document.createElement('div');
  div.className = 'source-item';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.id = `src_${imageId}_${index}`;
  checkbox.dataset.imageId = imageId;
  checkbox.dataset.url = source.url;
  checkbox.addEventListener('change', () => {
    updateImageCheckbox(imageId);
    updateSelectedCount();
  });

  const info = document.createElement('div');
  info.className = 'source-info';

  const formatBadge = document.createElement('span');
  formatBadge.className = `format-badge format-${source.format}`;
  formatBadge.textContent = source.format;

  const widthText = source.width ? ` ${source.width}w` : '';
  const filename = generateFilename(baseName, source.width, source.format);

  info.innerHTML = `${formatBadge.outerHTML}${widthText} - ${filename}`;

  div.appendChild(checkbox);
  div.appendChild(info);
  return div;
}

/**
 * Toggle all sources for an image
 */
function toggleImageSources(imageId: string, checked: boolean) {
  const checkboxes = document.querySelectorAll<HTMLInputElement>(
    `input[data-image-id="${imageId}"]`
  );

  checkboxes.forEach(cb => {
    cb.checked = checked;
  });

  updateSelectedCount();
}

/**
 * Update image checkbox based on source checkboxes
 */
function updateImageCheckbox(imageId: string) {
  const imageCheckbox = document.getElementById(`img_${imageId}`) as HTMLInputElement;
  const sourceCheckboxes = document.querySelectorAll<HTMLInputElement>(
    `input[data-image-id="${imageId}"]`
  );

  const allChecked = Array.from(sourceCheckboxes).every(cb => cb.checked);
  const someChecked = Array.from(sourceCheckboxes).some(cb => cb.checked);

  imageCheckbox.checked = allChecked;
  imageCheckbox.indeterminate = someChecked && !allChecked;
}

/**
 * Update selected count and download button state
 */
function updateSelectedCount() {
  const allSourceCheckboxes = document.querySelectorAll<HTMLInputElement>(
    '.source-item input[type="checkbox"]:checked'
  );

  const count = allSourceCheckboxes.length;
  selectedCountEl.textContent = count.toString();
  downloadBtn.disabled = count === 0;
}

/**
 * Filter: Select all sources
 */
function selectAll() {
  const allCheckboxes = document.querySelectorAll<HTMLInputElement>(
    '.source-item input[type="checkbox"]'
  );

  allCheckboxes.forEach(cb => {
    cb.checked = true;
  });

  // Update all image checkboxes
  if (extractedData) {
    extractedData.images.forEach(img => {
      updateImageCheckbox(img.id);
    });
  }

  updateSelectedCount();
}

/**
 * Filter: Select only WebP sources
 */
function selectByFormat(format: string) {
  // First uncheck all
  const allCheckboxes = document.querySelectorAll<HTMLInputElement>(
    '.source-item input[type="checkbox"]'
  );
  allCheckboxes.forEach(cb => {
    cb.checked = false;
  });

  // Then check only matching format
  if (extractedData) {
    extractedData.images.forEach(image => {
      image.sources.forEach((source, index) => {
        if (source.format === format) {
          const checkbox = document.getElementById(
            `src_${image.id}_${index}`
          ) as HTMLInputElement;
          if (checkbox) {
            checkbox.checked = true;
          }
        }
      });

      updateImageCheckbox(image.id);
    });
  }

  updateSelectedCount();
}

/**
 * Filter: Select only maximum size for each image
 */
function selectMaxSize() {
  // First uncheck all
  const allCheckboxes = document.querySelectorAll<HTMLInputElement>(
    '.source-item input[type="checkbox"]'
  );
  allCheckboxes.forEach(cb => {
    cb.checked = false;
  });

  // Then select max size for each image
  if (extractedData) {
    extractedData.images.forEach(image => {
      const maxWidth = Math.max(...image.sources.map(s => s.width || 0));

      image.sources.forEach((source, index) => {
        if (source.width === maxWidth) {
          const checkbox = document.getElementById(
            `src_${image.id}_${index}`
          ) as HTMLInputElement;
          if (checkbox) {
            checkbox.checked = true;
          }
        }
      });

      updateImageCheckbox(image.id);
    });
  }

  updateSelectedCount();
}

/**
 * Download selected images
 */
async function downloadSelected() {
  const selectedCheckboxes = document.querySelectorAll<HTMLInputElement>(
    '.source-item input[type="checkbox"]:checked'
  );

  const downloads: { url: string; filename: string }[] = [];

  selectedCheckboxes.forEach(cb => {
    const url = cb.dataset.url!;
    const imageId = cb.dataset.imageId!;

    if (extractedData) {
      const image = extractedData.images.find(img => img.id === imageId);
      if (image) {
        const sourceIndex = parseInt(cb.id.split('_').pop()!);
        const source = image.sources[sourceIndex];

        // Use custom name if provided, otherwise use base name
        const baseName = image.customName || image.baseName;
        const filename = generateFilename(baseName, source.width, source.format);
        downloads.push({ url, filename });
      }
    }
  });

  // Send download requests to background script
  chrome.runtime.sendMessage({
    action: 'downloadImages',
    downloads
  });

  // Close popup
  window.close();
}

/**
 * Show error message
 */
function showError() {
  loadingEl.classList.add('hidden');
  errorEl.classList.remove('hidden');
}

/**
 * Locate image in the page
 */
async function locateImage(elementIndex: number) {
  try {
    // Validate elementIndex
    if (typeof elementIndex !== 'number' || elementIndex < 0) {
      console.warn('Invalid elementIndex:', elementIndex);
      return;
    }

    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab.id) {
      console.warn('No active tab found');
      return;
    }

    chrome.tabs.sendMessage(tab.id, {
      action: 'scrollToImage',
      elementIndex
    });
  } catch (error) {
    console.error('Error locating image:', error);
  }
}

// Event listeners
selectAllBtn.addEventListener('click', selectAll);
selectWebpBtn.addEventListener('click', () => selectByFormat('webp'));
selectPngBtn.addEventListener('click', () => selectByFormat('png'));
selectMaxSizeBtn.addEventListener('click', selectMaxSize);
downloadBtn.addEventListener('click', downloadSelected);

// Initialize on load
init();
