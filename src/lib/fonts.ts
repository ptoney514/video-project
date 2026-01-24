// Font loading via @remotion/google-fonts
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadJetBrainsMono } from '@remotion/google-fonts/JetBrainsMono';

// Load Inter font (heading and body text)
const { fontFamily: interFamily } = loadInter();

// Load JetBrains Mono font (code)
const { fontFamily: jetBrainsFamily } = loadJetBrainsMono();

export const fontFamilies = {
  heading: interFamily,
  body: interFamily,
  code: jetBrainsFamily,
} as const;

// CSS-ready font stacks with fallbacks
export const fontStacks = {
  heading: `${interFamily}, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,
  body: `${interFamily}, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,
  code: `${jetBrainsFamily}, "Fira Code", "Cascadia Code", Consolas, monospace`,
} as const;

// Export individual font families for direct use
export { interFamily, jetBrainsFamily };
