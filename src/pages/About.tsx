import {useEffect} from 'react';
import {ArrowRight,ArrowUpRight} from 'lucide-react';
import type {News} from '../../content/types';
import {aboutAnchorTarget} from '../lib/about-navigation';
import {participationLabels,summarizeCenterAction} from '../lib/center-action';
import {displayDate,joinList} from '../lib/format';
import {languagePath} from '../lib/locale';
import {missionIcons,missionLinks} from '../lib/missions';
import {withBase} from '../lib/paths';
import {vehiclePlatforms} from '../lib/platforms';
import {useSite} from '../lib/site-context';
import {AboutHeader} from '../components/AboutNav';
import {TextLink} from '../components/Button';
import {Link} from '../components/Link';
import {Media} from '../components/Media';
import {SectionHeading} from '../components/SectionHeading';
import {StatList} from '../components/StatList';
import {Tag} from '../components/Tag';

/** 中心設置辦法 (official PDF); the English page links the same document. */
export const charterUrl='https://eecs.ntu.edu.tw/uploads/archive_file_multiple/file/5e5609791d41c8661400000b/無人載具研發設計中心設置辦法-3059次行政會議通過.pdf';

/** Advisory members whose term has not ended on the build date. */
export function currentAdvisory<T extends {termEnd?:string}>(members:readonly T[],asOf:string){return members.filter(m=>!m.termEnd||m.termEnd>=asOf);}

/** Page each mission's text link names (same order as data.missions / missionLinks). */
const missionTargets=['設備與平台','教育訓練','產學合作','國際交流'] as const;

/** Events per row of a year column before it spans a second column on desktop. */
const timelineRows=4;

function Timeline(){
 const {t,data,locale}=useSite();
 const events=[...data.events].sort((a,b)=>a.date.localeCompare(b.date));
 const years=[...new Set(events.map(e=>e.date.slice(0,4)))].map(year=>{const items=events.filter(e=>e.date.startsWith(year));return {year,items,span:Math.min(2,Math.ceil(items.length/timelineRows))};});
 const columns=1+years.reduce((sum,y)=>sum+y.span,0);
 const item=(event:News)=><li key={event.slug} className="timeline__item">
  <time dateTime={event.date}>{displayDate(event.date)}</time>
  <Link to={`/news/${event.slug}/`} className="timeline__link">{event.title}</Link>
  <p className="timeline__tags"><Tag tone="neutral">{t(participationLabels[event.participation])}</Tag>{event.recordType==='announcement'&&<Tag>{t('活動預告')}</Tag>}</p>
 </li>;
 return <ol className="timeline" style={{['--timeline-cols' as string]:columns}}>
  <li className="timeline__year timeline__year--founding">
   <h3>{data.institution.foundingYear}</h3>
   <ul><li className="timeline__item"><strong>{t('中心成立')}</strong><p>{t('由{0}共同成立。',joinList(data.colleges,locale))}</p></li></ul>
  </li>
  {years.map(({year,items,span})=><li key={year} className="timeline__year" style={{['--span' as string]:span,['--rows' as string]:Math.ceil(items.length/span)}}>
   <h3>{year}</h3>
   <ul>{items.map(item)}</ul>
  </li>)}
 </ol>;
}

