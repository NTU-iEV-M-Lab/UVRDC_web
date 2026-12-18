/**
 * Event list primitives shared site-wide.
 * EventRow — one event: 16:10 thumbnail (or TopicGraphic when the event has no image),
 * meta line (date · format · region · status tag), h3/h2 title (stretched link: the whole
 * row is clickable), two-line summary and the Center's role tag. Stacks on mobile.
 *   <ol className="event-list">{events.map(e=><li key={e.slug}><EventRow item={e}/></li>)}</ol>
 *   <EventRow item={e} compact/>   (smaller thumbnail, no summary — for sidebars/home)
 * EventStatus — 活動預告／活動資訊／活動回顧／歷史議程, re-evaluated on the client date.
 * TopicGraphic — the neutral placeholder graphic for events without photos (labelled as an illustration).
 */
import {useEffect,useState} from 'react';
import {Network} from 'lucide-react';
import type {News} from '../../content/types';
import {useSite} from '../lib/site-context';
import {eventHasEnded} from '../lib/event-dates';
import {participationLabels} from '../lib/center-action';
import {displayDate} from '../lib/format';
import {Link} from './Link';
import {Media} from './Media';
import {Tag} from './Tag';

export function EventStatus({item}:{item:News}){
 const {t,data}=useSite();
 const [today,setToday]=useState(data.asOf);
 useEffect(()=>{setToday(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Taipei',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()));},[]);
 const label=item.recordType==='announcement'?'活動預告':eventHasEnded(item.endDate,today)?(item.recordType==='program'?'歷史議程':'活動回顧'):'活動資訊';
 return <Tag className="event-status">{t(label)}</Tag>;
}

const topicLabels:Record<string,string>={'ai-law-generative-ai-conference-2024':'AI & LAW','taiwan-us-uas-supply-chain-workshop-2025':'SUPPLY CHAIN'};

export function TopicGraphic({item}:{item:News}){
 const {t}=useSite();
 return <div className="topic-graphic" role="img" aria-label={t('{0}議題示意；非活動實況照片',item.title)}>
  <Network size={40} aria-hidden="true"/>
  <span className="topic-graphic__label">{topicLabels[item.slug]||'UAV & AAM'}</span>
  <span className="topic-graphic__note">{t('議題示意')}</span>
 </div>;
}

/** Image or topic placeholder, cropped to the parent's aspect ratio (figures are contained). */
export function EventThumb({item,priority=false}:{item:News;priority?:boolean}){
 return <div className="event-thumb">{item.image?<Media file={item.image} fit="cover" priority={priority}/>:<TopicGraphic item={item}/>}</div>;
}

export type EventRowProps={item:News;level?:2|3;compact?:boolean;className?:string};

export function EventRow({item,level=3,compact=false,className=''}:EventRowProps){
 const {t}=useSite();
 const Heading=level===2?'h2':'h3';
 return <article className={`event-row${compact?' event-row--compact':''} ${className}`.trim()}>
  <EventThumb item={item}/>
  <div className="event-row__body">
   <p className="event-row__meta">
    <time dateTime={item.date}>{displayDate(item.date)}</time>
    <span>{item.format}</span>
    {!compact&&<span>{item.region}</span>}
    <EventStatus item={item}/>
   </p>
   <Heading className="event-row__title"><Link to={`/news/${item.slug}/`} className="event-row__link">{item.title}</Link></Heading>
   {!compact&&<p className="event-row__summary">{item.summary}</p>}
   <p className="event-row__role"><Tag tone="neutral">{t(participationLabels[item.participation])}</Tag></p>
  </div>
 </article>;
}
