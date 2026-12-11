import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";

// ---------------------------------------------------------------- tipos

type Vec2 = [number, number];
type Vec3 = [number, number, number];
type Quaternion = [number, number, number, number];
type Polygon = number[];
type Bounds = [number, number, number, number];

interface PolygonData {
  p: Polygon;
  b: Bounds;
}

export interface GlobeMarker {
  name: string;
  coords: [number, number];
}

interface GlobeProps {
  autoRotate?: boolean;
  markers?: GlobeMarker[];
  label?: string;
  className?: string;
  style?: CSSProperties;
}

// ---------------------------------------------------------------- dados

const LAND: Polygon[] = [
  // América do Norte
  [
    -168, 66, -162, 70, -156, 71.5, -141, 69.7, -128, 70, -115, 68.5, -95, 72,
    -85, 69, -82, 66, -88, 64, -94, 60, -93, 57, -85, 55, -82, 52.5, -79, 51.5,
    -78, 56, -77, 60, -72, 61, -65, 60.5, -61, 56, -56, 52, -60, 50, -66, 50,
    -65, 48.5, -61, 46, -65, 44, -70, 43.5, -70, 41.7, -74, 40.5, -76, 38, -76,
    35, -81, 31.5, -80, 27, -80.2, 25.2, -82, 26.8, -83, 29.5, -85, 29.7, -89,
    30.2, -90, 29, -94, 29.5, -97, 27.5, -97.5, 24, -97.8, 21, -96, 19, -94.5,
    18.2, -91, 18.7, -90.5, 21, -87, 21.5, -87.5, 18, -88.5, 16, -84, 15.8,
    -83.3, 12, -83.5, 10.5, -81, 8.8, -79, 9.5, -77.5, 8.5, -79.5, 7.5, -82, 8,
    -85.7, 10, -87.5, 13, -92, 14.5, -94.5, 16.2, -97, 15.8, -101, 17.5, -105.5,
    20, -105.5, 22.5, -110, 23, -112, 26, -115, 29.5, -117, 32.5, -120.5, 34.5,
    -122.5, 37.5, -124, 40.5, -124.5, 46, -123, 48.5, -127, 50.5, -130, 54.5,
    -134, 58, -140, 59.8, -146, 60.8, -152, 59, -157, 57, -162, 55, -164, 54.7,
    -160, 58.5, -165, 61, -166, 64,
  ],

  // Baffin, Groenlândia, Cuba, Hispaniola
  [-80, 73, -72, 71.5, -62, 67, -65, 63, -72, 64, -78, 64.5, -86, 70],

  [
    -73, 78, -60, 82, -30, 83.5, -18, 81, -20, 75, -22, 70.5, -32, 68, -40, 65,
    -43, 60, -50, 62, -53, 66, -55, 70, -60, 76,
  ],

  [-85, 22, -80, 23.2, -74, 20, -78, 20],
  [-74.5, 19.8, -69, 19.8, -68.5, 18.4, -74.4, 18.2],

  // América do Sul
  [
    -77.3, 8.3, -75.5, 10.8, -72, 12, -71.5, 10.5, -68, 10.5, -64, 10.5, -61,
    10.5, -60, 8.5, -57, 6, -52, 5, -51, 3.5, -50, 0.5, -48, -1, -44, -2.5, -40,
    -3, -35.5, -5.5, -34.8, -8, -37, -12, -39, -17.5, -40.5, -22, -43, -23, -46,
    -24, -48.5, -26, -48.5, -28.5, -52, -32, -54, -34.5, -57, -36, -57.5, -38.5,
    -62, -39, -65, -41, -64, -42.5, -67, -46, -66, -48, -69, -51, -68.5, -53,
    -71, -54, -74, -52, -75.5, -48, -74, -43, -73.5, -38, -71.5, -32, -71.5,
    -28, -70.5, -23, -70.2, -18.5, -76, -14, -79, -8, -81, -5, -80.3, -2, -80,
    0.5, -78.8, 1.7, -77.5, 4,
  ],

  // África
  [
    -5.5, 35.8, -2, 35, 3, 36.8, 10, 37.3, 11, 33.5, 15, 32.3, 20, 32, 20, 30.5,
    25, 31.7, 32, 31.2, 32.5, 30, 35, 24, 37.3, 19.5, 39, 15.6, 43, 12.5, 43.3,
    11.5, 51, 12, 51, 10.5, 48, 5, 41, -2, 39, -5, 40.5, -10.5, 40.5, -15, 35,
    -20, 35.5, -24, 32.5, -26, 32.8, -28.5, 30, -31.5, 27, -33.5, 22, -34.2,
    18.5, -34.2, 17.5, -31, 15, -27, 14.5, -22, 11.8, -17.2, 13.5, -12, 12, -6,
    9, -1, 9.5, 3.5, 6, 4.3, 3, 6.3, -2, 4.8, -8, 4.5, -12, 7.5, -14.5, 10.5,
    -17, 14.7, -16.5, 19, -17, 21, -16, 24, -13, 27.5, -10, 29.5, -9.8, 31.5,
    -6.8, 34,
  ],

  // Madagascar
  [49.3, -12, 50.5, -15.5, 47.5, -25, 45, -25.5, 43.5, -22, 44.5, -16],

  // Eurásia
  [
    -9, 37, -9.5, 39, -9, 43, -2, 43.5, -1.5, 46, -4.5, 48.5, -1.5, 48.7, 1.5,
    50, 4, 51.5, 8, 53.8, 8.5, 57, 10.5, 57.7, 10.5, 55, 12, 54.2, 18, 54.8, 21,
    55.2, 21, 57.5, 24, 59, 28, 60, 23, 60.5, 21.5, 61, 21, 63, 25, 65, 22,
    65.8, 17.5, 62.5, 17, 60.5, 19, 59.8, 16, 56.2, 12.5, 56, 11, 59, 8, 58,
    5.5, 59, 5, 62, 10, 64, 14, 67.5, 19, 70, 25, 71, 31, 70, 41, 67, 33, 66.5,
    35, 64.5, 40, 64.5, 44, 66, 44, 68, 53, 68.5, 60, 69, 68, 69, 73, 72.5, 80,
    73, 87, 75, 100, 76.5, 104, 77.5, 112, 74, 130, 71, 140, 72.5, 150, 71, 160,
    69.5, 170, 70, 180, 68.5, 180, 65, 177, 64.5, 179, 62.5, 170, 60, 163, 58,
    162, 55.5, 156, 51, 156, 57, 160, 61, 154, 59.5, 143, 59, 137, 54, 141,
    52.5, 140, 48.5, 135, 43.5, 131, 42.5, 129.5, 40.5, 129, 35.2, 126.5, 34.5,
    126, 37, 125, 39.5, 121.5, 39, 122, 40.5, 118, 39, 119, 37, 122.5, 37, 119,
    34.5, 121.5, 31, 122, 29.5, 119.5, 25.5, 117, 23, 113, 22, 110, 21.5, 108,
    21.5, 106.5, 19.5, 109, 15, 109, 12, 105, 8.8, 104.8, 10, 100.5, 13.5, 100,
    9, 101, 6.5, 103.5, 4, 104, 1.4, 101, 2.8, 98.5, 8, 98.5, 13, 97.5, 16.5,
    94, 16, 94, 19, 92, 21.5, 90, 22, 86.5, 20, 83, 17, 80, 15.2, 80.2, 11, 78,
    8.2, 76.2, 9.5, 73.5, 16, 72.8, 20.5, 70, 21, 69, 22.5, 66.5, 25.3, 61.5,
    25.2, 57, 26, 56.5, 27, 52, 27.5, 50, 30, 48.5, 29.8, 48, 28.5, 50, 26,
    51.5, 24.5, 54, 24, 56.3, 26, 56.5, 24.5, 58.5, 23.5, 59.7, 22.5, 57.8, 19,
    55, 17, 52, 16, 47, 13.5, 43.5, 12.7, 42.8, 15, 39.5, 21.5, 37, 25, 35, 28,
    34.5, 29.5, 34.8, 31.5, 35.8, 34.5, 36, 36.5, 32, 36.2, 28, 36.6, 26.5,
    38.5, 26, 40.2, 24, 40, 23, 38, 22, 36.5, 21, 38, 19.5, 41, 19, 42.5, 15.5,
    45, 13.5, 45.5, 12.3, 44.5, 16, 41.5, 18.5, 40.2, 16, 38, 15.7, 40, 12, 42,
    10, 44, 8.5, 44.4, 6, 43, 3, 43.2, 3, 42, 0, 40.5, 0, 38.7, -2, 36.8, -5.3,
    36,
  ],

  // Ilhas da Ásia e Oceania
  [80, 9.7, 81.8, 7.5, 80.5, 6, 79.8, 8],

  [
    130.5, 31.5, 132, 34, 135, 33.5, 137, 34.6, 140, 35, 141, 38, 142, 40.5,
    141, 41.5, 140, 40, 139.5, 38, 137, 37, 136, 36, 133, 35.5, 131, 34.5, 130,
    33.5,
  ],

  [140, 42, 141.5, 45.4, 145.3, 43.3, 143, 42],
  [120, 18.5, 122, 18.3, 122, 14, 124, 13, 121, 13.5, 120, 16],
  [122, 7.5, 126.5, 7, 126, 9.5, 124, 9.2],
  [95.3, 5.6, 98.5, 3.8, 104, -1.5, 106, -3, 105.8, -5.8, 102, -4, 98.5, 0.5],
  [105.5, -6.8, 108.5, -6.5, 114.5, -7.7, 114.5, -8.5, 106, -7.5],

  [
    109, 1.5, 111, 2, 114, 4.5, 117, 7, 119, 5, 118, 1, 116.5, -3.5, 114.5, -4,
    110.5, -3, 109, -0.5,
  ],

  [
    119.5, -5.5, 120.5, -2.8, 121, 1, 125, 1.7, 123, -1, 122.5, -5, 121, -4,
    120, -5.5,
  ],

  [
    131, -1, 135, -3.3, 138, -1.8, 141, -2.6, 145.5, -5, 147.5, -6, 150.5,
    -10.5, 147, -10, 143.5, -9, 141, -9.1, 138, -8.3, 137.5, -5.5, 133, -4,
  ],

  [
    113.5, -22, 114, -26, 115, -34, 118, -35, 123, -34, 129, -31.7, 135, -34.8,
    138, -35, 140, -38, 144.5, -38.3, 148, -37.8, 150, -37, 153, -31, 153.5,
    -27, 150, -22.5, 146, -19, 145.4, -15, 143.5, -14, 142.5, -10.8, 141.5, -13,
    139.5, -17.5, 136, -15, 137, -12, 132, -11.3, 130, -12.5, 127, -14, 123,
    -17, 121, -19.5, 117, -20.7,
  ],

  [145, -41, 148.2, -41, 147, -43.5, 145.5, -42.5],

  [
    172.7, -34.5, 175, -37, 178, -37.7, 176, -39.5, 175, -41.5, 173, -39.3,
    174.5, -37,
  ],

  [172.7, -40.5, 174.3, -41.7, 171, -44.5, 169, -46.6, 166.5, -46, 168.5, -44],

  // Reino Unido
  [
    -5.5, 50, 1.5, 51, 1.7, 52.8, -0.5, 54.5, -2, 56, -2, 57.6, -3.5, 58.6,
    -5.5, 58.5, -6, 56.5, -5, 55, -3, 54.5, -4.5, 53.2, -5, 51.8, -3.5, 51.3,
  ],

  [-10, 51.7, -6, 52, -6, 54.5, -8, 55.2, -10, 54],

  // Islândia
  [-24, 65.5, -18, 66.3, -13.5, 65, -18, 63.5, -22.5, 63.8],

  // Antártica
  [
    -180, -84, -160, -78, -130, -74, -100, -73.5, -80, -73, -68, -70, -58,
    -63.5, -62, -75, -45, -78, -30, -72, -10, -70, 10, -69, 30, -69, 50, -67,
    70, -68, 90, -66, 110, -66, 135, -66, 150, -69, 165, -71, 180, -77, 180,
    -90, -180, -90,
  ],
];

