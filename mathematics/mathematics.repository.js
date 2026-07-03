/**
 * mathematics.repository.js
 * Data-access layer for Mathematics solutions.
 * Resolves which solution image files exist for a given chapter.
 *
 * Depends on:  mathematics.model.js  (must be loaded first)
 */

"use strict";

const MathRepository = (() => {

  const SUBJECT_KEY  = MATH_SUBJECT.key;   // "mathematics"
  const IMAGE_BASE   = SUBJECT_KEY;         // folder: mathematics/

  /**
   * Probe a single image URL.
   * Resolves true if the image loads, false otherwise.
   * @param {string} src
   * @returns {Promise<boolean>}
   */
  function _probeImage(src) {
    return new Promise(resolve => {
      const img = new Image();
      img.onload  = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = src;
    });
  }

  /**
   * Build the list of solution image paths for one chapter.
   * Uses MATH_PAGE_COUNTS when available; falls back to probing up to 30 images.
   *
   * @param {number} chNum  — 1-indexed chapter number
   * @returns {Promise<string[]>}  array of relative image paths, e.g. ["mathematics/ch1/p-1.jpg", …]
   */
  async function getChapterImages(chNum) {
    const knownCount = MATH_PAGE_COUNTS[chNum];

    // Fast path: page count is known
    if (knownCount && knownCount > 0) {
      return Array.from({ length: knownCount }, (_, i) =>
        `${IMAGE_BASE}/ch${chNum}/p-${i + 1}.jpg`
      );
    }

    // Slow path: probe up to 30 images sequentially
    const MAX_PROBE = 30;
    const probes = await Promise.all(
      Array.from({ length: MAX_PROBE }, (_, i) =>
        _probeImage(`${IMAGE_BASE}/ch${chNum}/p-${i + 1}.jpg`)
      )
    );

    let count = 0;
    for (const ok of probes) {
      if (ok) count++;
      else break; // stop at first gap
    }

    return Array.from({ length: count }, (_, i) =>
      `${IMAGE_BASE}/ch${chNum}/p-${i + 1}.jpg`
    );
  }

  /**
   * Returns all chapter names.
   * @returns {string[]}
   */
  function getAllChapters() {
    return MATH_CHAPTERS.slice(); // defensive copy
  }

  /**
   * Returns the subject metadata object.
   * @returns {{ key: string, name: string, emoji: string }}
   */
  function getSubjectMeta() {
    return Object.assign({}, MATH_SUBJECT);
  }

  return { getChapterImages, getAllChapters, getSubjectMeta };

})();
