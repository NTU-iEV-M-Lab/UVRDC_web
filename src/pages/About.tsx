/**
 * 關於中心 /about/ — one page, navigated by the in-page anchor bar (AboutAnchors).
 * Full-width bands alternating --c-bg / --c-surface: #overview, #mission, #director,
 * #organization, #advisory-committee, #facilities, #timeline (design.md §4).
 * /about/people/ and /about/facilities/ render this same page and, with JS, move to
 * /about/#director and /about/#facilities (aboutAliasTarget).
 */
import {useEffect,useState,type ReactNode} from 'react';
import {ArrowDown,ArrowUpRight,Crosshair,Gauge,MessageSquare} from 'lucide-react';
import type {AdvisoryMember,News} from '../../content/types';
import {aboutAliasTarget} from '../lib/about-navigation';
import {participationLabels,summarizeCenterAction} from '../lib/center-action';
import {displayDate,joinList} from '../lib/format';
import {languagePath} from '../lib/locale';
import {missionIcons,missionLinks} from '../lib/missions';
import {withBase} from '../lib/paths';
import {vehiclePlatforms} from '../lib/platforms';
import {useSite} from '../lib/site-context';
import {AboutAnchors} from '../components/AboutNav';
import {TextLink} from '../components/Button';
import {Link} from '../components/Link';
import {Media} from '../components/Media';
import {PageHeader} from '../components/PageHeader';
import {SectionHeading} from '../components/SectionHeading';
import {StatList} from '../components/StatList';
import {Tag,TagList} from '../components/Tag';

/** 中心設置辦法 (official PDF); the English page links the same document. */
export const charterUrl='https://eecs.ntu.edu.tw/uploads/archive_file_multiple/file/5e5609791d41c8661400000b/無人載具研發設計中心設置辦法-3059次行政會議通過.pdf';

/** Advisory members whose term has not ended on the build date. */
export function currentAdvisory<T extends {termEnd?:string}>(members:readonly T[],asOf:string){return members.filter(m=>!m.termEnd||m.termEnd>=asOf);}

/** First sentence of a zh (。) or English (". " before a capital) text. */
export function firstSentence(text:string){
 const zh=text.indexOf('。');if(zh>=0)return text.slice(0,zh+1);
 const en=text.search(/\.\s+(?=[A-Z])/);return en>=0?text.slice(0,en+1):text;
}

/** Label of each mission's text link (same order as data.missions / missionLinks). */
const missionTargets=['設備與平台','教育訓練','產學合作','國際交流'] as const;

const equipmentFeatures=[
 {icon:Crosshair,title:'待測件固定與定位',text:'以支撐治具與轉接盤界定待測件的安裝位置。'},
 {icon:Gauge,title:'傳動與扭力量測介面',text:'轉接軸與法蘭介面連接待測件及 HBM 扭力計。'},
 {icon:MessageSquare,title:'由測試需求開始評估',text:'若有設備合作需求，可先提供待測元件、安裝介面、希望量測的項目與測試條件，再由中心評估適用的配置與合作方式。'},
] as const;

/** Events per row of a year column before it spans a second column on desktop. */
const timelineRows=4;

function Band({id,title,surface=false,children}:{id:string;title:string;surface?:boolean;children:ReactNode}){
 return <section id={id} className={`section about-band${surface?' section--surface':''}`} aria-labelledby={`${id}-heading`}><div className="container">
  <SectionHeading id={`${id}-heading`} title={title}/>
  {children}
 </div></section>;
}

function Overview(){
 const {t,data,locale}=useSite();
 const advisory=currentAdvisory(data.advisoryMembers,data.asOf);
 const summary=summarizeCenterAction(data.events,data.asOf);
 const years=summary.firstYear?(summary.firstYear===summary.lastYear?summary.firstYear:`${summary.firstYear}–${summary.lastYear}`):undefined;
 return <>
  <div className="about-intro">
   <div className="about-intro__text">
    <p className="about-intro__statement">{data.institution.intro}</p>
    <p>{data.institution.description}</p>
    <p>{t('中心於 {0} 年成立，整合三院及校內相關系所的研究能量與設備，促進前瞻性、實用性的無人載具系統研究，並以跨領域交流連結不同專業。',data.institution.foundingYear)}</p>
   </div>
   <Media file="assets/event-forum-2024-main.webp" className="about-intro__media" caption="text"/>
  </div>
  <StatList className="about-figures" label={t('中心概覽')} items={[
   {key:'year',value:data.institution.foundingYear,label:t('成立年')},
   {key:'colleges',value:data.colleges.length,label:t('合作學院'),detail:joinList(data.colleges,locale)},
   {key:'advisory',value:advisory.length,label:t('諮詢委員')},
   {key:'projects',value:data.projects.length,label:t('研究計畫')},
   {key:'records',value:summary.recordCount,label:t('交流與議程紀錄'),detail:years},
  ]} note={t('交流與議程紀錄只計已結束的活動；諮詢委員為現任名單。')}/>
 </>;
}

