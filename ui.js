// Shared rendering primitives — Preact + htm, no build step.
import { h, Component, render } from './vendor/preact.module.js';
import htm from './vendor/htm.module.js';

export const html = htm.bind(h);
export { h, Component, render };

// App-wide display settings (were Claude Design canvas props).
export const SETTINGS = {
  density: 'comfortable',   // 'comfortable' | 'compact'
};
