import {useEffect} from 'react';
import {ArrowUpRight} from 'lucide-react';
import type {News} from '../../content/types';
import {aboutAnchorTarget} from '../lib/about-navigation';
import {participationLabels} from '../lib/center-action';
import {displayDate,joinList} from '../lib/format';
import {languagePath} from '../lib/locale';
import {missionIcons,missionLinks} from '../lib/missions';
import {withBase} from '../lib/paths';
import {vehiclePlatforms} from '../lib/platforms';
import {useSite} from '../lib/site-context';
import {AboutHeader} from '../components/AboutTabs';
import {TextLink} from '../components/Button';
import {Card} from '../components/Card';
import {Link} from '../components/Link';
import {Media} from '../components/Media';
import {PageBody} from '../components/PageBody';
import {StatList} from '../components/StatList';
import {Tag} from '../components/Tag';

/** 中心設置辦法 (official PDF); the English page links the same document. */
export const charterUrl='https://eecs.ntu.edu.tw/uploads/archive_file_multiple/file/5e5609791d41c8661400000b/無人載具研發設計中心設置辦法-3059次行政會議通過.pdf';

/** Advisory members whose term has not ended on the build date. */
export function currentAdvisory<T extends {termEnd?:string}>(members:readonly T[],asOf:string){return members.filter(m=>!m.termEnd||m.termEnd>=asOf);}

function Timeline(){
 const {t,data,locale}=useSite();
 const events=[...data.events].sort((a,b)=>a.date.localeCompare(b.date));
 const years=[...new Set(events.map(e=>e.date.slice(0,4)))];
 const colleges=joinList(data.colleges,locale);
 const item=(event:News)=><li key={event.slug} className="timeline__item">
  <time dateTime={event.date}>{displayDate(event.date)}</time>
  <div>
   <Link to={`/news/${event.slug}/`} className="timeline__link">{event.title}</Link>
   <p className="timeline__tags"><Tag tone="neutral">{t(participationLabels[event.participation])}</Tag>{event.recordType==='announcement'&&<Tag>{t('活動預告')}</Tag>}</p>
  </div>
 </li>;
 return <ol className="timeline">
  <li className="timeline__year">
   <h3>{data.institution.foundingYear}</h3>
   <ul><li className="timeline__item timeline__item--milestone"><span className="timeline__mark" aria-hidden="true"/><div><strong>{t('中心成立')}</strong><p>{t('由{0}共同成立。',colleges)}</p></div></li></ul>
  </li>
  {years.map(year=><li key={year} className="timeline__year">
   <h3>{year}</h3>
   <ul>{events.filter(e=>e.date.startsWith(year)).map(item)}</ul>
  </li>)}
 </ol>;
}

