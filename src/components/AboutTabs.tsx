/**
 * AboutHeader — PageHeader for the three 關於中心 pages (中心簡介／組織人員／設備與平台)
 * with a compact tab row attached to the header's bottom edge. The tabs switch pages;
 * the in-page TOC (PageBody) stays responsible for sections, so the two never repeat.
 * Usage: <AboutHeader title={t('組織人員')} description={t('…')} image="assets/…"/>
 */
import type {ReactNode} from 'react';
import {FlaskConical,Landmark,Users} from 'lucide-react';
import {aboutNavigation} from '../lib/about-navigation';
import {useSite} from '../lib/site-context';
import {Link} from './Link';
import {PageHeader} from './PageHeader';

const icons={overview:Landmark,people:Users,facilities:FlaskConical} as const;

export function AboutTabs(){
 const {t,path}=useSite();
 return <nav className="about-tabs" aria-label={t('關於中心次導覽')}><ul>
  {aboutNavigation.map(item=>{const Icon=icons[item.icon];return <li key={item.path}><Link to={item.path} aria-current={path===item.path?'page':undefined}><Icon size={18} aria-hidden="true"/>{t(item.label)}</Link></li>;})}
 </ul></nav>;
}

export function AboutHeader({title,description,image,children}:{title:string;description:ReactNode;image?:string;children?:ReactNode}){
 const {path}=useSite();
 return <PageHeader eyebrow="關於中心" title={title} description={description} image={image} parents={path==='/about/'?undefined:[{to:'/about/',label:'關於中心'}]} tabs={<AboutTabs/>}>{children}</PageHeader>;
}
