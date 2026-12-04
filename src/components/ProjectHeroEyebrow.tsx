"use client";

import { useEffect, useRef } from "react";

type Color = [number, number, number];

const sampleCache = new Map<string, Uint8ClampedArray>();
const fadeStops = [
  [0, 0],
  [0.24, 0.05],
  [0.54, 0.32],
  [0.82, 0.82],
  [1, 1],
] as const;

function colorValue(context: CanvasRenderingContext2D, value: string): Color | null {
  context.clearRect(0, 0, 1, 1);
  context.fillStyle = "#000";
  context.fillStyle = value;
  context.fillRect(0, 0, 1, 1);
  const pixel = context.getImageData(0, 0, 1, 1).data;
  return pixel[3] ? [pixel[0], pixel[1], pixel[2]] : null;
}

function luminance(color: Color) {
  const channels = color.map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

function contrast(first: Color, second: Color) {
  const firstLuminance = luminance(first);
  const secondLuminance = luminance(second);
  return (Math.max(firstLuminance, secondLuminance) + 0.05) / (Math.min(firstLuminance, secondLuminance) + 0.05);
}

function blend(source: Color, overlay: Color, opacity: number): Color {
  return source.map((channel, index) => channel * (1 - opacity) + overlay[index] * opacity) as Color;
}

function fadeOpacity(position: number) {
  const progress = Math.max(0, Math.min(1, position));
  for (let index = 1; index < fadeStops.length; index += 1) {
    const [end, endOpacity] = fadeStops[index];
    const [start, startOpacity] = fadeStops[index - 1];
    if (progress <= end) return startOpacity + ((endOpacity - startOpacity) * (progress - start)) / (end - start);
  }
  return 1;
}

function positionOffset(value: string, remaining: number) {
  if (value === "left" || value === "top") return 0;
  if (value === "right" || value === "bottom") return remaining;
  if (value === "center") return remaining / 2;
  if (value.startsWith("calc(")) {
    const percentage = value.match(/(-?\d+(?:\.\d+)?)%/);
    const pixels = value.match(/([+-])\s*(\d+(?:\.\d+)?)px/);
    return (remaining * Number(percentage?.[1] ?? 0)) / 100 + (pixels ? (pixels[1] === "-" ? -1 : 1) * Number(pixels[2]) : 0);
  }
  if (value.endsWith("%")) return (remaining * Number.parseFloat(value)) / 100;
  return Number.parseFloat(value) || 0;
}

function imagePlacement(image: HTMLImageElement) {
  const rect = image.getBoundingClientRect();
  const style = getComputedStyle(image);
  const naturalWidth = image.naturalWidth;
  const naturalHeight = image.naturalHeight;
  if (!rect.width || !rect.height || !naturalWidth || !naturalHeight) return null;
  const contain = Math.min(rect.width / naturalWidth, rect.height / naturalHeight);
  const cover = Math.max(rect.width / naturalWidth, rect.height / naturalHeight);
  let width = rect.width;
  let height = rect.height;
  if (style.objectFit !== "fill") {
    const scale = style.objectFit === "contain" ? contain : style.objectFit === "none" ? 1 : style.objectFit === "scale-down" ? Math.min(1, contain) : cover;
    width = naturalWidth * scale;
    height = naturalHeight * scale;
  }
  const [horizontal = "50%", vertical = "50%"] = style.objectPosition.match(/calc\([^)]*\)|[^\s]+/g) ?? [];
  return {
    rect,
    left: rect.left + positionOffset(horizontal, rect.width - width),
    top: rect.top + positionOffset(vertical, rect.height - height),
    width,
    height,
    naturalWidth,
    naturalHeight,
  };
}

