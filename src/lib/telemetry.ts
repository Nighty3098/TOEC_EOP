/**
 * Клиентская телеметрия TOEC.
 *
 * Все события уходят на собственный серверный endpoint `/api/telemetry`.
 * Токен Telegram-бота и ID админа живут только в переменных окружения Vercel
 * и никогда не попадают в этот файл или в собранный бандл.
 */

import { getIdentity } from "./identity";
import { getProgressSnapshot } from "./progressSnapshot";

type PropValue = string | number | boolean | null | undefined;
export type TelemetryProps = Record<string, PropValue>;

interface QueuedEvent {
  event: string;
  props: TelemetryProps;
  ts: number;
}

interface DeviceInfo {
  browser: string;
  os: string;
  deviceType: string;
  screen: string;
  viewport: string;
  dpr: number;
  language: string;
  languages: string;
  timezone: string;
  cores: number | null;
  memory: number | null;
  touch: boolean;
  connection: string | null;
  gpu: string | null;
  cookieEnabled: boolean;
  userAgent: string;
}

const ENDPOINT = "/api/telemetry";
const VISITOR_KEY = "toec-visitor-id";
const SESSION_KEY = "toec-session-id";
const FIRST_SEEN_KEY = "toec-first-seen";
const VISITS_KEY = "toec-visits";
const FLUSH_DELAY_MS = 4000;

const enabled =
  typeof window !== "undefined" &&
  (import.meta.env.PROD || import.meta.env.VITE_TELEMETRY === "on");

let visitorId = "";
let sessionId = "";
let device: DeviceInfo | null = null;
let initialized = false;
let identityReady = false;
let timer: number | undefined;
let sessionStartedAt = 0;
let pageCount = 0;
const queue: QueuedEvent[] = [];
const sentOnce = new Set<string>();

function readStorage(kind: "local" | "session", key: string): string {
  try {
    return (kind === "local" ? window.localStorage : window.sessionStorage).getItem(key) ?? "";
  } catch {
    return "";
  }
}

function writeStorage(kind: "local" | "session", key: string, value: string): void {
  try {
    (kind === "local" ? window.localStorage : window.sessionStorage).setItem(key, value);
  } catch {
    /* приватный режим / запрет хранилища */
  }
}

function makeId(): string {
  try {
    if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  } catch {
    /* ignore */
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function getVisitorId(): string {
  if (visitorId) return visitorId;
  let id = readStorage("local", VISITOR_KEY);
  if (!id) {
    id = makeId();
    writeStorage("local", VISITOR_KEY, id);
  }
  visitorId = id;
  return id;
}

function getSessionId(): string {
  if (sessionId) return sessionId;
  let id = readStorage("session", SESSION_KEY);
  if (!id) {
    id = makeId();
    writeStorage("session", SESSION_KEY, id);
  }
  sessionId = id;
  return id;
}

function detectBrowser(ua: string): string {
  const rules: Array<[string, RegExp]> = [
    ["Edge", /Edg(?:e|A|iOS)?\/(\d+)/],
    ["Opera", /OPR\/(\d+)/],
    ["Samsung Internet", /SamsungBrowser\/(\d+)/],
    ["YaBrowser", /YaBrowser\/(\d+)/],
    ["Firefox", /Firefox\/(\d+)/],
    ["Chrome", /Chrome\/(\d+)/],
    ["Safari", /Version\/(\d+).*Safari/],
  ];
  for (const [name, re] of rules) {
    const match = ua.match(re);
    if (match) return `${name} ${match[1]}`;
  }
  return "неизвестный браузер";
}

function detectOs(ua: string): string {
  if (/Windows NT 10/.test(ua)) return "Windows 10/11";
  if (/Windows NT 6\.3/.test(ua)) return "Windows 8.1";
  if (/Windows NT 6\.1/.test(ua)) return "Windows 7";
  const android = ua.match(/Android\s([\d.]+)/);
  if (android) return `Android ${android[1]}`;
  if (/iPhone|iPad|iPod/.test(ua)) {
    const ios = ua.match(/OS\s(\d+[_\d]*) like Mac/);
    return `iOS ${ios ? ios[1].replace(/_/g, ".") : ""}`.trim();
  }
  if (/Mac OS X/.test(ua)) {
    const mac = ua.match(/Mac OS X\s([\d_.]+)/);
    return `macOS ${mac ? mac[1].replace(/_/g, ".") : ""}`.trim();
  }
  if (/CrOS/.test(ua)) return "ChromeOS";
  if (/Linux/.test(ua)) return "Linux";
  return "неизвестная ОС";
}

function detectType(ua: string, touch: boolean): string {
  if (/iPad|Tablet|PlayBook|Silk/.test(ua) || (/Android/.test(ua) && !/Mobile/.test(ua))) return "планшет";
  if (/Mobi|iPhone|iPod|Android/.test(ua) || (touch && window.innerWidth < 820)) return "смартфон";
  return "компьютер";
}

function gpuInfo(): string | null {
  try {
    const canvas = document.createElement("canvas");
    const gl = (canvas.getContext("webgl") ??
      canvas.getContext("experimental-webgl")) as WebGLRenderingContext | null;
    if (!gl) return null;
    const debug = gl.getExtension("WEBGL_debug_renderer_info");
    if (!debug) return null;
    const renderer = gl.getParameter(debug.UNMASKED_RENDERER_WEBGL);
    const vendor = gl.getParameter(debug.UNMASKED_VENDOR_WEBGL);
    const text = [vendor, renderer].filter(Boolean).join(" · ");
    return text ? String(text).slice(0, 200) : null;
  } catch {
    return null;
  }
}

function collectDevice(): DeviceInfo {
  const ua = navigator.userAgent;
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: {
      effectiveType?: string;
      downlink?: number;
      rtt?: number;
      saveData?: boolean;
    };
  };
  const connection = nav.connection
    ? [
        nav.connection.effectiveType,
        nav.connection.downlink ? `${nav.connection.downlink} Mbps` : "",
        nav.connection.rtt ? `${nav.connection.rtt} ms` : "",
        nav.connection.saveData ? "save-data" : "",
      ]
        .filter(Boolean)
        .join(" · ")
    : null;
  const touch = (navigator.maxTouchPoints ?? 0) > 0;
  const languages = Array.isArray(navigator.languages) ? navigator.languages.join(", ") : navigator.language;

  return {
    browser: detectBrowser(ua),
    os: detectOs(ua),
    deviceType: detectType(ua, touch),
    screen: `${window.screen.width}×${window.screen.height}`,
    viewport: `${window.innerWidth}×${window.innerHeight}`,
    dpr: window.devicePixelRatio || 1,
    language: navigator.language,
    languages,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "—",
    cores: nav.hardwareConcurrency ?? null,
    memory: nav.deviceMemory ?? null,
    touch,
    connection,
    gpu: gpuInfo(),
    cookieEnabled: navigator.cookieEnabled,
    userAgent: ua,
  };
}

function pageInfo(): Record<string, PropValue> {
  return {
    url: `${window.location.origin}${window.location.pathname}${window.location.hash}`,
    title: document.title,
    referrer: document.referrer || null,
    lang: document.documentElement.lang,
  };
}

function flush(useBeacon = false): void {
  if (!enabled) return;
  if (timer !== undefined) {
    window.clearTimeout(timer);
    timer = undefined;
  }
  // Не отправляем ничего, пока ученик не представился: имя и группа должны
  // быть в каждом сообщении админу.
  if (!identityReady) return;
  if (queue.length === 0) return;

  const events = queue.splice(0, queue.length);
  const payload = JSON.stringify({
    v: 1,
    visitorId: getVisitorId(),
    sessionId: getSessionId(),
    device,
    user: getIdentity(),
    progress: getProgressSnapshot(),
    page: pageInfo(),
    events,
  });

  if (useBeacon && typeof navigator.sendBeacon === "function") {
    try {
      const blob = new Blob([payload], { type: "application/json" });
      if (navigator.sendBeacon(ENDPOINT, blob)) return;
    } catch {
      /* fallback to fetch */
    }
  }

  try {
    void fetch(ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: payload,
      keepalive: true,
      credentials: "omit",
      cache: "no-store",
    }).catch(() => {
      /* телеметрия не должна ломать приложение */
    });
  } catch {
    /* ignore */
  }
}

