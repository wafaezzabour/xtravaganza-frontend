/// <reference types="vite/client" />

// Allow importing images as modules without TypeScript errors.
// Vite already supports this by default, but having a declaration
// file keeps editors happy when you import `.png`/`.jpg`/etc.

declare module '*.png';
declare module '*.jpg';
declare module '*.jpeg';
declare module '*.svg';
