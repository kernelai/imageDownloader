# Features

## Core Functionality

### Image Extraction

- ✅ **Picture Elements** - Extracts from `<picture>` tags with multiple `<source>` elements
- ✅ **Img Elements** - Extracts from standalone `<img>` tags
- ✅ **Srcset Parsing** - Parses srcset attributes with width descriptors (e.g., "640w", "1400w")
- ✅ **Multiple Formats** - Supports WebP, PNG, JPEG formats
- ✅ **Fallback Images** - Includes fallback `<img>` src from picture elements

### Smart Filtering

- ✅ **Select All** - Quickly select all images on the page
- ✅ **Format Filter** - Filter by WebP or PNG only
- ✅ **Size Filter** - Select only maximum size versions
- ✅ **Manual Selection** - Choose individual images or sizes

### Download Management

- ✅ **Batch Download** - Download multiple images at once
- ✅ **Smart Naming** - Extracts meaningful names from URLs
- ✅ **Size Indicators** - Includes width descriptor in filename (e.g., `-1400w`)
- ✅ **Format Extension** - Correct file extensions (.webp, .png, .jpg)
- ✅ **Organized Storage** - Downloads to `images/` subfolder
- ✅ **Conflict Resolution** - Automatic file name deduplication

### User Interface

- ✅ **Clean Design** - Modern, gradient-themed UI
- ✅ **Image Count** - Shows total number of images found
- ✅ **Selection Count** - Real-time count of selected files
- ✅ **Format Badges** - Color-coded format indicators
- ✅ **Size Display** - Shows width for each variant
- ✅ **Responsive Layout** - Adapts to different screen sizes

## Technical Features

### Performance

- ✅ **Fast Extraction** - Instant page scanning
- ✅ **Efficient Parsing** - Optimized srcset parsing
- ✅ **Rate Limiting** - Small delay between downloads to avoid overwhelming browser
- ✅ **Memory Efficient** - Minimal memory footprint

### Compatibility

- ✅ **Chrome** - Full support (Manifest V3)
- ✅ **Edge** - Chromium-based Edge support
- ✅ **Brave** - Compatible with Brave browser
- ✅ **All URLs** - Works on any website
- ✅ **Login Support** - Uses browser's authentication session

### Developer Experience

- ✅ **TypeScript** - Type-safe code
- ✅ **Webpack** - Modern build system
- ✅ **Hot Reload** - Development mode with watch
- ✅ **Auto Icons** - Automatic icon generation
- ✅ **Clean Build** - One-command build process

## Supported HTML Patterns

### Pattern 1: Picture with Multiple Sources

```html
<picture>
  <source srcset="img-640w.webp 640w, img-1400w.webp 1400w" type="image/webp">
  <source srcset="img-640w.png 640w, img-1400w.png 1400w">
  <img src="img.png">
</picture>
```

**Extracted**: All WebP variants, all PNG variants, fallback image

### Pattern 2: Img with Srcset

```html
<img srcset="img-320w.jpg 320w, img-640w.jpg 640w, img-1280w.jpg 1280w"
     src="img-640w.jpg">
```

**Extracted**: All three srcset variants

### Pattern 3: Simple Img

```html
<img src="image.png">
```

**Extracted**: Single image

### Pattern 4: Medium-style URLs

```html
<source srcset="https://miro.medium.com/v2/resize:fit:640/format:webp/1*ABC123.png 640w">
```

**Extracted**: Correctly identifies WebP format and extracts clean name

## Use Cases

### 1. Article Archiving
Download all images from blog posts or articles for offline reading.

### 2. Design Research
Collect responsive image examples for design reference.

### 3. Content Creation
Gather high-quality images for presentations or projects.

### 4. Web Development
Study responsive image implementations on live sites.

### 5. Quality Comparison
Compare different formats and sizes of the same image.

## Security & Privacy

- ✅ **No Data Collection** - Extension doesn't collect or transmit any data
- ✅ **Local Processing** - All parsing happens locally in your browser
- ✅ **Session Reuse** - Uses your existing login sessions (no credential storage)
- ✅ **No External Requests** - Only downloads images you explicitly select

## Future Enhancements (Potential)

- [ ] Right-click context menu
- [ ] Keyboard shortcuts
- [ ] Custom download folder
- [ ] Progress indicators
- [ ] Download history
- [ ] Image preview thumbnails
- [ ] Bulk rename options
- [ ] Export URL list
- [ ] Image dimensions display
- [ ] File size estimates
