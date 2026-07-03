/**
 * mathematics.routes.js
 * Route/page-name constants for the Mathematics module.
 * All navigation goes through the shared showPage() in app.js,
 * which uses CSS id="page-<name>" to activate a page.
 *
 * Keep these in sync with the page IDs in index.html.
 */

"use strict";

const MathRoutes = Object.freeze({
  /** Home screen (subject grid) */
  HOME: "home",

  /** Generic subject/chapters screen (shared with existing subjects) */
  SUBJECT: "subject",

  /** Viewer screen (shared with existing subjects) */
  VIEWER: "viewer",

  /** Premium screen */
  PREMIUM: "premium",
});
