# Changelog

## 1.4

- Hold **Laser** and enable **Arrow** to draw temporary arrows while reading
  or presenting. Release to straighten a rough line or smooth a curve.
  Arrows can follow a circular arc, an off-center parabola with unequal
  branches or an S-curve. The arrowhead follows the tangent at the tip.
- Show PgLockLab v1.4 in the toolbar, browser tab and welcome page.

## 1.3

- Introduce the PgLockLab wordmark and show PgLockLab v1.3 in the toolbar and browser tab.

## 1.1

- Use a blue toolbar and a wide document list with keyboard selection.
- Keep document selection and controls in a single top toolbar, with an
  overflow menu in narrow windows. Download uses an arrow and Bind displays
  the assigned symbol on a keycap.
- Show the PageLock version and the current document's version and update
  time alongside its title. Match the Trail popup to the reader colors.
- Use the major.minor version format: PageLock 1.1 in the toolbar, browser tab,
  welcome page, package metadata and service health response.
- Fully erase laser ink at the right and bottom edges when browser zoom makes
  devicePixelRatio smaller than one, including during fading and explicit clears.

## 1.0.0

PageLock is a local PDF viewer for scientists working on research papers.
The Python package and launcher retain the name Presenter.

- The toolbar and browser tab display PageLock 1.0.0.
- Switching and closing PDFs safely initializes the unused PDF.js annotation-editor registry, including before the first page finishes rendering.

- Smart Back swaps the two pages of the latest internal link or page-number
  jump. Browsing nearby pages preserves that pair, independently for each document.
- Bind assigns a single key to a document for switching while reading.
  Bindings persist locally and respect typing in fields and PDF forms.
- Download now matches the other toolbar buttons. Zoom uses one percentage
  field with minus and plus controls.
- Laser supports dots, freehand strokes and rectangles. Double-click on the
  page, hold the second press and drag for a rectangle. The trail defaults to
  one second each session; holding Laser reveals its duration setting.
- Present provides whole-page fullscreen slides with a laser pointer, keyboard
  navigation and a three-signal wheel threshold. Native PDF controls stay clickable.
  Returning from fullscreen retains the current page after the viewport resizes.
- Page locks preserve per-page review decisions and provide checks for editing agents.
- The eight-slide walkthrough demonstrates Smart Back, Bind, both laser modes,
  locks and native PDF animation with four original frames.
- AGENT_GUIDE.md gives AI assistants a complete feature tour for new users.

The release includes only application source, synthetic examples and public
documentation. User documents, catalogs, review decisions and local environments
remain outside the repository and release artifacts.
