/**
 * Приёмник телеметрии TOEC.
 *
 * Живёт как Vercel Serverless Function. Токен бота и ID админа читаются
 * только на сервере из переменных окружения, поэтому никогда не попадают
 * в JS-бандл и не видны в Network вкладке браузера.
 */

interface ApiRequest {
  method?: string;
  headers?: Record<string, string | string[] | undefined>;
  body?: unknown;
}

interface ApiResponse {
  status(code: number): ApiResponse;
  setHeader(name: string, value: string): void;
  json(body: unknown): void;
  end(): void;
}

interface IncomingEvent {
  event?: unknown;
  props?: unknown;
  ts?: unknown;
}

interface TelemetryBody {
  visitorId?: unknown;
  sessionId?: unknown;
  device?: unknown;
  user?: unknown;
  progress?: unknown;
  page?: unknown;
  events?: unknown;
}

const MAX_EVENTS = 60;
const MAX_BODY_BYTES = 64 * 1024;
const MAX_FIELD = 400;
const MAX_MESSAGE = 3800;
const RATE_LIMIT = 60;
const RATE_WINDOW_MS = 60 * 1000;

const EVENT_LABELS: Record<string, string> = {
  app_open: "Открыл приложение",
  identity_set: "Представился (имя и группа)",
  page_view: "Просмотр страницы",
  session_end: "Завершил сессию",
  lecture_open: "Открыл лекцию",
  section_read: "Прочитал раздел",
  quiz_start: "Начал тест",
  quiz_answer: "Ответил на вопрос теста",
  quiz_finish: "Завершил тест",
  quiz_restart: "Перезапустил тест",
  exam_start: "Начал экзамен",
  exam_finish: "Завершил экзамен",
  check_answer: "Ответил на проверку в лекции",
  check_hint: "Открыл подсказку",
  trainer_open: "Открыл тренажёр",
  trainer_answer: "Проверил ответ в тренажёре",
  trainer_solution: "Открыл решение",
  trainer_next: "Взял новую задачу",
};

const buckets = new Map<string, { count: number; resetAt: number }>();

function getHeader(req: ApiRequest, name: string): string | undefined {
  const headers = req.headers ?? {};
  const raw = headers[name] ?? headers[name.toLowerCase()];
  if (Array.isArray(raw)) return raw[0];
  return raw;
}

