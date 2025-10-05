# Manual Testing Guide

## Prerequisites
1. Extension has been built: `npm run build`
2. Extension is loaded in Chrome (see installation instructions)
3. Test page is open: `file:///Users/liuzhen/project/tools/downloadFromElement/test-page.html`

## Test Cases

### Test 1: Custom Naming Feature

**Objective**: Verify that custom naming works correctly

**Steps**:
1. Open test page in Chrome
2. Click the extension icon
3. Wait for images to load in popup
4. Find the first image group
5. Enter custom name: `test-custom-name`
6. Select all sources for that image
7. Click "Download Selected"
8. Check Downloads/images/ folder

**Expected Result**:
- Files are downloaded with custom name
- Format: `test-custom-name-{width}w.{ext}`
- Example: `test-custom-name-640w.webp`

**Pass/Fail**: _______

---

### Test 2: Image Location - Scroll to Image

**Objective**: Verify that clicking "Locate" scrolls to the image

**Steps**:
1. Open test page in Chrome
2. Scroll to bottom of the page
3. Click the extension icon
4. Click "📍 Locate" button on the first image group
5. Observe page behavior

**Expected Result**:
- Page smoothly scrolls to the first image
- Image is centered in viewport
- No errors in console

**Pass/Fail**: _______

---

### Test 3: Image Highlighting

**Objective**: Verify that images are highlighted with red border

**Steps**:
1. Open test page in Chrome
2. Click the extension icon
3. Click "📍 Locate" button on any image group
4. Observe the target image

**Expected Result**:
- Image has red border (3px solid)
- Border has offset (2px)
- Shadow effect visible (rgba(255, 0, 0, 0.5))
- Highlight disappears after 5 seconds

**Pass/Fail**: _______

---

### Test 4: Multiple Image Location

**Objective**: Verify that highlighting switches between images

**Steps**:
1. Open test page in Chrome
2. Click the extension icon
3. Click "📍 Locate" on first image group
4. Wait 1 second
5. Click "📍 Locate" on second image group

**Expected Result**:
- First highlight is removed
- Second image is highlighted
- Only one image highlighted at a time

**Pass/Fail**: _______

---

### Test 5: Custom Naming with Original Filename Fallback

**Objective**: Verify that original filename is used when no custom name is provided

**Steps**:
1. Open test page in Chrome
2. Click the extension icon
3. Leave custom name field empty for first image
4. Enter custom name for second image: `second-image`
5. Select sources from both images
6. Click "Download Selected"

**Expected Result**:
- First image uses original filename from URL
- Second image uses `second-image-{width}w.{ext}`

**Pass/Fail**: _______

---

### Test 6: Input Field Interaction

**Objective**: Verify that custom name input works correctly

**Steps**:
1. Open test page in Chrome
2. Click the extension icon
3. Click in custom name input field
4. Type: `my-custom-name`
5. Clear the field
6. Type: `another-name`
7. Check value is stored

**Expected Result**:
- Input accepts text
- Input can be cleared
- Input can be changed
- Focus styles work (blue border)

**Pass/Fail**: _______

---

### Test 7: Locate Button on Different Element Types

**Objective**: Verify locate works for both picture and img elements

**Steps**:
1. Open test page in Chrome
2. Click the extension icon
3. Identify which groups are `<picture>` vs `<img>`
4. Click "📍 Locate" on a picture element (Test 1)
5. Click "📍 Locate" on an img element (Test 2 or 3)

**Expected Result**:
- Both element types highlight correctly
- Scrolling works for both types
- No console errors

**Pass/Fail**: _______

---

### Test 8: Integration with Existing Filters

**Objective**: Verify new features work with existing filter buttons

**Steps**:
1. Open test page in Chrome
2. Click the extension icon
3. Enter custom names for 2-3 images
4. Click "Select All" filter
5. Click "WebP Only" filter
6. Click "Max Size" filter
7. Download selected images

**Expected Result**:
- Custom names are preserved after using filters
- Downloaded files use custom names
- Filters work normally

**Pass/Fail**: _______

---

### Test 9: UI Layout and Styling

**Objective**: Verify that UI looks correct and is usable

**Steps**:
1. Open test page in Chrome
2. Click the extension icon
3. Review the popup UI

**Expected Result**:
- Custom name input is visible and properly sized
- Locate button has emoji icon "📍"
- Controls are properly aligned
- Input and button fit in one row
- No text overflow or layout issues
- Mobile-friendly if tested on smaller screen

**Pass/Fail**: _______

---

### Test 10: Performance with Many Images

**Objective**: Verify extension works with multiple images

**Steps**:
1. Open test page in Chrome (has 7 image elements)
2. Click the extension icon
3. Enter custom names for all images
4. Click locate on multiple images rapidly
5. Select all and download

**Expected Result**:
- Extension remains responsive
- No lag when entering names
- Locate works for all images
- Downloads complete successfully
- No memory leaks or console errors

**Pass/Fail**: _______

---

## Console Checks

During all tests, check browser console for:
- ✓ No JavaScript errors
- ✓ Content script loaded message
- ✓ Background service worker loaded message
- ✓ Successful message passing between components

## Regression Tests

Ensure existing features still work:
- [ ] Select All button
- [ ] WebP Only filter
- [ ] PNG Only filter
- [ ] Max Size filter
- [ ] Download button enable/disable
- [ ] Selected count update
- [ ] Image extraction from srcset
- [ ] Image extraction from picture elements

## Edge Cases

Test these scenarios:
- [ ] Page with no images
- [ ] Page with only one image
- [ ] Custom name with special characters: `test-!@#$%`
- [ ] Very long custom name (100+ characters)
- [ ] Empty custom name (should use original)
- [ ] Locate image that's already in viewport
- [ ] Locate image that's far below fold
- [ ] Rapidly clicking locate multiple times

## Test Results Summary

**Date**: _____________
**Tester**: _____________
**Build Version**: _____________

**Total Tests**: 10
**Passed**: _____
**Failed**: _____
**Issues Found**: _____

## Issues Log

| Test # | Issue Description | Severity | Notes |
|--------|-------------------|----------|-------|
|        |                   |          |       |
|        |                   |          |       |
|        |                   |          |       |

## Sign-off

- [ ] All critical tests passed
- [ ] All issues documented
- [ ] Ready for production

**Signature**: ________________
**Date**: ________________
