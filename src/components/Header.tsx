/**
 * Site header (single dark bar, sticky): brand · main navigation (關於中心, 研究計畫,
 * 教育訓練, 產學合作, 最新消息 — plain links, no submenu) · language switch · 聯絡我們 button.
 * The horizontal bar stays down to 860px (zh) / 1024px (en, longer labels); below that the
 * navigation moves into a dialog (MobileMenu) with 7 top-level entries.
 * `isCurrent()` is exported so other navigation (footer) marks the same current item;
 * 最新消息 is current on /news/…, and on /international/ (a view of the same list).
 */
import {useEffect,useState} from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import {ChevronRight,Menu,X} from 'lucide-react';
import {navigation} from '../lib/routes';
import {languagePath} from '../lib/locale';
import {withBase} from '../lib/paths';
import {useSite} from '../lib/site-context';
import {Brand} from './Brand';
import {Link} from './Link';

export function isCurrent(path:string,to:string){
 if(to==='/')return path==='/';
 if(to==='/news/')return path.startsWith('/news/')||path==='/international/';
 if(to==='/collaboration/')return path==='/collaboration/';
 return path.startsWith(to);
}

export function LanguageSwitch({className=''}:{className?:string}){
 const {locale,path,base,t}=useSite();
 return <nav className={`language-switch ${className}`.trim()} aria-label={t('網站語言')}>
  {(['zh-Hant','en'] as const).map(language=><a key={language} lang={language} hrefLang={language} aria-current={locale===language?'page':undefined} href={withBase(languagePath(path,language),base)} onClick={event=>{if(window.location.hash)event.currentTarget.href+=window.location.hash;}}>{language==='en'?'EN':'繁中'}</a>)}
 </nav>;
}

const topLinks=navigation.filter(([to])=>to!=='/contact/');

/** Breakpoint (px) from which the horizontal bar replaces the menu; matches components.css. */
export const desktopNavMin={'zh-Hant':860,en:1024} as const;

function MobileMenu(){
 const {t,path,locale}=useSite();
 const [open,setOpen]=useState(false);
 useEffect(()=>{const query=window.matchMedia(`(min-width: ${desktopNavMin[locale]}px)`);const close=()=>{if(query.matches)setOpen(false);};query.addEventListener('change',close);return()=>query.removeEventListener('change',close);},[locale]);
 const entries:Array<readonly [string,string]>=[['/','首頁'],...navigation];
 return <Dialog.Root open={open} onOpenChange={setOpen}>
  <Dialog.Trigger className="menu-trigger" aria-label={t('開啟選單')}><Menu size={24} aria-hidden="true"/></Dialog.Trigger>
  <Dialog.Portal>
   <Dialog.Overlay className="menu-overlay"/>
   <Dialog.Content className="mobile-menu">
    <div className="mobile-menu__top"><Dialog.Title>{t('網站導覽')}</Dialog.Title><Dialog.Close className="menu-close" aria-label={t('關閉選單')}><X size={24} aria-hidden="true"/></Dialog.Close></div>
    <Dialog.Description className="sr-only">{t('國立臺灣大學無人載具研發設計中心主要頁面導覽')}</Dialog.Description>
    <nav className="mobile-menu__nav" aria-label={t('手機導覽')}>{entries.map(([to,label])=>
     <Dialog.Close asChild key={to}><Link to={to} aria-current={isCurrent(path,to)?'page':undefined}>{t(label)}<ChevronRight size={20} aria-hidden="true"/></Link></Dialog.Close>)}
    </nav>
    <LanguageSwitch className="language-switch--menu"/>
   </Dialog.Content>
  </Dialog.Portal>
 </Dialog.Root>;
}

export function Header(){
 const {t,path,locale,base}=useSite();
 return <>
  <a className="skip-link" href="#main">{t('跳至主要內容')}</a>
  <header className={`site-header site-header--${locale==='en'?'en':'zh'}`}><div className="container site-header__inner">
   <Link to="/" className="brand"><Brand locale={locale} base={base} priority className="center-brand--header"/><span className="sr-only">{t('首頁')}</span></Link>
   <nav className="desktop-nav" aria-label={t('主要導覽')}>
    <ul className="primary-nav-list">
     {topLinks.map(([to,label])=><li key={to}><Link to={to} aria-current={isCurrent(path,to)?'page':undefined}>{t(label)}</Link></li>)}
    </ul>
   </nav>
   <div className="site-header__actions">
    <LanguageSwitch className="language-switch--header"/>
    <Link to="/contact/" className="header-contact" aria-current={path==='/contact/'?'page':undefined}>{t('聯絡我們')}</Link>
    <MobileMenu/>
   </div>
  </div></header>
 </>;
}
