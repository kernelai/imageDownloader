# Installation Guide

## Method 1: Quick Install (Recommended)

### Step 1: Build the Extension
```bash
npm install
npm run build
```

This will:
- Install all dependencies
- Generate icons automatically
- Compile TypeScript to JavaScript
- Create the `dist/` folder with the extension

### Step 2: Load in Chrome

1. Open Chrome browser
2. Navigate to `chrome://extensions/`
3. Toggle "Developer mode" ON (top-right corner)
4. Click "Load unpacked" button
5. Browse to and select the `dist/` folder
6. The extension icon 📷 should appear in your toolbar

### Step 3: Test It

1. Open `test-page.html` in Chrome (File → Open File)
2. Click the extension icon 📷
3. You should see 12 images detected
4. Select some images and click "Download Selected"
5. Check your Downloads folder → `images/` subfolder

---

## Method 2: Development Mode

For development with auto-rebuild:

```bash
npm install
npm run dev
```

This runs Webpack in watch mode. Any changes to `src/` files will automatically rebuild.

After making changes:
1. Go to `chrome://extensions/`
2. Click the refresh icon on your extension
3. Reload any open tabs where you're testing

---

## Troubleshooting

### "Extension failed to load"

**Issue**: Missing dependencies or build errors

**Solution**:
```bash
rm -rf node_modules dist
npm install
npm run build
```

### "Icons not found"

**Issue**: Icons weren't generated

**Solution**:
```bash
node generate-icons.js
npm run build
```

### "Content script not loading"

**Issue**: Extension not injecting into page

**Solution**:
1. Check `chrome://extensions/` for errors
2. Ensure "Developer mode" is enabled
3. Click the refresh icon on the extension
4. Reload the test page

### "Downloads not working"

**Issue**: Missing permissions

**Solution**:
- Check that manifest.json includes `"downloads"` permission
- Rebuild and reload extension
- Check Chrome's download settings (chrome://settings/downloads)

---

## Verification Checklist

After installation, verify:

- [ ] Extension icon 📷 appears in toolbar
- [ ] Clicking icon opens popup
- [ ] Popup shows "Scanning page..." message
- [ ] On test-page.html, shows "Found 12 image elements"
- [ ] Can select and deselect images
- [ ] Filters work (Select All, WebP, PNG, Max Size)
- [ ] "Download Selected" button is enabled when images are selected
- [ ] Downloads go to Downloads/images/ folder

---

## Uninstalling

1. Go to `chrome://extensions/`
2. Find "Image Downloader from Element"
3. Click "Remove"
4. Confirm removal

---

## Updating

After making changes to the code:

1. Rebuild:
   ```bash
   npm run build
   ```

2. Reload extension:
   - Go to `chrome://extensions/`
   - Find your extension
   - Click the refresh icon 🔄

3. Reload any open tabs where you're testing

---

## Browser Compatibility

| Browser | Status | Notes |
|---------|--------|-------|
| Chrome | ✅ Fully supported | Primary target |
| Edge (Chromium) | ✅ Fully supported | Same as Chrome |
| Brave | ✅ Fully supported | Same as Chrome |
| Firefox | ❌ Not supported | Uses different extension API |
| Safari | ❌ Not supported | Uses different extension API |

---

## System Requirements

- **Node.js**: v16 or higher
- **npm**: v7 or higher
- **Browser**: Chrome 88+ (Manifest V3 support)
- **OS**: macOS, Windows, or Linux

Check your versions:
```bash
node --version
npm --version
```

---

## Next Steps

After successful installation:

1. Read [QUICKSTART.md](QUICKSTART.md) for usage guide
2. Review [FEATURES.md](FEATURES.md) for capabilities
3. See [TESTING.md](TESTING.md) for testing instructions
4. Try it on real websites like Medium.com

---

## Support

If you encounter issues:
1. Check the troubleshooting section above
2. Review console logs (right-click extension icon → Inspect popup)
3. Check background service worker logs (chrome://extensions/ → Inspect views)
4. Verify all files exist in `dist/` folder