function decode(value: string | undefined): string | undefined {
  if (!value) return undefined;
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function truncate(value: unknown, limit = MAX_FIELD): string {
  const text = typeof value === "string" ? value : String(value ?? "");
  return text.length > limit ? `${text.slice(0, limit - 1)}…` : text;
}

function escapeHtml(value: unknown, limit = MAX_FIELD): string {
  return truncate(value, limit)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function plain(value: unknown, limit = MAX_FIELD): string {
  return truncate(value, limit).replace(/[\u0000-\u001f\u007f]/g, " ");
}

function clientIp(req: ApiRequest): string {
  const forwarded = getHeader(req, "x-forwarded-for");
  const first = forwarded?.split(",")[0]?.trim();
  return first || getHeader(req, "x-real-ip") || "unknown";
}

function geoFromVercel(req: ApiRequest) {
  return {
    country: decode(getHeader(req, "x-vercel-ip-country")),
    region: decode(getHeader(req, "x-vercel-ip-country-region")),
    city: decode(getHeader(req, "x-vercel-ip-city")),
    latitude: getHeader(req, "x-vercel-ip-latitude"),
    longitude: getHeader(req, "x-vercel-ip-longitude"),
    timezone: decode(getHeader(req, "x-vercel-ip-timezone")),
    postalCode: decode(getHeader(req, "x-vercel-ip-postal-code")),
  };
}

function rateLimited(ip: string): boolean {
  const now = Date.now();
  if (buckets.size > 5000) {
    for (const [key, bucket] of buckets) {
      if (bucket.resetAt <= now) buckets.delete(key);
    }
  }
  const bucket = buckets.get(ip);
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  bucket.count += 1;
  return bucket.count > RATE_LIMIT;
}

function obj(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function formatDevice(device: Record<string, unknown>): string[] {
  const lines: string[] = [];
  const browser = device.browser ? escapeHtml(device.browser, 80) : "";
  const os = device.os ? escapeHtml(device.os, 80) : "";
  const type = device.deviceType ? escapeHtml(device.deviceType, 40) : "";
  if (browser || os || type) {
    lines.push(
      `💻 <b>Устройство:</b> ${[browser, os, type].filter(Boolean).join(" · ")}`,
    );
  }
  const screen = device.screen ? escapeHtml(device.screen, 60) : "";
  const viewport = device.viewport ? escapeHtml(device.viewport, 60) : "";
  const dpr = device.dpr ? escapeHtml(device.dpr, 20) : "";
  if (screen || viewport) {
    lines.push(
      `🖥 <b>Экран:</b> ${screen}${dpr ? ` @${dpr}x` : ""} · окно ${viewport}`,
    );
  }
  const langs = device.languages ? escapeHtml(device.languages, 120) : escapeHtml(device.language, 40);
  const cores = device.cores ? `${escapeHtml(device.cores, 20)} ядер` : "";
  const memory = device.memory ? `${escapeHtml(device.memory, 20)} GB RAM` : "";
  const touch = device.touch === true ? "тач" : device.touch === false ? "без тача" : "";
  const meta = [langs, cores, memory, touch].filter(Boolean).join(" · ");
  if (meta) lines.push(`🧩 ${meta}`);
  if (device.connection) {
    lines.push(`📶 <b>Сеть:</b> ${escapeHtml(device.connection, 160)}`);
  }
  if (device.gpu) {
    lines.push(`🎮 <b>GPU:</b> ${escapeHtml(device.gpu, 160)}`);
  }
  if (device.timezone) {
    lines.push(`🕓 <b>Часовой пояс:</b> ${escapeHtml(device.timezone, 80)}`);
  }
  if (device.userAgent) {
    lines.push(`🧾 <code>${escapeHtml(device.userAgent, 300)}</code>`);
  }
  return lines;
}

function numberOf(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function formatProgress(progress: Record<string, unknown>): string {
  const parts: string[] = [];
  const sectionsRead = numberOf(progress.sectionsRead);
  const sectionsTotal = numberOf(progress.sectionsTotal);
  const sectionsPercent = numberOf(progress.sectionsPercent);
  if (sectionsRead !== null && sectionsTotal !== null) {
    parts.push(
      `разделы ${sectionsRead}/${sectionsTotal}${sectionsPercent !== null ? ` (${sectionsPercent}%)` : ""}`,
    );
  }
  const lecturesRead = numberOf(progress.lecturesRead);
  const lecturesTotal = numberOf(progress.lecturesTotal);
  if (lecturesRead !== null && lecturesTotal !== null) {
    parts.push(`лекции ${lecturesRead}/${lecturesTotal}`);
  }
  const quizzes = numberOf(progress.quizzes);
  if (quizzes !== null) parts.push(`тестов ${quizzes}`);
  const avgPercent = numberOf(progress.avgPercent);
  if (avgPercent !== null) parts.push(`ср. результат ${avgPercent}%`);
  const exams = numberOf(progress.exams);
  if (exams !== null && exams > 0) parts.push(`экзаменов ${exams}`);
  const checks = numberOf(progress.checks);
  if (checks !== null && checks > 0) parts.push(`проверок ${checks}`);
  return parts.length > 0 ? `📈 <b>Прогресс:</b> ${parts.join(" · ")}` : "";
}

function formatEvent(event: IncomingEvent, timeZone: string | undefined): string | null {
  const name = typeof event.event === "string" ? event.event.slice(0, 80) : "";
  if (!name) return null;
  const label = EVENT_LABELS[name] ?? name;
  const ts = typeof event.ts === "number" && Number.isFinite(event.ts) ? event.ts : Date.now();
  let time = "";
  try {
    time = new Intl.DateTimeFormat("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZone: timeZone || "Europe/Moscow",
    }).format(new Date(ts));
  } catch {
    time = new Date(ts).toISOString().slice(11, 19);
  }
  const props = obj(event.props);
  const propText = Object.entries(props)
    .filter(([, value]) => value !== undefined && value !== null && value !== "")
    .slice(0, 14)
    .map(([key, value]) => {
      const safeKey = escapeHtml(key, 40);
      if (typeof value === "object") {
        try {
          return `${safeKey}=${escapeHtml(JSON.stringify(value), 160)}`;
        } catch {
          return `${safeKey}=[object]`;
        }
      }
      return `${safeKey}=${escapeHtml(value, 160)}`;
    })
    .join(" · ");
  return `• <b>${time}</b> — ${escapeHtml(label, 120)}${propText ? `\n   <i>${propText}</i>` : ""}`;
}

function buildMessage(body: TelemetryBody, req: ApiRequest): string | null {
  const events = Array.isArray(body.events)
    ? (body.events as IncomingEvent[]).filter((e) => e && typeof e === "object").slice(0, MAX_EVENTS)
    : [];
  if (events.length === 0) return null;

  const device = obj(body.device);
  const user = obj(body.user);
  const progress = obj(body.progress);
  const page = obj(body.page);
  const geo = geoFromVercel(req);
  const ip = clientIp(req);
  const visitorId = plain(body.visitorId, 80) || "—";
  const sessionId = plain(body.sessionId, 80) || "—";
  const userName = user.name ? escapeHtml(user.name, 100) : "";
  const userGroup = user.group ? escapeHtml(user.group, 50) : "";

  const location = [geo.city, geo.region, geo.country].filter(Boolean).map((v) => escapeHtml(v, 80)).join(", ");
  const coords =
    geo.latitude && geo.longitude
      ? `${escapeHtml(geo.latitude, 20)}, ${escapeHtml(geo.longitude, 20)}`
      : "";
  const firstTs = events.find((e) => typeof e.ts === "number");
  const stamp = new Intl.DateTimeFormat("ru-RU", {
    dateStyle: "short",
    timeStyle: "medium",
    timeZone: "Europe/Moscow",
  }).format(new Date(typeof firstTs?.ts === "number" ? firstTs.ts : Date.now()));

  const lines: string[] = [];
  lines.push("📊 <b>TOEC · метрики</b>");
  lines.push(
    userName
      ? `👤 <b>${userName}</b>${userGroup ? ` · гр. ${userGroup}` : ""}`
      : "👤 <b>Студент:</b> не представился",
  );
  const progressLine = formatProgress(progress);
  if (progressLine) lines.push(progressLine);
  lines.push(`🆔 <code>${escapeHtml(visitorId, 80)}</code>`);
  lines.push(`🔑 сессия <code>${escapeHtml(sessionId, 80)}</code>`);
  lines.push(`🕒 ${escapeHtml(stamp, 40)} МСК`);
  lines.push("");
  lines.push(`🌐 <b>IP:</b> <code>${escapeHtml(ip, 60)}</code>`);
  if (location) lines.push(`📍 ${location}`);
  if (coords) lines.push(`🧭 ${coords}`);
  if (geo.timezone) lines.push(`🕓 ${escapeHtml(geo.timezone, 80)}`);
  if (geo.postalCode) lines.push(`✉️ ${escapeHtml(geo.postalCode, 30)}`);
  lines.push("");
  lines.push(...formatDevice(device));

  const url = page.url ? escapeHtml(page.url, 500) : "";
  const title = page.title ? escapeHtml(page.title, 200) : "";
  const referrer = page.referrer ? escapeHtml(page.referrer, 300) : "";
  if (url || title) {
    lines.push("");
    lines.push(`📄 <b>Страница:</b> ${title ? `${title}\n` : ""}<code>${url}</code>`);
  }
  if (referrer) lines.push(`🔗 <b>Referrer:</b> <code>${referrer}</code>`);

  const eventLines = events
    .map((e) => formatEvent(e, geo.timezone))
    .filter((v): v is string => Boolean(v));
  if (eventLines.length > 0) {
    lines.push("");
    lines.push("<b>События</b>");
    lines.push(...eventLines);
  }

  return lines.join("\n");
}

function splitMessage(text: string, max = MAX_MESSAGE): string[] {
  if (text.length <= max) return [text];
  const chunks: string[] = [];
  let current = "";
  for (const line of text.split("\n")) {
    const next = current ? `${current}\n${line}` : line;
    if (next.length > max && current) {
      chunks.push(current);
      current = line;
    } else {
      current = next;
    }
  }
  if (current) chunks.push(current);
  return chunks.slice(0, 4);
}

async function sendTelegram(text: string): Promise<void> {
  const token = process.env.TG_BOT_TOKEN;
  const chatId = process.env.TG_ADMIN_ID;
  if (!token || !chatId) {
    console.error("[telemetry] TG_BOT_TOKEN / TG_ADMIN_ID не заданы");
    return;
  }
  for (const chunk of splitMessage(text)) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);
    try {
      const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: chunk,
          parse_mode: "HTML",
          disable_web_page_preview: true,
        }),
        signal: controller.signal,
      });
      if (!response.ok) {
        const detail = await response.text().catch(() => "");
        console.error(`[telemetry] Telegram ${response.status}: ${detail.slice(0, 300)}`);
      }
    } catch (error) {
      console.error("[telemetry] Telegram request failed:", error instanceof Error ? error.message : error);
    } finally {
      clearTimeout(timer);
    }
  }
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  res.setHeader("cache-control", "no-store");
  if (req.method !== "POST") {
    res.status(405).json({ ok: false });
    return;
  }

  const rawBody =
    typeof req.body === "string"
      ? req.body
      : req.body && typeof req.body === "object"
        ? JSON.stringify(req.body)
        : "";
  if (!rawBody || rawBody.length > MAX_BODY_BYTES) {
    res.status(204).end();
    return;
  }

  let body: TelemetryBody;
  try {
    body = JSON.parse(rawBody) as TelemetryBody;
  } catch {
    res.status(204).end();
    return;
  }

  if (rateLimited(clientIp(req))) {
    res.status(204).end();
    return;
  }

  const message = buildMessage(body, req);
  if (message) {
    await sendTelegram(message);
  }
  res.status(204).end();
}
