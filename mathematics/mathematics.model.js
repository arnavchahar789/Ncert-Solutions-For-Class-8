/**
 * mathematics.model.js
 * Data model for Class 8 Mathematics subject.
 * Add new chapters to MATH_CHAPTERS and their page counts to MATH_PAGE_COUNTS.
 * Add solution images as:  mathematics/ch<N>/p-<page>.jpg
 */

"use strict";

/** All Class 8 NCERT Mathematics chapter names in order. */
const MATH_CHAPTERS = [
  "Rational Numbers",
  "Linear Equations in One Variable",
  "Understanding Quadrilaterals",
  "Data Handling",
  "Squares and Square Roots",
  "Cubes and Cube Roots",
  "Comparing Quantities",
  "Algebraic Expressions and Identities",
  "Mensuration",
  "Exponents and Powers",
  "Direct and Inverse Proportions",
  "Factorisation",
  "Introduction to Graphs",
];

/**
 * Known page counts per chapter (1-indexed).
 * Set to 0 or omit a key if no solution images exist yet —
 * the viewer will show a "coming soon" toast.
 * Update these numbers whenever you add new solution images.
 *
 * Format:  { chapterNumber: pageCount }
 */
const MATH_PAGE_COUNTS = {
   1: 0,
   2: 0,
   3: 0,
   4: 0,
   5: 0,
   6: 0,
   7: 0,
   8: 0,
   9: 0,
  10: 0,
  11: 0,
  12: 0,
  13: 0,
};

/** Subject metadata — mirrors the shape used in subjects[] in app.js */
const MATH_SUBJECT = {
  key:   "mathematics",
  name:  "Mathematics",
  emoji: "\u{1F4D0}", // 📐
};
