/**
 * Site header (single dark bar, sticky): brand · main navigation (關於中心, 研究計畫,
 * 教育訓練, 產學合作, 最新消息 — plain links, no submenu) · language switch · 聯絡我們 button.
 * There is no collapsed menu at any width: from 860px (zh) / 1024px (en) everything sits on
 * one row; below that the navigation becomes a second row under the brand (wrapping to two
 * lines on phones) and 聯絡我們 joins it as a plain link (mobile.css).
 * In the two-row layout, scrolling down slides the brand row away and keeps the navigation row;
 * any upward scroll brings it back. The header publishes its height as --header-h and the
 * brand row's height as --nav-offset on <html> so sticky bars sit right under it.
 * `isCurrent()` is exported so other navigation (footer) marks the same current item;
 * 最新消息 is current on /news/…, and on /international/ (a view of the same list).
 */
import {useEffect,useRef,type RefObject} from 'react';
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

/** Width (px) from which brand, navigation and actions share one row; matches mobile.css. */
export const desktopNavMin={'zh-Hant':860,en:1024} as const;

/** Keeps --header-h / --nav-offset current and hides the brand row while scrolling down. */
function useHeaderMetrics(header:RefObject<HTMLElement|null>,nav:RefObject<HTMLElement|null>){
 useEffect(()=>{
  const el=header.current,row=nav.current;if(!el||!row)return;
  const root=document.documentElement;
  let offset=0,last=window.scrollY;
  const measure=()=>{
   // Two-row layout when the navigation starts below the brand (it is vertically centred in one row).
   const brand=el.querySelector('.brand');
   const navTop=row.getBoundingClientRect().top,headTop=el.getBoundingClientRect().top;
   offset=brand&&navTop>=brand.getBoundingClientRect().bottom-1?Math.round(navTop-headTop):0;
   // One-row layout: the bar's height comes from --header-h itself (tokens.css), so leave it alone.
   if(!offset){root.style.removeProperty('--header-h');root.style.removeProperty('--nav-offset');root.classList.remove('header-hidden');return;}
   root.style.setProperty('--header-h',`${el.offsetHeight}px`);
   root.style.setProperty('--nav-offset',`${offset}px`);
  };
  const onScroll=()=>{
   const y=window.scrollY;
   if(offset&&y>last&&y>el.offsetHeight)root.classList.add('header-hidden');
   else if(y<last||y<=offset)root.classList.remove('header-hidden');
   last=y;
  };
  measure();
  const observer='ResizeObserver' in window?new ResizeObserver(measure):null;observer?.observe(el);
  window.addEventListener('resize',measure);window.addEventListener('scroll',onScroll,{passive:true});
  return()=>{observer?.disconnect();window.removeEventListener('resize',measure);window.removeEventListener('scroll',onScroll);root.classList.remove('header-hidden');};
 },[header,nav]);
}

export function Header(){
 const {t,path,locale,base}=useSite();
 const header=useRef<HTMLElement>(null),nav=useRef<HTMLElement>(null);
 useHeaderMetrics(header,nav);
 return <>
  <a className="skip-link" href="#main">{t('跳至主要內容')}</a>
  <header ref={header} className={`site-header site-header--${locale==='en'?'en':'zh'}`}><div className="container site-header__inner">
   <Link to="/" className="brand"><Brand locale={locale} base={base} priority className="center-brand--header"/><span className="sr-only">{t('首頁')}</span></Link>
   <nav ref={nav} className="desktop-nav" aria-label={t('主要導覽')}>
    <ul className="primary-nav-list">
     {topLinks.map(([to,label])=><li key={to}><Link to={to} aria-current={isCurrent(path,to)?'page':undefined}>{t(label)}</Link></li>)}
     <li className="primary-nav-list__contact"><Link to="/contact/" aria-current={path==='/contact/'?'page':undefined}>{t('聯絡我們')}</Link></li>
    </ul>
   </nav>
   <div className="site-header__actions">
    <LanguageSwitch className="language-switch--header"/>
    <Link to="/contact/" className="header-contact" aria-current={path==='/contact/'?'page':undefined}>{t('聯絡我們')}</Link>
   </div>
  </div></header>
 </>;
}
