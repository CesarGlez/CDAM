import esCommon from './es/common.json';
import esIndex from './es/index.json';
import esNosotros from './es/nosotros.json';
import esClases from './es/clases.json';
import esContacto from './es/contacto.json';

import enCommon from './en/common.json';
import enIndex from './en/index.json';
import enNosotros from './en/nosotros.json';
import enClases from './en/clases.json';
import enContacto from './en/contacto.json';

const es = {
  common: esCommon,
  index: esIndex,
  nosotros: esNosotros,
  clases: esClases,
  contacto: esContacto,
};

const en = {
  common: enCommon,
  index: enIndex,
  nosotros: enNosotros,
  clases: enClases,
  contacto: enContacto,
};

export type Lang = 'es' | 'en';

export const defaultLang: Lang = 'es';

export function getLang(currentLocale: string | undefined, url: URL): Lang {
  if (currentLocale === 'en' || currentLocale === 'es') {
    return currentLocale as Lang;
  }
  
  const pathname = url.pathname;
  const parts = pathname.split('/').filter(Boolean);
  if (parts[0] === 'en') {
    return 'en';
  }
  
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  const dictionary = lang === 'en' ? en : es;
  const fallbackDictionary = es;

  return function t(key: string): any {
    const keys = key.split('.');
    
    let value: any = dictionary;
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        value = undefined;
        break;
      }
    }

    if (value !== undefined) {
      return value;
    }

    let fallbackValue: any = fallbackDictionary;
    for (const k of keys) {
      if (fallbackValue && typeof fallbackValue === 'object' && k in fallbackValue) {
        fallbackValue = fallbackValue[k];
      } else {
        fallbackValue = undefined;
        break;
      }
    }

    return fallbackValue !== undefined ? fallbackValue : key;
  };
}
