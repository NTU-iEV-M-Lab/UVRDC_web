/**
 * AboutHeader + AboutSubnav — the top of the three 關於中心 pages (中心簡介／組織人員／設備與平台).
 * AboutHeader renders the PageHeader (breadcrumb, 關於中心 label, h1, lead) followed by
 * AboutSubnav: a full-width strip with the three page links as text, the current one
 * underlined (aria-current="page"). The strip is sticky under the site header on desktop
 * (≥1024px) and scrolls horizontally on narrow screens, with a fade at the right edge while
 * more links are hidden (set after hydration; without JS it is a plain scrollable list).
 * These pages have no in-page TOC: their content is full-width bands
 * (`<section id className="section [section--surface]"><div className="container">…`).
 * Usage: <AboutHeader title={t('組織人員')} description={t('…')}/>
 */
import {useEffect,useRef,useState,type ReactNode} from 'react';
import {aboutNavigation} from '../lib/about-navigation';
import {useSite} from '../lib/site-context';
import {Link} from './Link';
import {PageHeader} from './PageHeader';

export function AboutSubnav(){
 const {t,path}=useSite();
 const list=useRef<HTMLUListElement>(null);
 const [more,setMore]=useState(false);
 useEffect(()=>{
  const el=list.current;if(!el)return;
  const current=el.querySelector<HTMLElement>('[aria-current="page"]');
  if(current&&current.offsetLeft+current.offsetWidth>el.clientWidth)el.scrollLeft=current.offsetLeft;
  const update=()=>setMore(el.scrollLeft+el.clientWidth<el.scrollWidth-1);
  update();el.addEventListener('scroll',update,{passive:true});
  const observer='ResizeObserver' in window?new ResizeObserver(update):null;observer?.observe(el);
  return()=>{el.removeEventListener('scroll',update);observer?.disconnect();};
 },[]);
 return <nav className="about-subnav" aria-label={t('關於中心次導覽')}><div className="container">
  <ul ref={list} className={`about-subnav__list${more?' has-more':''}`}>
   {aboutNavigation.map(item=><li key={item.path}><Link to={item.path} aria-current={path===item.path?'page':undefined}>{t(item.label)}</Link></li>)}
  </ul>
 </div></nav>;
}

export function AboutHeader({title,description,children}:{title:string;description:ReactNode;children?:ReactNode}){
 const {path}=useSite();
 return <>
  <PageHeader eyebrow="關於中心" title={title} description={description} parents={path==='/about/'?undefined:[{to:'/about/',label:'關於中心'}]}>{children}</PageHeader>
  <AboutSubnav/>
 </>;
}