// Mar Negro e Mar Cáspio
const WATER: Polygon[] = [
  [
    28, 41.5, 28, 44, 30, 46, 34, 46, 36.5, 45.2, 38, 47, 40, 43.5, 41.7, 41.5,
    38, 41, 35, 42, 31, 41.2,
  ],
  [
    47, 45, 50, 46.5, 53, 45.5, 51.5, 42.5, 53, 40, 54, 37.5, 50.5, 37, 49,
    38.5, 49.5, 40.5, 47.5, 43,
  ],
];

const PALETTE = {
  oceanLight: "#1c7a4a",
  oceanMid: "#0f5a35",
  oceanDark: "#083a22",
  land: "#4fd68c",
  grid: "rgba(201,247,220,0.13)",
  mint: "#c9f7dc",
  brand: "#00843d",
};

const RAD = Math.PI / 180;
const DOTS = 9000;

// ---------------------------------------------------------------- geometria

const bbox = (p: Polygon): Bounds => {
  let x0 = 1e9;
  let x1 = -1e9;
  let y0 = 1e9;
  let y1 = -1e9;

  for (let i = 0; i < p.length; i += 2) {
    x0 = Math.min(x0, p[i]);
    x1 = Math.max(x1, p[i]);
    y0 = Math.min(y0, p[i + 1]);
    y1 = Math.max(y1, p[i + 1]);
  }

  return [x0, x1, y0, y1];
};