function Missions(){
 const {t,data}=useSite();
 return <ul className="feature-columns feature-columns--4">{data.missions.map((mission,index)=>{const Icon=missionIcons[index]||missionIcons[0];return <li key={mission.title}>
  <Icon size={28} aria-hidden="true" className="feature-columns__icon"/>
  <h3>{mission.title}</h3>
  <p>{firstSentence(mission.text)}</p>
  <TextLink to={missionLinks[index]}>{t('查看{0}',t(missionTargets[index]??'關於中心'))}</TextLink>
 </li>;})}</ul>;
}

function Director(){
 const {t,data,locale}=useSite();
 const director=data.director;
 return <article className="director" aria-label={t('現任中心主任介紹')}>
  <div className="director__main">
   <figure className="director__portrait">
    <Media file="assets/director-kang-li.webp"/>
    <figcaption className="portrait-credit">{t('照片：中心提供')}</figcaption>
   </figure>
   <div className="director__details">
    <div className="director__heading"><h3 className="director__name">{director.name}</h3>{locale==='zh-Hant'&&<p className="director__english" lang="en">{director.englishName}</p>}</div>
    <p className="director__role">{director.role}<span>{director.affiliation}</span></p>
    <p className="director__education">{director.education}</p>
    <TagList className="director__interests">{director.interests.map(item=><Tag key={item}>{item}</Tag>)}</TagList>
    <p className="director__highlight">{director.highlight}</p>
    <details className="director__more">
     <summary>{t('完整學經歷')}</summary>
     <div className="director__more-body">
      <p className="director__background">{director.background}</p>
      <div className="director-experience">{director.experience.map(section=><div key={section.title}>
       <h4>{section.title}</h4>
       {section.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}
      </div>)}</div>
      <ul className="director__resources" aria-label={t('相關連結')}>{director.resources.map(r=><li key={r.url}><a className="text-link" href={r.url} target="_blank" rel="noreferrer">{r.label}<ArrowUpRight size={16} aria-hidden="true"/></a></li>)}</ul>
     </div>
    </details>
   </div>
  </div>
 </article>;
}

function Organization(){
 const {t,data,locale}=useSite();
 const steps=[
  {label:'跨院基礎',title:t('三院合作平台'),detail:joinList(data.colleges,locale)},
  {label:'諮詢與監督',title:t('諮詢委員會'),detail:t('發展方針、工作規劃與業務監督')},
  {label:'業務推動',title:t('中心主任'),detail:data.director.name},
 ];
 return <div className="about-org">
  <div className="about-org__structure">
   <h3>{t('組織架構')}</h3>
   <ol className="org-flow" aria-label={t('依設置辦法呈現的組織架構')}>
    {steps.map((step,index)=><li key={step.label}>
     <span className="org-flow__label">{t(step.label)}</span>
     <strong>{step.title}</strong>
     <span className="org-flow__detail">{step.detail}</span>
     {index<steps.length-1&&<ArrowDown className="org-flow__arrow" size={18} aria-hidden="true"/>}
    </li>)}
   </ol>
   <p className="about-org__text">{t('諮詢委員會負責中心發展方針、工作規劃與業務監督，由主任統籌業務推動。')}</p>
   <TextLink href={charterUrl}>{t('中心設置辦法')}</TextLink>
  </div>
  <div id="center-members" className="about-org__members">
   <h3>{t('中心成員')}</h3>
   <ul className="member-list">{data.teamMembers.map(member=><li key={member.id} className="member-list__item" data-team-member={member.id}>
    <span className="member-list__name" data-person-name lang={locale==='en'&&/\p{Script=Han}/u.test(member.name)?'zh-Hant':undefined}>{member.name}</span>
    {member.role&&<p>{member.role}</p>}
   </li>)}</ul>
  </div>
 </div>;
}

function AdvisoryTable({members,caption,limit}:{members:readonly AdvisoryMember[];caption:string;limit?:number}){
 const {t}=useSite();
 return <table className="advisory-table">
  <caption className="sr-only">{caption}</caption>
  <thead><tr><th scope="col">{t('姓名')}</th><th scope="col">{t('單位與職稱')}</th><th scope="col">{t('備註')}</th></tr></thead>
  <tbody>{members.map((member,index)=><tr key={member.id} data-member={member.id} className={limit!==undefined&&index>=limit?'is-collapsed':undefined}>
   <th scope="row">{member.name}</th>
   <td>{member.affiliation}</td>
   <td className="advisory-table__notes">{member.note||member.termEnd?<>
    {member.note&&<Tag tone={member.appointment==='ex-officio'?'primary':'neutral'}>{member.note}</Tag>}
    {member.termEnd&&<Tag tone="neutral">{t('任期至 {0}',member.termEnd)}</Tag>}
   </>:<span className="advisory-table__empty" aria-hidden="true">—</span>}</td>
  </tr>)}</tbody>
 </table>;
}

