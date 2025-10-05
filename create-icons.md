# Creating Icons

The extension requires PNG icons in three sizes: 16x16, 48x48, and 128x128.

## Option 1: Use online tool

1. Go to https://www.favicon-generator.org/
2. Upload `public/icons/icon.svg`
3. Generate icons in sizes 16, 48, and 128
4. Save as:
   - `public/icons/icon16.png`
   - `public/icons/icon48.png`
   - `public/icons/icon128.png`

## Option 2: Use ImageMagick (if installed)

```bash
convert -background none public/icons/icon.svg -resize 16x16 public/icons/icon16.png
convert -background none public/icons/icon.svg -resize 48x48 public/icons/icon48.png
convert -background none public/icons/icon.svg -resize 128x128 public/icons/icon128.png
```

## Option 3: Use any image editor

Create simple PNG images with the camera emoji 📷 in these sizes and save to `public/icons/`.

## Temporary Solution

For testing, you can comment out the `icons` and `action.default_icon` sections in `public/manifest.json`.
