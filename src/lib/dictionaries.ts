import 'server-only';
import type { Dictionary } from '@/types/dictionary';

let actualLocale = 'en';

const dictionaries: Record<string, () => Promise<Dictionary>> = {
  'en': () => import('@/messages/en.json').then(module => module.default as unknown as Dictionary),
  'pt-br': () => import('@/messages/pt-br.json').then(module => module.default as unknown as Dictionary),
  'es': () => import('@/messages/es.json').then(module => module.default as unknown as Dictionary),
};

export const getDictionary = async (locale: string): Promise<Dictionary> => {
  const safeLocale = locale?.toLowerCase() ?? 'en';
  actualLocale = safeLocale;
  const localeKey = Object.keys(dictionaries).includes(safeLocale) ? safeLocale : 'en';
  
  const dict = await dictionaries[localeKey as keyof typeof dictionaries]();
  return dict as Dictionary;
};

export const getLocale = () => actualLocale;