/** Phones show the first rows of the advisory roster with a 「顯示全部」 toggle (no JS: all rows). */
const phoneAdvisoryRows=6;

function usePhone(){
 const [phone,setPhone]=useState(false);
 useEffect(()=>{const query=window.matchMedia('(max-width:700px)');const sync=()=>setPhone(query.matches);sync();query.addEventListener('change',sync);return()=>query.removeEventListener('change',sync);},[]);
 return phone;
}

function Advisory(){
 const {t,data}=useSite();
 const phone=usePhone();
 const [expanded,setExpanded]=useState(false);
 const collapsed=phone&&!expanded;
 const listed=currentAdvisory(data.advisoryMembers,data.asOf);
 const former=data.advisoryMembers.filter(member=>member.termEnd&&member.termEnd<data.asOf);
 return <>
  <p className="about-lead">{t('三院院長依設置辦法擔任當然委員；其餘委員之職稱與所屬單位依115年名冊列示。')}</p>
  <div className="advisory-current"><AdvisoryTable members={listed} caption={t('諮詢委員')} limit={collapsed?phoneAdvisoryRows:undefined}/></div>
  {phone&&listed.length>phoneAdvisoryRows&&<button type="button" className="list-toggle" aria-expanded={!collapsed} onClick={()=>setExpanded(value=>!value)}>{collapsed?t('顯示全部 {0} 位委員',listed.length):t('收合委員名單')}</button>}
  {former.length>0&&<details className="advisory-former">
   <summary>{t('任期已屆委員紀錄（{0} 位）',former.length)}</summary>
   <AdvisoryTable members={former} caption={t('任期已屆委員紀錄（{0} 位）',former.length)}/>
  </details>}
 </>;
}

function Facilities(){
 const {t,data}=useSite();
 return <>
  <div className="about-facilities__intro">
   <p className="about-lead">{data.facilities.description}</p>
   <TagList className="about-facilities__areas">{data.facilities.areas.map(area=><Tag key={area}>{area}</Tag>)}</TagList>
  </div>
  <div id="vehicle-platforms" className="platform-grid">{vehiclePlatforms.map(platform=><article className="platform" key={platform.id} data-platform={platform.id}>
   <div className="platform__image"><Media file={platform.image}/></div>
   <div className="platform__body">
    <Tag tone="neutral">{t(platform.type)}</Tag>
    <h3>{t(platform.title)}</h3>
    <p>{t(platform.description)}</p>
   </div>
  </article>)}</div>
  <div id="equipment-avl" className="avl">
   <div className="avl__text">
    <h3>{t('AVL 動力測試設備與安裝治具')}</h3>
    <p>{t('設備配置涵蓋待測件固定、軸系連接及扭力量測介面，支援動力元件於明確安裝條件下之整合測試。')}</p>
    <TextLink to="/contact/#inquiry">{t('洽詢設備與測試合作')}</TextLink>
   </div>
   <Media file="assets/facility-avl-front.webp" className="avl__photo" caption="text"/>
   <Media file="assets/facility-avl-side.webp" className="avl__photo" caption="text"/>
   <ul className="avl__features">{equipmentFeatures.map(({icon:Icon,title,text})=><li key={title}>
    <Icon size={24} aria-hidden="true"/>
    <div><h4>{t(title)}</h4><p>{t(text)}</p></div>
   </li>)}</ul>
  </div>
 </>;
}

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
 const {t,base,locale,path}=useSite();
 // Former sub-pages (/about/people/, /about/facilities/) move to their anchor on /about/.
 useEffect(()=>{const target=aboutAliasTarget(path,window.location.hash);if(target)window.location.replace(withBase(languagePath(target,locale),base));},[path,base,locale]);
 return <>
  <PageHeader title={t('關於中心')} description={t('了解中心的成立背景、三院合作、李綱主任及實驗室設備與研究基礎。')}/>
  <AboutAnchors/>
  <Band id="overview" title={t('中心簡介')}><Overview/></Band>
  <Band id="mission" title={t('核心業務')} surface><Missions/></Band>
  <Band id="director" title={t('中心主任')}><Director/></Band>
  <Band id="organization" title={t('組織與成員')} surface><Organization/></Band>
  <Band id="advisory-committee" title={t('諮詢委員')}><Advisory/></Band>
  <Band id="facilities" title={t('設備與平台')} surface><Facilities/></Band>
  <Band id="timeline" title={t('發展歷程')}><Timeline/></Band>
 </>;
}
