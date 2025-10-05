# Quick Start Guide

## 5-Minute Setup

### 1. Build the Extension

```bash
npm install
npm run build
```

### 2. Load in Chrome

1. Open Chrome
2. Go to `chrome://extensions/`
3. Enable "Developer mode" (toggle in top-right corner)
4. Click "Load unpacked"
5. Select the `dist` folder

### 3. Test It!

1. Go to any Medium article: https://medium.com/
2. Click the extension icon 📷 in your toolbar
3. You'll see all images from the page
4. Select the ones you want
5. Click "Download Selected"

Done! Images will be in your `Downloads/images/` folder.

## Example: Downloading from Medium

Given this HTML:
```html
<picture>
  <source srcset="image-640w.webp 640w, image-1400w.webp 1400w" type="image/webp">
  <source srcset="image-640w.png 640w, image-1400w.png 1400w">
  <img src="image.png">
</picture>
```

The extension will extract:
- ✅ `image-640w.webp` (WebP, 640px)
- ✅ `image-1400w.webp` (WebP, 1400px)
- ✅ `image-640w.png` (PNG, 640px)
- ✅ `image-1400w.png` (PNG, 1400px)

## Useful Filters

- **Select All**: Download everything
- **WebP Only**: Smaller file sizes, modern format
- **PNG Only**: Better compatibility
- **Max Size**: Get the highest quality version

## Works Everywhere

- ✅ Medium articles
- ✅ Blog posts
- ✅ Social media (when logged in)
- ✅ Any website with `<picture>` or `<img>` tags

## Troubleshooting

**No images showing?**
- Make sure you're on a page with actual images
- Try refreshing the page

**Downloads failing?**
- Check Chrome's download settings
- Ensure the extension has permissions

## Need Help?

See:
- [Full Documentation](README.md)
- [Testing Guide](TESTING.md)
