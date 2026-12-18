import {createContext,useContext} from 'react';
import content from '@public-content';
import type {SiteData} from '../../content/types';
import type {Locale,PublicContent} from '../../content/localization';
import {translate} from './i18n';

/**
 * Site-wide context shared by the shell, pages and components.
 * `path` is the locale-free content path (e.g. `/news/`), `base` the deploy base,
 * `t()` translates a zh-Hant UI string (add new strings to content/en/messages.json).
 */
export type SiteValue={
 base:string;
 path:string;
 locale:Locale;
 data:SiteData;
 t:(message:string,...values:Array<string|number>)=>string;
};

export const publicContent=content as PublicContent;

export const SiteContext=createContext<SiteValue>({
 base:'/',path:'/',locale:'zh-Hant',data:publicContent.zh,
 t:(message,...values)=>translate('zh-Hant',message,...values),
});

export const useSite=()=>useContext(SiteContext);
