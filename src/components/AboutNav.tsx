/**
 * AboutAnchors — the slim in-page anchor bar of the single 關於中心 page (/about/).
 * A full-width strip right under the PageHeader with one text link per band
 * (`aboutSections` in lib/about-navigation.ts). Sticky under the site header at every width;
 * html gets a matching scroll-padding-top so jumped-to headings are not covered.
 * After hydration an IntersectionObserver underlines the band being read (the last band whose
 * top has passed the line under the bars) with aria-current="location"; without JS the links
 * are plain `#id` anchors.
 * On narrow screens the strip scrolls horizontally, with a fade at the right edge while
 * more links are hidden; the current link is kept in view.
 * Usage: <PageHeader title={t('關於中心')} …/><AboutAnchors/> then `<section id="overview" …>` bands.
 */
import {useEffect,useRef,useState} from 'react';
import {aboutSections} from '../lib/about-navigation';
import {useSite} from '../lib/site-context';

export function AboutAnchors(){
 const {t}=useSite();
 const list=useRef<HTMLUListElement>(null);
 const [more,setMore]=useState(false);
 const [current,setCurrent]=useState<string>();

 // Fade hint while links are hidden to the right.
 useEffect(()=>{
  const el=list.current;if(!el)return;
  const update=()=>setMore(el.scrollLeft+el.clientWidth<el.scrollWidth-1);
  update();el.addEventListener('scroll',update,{passive:true});
  const observer='ResizeObserver' in window?new ResizeObserver(update):null;observer?.observe(el);
  return()=>{el.removeEventListener('scroll',update);observer?.disconnect();};
 },[]);

 // Current band: the last band whose top has reached the line under the sticky bars.
 // The observer fires whenever a band edge crosses that line (or the lower part of the viewport).
 useEffect(()=>{
  if(!('IntersectionObserver' in window))return;
  const sections=aboutSections.map(s=>document.getElementById(s.id)).filter((el):el is HTMLElement=>Boolean(el));
  const top=Math.round(parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0);
  const update=()=>{
   let id:string|undefined;
   for(const section of sections)if(section.getBoundingClientRect().top<=top+8)id=section.id;
   setCurrent(id??sections[0]?.id);
  };
  const observer=new IntersectionObserver(update,{rootMargin:`-${top}px 0px -55% 0px`});
  sections.forEach(section=>observer.observe(section));
  return()=>observer.disconnect();
 },[]);

 // Keep the current link visible in the horizontally scrolling strip.
 useEffect(()=>{
  const el=list.current;const link=current?el?.querySelector<HTMLElement>(`a[href="#${current}"]`):null;
  if(!el||!link)return;
  const left=link.offsetLeft-el.offsetLeft,right=left+link.offsetWidth;
  if(left<el.scrollLeft||right>el.scrollLeft+el.clientWidth)el.scrollLeft=Math.max(0,left-24);
 },[current]);

 return <nav className="about-anchors" aria-label={t('本頁目錄')}><div className="container">
  <ul ref={list} className={`about-anchors__list${more?' has-more':''}`}>
   {aboutSections.map(section=><li key={section.id}><a href={'#'+section.id} aria-current={current===section.id?'location':undefined} onClick={()=>setCurrent(section.id)}>{t(section.label)}</a></li>)}
  </ul>
 </div></nav>;
}
