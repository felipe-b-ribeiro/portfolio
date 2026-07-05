'use client'

import type { ReactNode } from 'react';
import { createContext, useContext } from 'react';

type Dictionary = Record<string, any>;
type ProviderProps = {
    children: ReactNode;
    dict: Dictionary;
    locale: string;
}

const LocaleContext = createContext<{
  dict: Dictionary;
  locale: string;
} | null>(null);

export const LocaleProvider = ({children, dict, locale}: ProviderProps) => {
    return (
        <LocaleContext.Provider value={{dict, locale}}>
         {children}
        </LocaleContext.Provider>
    );
};

export const useDictionary = () => {
    const context = useContext(LocaleContext);
    if (!context) throw new Error('useDictionary must be used within LocaleProvider');
    return context.dict;
}

export const useLocale = () => {
    const context = useContext(LocaleContext);
    if (!context) throw new Error('useLocale must be used within LocaleProvider');
    return context.locale;
}