export function About(){
 const {t,data,base,locale}=useSite();
 useEffect(()=>{const target=aboutAnchorTarget(window.location.hash);if(target)window.location.replace(withBase(languagePath(target,locale),base));},[base,locale]);
 const director=data.director;
 const advisory=currentAdvisory(data.advisoryMembers,data.asOf);
 const summary=summarizeCenterAction(data.events,data.asOf);
 const years=summary.firstYear?(summary.firstYear===summary.lastYear?summary.firstYear:`${summary.firstYear}–${summary.lastYear}`):undefined;
 return <>
  <AboutHeader title={t('中心簡介')} description={t('了解中心的成立背景、三院合作、李綱主任及實驗室設備與研究基礎。')}/>

  <section id="overview" className="section" aria-labelledby="overview-heading"><div className="container">
   <SectionHeading id="overview-heading" eyebrow="中心定位" title={t('中心設立與發展定位')}/>
   <div className="about-intro">
    <div className="about-intro__text">
     <p className="about-intro__statement">{data.institution.intro}</p>
     <p>{data.institution.description}</p>
     <p>{t('中心於 {0} 年成立，整合三院及校內相關系所的研究能量與設備，促進前瞻性、實用性的無人載具系統研究，並以跨領域交流連結不同專業。',data.institution.foundingYear)}</p>
     <p>{t('無人載具系統整合涉及環境感知、定位導航、任務規劃、運動控制及機電介面等技術。中心依設置辦法所涵蓋之人工智慧、通訊網路、自動化科技與應用服務，促進跨領域研究合作，探討軟硬體配置、系統性能與應用條件之關聯。')}</p>
    </div>
    <Media file="assets/event-forum-2024-main.webp" className="about-intro__media" caption/>
   </div>
  </div></section>

  <section id="figures" className="section section--surface" aria-labelledby="figures-heading"><div className="container">
   <SectionHeading id="figures-heading" eyebrow="中心概覽" title={t('數字中的中心')}/>
   <StatList label={t('中心概覽')} items={[
    {key:'year',value:data.institution.foundingYear,label:t('成立年')},
    {key:'colleges',value:data.colleges.length,label:t('合作學院'),detail:joinList(data.colleges,locale)},
    {key:'advisory',value:advisory.length,label:t('諮詢委員')},
    {key:'projects',value:data.projects.length,label:t('研究計畫')},
    {key:'records',value:summary.recordCount,label:t('交流與議程紀錄'),detail:years},
   ]} note={t('交流與議程紀錄只計已結束的活動；諮詢委員為現任名單。')}/>
   <dl className="about-keyline">
    <div><dt>{t('現任主任')}</dt><dd><Link to="/about/people/#director" className="inline-link">{director.name}<ArrowRight size={16} aria-hidden="true"/></Link></dd></div>
    <div><dt>{t('設置依據')}</dt><dd><a className="inline-link" href={charterUrl} target="_blank" rel="noreferrer">{t('中心設置辦法')}<ArrowUpRight size={16} aria-hidden="true"/></a></dd></div>
   </dl>
  </div></section>

  <section id="mission" className="section" aria-labelledby="mission-heading"><div className="container">
   <SectionHeading id="mission-heading" eyebrow="中心任務" title={t('核心業務')} description={t('中心任務涵蓋研究交流、無人載具系統研發與應用、政策諮詢及人才培育。透過應用研究、教育訓練、產學合作與國際交流，推進校內外合作。')}/>
   <ul className="feature-columns feature-columns--4">{data.missions.map((mission,index)=>{const Icon=missionIcons[index]||missionIcons[0];return <li key={mission.title}>
    <Icon size={28} aria-hidden="true" className="feature-columns__icon"/>
    <h3>{mission.title}</h3>
    <p>{mission.text}</p>
    <TextLink to={missionLinks[index]}>{t('查看{0}',t(missionTargets[index]??'中心簡介'))}</TextLink>
   </li>;})}</ul>
  </div></section>

  <section id="timeline" className="section section--surface" aria-labelledby="timeline-heading"><div className="container">
   <SectionHeading id="timeline-heading" eyebrow="歷年紀錄" title={t('發展歷程')} description={t('自成立以來，本站已收錄的活動與交流紀錄，依年份排列。')}/>
   <Timeline/>
  </div></section>

  <section id="explore" className="section" aria-labelledby="explore-heading"><div className="container">
   <SectionHeading id="explore-heading" eyebrow="關於中心" title={t('組織人員與設備平台')}/>
   <div className="about-panels">
    <article id="people" className="about-panel">
     <div className="about-panel__image"><Media file="assets/director-kang-li.webp" fit="cover"/></div>
     <div className="about-panel__body">
      <h3><Link to="/about/people/" className="about-panel__link">{t('組織人員')}</Link></h3>
      <p>{t('中心主任、組織架構與諮詢委員')}</p>
      <p className="about-panel__meta"><span>{t('中心主任')}・{director.name}</span><span>{t('諮詢委員 {0} 位',advisory.length)}</span><span>{t('中心成員 {0} 位',data.teamMembers.length)}</span></p>
      <span className="about-panel__more" aria-hidden="true">{t('查看{0}',t('組織人員'))}<ArrowRight size={18}/></span>
     </div>
    </article>
    <article id="facilities" className="about-panel">
     <div className="about-panel__image"><Media file="assets/platform-autonomous-bus.webp" fit="cover"/></div>
     <div className="about-panel__body">
      <h3><Link to="/about/facilities/" className="about-panel__link">{t('設備與平台')}</Link></h3>
      <p>{t('載具平台、研究基礎與 AVL 設備')}</p>
      <p className="about-panel__meta">{vehiclePlatforms.map(platform=><span key={platform.id}>{t(platform.title)}</span>)}</p>
      <span className="about-panel__more" aria-hidden="true">{t('查看{0}',t('設備與平台'))}<ArrowRight size={18}/></span>
     </div>
    </article>
   </div>
  </div></section>
 </>;
}
