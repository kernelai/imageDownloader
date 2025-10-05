# Image Downloader from Element

A Chrome extension that extracts and downloads images from HTML elements, with support for responsive images (`<picture>`, `<source>`, `srcset`).

## Features

- ✅ Extract images from `<picture>` and `<img>` elements
- ✅ Parse `srcset` attributes with multiple sizes
- ✅ Support WebP, PNG, and JPEG formats
- ✅ Filter by format (WebP/PNG only)
- ✅ Select maximum size images
- ✅ Batch download with smart naming
- ✅ Works on login-protected pages (uses browser session)
- ✅ **Custom naming** - Rename images before download
- ✅ **Image location** - Find and highlight images on the page

## Installation

### Development Mode

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Build the extension:
   ```bash
   npm run build
   ```
4. Load in Chrome:
   - Open `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the `dist` folder

### Production Build

```bash
npm run build
```

## Usage

1. Navigate to any webpage with images
2. Click the extension icon in the toolbar
3. The extension will scan the page and display all images
4. **Optional**: Enter custom names for images you want to rename
5. **Optional**: Click "📍 Locate" to find and highlight images on the page
6. Use filters to select images:
   - **Select All**: Select all images
   - **WebP Only**: Only WebP format
   - **PNG Only**: Only PNG format
   - **Max Size**: Largest version of each image
7. Click "Download Selected" to download

### New Features

#### Custom Naming
- Each image group has a "Custom name" input field
- Enter a custom name (without extension) to rename the image
- Original filename is used if no custom name is provided
- Example: Enter `hero-banner` → downloads as `hero-banner-1400w.webp`

#### Image Location
- Click the "📍 Locate" button next to any image group
- The page scrolls to the image and highlights it with a red border
- Highlight automatically disappears after 5 seconds
- Helps you verify which image you're downloading

See [CUSTOM_NAMING_GUIDE.md](./CUSTOM_NAMING_GUIDE.md) for detailed usage instructions.

## Example: Medium Articles

This extension works great for Medium articles with responsive images:

```html
<picture>
  <source srcset="https://miro.medium.com/.../image-640w.webp 640w,
                  https://miro.medium.com/.../image-1400w.webp 1400w" type="image/webp">
  <source srcset="https://miro.medium.com/.../image-640w.png 640w,
                  https://miro.medium.com/.../image-1400w.png 1400w">
  <img src="https://miro.medium.com/.../image.png">
</picture>
```

The extension will extract all sizes and formats, allowing you to choose what to download.

## File Naming

Downloaded files are automatically named based on the URL:
- Base name extracted from URL (e.g., `YBuGF8y6GF61y-LQPZ9tgw`)
- Width descriptor added (e.g., `-1400w`)
- Format extension (e.g., `.webp`)

Example: `YBuGF8y6GF61y-LQPZ9tgw-1400w.webp`

## Development

### Scripts

- `npm run build` - Production build
- `npm run dev` - Development build with watch mode

### Project Structure

```
downloadFromElement/
├── src/
│   ├── content/          # Content script (page parsing)
│   ├── background/       # Service worker (downloads)
│   ├── popup/            # Popup UI
│   └── utils/            # Shared utilities
├── public/               # Static assets
│   ├── manifest.json     # Extension manifest
│   ├── popup.html        # Popup HTML
│   └── popup.css         # Popup styles
└── dist/                 # Built extension (generated)
```

## Browser Support

- Chrome (Manifest V3)
- Edge (Chromium-based)
- Other Chromium-based browsers

## License

ISC
