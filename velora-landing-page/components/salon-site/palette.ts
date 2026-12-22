// Turns the one colour an owner picks into the whole set a page needs, readable whatever they pick.
// Works in OKLCH, where equal lightness looks equally light in every hue.

type Rgb = [number, number, number];

const toLinear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const toGamma = (v: number) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);
const parse = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as Rgb;
const format = (rgb: Rgb) => `#${rgb.map((v) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, "0")).join("")}`;

function toLch(hex: string): [number, number, number] {
  const [r, g, b] = parse(hex).map(toLinear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const b2 = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, Math.hypot(a, b2), Math.atan2(b2, a)];
}

function fromLch(l: number, c: number, h: number): string {
  const [a, b] = [c * Math.cos(h), c * Math.sin(h)];
  const L = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const M = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const S = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return format([
    toGamma(Math.max(0, 4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S)),
    toGamma(Math.max(0, -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S)),
    toGamma(Math.max(0, -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S)),
  ]);
}

const luminance = (hex: string) => {
  const [r, g, b] = parse(hex).map(toLinear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export function contrast(one: string, other: string) {
  const [low, high] = [luminance(one), luminance(other)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
}

const AA = 4.5;

export function customPalette(field: string) {
  const [l, c, h] = toLch(field);
  const ground = fromLch(0.985, Math.min(c * 0.08, 0.012), h);
  const ink = fromLch(0.22, Math.min(c * 0.4, 0.05), h);
  const pale = (light: number) => fromLch(light, Math.min(c * 0.25, 0.03) * (light < 1 ? 1 : 0), h);
  const deep = (light: number) => fromLch(light, Math.min(c * 0.6, 0.08) * (light > 0 ? 1 : 0), h);
  // Black or white always reaches 4.5 on any colour, so one of these does.
  const light = [pale(0.96), "#ffffff"].find((text) => contrast(text, field) >= AA);
  const dark = [deep(0.27), deep(0.18), "#000000"].find((text) => contrast(text, field) >= AA);
  const isDark = Boolean(light) && (!dark || l < 0.62);
  const on = (isDark ? light : dark) ?? "#000000";
  const strong = contrast(field, ground) >= AA ? field : deep(0.3);
  return {
    dark: isDark,
    vars: {
      "--field": field, "--on": on, "--ground": ground, "--ink": ink, "--strong": strong, "--on-strong": ground,
      // Quieter text mixes in some of the colour behind it. Mid tones have no contrast to spare.
      "--soften": contrast(on, field) >= 7 ? "84%" : "100%",
    } as Record<string, string>,
  };
}

const DARK_FIELDS = new Set(["cherry", "pine", "sea", "ink"]);

export const fieldIsDark = (site: { color: string; custom_color?: string | null }) =>
  site.custom_color ? customPalette(site.custom_color).dark : DARK_FIELDS.has(site.color);
