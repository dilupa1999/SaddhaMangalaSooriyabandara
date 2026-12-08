/**
 * Tiny dark navy-blue SVG blur placeholder matching the #050B14 / #0B1626 palette
 * so next/image transitions smoothly with zero bright flash.
 */
const BLUR_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8"><defs><radialGradient id="g" cx="50%" cy="40%" r="60%"><stop offset="0%" stop-color="#132944"/><stop offset="100%" stop-color="#050B14"/></radialGradient></defs><rect width="8" height="8" fill="url(#g)"/></svg>`;

export const NOIR_BLUR_DATA_URL = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  BLUR_SVG
)}`;