const inPoly = (x: number, y: number, p: Polygon): boolean => {
  let c = false;

  for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) {
    const yi = p[i + 1];
    const yj = p[j + 1];

    if (
      yi > y !== yj > y &&
      x < ((p[j] - p[i]) * (y - yi)) / (yj - yi) + p[i]
    ) {
      c = !c;
    }
  }

  return c;
};

const hit = (x: number, y: number, list: PolygonData[]): boolean =>
  list.some(
    ({ p, b }) =>
      x >= b[0] && x <= b[1] && y >= b[2] && y <= b[3] && inPoly(x, y, p),
  );

const toVec = (lon: number, lat: number): Vec3 => {
  const lo = lon * RAD;
  const la = lat * RAD;
  const c = Math.cos(la);

  return [c * Math.sin(lo), Math.sin(la), c * Math.cos(lo)];
};

function buildLandDots(): Float32Array {
  const land: PolygonData[] = LAND.map((p) => ({ p, b: bbox(p) }));
  const water: PolygonData[] = WATER.map((p) => ({ p, b: bbox(p) }));
  const out: number[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < DOTS; i++) {
    const y = 1 - (2 * (i + 0.5)) / DOTS;
    const r = Math.sqrt(1 - y * y);
    const th = golden * i;

    const x = Math.cos(th) * r;
    const z = Math.sin(th) * r;

    const lat = Math.asin(y) / RAD;
    const lon = Math.atan2(x, z) / RAD;

    if (hit(lon, lat, land) && !hit(lon, lat, water)) {
      out.push(x, y, z);
    }
  }

  return new Float32Array(out);
}