function schedule(): void {
  if (timer !== undefined) return;
  timer = window.setTimeout(() => {
    timer = undefined;
    flush();
  }, FLUSH_DELAY_MS);
}

/** Отправить событие. Батчится и уходит на сервер раз в несколько секунд. */
export function track(event: string, props: TelemetryProps = {}): void {
  if (!enabled || !event) return;
  if (!device) device = collectDevice();
  // Не отправляем метрики, если имя пользователя — DEVELOPER
  const id = getIdentity();
  if (id && id.name === "DEVELOPER") return;
  queue.push({ event, props, ts: Date.now() });
  if (queue.length >= 25) {
    flush();
  } else {
    schedule();
  }
}

/** Отправить событие только один раз за сессию (например, «открыл лекцию»). */
export function trackOnce(key: string, event: string, props: TelemetryProps = {}): void {
  if (!enabled || sentOnce.has(key)) return;
  sentOnce.add(key);
  track(event, props);
}

/**
 * Вызывается после того, как ученик ввёл имя и группу. Разблокирует отправку
 * накопленных событий (включая app_open).
 */
export function markIdentityReady(): void {
  if (!enabled) return;
  identityReady = true;
  flush();
}

/** Вызывается один раз при старте приложения. */
export function initTelemetry(): void {
  if (!enabled || initialized) return;
  initialized = true;
  sessionStartedAt = Date.now();
  device = collectDevice();
  identityReady = Boolean(getIdentity());
  getVisitorId();
  getSessionId();

  let firstSeen = readStorage("local", FIRST_SEEN_KEY);
  if (!firstSeen) {
    firstSeen = new Date().toISOString();
    writeStorage("local", FIRST_SEEN_KEY, firstSeen);
  }
  const visits = Number(readStorage("local", VISITS_KEY) || 0) + 1;
  writeStorage("local", VISITS_KEY, String(visits));

  track("app_open", {
    visits,
    firstSeen,
    referrer: document.referrer || null,
    landing: `${window.location.origin}${window.location.pathname}${window.location.hash || "#/"}`,
    screen: `${window.screen.width}×${window.screen.height}`,
  });

  window.addEventListener("pagehide", () => {
    track("session_end", {
      durationSec: Math.round((Date.now() - sessionStartedAt) / 1000),
      pages: pageCount,
    });
    flush(true);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flush(true);
  });
}

/** Учёт просмотров страниц для итоговой статистики сессии. */
export function countPage(): void {
  pageCount += 1;
}
