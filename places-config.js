/*
 * Lucky Table — Google Places API (New) key.
 *
 * This key is public in a static PWA, so it is contained, not concealed:
 *   - restricted to Places API (New) + Maps JavaScript API only
 *   - HTTP-referrer locked to https://marktran4.github.io/*
 *   - daily quota caps per request type (500 / 500 / 500 / 1,000) + a $10/month budget alert
 * See README.md for the exact Google Cloud steps.
 */
window.PLACES_API_KEY = "AIzaSyBa61KLqQtsPkzCYdlIcZEZzFzzAMAWYXg";

/*
 * Map ID for the Map tab (Google Cloud > Maps > Map management > Create map ID,
 * type: JavaScript, vector).
 *
 * Required: the Map tab uses AdvancedMarkerElement, which renders NOTHING without a
 * map ID. Until this is filled in the tab shows a short setup message and skips the
 * API load entirely, so an unconfigured map costs nothing.
 */
window.MAPS_MAP_ID = "7f846bb11030b7ec6a9b6fcb";