// ---------------------------------------------------------------- quaternions

const qMul = (a: Quaternion, b: Quaternion): Quaternion => [
  a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3],
  a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
  a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1],
  a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0],
];

const qNorm = (q: Quaternion): Quaternion => {
  const l = Math.hypot(...q) || 1;

  return q.map((v) => v / l) as Quaternion;
};

const qMat = ([w, x, y, z]: Quaternion): number[] => [
  1 - 2 * (y * y + z * z),
  2 * (x * y - w * z),
  2 * (x * z + w * y),
  2 * (x * y + w * z),
  1 - 2 * (x * x + z * z),
  2 * (y * z - w * x),
  2 * (x * z - w * y),
  2 * (y * z + w * x),
  1 - 2 * (x * x + y * y),
];

// ---------------------------------------------------------------- componente

const DEFAULT_MARKERS: GlobeMarker[] = [
  { name: "CESS · UFF", coords: [-43.1, -22.9] },
];

export default function Globe({
  autoRotate = true,
  markers = DEFAULT_MARKERS,
  label = "Globo terrestre interativo. Arraste para girar.",
  className,
  style,
}: GlobeProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hintRef = useRef<HTMLSpanElement>(null);

  // Atualizar os dados sem reinicializar o canvas e reconstruir a geometria.
  const markersRef = useRef(markers);
  const autoRotateRef = useRef(autoRotate);

  useEffect(() => {
    markersRef.current = markers;
    autoRotateRef.current = autoRotate;
  }, [markers, autoRotate]);

  useEffect(() => {
    // restante do código...
  }, []);

  useEffect(() => {
    // O efeito só roda no cliente; esta verificação também protege ambientes
    // de renderização/hidratação não convencionais.
    if (typeof window === "undefined") return;

    const wrap = wrapRef.current;
    const canvas = canvasRef.current;

    if (!wrap || !canvas || typeof Path2D === "undefined") return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const dots = buildLandDots();

    // Linhas de latitude e longitude: calculadas apenas uma vez por montagem.
    const lines: Vec3[][] = [];

    for (let lon = -180; lon < 180; lon += 30) {
      const line: Vec3[] = [];
      for (let lat = -90; lat <= 90; lat += 3) {
        line.push(toVec(lon, lat));
      }
      lines.push(line);
    }

    for (let lat = -60; lat <= 60; lat += 30) {
      const line: Vec3[] = [];
      for (let lon = -180; lon <= 180; lon += 3) {
        line.push(toVec(lon, lat));
      }
      lines.push(line);
    }

    // Orientação inicial.
    const th = 43 * RAD;
    const ph = -15 * RAD;
    let q: Quaternion = qMul(
      [Math.cos(ph / 2), Math.sin(ph / 2), 0, 0],
      [Math.cos(th / 2), 0, Math.sin(th / 2), 0],
    );

    let width = 0;
    let height = 0;
    let radius = 0;
    let cx = 0;
    let cy = 0;
    let raf = 0;
    let previousFrameTime = 0;
    let disposed = false;
    let dragging = false;
    let activePointerId: number | null = null;
    let last: Vec2 | null = null;
    let lastMoveAt = 0;
    let velocity: Vec2 = [0, 0];

    const resize = (): void => {
      if (disposed) return;

      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      if (width <= 0 || height <= 0) return;

      const pixelWidth = Math.round(width * dpr);
      const pixelHeight = Math.round(height * dpr);

      // Evita redefinir o bitmap do canvas se as dimensões não mudaram.
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      radius = Math.max(0, Math.min(width, height) / 2 - 12);
      cx = width / 2;
      cy = height / 2;
    };

    const onSphere = (point: Vec2): Vec3 => {
      const x = (point[0] - cx) / radius;
      const y = -(point[1] - cy) / radius;
      const distanceSquared = x * x + y * y;

      if (distanceSquared > 1) {
        const scale = 1 / Math.sqrt(distanceSquared);
        return [x * scale, y * scale, 0];
      }

      return [x, y, Math.sqrt(1 - distanceSquared)];
    };

    const rotateBy = (from: Vec2, to: Vec2): void => {
      if (radius <= 0) return;

      const v0 = onSphere(from);
      const v1 = onSphere(to);
      const axis: Vec3 = [
        v0[1] * v1[2] - v0[2] * v1[1],
        v0[2] * v1[0] - v0[0] * v1[2],
        v0[0] * v1[1] - v0[1] * v1[0],
      ];

      const axisLength = Math.hypot(...axis);
      if (axisLength < 1e-9) return;

      const angle = Math.atan2(
        axisLength,
        v0[0] * v1[0] + v0[1] * v1[1] + v0[2] * v1[2],
      );
      const scale = Math.sin(angle / 2) / axisLength;

      q = qNorm(
        qMul(
          [
            Math.cos(angle / 2),
            axis[0] * scale,
            axis[1] * scale,
            axis[2] * scale,
          ],
          q,
        ),
      );
    };

    const getPointerPosition = (event: PointerEvent): Vec2 => {
      const rect = canvas.getBoundingClientRect();
      return [event.clientX - rect.left, event.clientY - rect.top];
    };

    const onPointerDown = (event: PointerEvent): void => {
      dragging = true;
      activePointerId = event.pointerId;
      last = getPointerPosition(event);
      velocity = [0, 0];
      lastMoveAt = performance.now();

      if (canvas.setPointerCapture) {
        canvas.setPointerCapture(event.pointerId);
      }

      canvas.style.cursor = "grabbing";
      if (hintRef.current) hintRef.current.style.opacity = "0";
    };

    const onPointerMove = (event: PointerEvent): void => {
      if (!dragging || !last) return;

      const point = getPointerPosition(event);
      rotateBy(last, point);
      velocity = [point[0] - last[0], point[1] - last[1]];
      last = point;
      lastMoveAt = performance.now();
    };

    const onPointerUp = (event: PointerEvent): void => {
      if (!dragging) return;

      dragging = false;
      activePointerId = null;
      last = null;
      canvas.style.cursor = "grab";

      if (canvas.hasPointerCapture?.(event.pointerId)) {
        canvas.releasePointerCapture(event.pointerId);
      }

      if (performance.now() - lastMoveAt > 80) velocity = [0, 0];
    };

    const onKeyDown = (event: KeyboardEvent): void => {
      const directions: Record<string, Vec2> = {
        ArrowLeft: [-24, 0],
        ArrowRight: [24, 0],
        ArrowUp: [0, -24],
        ArrowDown: [0, 24],
      };
      const direction = directions[event.key];

      if (!direction) return;
      event.preventDefault();
      rotateBy([cx, cy], [cx + direction[0], cy + direction[1]]);
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    canvas.addEventListener("keydown", onKeyDown);

    const circle = (
      r: number,
      fill: string | CanvasGradient | CanvasPattern,
    ): void => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = fill;
      ctx.fill();
    };

    const draw = (time: number): void => {
      if (width <= 0 || height <= 0 || radius <= 0) return;

      const matrix = qMat(q);
      ctx.clearRect(0, 0, width, height);

      // Sombra.
      ctx.save();
      ctx.translate(cx, cy + radius * 1.1);
      ctx.scale(1, 0.12);
      const shadow = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 0.85);
      shadow.addColorStop(0, "rgba(8,58,34,0.28)");
      shadow.addColorStop(1, "rgba(8,58,34,0)");
      ctx.fillStyle = shadow;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.85, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Halo.
      const halo = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.96,
        cx,
        cy,
        radius * 1.14,
      );
      halo.addColorStop(0, "rgba(201,247,220,0.6)");
      halo.addColorStop(1, "rgba(201,247,220,0)");
      circle(radius * 1.14, halo);

      // Oceano.
      const ocean = ctx.createRadialGradient(
        cx - radius * 0.35,
        cy - radius * 0.4,
        radius * 0.1,
        cx,
        cy,
        radius,
      );
      ocean.addColorStop(0, PALETTE.oceanLight);
      ocean.addColorStop(0.55, PALETTE.oceanMid);
      ocean.addColorStop(1, PALETTE.oceanDark);
      circle(radius, ocean);

      // Grade de latitude e longitude.
      ctx.strokeStyle = PALETTE.grid;
      ctx.lineWidth = 0.7;
      ctx.beginPath();

      for (const line of lines) {
        let penDown = false;

        for (const vector of line) {
          const z =
            matrix[6] * vector[0] +
            matrix[7] * vector[1] +
            matrix[8] * vector[2];

          if (z <= 0) {
            penDown = false;
            continue;
          }

          const screenX =
            cx +
            radius *
              (matrix[0] * vector[0] +
                matrix[1] * vector[1] +
                matrix[2] * vector[2]);
          const screenY =
            cy -
            radius *
              (matrix[3] * vector[0] +
                matrix[4] * vector[1] +
                matrix[5] * vector[2]);

          if (penDown) ctx.lineTo(screenX, screenY);
          else {
            ctx.moveTo(screenX, screenY);
            penDown = true;
          }
        }
      }
      ctx.stroke();

      // Continentes em pontos.
      const buckets = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];
      const spacing = Math.sqrt((4 * Math.PI) / DOTS) * radius;

      for (let i = 0; i < dots.length; i += 3) {
        const x = dots[i];
        const y = dots[i + 1];
        const z = dots[i + 2];
        const depth = matrix[6] * x + matrix[7] * y + matrix[8] * z;

        if (depth <= 0.02) continue;

        const screenX =
          cx + radius * (matrix[0] * x + matrix[1] * y + matrix[2] * z);
        const screenY =
          cy - radius * (matrix[3] * x + matrix[4] * y + matrix[5] * z);
        const pointRadius = spacing * 0.4 * (0.55 + 0.45 * depth);
        const bucket =
          depth < 0.25 ? 0 : depth < 0.55 ? 1 : depth < 0.85 ? 2 : 3;

        buckets[bucket].moveTo(screenX + pointRadius, screenY);
        buckets[bucket].arc(screenX, screenY, pointRadius, 0, Math.PI * 2);
      }

      ctx.fillStyle = PALETTE.land;
      const alphas = [0.3, 0.55, 0.8, 1];
      for (let i = 0; i < buckets.length; i++) {
        ctx.globalAlpha = alphas[i];
        ctx.fill(buckets[i]);
      }
      ctx.globalAlpha = 1;

      // Sombreamento para dar volume.
      const shade = ctx.createRadialGradient(
        cx - radius * 0.3,
        cy - radius * 0.35,
        radius * 0.35,
        cx,
        cy,
        radius,
      );
      shade.addColorStop(0, "rgba(255,255,255,0.12)");
      shade.addColorStop(0.6, "rgba(0,20,10,0)");
      shade.addColorStop(1, "rgba(0,20,10,0.5)");
      circle(radius, shade);

      // Anel menta.
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 5, 0, Math.PI * 2);
      ctx.strokeStyle = PALETTE.mint;
      ctx.lineWidth = 4;
      ctx.stroke();

      // Marcadores atualizados sem reiniciar o efeito.
      const pulse = (time / 1800) % 1;
      for (const marker of markersRef.current) {
        const vector = toVec(marker.coords[0], marker.coords[1]);
        const depth =
          matrix[6] * vector[0] + matrix[7] * vector[1] + matrix[8] * vector[2];

        if (depth < 0.08) continue;

        const x =
          cx +
          radius *
            (matrix[0] * vector[0] +
              matrix[1] * vector[1] +
              matrix[2] * vector[2]);
        const y =
          cy -
          radius *
            (matrix[3] * vector[0] +
              matrix[4] * vector[1] +
              matrix[5] * vector[2]);

        // Pulso.
        ctx.beginPath();
        ctx.arc(x, y, 5 + pulse * 18, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255,255,255,${0.8 * (1 - pulse)})`;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Ponto central.
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fillStyle = "#fff";
        ctx.fill();
        ctx.strokeStyle = PALETTE.brand;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Etiqueta.
        ctx.font = "600 12px system-ui, sans-serif";
        ctx.textBaseline = "middle";
        const textWidth = ctx.measureText(marker.name).width;
        ctx.fillStyle = "rgba(8,58,34,0.92)";
        ctx.beginPath();

        if (typeof ctx.roundRect === "function") {
          ctx.roundRect(x + 12, y - 11, textWidth + 16, 22, 6);
        } else {
          ctx.rect(x + 12, y - 11, textWidth + 16, 22);
        }

        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.fillText(marker.name, x + 20, y);
      }
    };

    const frame = (time: number): void => {
      if (disposed) return;

      const delta = Math.min((time - previousFrameTime) / 1000 || 0.016, 0.05);
      previousFrameTime = time;

      if (!dragging) {
        if (Math.hypot(velocity[0], velocity[1]) > 0.05) {
          rotateBy([cx, cy], [cx + velocity[0], cy + velocity[1]]);
          velocity = [velocity[0] * 0.95, velocity[1] * 0.95];
        } else if (autoRotateRef.current && !reducedMotion) {
          const angle = 0.17 * delta;
          q = qNorm(qMul([Math.cos(angle / 2), 0, Math.sin(angle / 2), 0], q));
        }
      }

      draw(time);
      raf = window.requestAnimationFrame(frame);
    };

    // ResizeObserver é preferível; o fallback mantém compatibilidade.
    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(wrap);
    } else {
      window.addEventListener("resize", resize);
    }

    resize();
    raf = window.requestAnimationFrame(frame);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(raf);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", resize);

      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      canvas.removeEventListener("keydown", onKeyDown);

      if (
        activePointerId !== null &&
        canvas.hasPointerCapture?.(activePointerId)
      ) {
        canvas.releasePointerCapture(activePointerId);
      }
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={className}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        minWidth: 0,
        minHeight: 0,
        overflow: "hidden",
        ...style,
      }}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={label}
        tabIndex={0}
        style={{
          position: "absolute",
          inset: 0,
          display: "block",
          width: "100%",
          height: "100%",
          cursor: "grab",
          touchAction: "none",
        }}
      />

      <span
        ref={hintRef}
        style={{
          position: "absolute",
          left: "50%",
          bottom: 8,
          transform: "translateX(-50%)",
          fontSize: 13,
          color: "#0f5a35",
          pointerEvents: "none",
          transition: "opacity .4s",
          whiteSpace: "nowrap",
        }}
      >
        Arraste para girar
      </span>
    </div>
  );
}