export function ProjectHeroEyebrow({ children, locale }: { children: string; locale: string }) {
  const labelRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const label = labelRef.current;
    const artwork = label?.closest<HTMLElement>(".case-study-hero-artwork");
    const image = artwork?.querySelector<HTMLImageElement>("#project-hero-image img");
    const wrapper = artwork?.querySelector<HTMLElement>(".case-study-hero-image");
    if (!label || !image || !wrapper) return;

    let timer: number | undefined;
    let disposed = false;
    const reset = () => {
      delete label.dataset.heroEyebrowContrast;
      label.style.removeProperty("--hero-eyebrow-shift");
    };
    const analyze = () => {
      if (disposed || document.documentElement.dataset.projectTransition === "active") return;
      try {
        reset();
        const placement = imagePlacement(image);
        if (!placement || !image.complete) {
          reset();
          return;
        }
        const labelRect = label.getBoundingClientRect();
        const textRange = document.createRange();
        textRange.selectNodeContents(label);
        const textRect = textRange.getBoundingClientRect();
        const left = Math.max(labelRect.left, textRect.left, placement.rect.left, placement.left);
        const top = Math.max(labelRect.top, textRect.top, placement.rect.top, placement.top);
        const right = Math.min(labelRect.right, textRect.right, placement.rect.right, placement.left + placement.width);
        const bottom = Math.min(labelRect.bottom, textRect.bottom, placement.rect.bottom, placement.top + placement.height);
        if (right <= left || bottom <= top) {
          reset();
          return;
        }

        const canvas = document.createElement("canvas");
        canvas.width = Math.min(512, Math.max(32, Math.ceil(right - left) * 2));
        canvas.height = Math.min(96, Math.max(12, Math.ceil(bottom - top) * 2));
        const context = canvas.getContext("2d", { willReadFrequently: true });
        if (!context) return;
        const textColor = colorValue(context, getComputedStyle(label).color);
        const themeStyle = getComputedStyle(document.documentElement);
        const foregroundColor = colorValue(context, themeStyle.getPropertyValue("--color-text").trim());
        const backgroundColor = colorValue(context, themeStyle.getPropertyValue("--color-background").trim());
        if (!textColor || !foregroundColor || !backgroundColor) return;
        const sourceX = ((left - placement.left) / placement.width) * placement.naturalWidth;
        const sourceY = ((top - placement.top) / placement.height) * placement.naturalHeight;
        const sourceWidth = ((right - left) / placement.width) * placement.naturalWidth;
        const sourceHeight = ((bottom - top) / placement.height) * placement.naturalHeight;
        const cacheKey = [image.currentSrc, sourceX, sourceY, sourceWidth, sourceHeight, canvas.width, canvas.height].map((value) => (typeof value === "number" ? value.toFixed(1) : value)).join("|");
        let pixels = sampleCache.get(cacheKey);
        if (!pixels) {
          context.clearRect(0, 0, canvas.width, canvas.height);
          context.drawImage(image, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, canvas.width, canvas.height);
          pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
          if (sampleCache.size >= 32) sampleCache.delete(sampleCache.keys().next().value as string);
          sampleCache.set(cacheKey, pixels);
        }

        const wrapperRect = wrapper.getBoundingClientRect();
        const fadeStyle = getComputedStyle(wrapper, "::after");
        const fadeTop = wrapperRect.top + (Number.parseFloat(fadeStyle.top) || 0);
        const fadeBottom = wrapperRect.bottom - (Number.parseFloat(fadeStyle.bottom) || 0);
        const fadeStrength = fadeStyle.display === "none" ? 0 : Number.parseFloat(fadeStyle.opacity);
        const backgrounds: Color[] = [];
        for (let row = 0; row < canvas.height; row += 1) {
          const sampleY = top + ((row + 0.5) / canvas.height) * (bottom - top);
          const existingFade = sampleY < fadeTop || fadeBottom <= fadeTop ? 0 : fadeOpacity((sampleY - fadeTop) / (fadeBottom - fadeTop)) * (Number.isFinite(fadeStrength) ? fadeStrength : 1);
          for (let column = 0; column < canvas.width; column += 1) {
            const offset = (row * canvas.width + column) * 4;
            const sampleX = left + ((column + 0.5) / canvas.width) * (right - left);
            const fadePosition = (sampleX - wrapperRect.left) / wrapperRect.width;
            const fadeMask = Math.max(0, Math.min(1, (0.7 - fadePosition) / 0.45));
            const pixel: Color = [pixels[offset], pixels[offset + 1], pixels[offset + 2]];
            const opaquePixel = blend(backgroundColor, pixel, pixels[offset + 3] / 255);
            backgrounds.push(blend(opaquePixel, backgroundColor, existingFade * fadeMask));
          }
        }

        const sufficient = (color: Color) => backgrounds.every((background) => contrast(color, background) >= 4.5);
        if (sufficient(textColor)) return;
        if (sufficient(foregroundColor)) {
          label.dataset.heroEyebrowContrast = "foreground";
          return;
        }
        const shift = textRect.right - placement.rect.left + 2;
        if (shift > 0 && shift <= 8 && labelRect.left - shift >= 8) {
          label.style.setProperty("--hero-eyebrow-shift", `${-shift}px`);
          return;
        }
        label.dataset.heroEyebrowContrast = "shadow";
      } catch {
        reset();
      }
    };
    const schedule = () => {
      if (disposed) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(analyze, 120);
    };
    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(label);
    resizeObserver.observe(image);
    resizeObserver.observe(wrapper);
    const rootObserver = new MutationObserver(schedule);
    rootObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "lang", "data-project-transition"] });
    const intersectionObserver = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        window.clearTimeout(timer);
        timer = window.setTimeout(analyze, 850);
      }
    });
    intersectionObserver.observe(label);
    image.addEventListener("load", schedule);
    image.addEventListener("error", reset);
    window.addEventListener("resize", schedule);
    void document.fonts.ready.then(schedule);
    schedule();

    return () => {
      disposed = true;
      window.clearTimeout(timer);
      resizeObserver.disconnect();
      rootObserver.disconnect();
      intersectionObserver.disconnect();
      image.removeEventListener("load", schedule);
      image.removeEventListener("error", reset);
      window.removeEventListener("resize", schedule);
    };
  }, [children, locale]);

  return (
    <p
      className='case-study-hero-headline-label'
      ref={labelRef}
    >
      {children}
    </p>
  );
}
