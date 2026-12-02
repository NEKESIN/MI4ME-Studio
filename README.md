# MI4ME Studio — web prototype

A static, browser-local prototype for the MI4ME batch image workflow. The source is kept in `src/`; `dist/` is the deployable static site.

## Included in this draft

- Figma-inspired blank canvas with pointer and lasso selection
- Frame presets for tablet, desktop, presentation, paper, smartwatch, and social media sizes
- Frames appear as editable entries in the image layers list
- Rectangle, ellipse, line, arrow, pen, and text tools; the first four shape tools have a dropdown menu
- Alt-drag duplicates selected canvas objects; one-shot drawing tools return to pointer selection after use
- Paste copied images into the canvas with Ctrl+V
- Multi-image import by file picker or drag and drop (JPG, PNG, WebP)
- Image selection, rename, reorder, and removal
- Batch resize, aspect ratio controls, brightness, contrast, saturation, and temperature
- PNG (default), JPG, and WebP export to a ZIP archive
- Undo / redo from the toolbar or Ctrl+Z / Ctrl+Y for image edits, canvas objects, imports, renames, reordering, and removals
- Project settings JSON download, canvas zoom, and pan
- Original files remain untouched; image processing runs in the browser

Sky, background, and environment replacement are shown as a future AI workflow and are not implemented in this prototype.

## Run locally

Open `dist/index.html` in a browser, or serve the `dist/` folder with a static HTTP server.
