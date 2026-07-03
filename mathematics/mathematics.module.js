/**
 * mathematics.module.js
 * UI controller for the Mathematics subject.
 *
 * Provides three logical "screens" that reuse the shared HTML pages:
 *   1. Subject card  — rendered into the home grid by app.js (via subjectsGrid)
 *   2. Chapter list  — reuses  #page-subject / #chaptersList
 *   3. Solution viewer — reuses  #page-viewer / #viewerScroll
 *
 * Depends on (load order in index.html):
 *   mathematics.model.js  →  mathematics.repository.js  →  mathematics.module.js
 *
 * app.js must also be loaded; this module calls the shared helpers:
 *   showPage(name), showToast(text)
 */

"use strict";

const MathModule = (() => {

  // ── Subject-screen (chapters list) ────────────────────────────────────────

  /**
   * Populate #page-subject with Mathematics chapters and navigate to it.
   * Mirrors renderChapters() in app.js but scoped to Mathematics.
   */
  function openMathSubject() {
    const subject = MathRepository.getSubjectMeta();
    const chapters = MathRepository.getAllChapters();

    // Update the shared subject title
    document.getElementById("subjectTitle").textContent = subject.name;

    // Render chapter cards
    const list = document.getElementById("chaptersList");
    list.innerHTML = "";

    chapters.forEach((chapterName, i) => {
      const btn = document.createElement("button");
      btn.className = "option-card";
      btn.textContent = `${i + 1}. ${chapterName}`;
      btn.addEventListener("click", () => openMathChapter(chapterName, i));
      list.appendChild(btn);
    });

    // Navigate — back arrow on #page-subject already goes to "home"
    showPage(MathRoutes.SUBJECT);
  }

  // ── Solution viewer ────────────────────────────────────────────────────────

  /**
   * Load solution images for a chapter and open the viewer.
   * Mirrors openChapter() in app.js but uses MathRepository.
   *
   * @param {string} chapterName  — display name
   * @param {number} index        — 0-indexed position in chapter list
   */
  async function openMathChapter(chapterName, index) {
    const chNum  = index + 1;

    // Show a loading indicator while images are resolved
    _setViewerLoading(true);
    showPage(MathRoutes.VIEWER);

    let images;
    try {
      images = await MathRepository.getChapterImages(chNum);
    } catch (err) {
      console.error("[MathModule] Failed to load chapter images:", err);
      images = [];
    }

    _setViewerLoading(false);

    // No images — solutions not yet available
    if (!images || images.length === 0) {
      showPage(MathRoutes.SUBJECT);
      showToast(`${chapterName} solutions coming soon`);
      return;
    }

    // Set chapter name in header
    const titleEl = document.getElementById("viewerTitle");
    if (titleEl) titleEl.textContent = chapterName;
    // Render slides
    _renderViewer(images);
  }

  // ── Private helpers ────────────────────────────────────────────────────────

  /**
   * Show/hide a loading spinner inside the viewer scroll area.
   * Uses an inline style so it doesn't interfere with existing CSS.
   * @param {boolean} isLoading
   */
  function _setViewerLoading(isLoading) {
    const scroll = document.getElementById("viewerScroll");
    if (!scroll) return;

    if (isLoading) {
      scroll.innerHTML =
        `<div id="mathLoadingIndicator" style="
            display:flex;align-items:center;justify-content:center;
            height:100vh;font-size:15px;color:#555;font-family:system-ui,sans-serif;
          ">Loading…</div>`;
    } else {
      const indicator = document.getElementById("mathLoadingIndicator");
      if (indicator) indicator.remove();
    }
  }

  /**
   * Populate the viewer scroll container with solution image slides.
   * Matches the exact HTML structure used by openChapter() in app.js.
   * @param {string[]} images  — array of relative image src paths
   */
  function _renderViewer(images) {
    const scroll = document.getElementById("viewerScroll");
    if (!scroll) return;

    scroll.innerHTML = "";

    images.forEach((src, i) => {
      const slide = document.createElement("div");
      slide.className = "viewer-slide";
      slide.innerHTML =
        `<img src="${src}" alt="Page ${i + 1}" loading="eager" decoding="sync"/>` +
        `<div class="viewer-page-num">${i + 1} / ${images.length}</div>`;
      scroll.appendChild(slide);
    });

    scroll.scrollTop = 0;
  }

  // ── Public API ─────────────────────────────────────────────────────────────

  return {
    /** Call this to open the Mathematics chapters screen. */
    openSubject: openMathSubject,
  };

})();
