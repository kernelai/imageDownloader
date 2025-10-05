# Testing Guide

## Loading the Extension

1. Build the extension:
   ```bash
   npm run build
   ```

2. Open Chrome and navigate to `chrome://extensions/`

3. Enable "Developer mode" (toggle in top right)

4. Click "Load unpacked"

5. Select the `dist` folder from this project

6. The extension icon should appear in your toolbar

## Testing Scenarios

### Test 1: Medium Article (Complex Picture Elements)

1. Navigate to any Medium article with images
   Example: https://medium.com/@example/article

2. Click the extension icon

3. Verify:
   - ✅ All images are detected
   - ✅ WebP and PNG formats are shown
   - ✅ Multiple sizes (640w, 720w, etc.) are listed
   - ✅ Image names are extracted correctly

4. Test filters:
   - Click "Select All" → All checkboxes should be checked
   - Click "WebP Only" → Only WebP sources should be selected
   - Click "PNG Only" → Only PNG sources should be selected
   - Click "Max Size" → Only largest size for each image selected

5. Download:
   - Select some images
   - Click "Download Selected"
   - Check your Downloads folder → `images/` subdirectory should contain files

### Test 2: Simple Image Tags

1. Navigate to a page with simple `<img>` tags
   Example: Create a test HTML file:

   ```html
   <!DOCTYPE html>
   <html>
   <body>
     <img src="https://via.placeholder.com/640" alt="Test 1">
     <img srcset="https://via.placeholder.com/320 320w,
                  https://via.placeholder.com/640 640w,
                  https://via.placeholder.com/1280 1280w"
          src="https://via.placeholder.com/640" alt="Test 2">
   </body>
   </html>
   ```

2. Open the test file in Chrome

3. Click the extension icon

4. Verify:
   - ✅ Both images are detected
   - ✅ Srcset is parsed correctly (3 sizes for second image)

### Test 3: Login-Protected Site

1. Log in to any website with images (e.g., Twitter, Instagram, etc.)

2. Navigate to a page with images

3. Click the extension icon

4. Verify:
   - ✅ Images are extracted (extension uses your logged-in session)
   - ✅ Downloads work correctly

### Test 4: Empty Page

1. Navigate to a page without images
   Example: `chrome://newtab`

2. Click the extension icon

3. Verify:
   - ✅ "No images found" message is shown

## Debugging

### Console Logs

1. **Popup Console**:
   - Right-click the extension icon → "Inspect popup"
   - View console for popup errors

2. **Content Script Console**:
   - Open DevTools on the page (F12)
   - Look for "Image Downloader: Content script loaded" message

3. **Background Script Console**:
   - Go to `chrome://extensions/`
   - Click "Inspect views: service worker"
   - View console for download errors

### Common Issues

**Issue**: Extension icon doesn't appear
- Solution: Rebuild and reload extension in `chrome://extensions/`

**Issue**: "No images found" on pages with images
- Solution: Check content script console for errors
- Verify manifest permissions

**Issue**: Downloads fail
- Solution: Check background service worker console
- Verify `downloads` permission in manifest

**Issue**: Images from other domains fail to download
- Solution: Check `host_permissions` in manifest (should include `<all_urls>`)

## Test Results Checklist

- [ ] Extension loads without errors
- [ ] Icon appears in toolbar
- [ ] Popup opens and displays UI
- [ ] Content script extracts `<picture>` elements
- [ ] Content script extracts `<img>` elements
- [ ] Srcset parsing works correctly
- [ ] All filters work (Select All, WebP, PNG, Max Size)
- [ ] File naming is correct
- [ ] Downloads save to `images/` folder
- [ ] Works on login-protected sites
- [ ] Shows error on pages without images

## Performance Testing

Test with a page containing 50+ images:

1. Measure extraction time (should be < 1 second)
2. Test UI responsiveness with many images
3. Test downloading 100+ files
   - Downloads should queue properly
   - No browser crashes

## Compatibility Testing

Test on:
- [ ] Chrome (latest)
- [ ] Edge (Chromium)
- [ ] Brave

## Next Steps

After testing, consider adding:
- [ ] Right-click context menu for individual images
- [ ] Keyboard shortcuts
- [ ] Custom download folder selection
- [ ] Progress bar for downloads
- [ ] Download history
