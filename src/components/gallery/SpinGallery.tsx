"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));
const withBasePath = (src: string) =>
  /^(?:[a-z]+:)?\/\//i.test(src) || src.startsWith("data:")
    ? src
    : `${BASE_PATH}${src}`;

const subscribeReducedMotion = (callback: () => void) => {
  if (typeof window === "undefined") return () => {};
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
};

const getReducedMotion = () => {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

export interface SpinGalleryPhoto {
  src: string;
  alt: string;
}

export interface SpinGalleryProps {
  photos?: SpinGalleryPhoto[];
  speed?: number;
  radius?: number;
  tilt?: number;
  cardWidth?: number;
  cardHeight?: number;
  brand?: string;
  eyebrow?: string;
  location?: string;
  className?: string;
}

const DEFAULT_PHOTOS: SpinGalleryPhoto[] = [
  { src: "/images/gallery-color.jpg", alt: "Corte de precisión con tijera" },
  { src: "/images/service-peluqueria.jpg", alt: "Brushing profesional en el salón" },
  { src: "/images/service-capilares.jpg", alt: "Tratamiento capilar y peinado" },
  { src: "/images/service-unas.jpg", alt: "Manicura con esmaltado natural" },
  { src: "/images/gallery-unas.jpg", alt: "Podología y estética de pies" },
  { src: "/images/service-depilacion.jpg", alt: "Depilación descartable" },
  { src: "/images/service-faciales.jpg", alt: "Tratamiento facial y corporal" },
  { src: "/images/gallery-salon.jpg", alt: "Lavado capilar en el salón" },
  { src: "/images/gallery-mirada.jpg", alt: "Colocación de pestañas en ramilletes" },
  { src: "/images/service-cejas.jpg", alt: "Diseño y perfilado de cejas" },
];

export function SpinGallery({
  photos = DEFAULT_PHOTOS,
  speed = 5.5,
  radius = 280,
  tilt = 16,
  cardWidth = 112,
  cardHeight = 160,
  brand = "Maira Estilista",
  eyebrow = "Estética integral unisex",
  location = "Buceo · Montevideo",
  className = "",
}: SpinGalleryProps) {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    () => false
  );

  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const frontShadeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const facingRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [entered, setEntered] = useState(false);

  const configRef = useRef({
    speed,
    radius,
    tilt,
    cardWidth,
    cardHeight,
  });

  useEffect(() => {
    configRef.current = { speed, radius, tilt, cardWidth, cardHeight };
  }, [speed, radius, tilt, cardWidth, cardHeight]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const root = rootRef.current;
    const stage = stageRef.current;
    const ring = ringRef.current;
    if (!root || !stage || !ring) return;

    const state = {
      angle: 0,
      velocity: 0,
      tiltX: 0,
      tiltY: 0,
      targetTiltX: 0,
      targetTiltY: 0,
      scrollBoost: 0,
      dragDelta: 0,
      dragging: false,
      hovered: false,
      visible: true,
    };
    const drag = {
      active: false,
      dragging: false,
      startX: 0,
      startY: 0,
      lastX: 0,
      lastTime: 0,
    };
    let raf = 0;
    let last = 0;
    let lastScroll = typeof window !== "undefined" ? window.scrollY : 0;
    let width = 1;

    const applyLayout = () => {
      const rect = root.getBoundingClientRect();
      width = Math.max(1, rect.width);
      const scale = clamp(width / 760, 0.55, 1);
      const cw = configRef.current.cardWidth * scale;
      const ch = configRef.current.cardHeight * scale;
      const ringRadius = Math.max(
        86,
        Math.min(
          configRef.current.radius,
          width * 0.46 - cw * 0.12
        )
      );
      const step = 360 / Math.max(photos.length, 3);

      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        card.style.width = `${cw}px`;
        card.style.height = `${ch}px`;
        card.style.transform = `translate(-50%, -50%) rotateY(${
          index * step
        }deg) translateZ(${ringRadius}px)`;
      });
    };

    const applyFrame = (dt: number) => {
      const config = configRef.current;
      const tiltEase = 1 - Math.exp(-dt * 7);
      state.tiltX += (state.targetTiltX - state.tiltX) * tiltEase;
      state.tiltY += (state.targetTiltY - state.tiltY) * tiltEase;

      if (state.dragging) {
        state.angle += state.dragDelta;
        state.dragDelta = 0;
      } else {
        const autoSpeed = config.speed * (state.hovered ? 0.22 : 1);
        const targetVelocity = autoSpeed + state.scrollBoost;
        state.velocity +=
          (targetVelocity - state.velocity) * (1 - Math.exp(-dt * 1.35));
        state.angle += state.velocity * dt;
        state.scrollBoost *= Math.exp(-dt * 2);
      }

      ring.style.transform = `rotateY(${state.angle}deg)`;
      stage.style.transform = `rotateX(${config.tilt + state.tiltX}deg) rotateY(${
        state.tiltY
      }deg)`;

      const step = 360 / Math.max(photos.length, 3);
      cardRefs.current.forEach((_, index) => {
        const depth = Math.cos(((state.angle + index * step) * Math.PI) / 180);
        const depthNorm = (depth + 1) / 2;
        const shade = 0.08 + 0.68 * (1 - depthNorm);
        const front = frontShadeRefs.current[index];
        if (front) front.style.opacity = shade.toFixed(3);
        const facing = facingRefs.current[index];
        if (facing) {
          const depthScale = 0.72 + 0.28 * depthNorm;
          facing.style.transform = `rotateY(${
            -(state.angle + index * step) * 0.88
          }deg) scale(${depthScale.toFixed(3)})`;
        }
      });
    };

    const loop = (now: number) => {
      raf = 0;
      if (!state.visible || document.hidden) return;
      const dt = last ? Math.min(0.05, Math.max(0.001, (now - last) / 1000)) : 1 / 60;
      last = now;
      applyFrame(dt);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (raf || !state.visible || document.hidden) return;
      last = 0;
      raf = requestAnimationFrame(loop);
    };

    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    };

    const onScroll = () => {
      if (!state.visible) return;
      const y = window.scrollY;
      const delta = Math.abs(y - lastScroll);
      lastScroll = y;
      state.scrollBoost = Math.min(
        95,
        state.scrollBoost + Math.min(delta, 160) * 0.075
      );
      start();
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      state.targetTiltY =
        clamp((event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5, -0.5, 0.5) *
        11;
      state.targetTiltX =
        clamp(0.5 - (event.clientY - rect.top) / Math.max(rect.height, 1), -0.5, 0.5) *
        7;

      if (!drag.active) return;

      if (!drag.dragging) {
        const dx = event.clientX - drag.startX;
        const dy = event.clientY - drag.startY;
        if (Math.abs(dx) < 7 && Math.abs(dy) < 7) return;
        if (Math.abs(dy) > Math.abs(dx)) {
          drag.active = false;
          return;
        }
        drag.dragging = true;
        drag.lastX = event.clientX;
        drag.lastTime = event.timeStamp;
        state.dragging = true;
        root.setPointerCapture?.(event.pointerId);
        return;
      }

      const dx = event.clientX - drag.lastX;
      const dt = Math.max((event.timeStamp - drag.lastTime) / 1000, 1 / 120);
      state.dragDelta += dx * 0.34;
      state.velocity = clamp((dx * 0.34) / dt, -260, 260);
      drag.lastX = event.clientX;
      drag.lastTime = event.timeStamp;
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      drag.active = true;
      drag.dragging = false;
      drag.startX = event.clientX;
      drag.startY = event.clientY;
      drag.lastX = event.clientX;
      drag.lastTime = event.timeStamp;
    };

    const endDrag = (event: PointerEvent) => {
      if (drag.dragging && root.hasPointerCapture?.(event.pointerId)) {
        root.releasePointerCapture(event.pointerId);
      }
      drag.active = false;
      drag.dragging = false;
      state.dragging = false;
    };

    const onPointerLeave = () => {
      state.targetTiltX = 0;
      state.targetTiltY = 0;
      state.hovered = false;
    };

    const onPointerOver = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest("[data-spin-card]")) {
        state.hovered = true;
      }
    };

    const onPointerOut = (event: PointerEvent) => {
      const target = event.target;
      const related = event.relatedTarget;
      if (
        target instanceof Element &&
        target.closest("[data-spin-card]") &&
        !(related instanceof Element && related.closest("[data-spin-card]"))
      ) {
        state.hovered = false;
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else {
        lastScroll = window.scrollY;
        start();
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      applyLayout();
      start();
    });
    resizeObserver.observe(root);

    const intersection = new IntersectionObserver(
      (entries) => {
        state.visible = entries.some((entry) => entry.isIntersecting);
        if (state.visible) start();
        else stop();
      },
      { threshold: 0.05 }
    );
    intersection.observe(root);

    root.addEventListener("pointerdown", onPointerDown);
    root.addEventListener("pointermove", onPointerMove);
    root.addEventListener("pointerup", endDrag);
    root.addEventListener("pointercancel", endDrag);
    root.addEventListener("pointerover", onPointerOver);
    root.addEventListener("pointerout", onPointerOut);
    root.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    applyLayout();
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersection.disconnect();
      root.removeEventListener("pointerdown", onPointerDown);
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerup", endDrag);
      root.removeEventListener("pointercancel", endDrag);
      root.removeEventListener("pointerover", onPointerOver);
      root.removeEventListener("pointerout", onPointerOut);
      root.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [photos.length, reducedMotion]);

  if (reducedMotion) {
    return (
      <div
        className={`relative w-full ${className}`}
        style={{ height: "auto" }}
        aria-label="Galería de fotos de Maira Estilista"
      >
        <div className="mb-5 text-center">
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-pine/70">
            {eyebrow}
          </p>
          <p className="mt-1 font-display text-2xl font-normal tracking-tight text-ink">
            {brand}
          </p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-muted">
            {location}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {photos.map((photo) => (
            <div
              key={photo.src}
              className="relative aspect-[4/5] overflow-hidden rounded-xl bg-sand"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(photo.src)}
                alt={photo.alt}
                className="h-full w-full object-cover"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  const step = 360 / Math.max(photos.length, 3);
  const centerStyle: CSSProperties = { perspective: "1100px", touchAction: "pan-y" };

  return (
    <div
      ref={rootRef}
      className={`spin-gallery relative isolate w-full select-none overflow-visible ${className}`}
      style={centerStyle}
      role="region"
      aria-label="Galería de fotos de Maira Estilista"
      data-cursor="drag"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute left-1/2 top-1/2 h-[62%] w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(250,247,242,0.55),transparent_68%)] blur-2xl" />
      </div>

      <div
        ref={stageRef}
        className="absolute inset-0 [transform-style:preserve-3d] will-change-transform"
      >
        <div
          ref={ringRef}
          className="absolute inset-0 [transform-style:preserve-3d] will-change-transform"
        >
          {photos.map((photo, index) => (
            <div
              key={photo.src}
              ref={(node) => {
                cardRefs.current[index] = node;
              }}
              data-spin-card
              className="absolute left-1/2 top-1/2 overflow-visible rounded-[1.15rem] [transform-style:preserve-3d]"
              style={{
                width: cardWidth,
                height: cardHeight,
                transform: `translate(-50%, -50%) rotateY(${
                  index * step
                }deg) translateZ(${radius}px)`,
              }}
            >
              <div
                ref={(node) => {
                  facingRefs.current[index] = node;
                }}
                className="absolute inset-0 [transform-style:preserve-3d] will-change-transform"
              >
                <div
                  className="absolute inset-0 overflow-hidden rounded-[inherit]"
                >
                  <div
                    className="absolute inset-0"
                    style={{
                      opacity: entered ? 1 : 0,
                      transform: entered ? "scale(1)" : "scale(0.82)",
                      transition: `opacity 700ms cubic-bezier(0.22, 1, 0.36, 1) ${
                        index * 55
                      }ms, transform 900ms cubic-bezier(0.22, 1, 0.36, 1) ${
                        index * 55
                      }ms`,
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={withBasePath(photo.src)}
                      alt={photo.alt}
                      loading={index < 4 ? "eager" : "lazy"}
                      decoding="async"
                      draggable={false}
                      className="h-full w-full select-none object-cover"
                    />
                    <span
                      ref={(node) => {
                        frontShadeRefs.current[index] = node;
                      }}
                      className="pointer-events-none absolute inset-0 bg-[#0b120f]"
                      style={{ opacity: 0.16 }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 z-20 grid place-items-center">
        <div className="flex aspect-square w-36 flex-col items-center justify-center rounded-full border border-white/50 bg-cream/85 px-4 text-center shadow-[0_22px_55px_-30px_rgba(31,27,24,0.55)] backdrop-blur-md sm:w-40 lg:w-40">
          <span className="text-[8px] font-medium uppercase leading-tight tracking-[0.22em] text-pine/75 sm:text-[9px]">
            {eyebrow}
          </span>
          <span className="spin-brand mt-2 font-display text-[clamp(1.1rem,2vw,1.75rem)] font-normal leading-[0.95] tracking-tight text-ink">
            {brand.split(" ").map((part) => (
              <span key={part} className="block">
                {part}
              </span>
            ))}
          </span>
          <span className="mt-2 text-[8px] uppercase tracking-[0.18em] text-muted sm:text-[9px]">
            {location}
          </span>
        </div>
      </div>
    </div>
  );
}

export default SpinGallery;
