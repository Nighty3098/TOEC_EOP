/**
 * Личность ученика: имя и группа.
 *
 * Задаётся один раз при первом входе и хранится в localStorage. В интерфейсе
 * нет возможности изменить эти данные после сохранения — они автоматически
 * прикрепляются к каждому сообщению телеметрии.
 */

export interface Identity {
  name: string;
  group: string;
  createdAt: number;
}

const STORAGE_KEY = "toec-identity-v1";

export function getIdentity(): Identity | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Identity>;
    if (typeof parsed.name !== "string" || typeof parsed.group !== "string") return null;
    const name = parsed.name.trim();
    const group = parsed.group.trim();
    if (!name || !group) return null;
    return {
      name,
      group,
      createdAt: typeof parsed.createdAt === "number" ? parsed.createdAt : Date.now(),
    };
  } catch {
    return null;
  }
}

export function saveIdentity(name: string, group: string): Identity {
  const identity: Identity = {
    name: name.trim().replace(/\s+/g, " ").slice(0, 100),
    group: group.trim().replace(/\s+/g, " ").slice(0, 50),
    createdAt: Date.now(),
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(identity));
  } catch {
    /* приватный режим — данные останутся только в памяти на эту сессию */
  }
  return identity;
}
