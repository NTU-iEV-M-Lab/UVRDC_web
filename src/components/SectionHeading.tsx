/**
 * SectionHeading — section label + h2 (+ optional lead and a "view all" link on the right).
 * The label must be in the current language (pass a zh string; it is translated here).
 * Usage:
 *   <section className="section" aria-labelledby="news-heading">
 *    <div className="container">
 *     <SectionHeading id="news-heading" eyebrow="最新消息" title={t('近期活動')} description={t('…')} action={{to:'/news/',label:'所有最新消息'}}/>
 */
import type {ReactNode} from 'react';
import {useSite} from '../lib/site-context';
import {TextLink} from './Button';

export type SectionHeadingProps={
 /** zh-Hant label shown above the heading; translated with t(). */
 eyebrow?:string;
 title:ReactNode;
 /** id for the heading, to reference from aria-labelledby. */
 id?:string;
 description?:ReactNode;
 /** zh-Hant link label + internal path, shown at the right on desktop. */
 action?:{to:string;label:string};
 level?:2|3;
 tone?:'default'|'on-dark';
 className?:string;
};

export function SectionHeading({eyebrow,title,id,description,action,level=2,tone='default',className=''}:SectionHeadingProps){
 const {t}=useSite();
 const Heading=level===2?'h2':'h3';
 return <div className={`section-heading${tone==='on-dark'?' section-heading--on-dark':''} ${className}`.trim()}>
  <div className="section-heading__text">
   {eyebrow&&<p className="section-heading__eyebrow">{t(eyebrow)}</p>}
   <Heading id={id} className="section-heading__title">{title}</Heading>
   {description&&<p className="section-heading__lead">{description}</p>}
  </div>
  {action&&<TextLink to={action.to} className="section-heading__action" tone={tone}>{t(action.label)}</TextLink>}
 </div>;
}
