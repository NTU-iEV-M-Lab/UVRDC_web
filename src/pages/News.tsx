import {useEffect,useState} from 'react';
import {useSite} from '../lib/site-context';
import {countLabel} from '../lib/i18n';
import {eventYears,sortEvents} from '../lib/format';
import {EventRow} from '../components/EventRow';
import {Empty} from '../components/Empty';
import {Link} from '../components/Link';
import {PageHeader} from '../components/PageHeader';

/**
 * One list, two views: /news/ (all records) and /international/ (international records).
 * The view switch is a pair of links (works without JS); years filter on the client.
 * `?year=YYYY` preselects a year after hydration.
 */
export function News({view}:{view:'all'|'international'}){
 const {t,data,locale}=useSite();
 const international=view==='international';
 const all=sortEvents(international?data.events.filter(e=>e.international):data.events);
 const years=eventYears(all);
 const [year,setYear]=useState<string|null>(null);
 useEffect(()=>{const requested=new URLSearchParams(window.location.search).get('year');if(requested&&/^\d{4}$/.test(requested))setYear(requested);},[]);
 const list=year?all.filter(e=>e.date.startsWith(year)):all;
 const groups=years.map(y=>({year:y,items:list.filter(e=>e.date.startsWith(y))})).filter(g=>g.items.length);
 const choose=(value:string|null)=>{
  setYear(value);
  const url=new URL(window.location.href);
  if(value)url.searchParams.set('year',value);else url.searchParams.delete('year');
  window.history.replaceState(null,'',url);
 };
 return <>
  <PageHeader
   title={t(international?'國際交流':'最新消息與活動紀錄')}
   eyebrow={international?'最新消息':undefined}
   parents={international?[{to:'/news/',label:'最新消息'}]:undefined}
   description={t(international?'中心透過國際論壇、專題工作坊、圓桌會議與學研互訪，串連研究者、產業夥伴與公共部門。交流從各方的技術能力與應用需求出發，逐步釐清研發、測試、供應鏈與人才培育的共同議題。':'中心的活動交流與最新消息。從日期、議題與活動紀錄，了解合作與人才交流的足跡。')}/>
  <section className="section section--tight news-list" aria-label={t(international?'國際交流':'最新消息')}>
   <div className="container">
    <div className="news-filters">
     <nav className="segmented" aria-label={t('消息分類')}>
      <Link to="/news/" aria-current={!international?'page':undefined}>{t('全部消息')}</Link>
      <Link to="/international/" aria-current={international?'page':undefined}>{t('國際交流')}</Link>
     </nav>
     <div className="year-filter" role="group" aria-label={t('交流年份')}>
      {[null,...years].map(y=><button type="button" key={y??'all'} aria-pressed={year===y} onClick={()=>choose(y)}>{y??t('全部年份')}</button>)}
     </div>
    </div>
    <p className="result-count" aria-live="polite">{countLabel(locale,list.length,international?'exchanges':'entries')}</p>
    {groups.length?groups.map(group=><section className="news-year" key={group.year} aria-labelledby={`year-${group.year}`}>
     <h2 id={`year-${group.year}`} className="news-year__heading">{group.year}</h2>
     <ol className="event-list">{group.items.map(item=><li key={item.slug}><EventRow item={item}/></li>)}</ol>
    </section>):<Empty reset={()=>choose(null)}/>}
   </div>
  </section>
 </>;
}
