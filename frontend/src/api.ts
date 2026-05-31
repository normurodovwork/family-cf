const API_BASE = (import.meta.env.VITE_API_URL as string | undefined) ?? 'http://localhost:8000/api';
const MEDIA_BASE = API_BASE.replace(/\/api\/?$/, '');

export type Lang = 'ru' | 'en' | 'uz';

// --- Raw API types (from Django) ---

export interface RawProgram {
  id: number;
  title_ru: string; title_en: string; title_uz: string;
  desc_ru: string; desc_en: string; desc_uz: string;
  long_desc_ru: string; long_desc_en: string; long_desc_uz: string;
  duration: string;
  intensity: string;
  days: string;
  times: string;
  focus_ru: string[]; focus_en: string[]; focus_uz: string[];
  image: string | null;
}

export interface RawCoach {
  id: number;
  name: string;
  role_ru: string; role_en: string; role_uz: string;
  bio_ru: string; bio_en: string; bio_uz: string;
  image: string;
}

export interface RawSubscriptionTier {
  id: number;
  name_ru: string; name_en: string; name_uz: string;
  duration_ru: string; duration_en: string; duration_uz: string;
  price: string;
  features_ru: string[]; features_en: string[]; features_uz: string[];
  is_popular: boolean;
  order: number;
}

// --- Transformed types (shape components expect) ---

export interface ProgramData {
  title: string;
  desc: string;
  longDesc: string;
  duration: string;
  intensity: string;
  schedule: { days: string; times: string };
  focus: string[];
  image?: string;
}

export interface CoachData {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface PricingData {
  name: string;
  price: string;
  period: string;
  features: string[];
}

// --- Helpers ---

function mediaUrl(path: string | null | undefined): string {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  return `${MEDIA_BASE}${path}`;
}

// --- Transform functions ---

export function transformPrograms(data: RawProgram[], lang: Lang): ProgramData[] {
  return data.map(p => ({
    title: (p as unknown as Record<string, unknown>)[`title_${lang}`] as string,
    desc: (p as unknown as Record<string, unknown>)[`desc_${lang}`] as string,
    longDesc: (p as unknown as Record<string, unknown>)[`long_desc_${lang}`] as string,
    duration: p.duration,
    intensity: p.intensity,
    schedule: { days: p.days, times: p.times },
    focus: ((p as unknown as Record<string, unknown>)[`focus_${lang}`] as string[]) ?? [],
    image: p.image ? mediaUrl(p.image) : undefined,
  }));
}

export function transformCoaches(data: RawCoach[], lang: Lang): CoachData[] {
  return data.map(c => ({
    name: c.name,
    role: (c as unknown as Record<string, unknown>)[`role_${lang}`] as string,
    bio: (c as unknown as Record<string, unknown>)[`bio_${lang}`] as string,
    image: mediaUrl(c.image),
  }));
}

export function transformPricing(data: RawSubscriptionTier[], lang: Lang): PricingData[] {
  return data.map(t => ({
    name: (t as unknown as Record<string, unknown>)[`name_${lang}`] as string,
    price: t.price,
    period: (t as unknown as Record<string, unknown>)[`duration_${lang}`] as string,
    features: ((t as unknown as Record<string, unknown>)[`features_${lang}`] as string[]) ?? [],
  }));
}

// --- Fetch functions ---

async function apiFetch<T>(endpoint: string): Promise<T[]> {
  try {
    const res = await fetch(`${API_BASE}/${endpoint}/`);
    if (!res.ok) return [];
    return res.json() as Promise<T[]>;
  } catch {
    return [];
  }
}

export const fetchPrograms = () => apiFetch<RawProgram>('programs');
export const fetchCoaches = () => apiFetch<RawCoach>('coaches');
export const fetchPricing = () => apiFetch<RawSubscriptionTier>('subscriptions');

export async function fetchGallery(): Promise<string[]> {
  try {
    const res = await fetch(`${API_BASE}/gallery/`);
    if (!res.ok) return [];
    const data: Array<{ id: number; image: string }> = await res.json();
    return data.map(g => mediaUrl(g.image));
  } catch {
    return [];
  }
}

// --- Form submission ---

export interface ApplicationPayload {
  name: string;
  phone: string;
  email?: string;
  program?: string;
  slot?: string;
  message?: string;
}

export async function submitApplication(payload: ApplicationPayload): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/applications/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return res.ok || res.status === 201;
  } catch {
    return false;
  }
}
