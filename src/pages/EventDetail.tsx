import {ArrowLeft,ArrowUpRight} from 'lucide-react';
import type {News} from '../../content/types';
import {useSite} from '../lib/site-context';
import {displayDateRange} from '../lib/format';
import {Link} from '../components/Link';
import {Media} from '../components/Media';
import {PageBody,type TocEntry} from '../components/PageBody';
import {PageHeader} from '../components/PageHeader';
import {Tag,TagList} from '../components/Tag';
import {EventStatus,TopicGraphic} from '../components/EventRow';

export function EventDetail({item}:{item:News}){
 const {t,locale,data}=useSite();
 const isFigure=Boolean(item.image&&data.media.find(m=>m.file===item.image)?.kind!=='photo');
 const agendaLabel=item.agendaLabel||t('活動議程');
 const toc:TocEntry[]=[
  {id:'event-facts',label:t('基本資料')},
  ...item.sections.map((section,index)=>({id:`event-section-${index}`,label:section.title})),
  ...(item.agenda.length?[{id:'agenda',label:agendaLabel}]:[]),
  ...(item.resources.length?[{id:'resources',label:t('延伸閱讀')}]:[]),
  ...(item.gallery.length?[{id:'gallery',label:t('活動影像')}]:[]),
 ];
 return <>
  <PageHeader title={item.title} parents={[{to:'/news/',label:'最新消息'}]} description={item.summary}>
   {locale==='zh-Hant'&&item.englishTitle&&<p className="event-english" lang="en">{item.englishTitle}</p>}
   <TagList className="page-header__tags"><Tag>{item.format}</Tag><Tag tone="neutral">{item.region}</Tag></TagList>
  </PageHeader>
  <div className="container event-cover">
   {item.image?<Media file={item.image} className={`event-media${isFigure?' event-media--figure':''}`} caption priority/>:<div className="event-topic-cover"><TopicGraphic item={item}/></div>}
  </div>
  <PageBody className="event-body" sections={toc} aside={item.topics.length?<div className="event-topics"><h2>{t('本次交流重點')}</h2><ul>{item.topics.map(topic=><li key={topic}>{topic}</li>)}</ul></div>:undefined}>
   <section id="event-facts" className="page-section" aria-labelledby="event-facts-heading">
    <h2 id="event-facts-heading" className="sr-only">{t('基本資料')}</h2>
    <dl className="event-facts">
     <div><dt>{t('活動日期')}</dt><dd><time dateTime={item.date}>{displayDateRange(item.date,item.endDate)}</time><EventStatus item={item}/></dd></div>
     <div><dt>{t('活動地點')}</dt><dd>{item.venue}</dd></div>
     <div><dt>{t('中心角色')}</dt><dd>{item.centerRole}</dd></div>
     <div><dt>{t('主辦與合作單位')}</dt><dd>{item.organizers}</dd></div>
    </dl>
   </section>
   <div className="article-prose">{item.sections.map((section,index)=><section key={section.title} id={`event-section-${index}`} className="page-section"><h2>{section.title}</h2>{section.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}</section>)}</div>
   {item.agenda.length>0&&<section className="page-section event-agenda" id="agenda" aria-labelledby="agenda-heading">
    <h2 id="agenda-heading">{agendaLabel}</h2>
    <ol>{item.agenda.map((entry,index)=><li key={index}><span className="agenda-time">{entry.time}</span><div><h3>{entry.title}</h3>{entry.description&&<p>{entry.description}</p>}</div></li>)}</ol>
   </section>}
   {item.resources.length>0&&<section className="page-section resources" id="resources" aria-labelledby="resources-heading">
    <h2 id="resources-heading">{t('延伸閱讀')}</h2>
    <ul>{item.resources.map(resource=><li key={resource.url}><a href={resource.url} target="_blank" rel="noreferrer">{resource.label}<ArrowUpRight size={18} aria-hidden="true"/></a></li>)}</ul>
   </section>}
   {item.gallery.length>0&&<section className="page-section event-gallery" id="gallery" aria-labelledby="gallery-heading">
    <h2 id="gallery-heading">{t('活動影像')}</h2>
    <div className="gallery-grid">{item.gallery.map(file=><Media key={file} file={file} caption/>)}</div>
   </section>}
   <p className="event-return"><Link to="/news/" className="text-link text-link--back"><ArrowLeft size={18} aria-hidden="true"/>{t('所有最新消息')}</Link></p>
  </PageBody>
 </>;
}
