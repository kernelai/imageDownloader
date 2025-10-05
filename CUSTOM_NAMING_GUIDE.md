# Custom Naming and Image Location Guide

## New Features

### 1. Custom Naming for Images
Each image group now has a custom name input field that allows you to rename images before downloading.

**How to use:**
1. Open the extension popup
2. For each image group, you'll see a text input field labeled "Custom name (optional)"
3. Enter your desired name (without file extension)
4. The custom name will be used when downloading the images
5. If no custom name is provided, the original base name from the URL will be used

**Example:**
- Original filename: `YBuGF8y6GF61y-LQPZ9tgw-1400w.webp`
- Custom name entered: `hero-image`
- Downloaded as: `hero-image-1400w.webp`

### 2. Locate Image in Page
Each image group has a "📍 Locate" button that helps you find the image on the page.

**How to use:**
1. Click the "📍 Locate" button next to any image group
2. The page will automatically scroll to that image
3. The image will be highlighted with a red border for 5 seconds
4. This helps you verify which image you're downloading

**Features:**
- Smooth scrolling to the image position
- Red border highlight with shadow effect
- Auto-remove highlight after 5 seconds
- Works with both `<picture>` and `<img>` elements

## Technical Implementation

### Data Structure Changes
- Added `customName?: string` to `ImageElement` interface
- Added `elementIndex?: number` to track DOM element position
- Element map stores references to original DOM elements

### Communication Flow
1. **Extraction**: Content script extracts images and stores element references
2. **Naming**: Popup UI allows custom naming per image group
3. **Location**: Popup sends `scrollToImage` message to content script
4. **Highlighting**: Content script scrolls and highlights the target element
5. **Download**: Custom names are used in filename generation

## UI Layout

```
┌─────────────────────────────────────┐
│ [✓] image-name (3 files)            │
├─────────────────────────────────────┤
│ [Custom name input] [📍 Locate]     │
├─────────────────────────────────────┤
│   □ WEBP 640w - image-640w.webp     │
│   □ WEBP 1400w - image-1400w.webp   │
│   □ PNG 1400w - image-1400w.png     │
└─────────────────────────────────────┘
```

## Keyboard Workflow
1. Tab through image groups
2. Type custom name in input field
3. Tab to "Locate" button and press Enter to view image
4. Tab to checkboxes to select sources
5. Download selected images with custom names

## Best Practices

### Naming Conventions
- Use descriptive names: `hero-banner`, `product-shot`, `author-photo`
- Avoid special characters: stick to alphanumeric and hyphens
- Keep it short and meaningful
- Don't include file extensions (added automatically)

### When to Use Locate
- Verify image content before downloading
- Distinguish between similar images
- Ensure you're selecting the right image group
- Check image quality and position on page

## Examples

### Scenario 1: Blog Post Images
You're on a blog post with multiple images:
1. First image (author photo): Custom name → `author-john-doe`
2. Second image (header): Custom name → `post-header`
3. Third image (diagram): Custom name → `architecture-diagram`

Result:
- `author-john-doe-640w.webp`
- `post-header-1400w.webp`
- `architecture-diagram-1280w.png`

### Scenario 2: Product Gallery
E-commerce product with multiple angles:
1. Custom name → `product-front-view`
2. Custom name → `product-side-view`
3. Custom name → `product-detail-view`

Result:
- `product-front-view-1400w.webp`
- `product-side-view-1400w.webp`
- `product-detail-view-1400w.webp`

## Troubleshooting

### Locate button doesn't work
- Make sure the page is still open (don't close or reload)
- Check if you have the latest version of the extension
- Try rebuilding the extension: `npm run build`

### Custom names not applied
- Ensure you typed the name before clicking download
- Check that the input field has focus when typing
- Names are only saved when you type in the input field

### Highlight not visible
- Red border might be hidden by page styles
- Scroll manually if auto-scroll doesn't work
- Check browser console for errors

## Browser Compatibility
- Chrome (Manifest V3)
- Edge (Chromium-based)
- Other Chromium-based browsers supporting Manifest V3

## Future Enhancements
- [ ] Batch rename with patterns (e.g., `image-{n}`)
- [ ] Save naming templates for reuse
- [ ] Preview image before download
- [ ] Copy custom names between sessions
- [ ] Export/import naming configurations
