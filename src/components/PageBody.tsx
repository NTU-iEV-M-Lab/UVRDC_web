/**
 * PageBody — inner-page template. ≥1024px: a 220px sticky in-page table of contents
 * on the left and the content column (full remaining width) on the right.
 * <1024px: the TOC becomes a horizontally scrollable anchor strip above the content.
 * The TOC is plain anchors (works without JS); after hydration an IntersectionObserver
 * marks the section in view with aria-current="location".
 * Every entry in `sections` must match a `section[id]` inside `children`.
 * Usage:
 *   <PageBody sections={[{id:'overview',label:t('中心定位')},{id:'mission',label:t('核心業務')}]}>
 *    <section id="overview" className="page-section">…<h2>…</h2></section>
 *   </PageBody>
 * `aside` renders under the TOC on desktop (and under the strip on mobile).
 */
import {useEffect,useState,type ReactNode} from 'react';
import {useSite} from '../lib/site-context';

export type TocEntry={id:string;label:string};
export type PageBodyProps={sections:TocEntry[];aside?:ReactNode;children:ReactNode;className?:string};

export function PageBody({sections,aside,children,className=''}:PageBodyProps){
 const {t}=useSite();
 const [active,setActive]=useState<string|null>(null);
 const ids=sections.map(s=>s.id).join('|');
 useEffect(()=>{
  if(!('IntersectionObserver' in window))return;
  const targets=ids.split('|').map(id=>document.getElementById(id)).filter((el):el is HTMLElement=>Boolean(el));
  if(!targets.length)return;
  const visible=new Map<string,boolean>();
  const observer=new IntersectionObserver(entries=>{
   for(const entry of entries)visible.set(entry.target.id,entry.isIntersecting);
   const first=targets.find(el=>visible.get(el.id));
   if(first)setActive(first.id);
  },{rootMargin:'-96px 0px -55% 0px'});
  targets.forEach(el=>observer.observe(el));
  return()=>observer.disconnect();
 },[ids]);
 // Phone strip: keep the current section's link scrolled into view (horizontal only).
 useEffect(()=>{
  if(!active)return;
  const link=document.querySelector<HTMLAnchorElement>(`.page-toc a[href="#${CSS.escape(active)}"]`);
  const strip=link?.closest('ol');
  if(!link||!strip||strip.scrollWidth<=strip.clientWidth)return;
  const target=strip.scrollLeft+link.getBoundingClientRect().left-strip.getBoundingClientRect().left-(strip.clientWidth-link.offsetWidth)/2;
  strip.scrollTo({left:Math.max(0,target),behavior:'smooth'});
 },[active]);
 return <div className={`page-body container ${className}`.trim()}>
  <aside className="page-body__aside">
   {sections.length>0&&<nav className="page-toc" aria-label={t('本頁目錄')}>
    <p className="page-toc__title" aria-hidden="true">{t('本頁目錄')}</p>
    <ol>{sections.map(s=><li key={s.id}><a href={`#${s.id}`} aria-current={active===s.id?'location':undefined}>{s.label}</a></li>)}</ol>
   </nav>}
   {aside}
  </aside>
  <div className="page-body__content">{children}</div>
 </div>;
}