export function About(){
 const {t,data,base,locale}=useSite();
 useEffect(()=>{const target=aboutAnchorTarget(window.location.hash);if(target)window.location.replace(withBase(languagePath(target,locale),base));},[base,locale]);
 const director=data.director;
 const advisory=currentAdvisory(data.advisoryMembers,data.asOf);
 return <>
  <AboutHeader title={t('中心簡介')} description={data.institution.intro} image="assets/event-forum-2024-main.webp"/>
  <PageBody sections={[
   {id:'overview',label:t('中心定位')},
   {id:'mission',label:t('核心業務')},
   {id:'timeline',label:t('發展歷程')},
   {id:'people',label:t('組織')},
   {id:'facilities',label:t('設備與平台')},
  ]}>
   <section id="overview" className="page-section">
    <h2>{t('中心設立與發展定位')}</h2>
    <div className="about-overview">
     <div className="about-overview__text">
      <p>{data.institution.description}</p>
      <p>{t('中心於 {0} 年成立，整合三院及校內相關系所的研究能量與設備，促進前瞻性、實用性的無人載具系統研究，並以跨領域交流連結不同專業。',data.institution.foundingYear)}</p>
      <p>{t('無人載具系統整合涉及環境感知、定位導航、任務規劃、運動控制及機電介面等技術。中心依設置辦法所涵蓋之人工智慧、通訊網路、自動化科技與應用服務，促進跨領域研究合作，探討軟硬體配置、系統性能與應用條件之關聯。')}</p>
     </div>
     <aside className="about-facts" aria-labelledby="about-facts-heading">
      <h3 id="about-facts-heading">{t('基本資料')}</h3>
      <dl className="detail-list">
       <div><dt>{t('成立年')}</dt><dd>{data.institution.foundingYear}</dd></div>
       <div><dt>{t('參與學院')}</dt><dd><ul className="about-facts__colleges">{data.colleges.map(c=><li key={c}>{c}</li>)}</ul></dd></div>
       <div><dt>{t('現任主任')}</dt><dd><Link to="/about/people/#director" className="inline-link">{director.name}</Link></dd></div>
       <div><dt>{t('設置依據')}</dt><dd><a className="inline-link" href={charterUrl} target="_blank" rel="noreferrer">{t('中心設置辦法')}<ArrowUpRight size={16} aria-hidden="true"/></a></dd></div>
      </dl>
     </aside>
    </div>
   </section>

   <section id="mission" className="page-section">
    <h2>{t('核心業務')}</h2>
    <p className="section-lead">{t('中心任務涵蓋研究交流、無人載具系統研發與應用、政策諮詢及人才培育。透過應用研究、教育訓練、產學合作與國際交流，推進校內外合作。')}</p>
    <div className="card-grid card-grid--2 card-grid--stretch">{data.missions.map((mission,index)=>{const Icon=missionIcons[index]||missionIcons[0];return <Card key={mission.title} icon={<Icon size={22}/>} title={mission.title} to={missionLinks[index]}><p>{mission.text}</p></Card>;})}</div>
   </section>

   <section id="timeline" className="page-section">
    <h2>{t('發展歷程')}</h2>
    <p className="section-lead">{t('自成立以來，本站已收錄的活動與交流紀錄，依年份排列。')}</p>
    <Timeline/>
   </section>

   <section id="people" className="page-section">
    <h2>{t('組織')}</h2>
    <div className="about-people">
     <article className="about-director" aria-labelledby="about-director-name">
      <Media file="assets/director-kang-li.webp" className="about-director__photo"/>
      <div>
       <p className="about-director__label">{t('中心主任')}</p>
       <h3 id="about-director-name">{director.name}</h3>
       {locale==='zh-Hant'&&<p className="about-director__english" lang="en">{director.englishName}</p>}
       <p className="about-director__role">{director.affiliation}</p>
      </div>
     </article>
     <div className="about-people__side">
      <StatList label={t('組織人數')} items={[
       {key:'advisory',value:advisory.length,label:t('諮詢委員')},
       {key:'members',value:data.teamMembers.length,label:t('中心成員')},
       {key:'colleges',value:data.colleges.length,label:t('合作學院')},
      ]}/>
      <p>{t('諮詢委員會負責中心發展方針、工作規劃與業務監督，由主任統籌業務推動。')}</p>
      <TextLink to="/about/people/">{t('查看{0}',t('組織人員'))}</TextLink>
     </div>
    </div>
   </section>

   <section id="facilities" className="page-section">
    <h2>{t('設備與平台')}</h2>
    <p className="section-lead">{data.facilities.description}</p>
    <ul className="card-grid card-grid--3 about-platforms">{vehiclePlatforms.map(platform=><li key={platform.id} className="about-platform">
     <div className="about-platform__image"><Media file={platform.image} fit="cover"/></div>
     <span className="about-platform__type">{t(platform.type)}</span>
     <h3><Link to="/about/facilities/#vehicle-platforms" className="about-platform__link">{t(platform.title)}</Link></h3>
    </li>)}</ul>
    <TextLink to="/about/facilities/" className="section-more">{t('查看{0}',t('設備與平台'))}</TextLink>
   </section>
  </PageBody>
 </>;
}
