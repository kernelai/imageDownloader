interface DownloadItem {
  url: string;
  filename: string;
}

interface DownloadMessage {
  action: 'downloadImages';
  downloads: DownloadItem[];
}

/**
 * Download a single image
 */
async function downloadImage(url: string, filename: string): Promise<void> {
  try {
    await chrome.downloads.download({
      url,
      filename: `images/${filename}`,
      conflictAction: 'uniquify',
      saveAs: false
    });
    console.log(`Downloaded: ${filename}`);
  } catch (error) {
    console.error(`Failed to download ${filename}:`, error);
  }
}

/**
 * Download multiple images with delay to avoid overwhelming the browser
 */
async function downloadImages(downloads: DownloadItem[]): Promise<void> {
  console.log(`Starting download of ${downloads.length} images`);

  for (const item of downloads) {
    await downloadImage(item.url, item.filename);
    // Small delay between downloads to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 100));
  }

  console.log('All downloads initiated');
}

/**
 * Listen for messages from popup
 */
chrome.runtime.onMessage.addListener((message: DownloadMessage, sender, sendResponse) => {
  if (message.action === 'downloadImages') {
    downloadImages(message.downloads);
    sendResponse({ success: true });
  }
  return true;
});

console.log('Image Downloader: Background service worker loaded');
