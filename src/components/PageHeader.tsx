/**
 * PageHeader — the top of every inner page: breadcrumb, label, the page's single h1,
 * description and an optional image (5/12 on desktop, below the text on mobile).
 * The breadcrumb always starts with 首頁; pass parents in between via `parents`.
 * Usage:
 *   <PageHeader eyebrow="關於中心" title={t('組織人員')} description={t('…')}
 *     parents={[{to:'/about/',label:'關於中心'}]} image="assets/event-forum-2024-main.webp"/>
 * `children` renders under the description (tags, English title, …).
 * `tabs` renders a page-level tab row on the header's bottom edge (see AboutTabs).
 */
import type {ReactNode} from 'react';
import {ChevronRight} from 'lucide-react';
import {useSite} from '../lib/site-context';
import {Link} from './Link';
import {Media} from './Media';

export type Crumb={to:string;label:string};

export type PageHeaderProps={
 title:ReactNode;
 /** Plain-text title for the breadcrumb when `title` is not a string. */
 crumbLabel?:string;
 /** zh-Hant label above the h1 (translated). Omit when it would repeat the title. */
 eyebrow?:string;
 description?:ReactNode;
 /** Breadcrumb ancestors between 首頁 and the current page (zh labels, translated). */
 parents?:Crumb[];
 /** media.json file shown at the right on desktop. */
 image?:string;
 imageCaption?:boolean;
 children?:ReactNode;
 /** Page-level tabs attached to the bottom edge of the header (e.g. the About pages). */
 tabs?:ReactNode;
};

export function Breadcrumb({parents=[],current}:{parents?:Crumb[];current:string}){
 const {t}=useSite();
 return <nav className="breadcrumb" aria-label={t('麵包屑')}><ol>
  <li><Link to="/">{t('首頁')}</Link><ChevronRight size={14} aria-hidden="true"/></li>
  {parents.map(item=><li key={item.to}><Link to={item.to}>{t(item.label)}</Link><ChevronRight size={14} aria-hidden="true"/></li>)}
  <li><span aria-current="page">{current}</span></li>
 </ol></nav>;
}

export function PageHeader({title,crumbLabel,eyebrow,description,parents,image,imageCaption=true,children,tabs}:PageHeaderProps){
 const {t}=useSite();
 return <header className={`page-header${image?' page-header--with-image':''}${tabs?' page-header--tabs':''}`}>
  <div className="container page-header__inner">
   <div className="page-header__text">
    <Breadcrumb parents={parents} current={crumbLabel??String(title)}/>
    {eyebrow&&<p className="page-header__eyebrow">{t(eyebrow)}</p>}
    <h1>{title}</h1>
    {description&&<p className="page-header__lead">{description}</p>}
    {children}
   </div>
   {image&&<Media file={image} className="page-header__media" caption={imageCaption} priority fit="cover"/>}
  </div>
  {tabs&&<div className="container page-header__tabs">{tabs}</div>}
 </header>;
}
