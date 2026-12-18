import {ArrowRight,ChevronsRight,FlaskConical} from 'lucide-react';
import {useSite} from '../lib/site-context';
import {missionIcons,missionLinks} from '../lib/missions';
import {summarizeCenterAction,participationLabels} from '../lib/center-action';
import {displayDate,projectStatusLabels,sortEvents,sortProjects} from '../lib/format';
import {Button,TextLink} from '../components/Button';
import {Card} from '../components/Card';
import {EventRow,EventStatus,EventThumb} from '../components/EventRow';
import {Link} from '../components/Link';
import {Media} from '../components/Media';
import {SectionHeading} from '../components/SectionHeading';
import {StatList} from '../components/StatList';
import {Tag} from '../components/Tag';


function Hero(){
 const {t,data,locale}=useSite();
 const summary=summarizeCenterAction(data.events,data.asOf);
 const years=summary.firstYear?(summary.firstYear===summary.lastYear?summary.firstYear:`${summary.firstYear}–${summary.lastYear}`):'—';
 return <section className="home-hero" aria-labelledby="home-title">
  <div className="container home-hero__grid">
   <div className="home-hero__text">
    <h1 id="home-title"><span>{t('無人載具研發')}</span><br/><span>{t('跨域技術整合')}</span>{locale==='en'?' ':null}<span>{t('與國際合作')}</span></h1>
    <p className="home-hero__name">{t('國立臺灣大學無人載具研發設計中心')}</p>
    <p className="home-hero__lead">{t('中心整合跨院研究資源，推動無人載具技術研發、專業人才培育及國際合作；透過臺美技術論壇、供應鏈交流、臺歐工程協作及關島學研互訪，拓展研究與應用連結。')}</p>
    <div className="home-hero__actions">
     <Button asChild variant="on-dark"><Link to="/news/">{t('最新消息')}<ArrowRight size={18} aria-hidden="true"/></Link></Button>
     <TextLink to="/about/" tone="on-dark">{t('認識中心')}</TextLink>
    </div>
   </div>
   <Media file="assets/event-forum-2024-main.webp" className="home-hero__media" caption="text" priority/>
  </div>
  <div className="container" id="center-impact">
   <StatList tone="on-dark" label={t('中心概覽')} items={[
    {key:'year',value:data.institution.foundingYear,label:t('成立年')},
    {key:'colleges',value:data.colleges.length,label:t('合作學院')},
    {key:'organized',value:summary.organizedCount,label:t('主辦／共同籌辦活動'),attributes:{'data-impact':'organized'}},
    {key:'records',value:summary.recordCount,label:t('交流與議程紀錄'),detail:<span data-impact="years">{years}</span>,attributes:{'data-impact':'records'}},
    {key:'projects',value:data.projects.length,label:t('研究計畫'),attributes:{'data-impact':'projects'}},
   ]} note={t('統計範圍為本站已收錄的歷史紀錄；主辦／共同籌辦按活動回顧計，互訪與歷史議程另列。')}/>
  </div>
 </section>;
}

function LatestNews(){
 const {t,data}=useSite();
 // The large card needs a real photo (posters and agenda figures read poorly at that size):
 // it shows the newest event whose image is a photo; the rows are the three newest of the rest.
 const sorted=sortEvents(data.events);
 const isPhoto=(file?:string)=>Boolean(file&&data.media.find(m=>m.file===file)?.kind==='photo');
 const lead=sorted.find(item=>isPhoto(item.image))??sorted[0];
 if(!lead)return null;
 const rest=sorted.filter(item=>item!==lead);
 return <section className="section" aria-labelledby="home-news-heading"><div className="container">
  <SectionHeading id="home-news-heading" eyebrow="最新消息" title={t('近期交流與活動')} action={{to:'/news/',label:'所有最新消息'}}/>
  <div className="home-news">
   <article className="home-news__lead">
    <EventThumb item={lead}/>
    <div className="home-news__lead-body">
     <p className="event-row__meta"><time dateTime={lead.date}>{displayDate(lead.date)}</time><span>{lead.format}</span><EventStatus item={lead}/></p>
     <h3><Link to={`/news/${lead.slug}/`} className="home-news__lead-link">{lead.title}</Link></h3>
     <p className="home-news__summary">{lead.summary}</p>
     <p><Tag tone="neutral">{t(participationLabels[lead.participation])}</Tag></p>
    </div>
   </article>
   <ol className="event-list event-list--compact">{rest.slice(0,3).map(item=><li key={item.slug}><EventRow item={item} compact/></li>)}</ol>
  </div>
 </div></section>;
}

function Missions(){
 const {t,data}=useSite();
 return <section className="section section--surface" aria-labelledby="home-missions-heading"><div className="container">
  <SectionHeading id="home-missions-heading" eyebrow="核心業務" title={t('跨院研究整合與技術應用')} description={t('以應用研究、教育訓練、產學合作及國際交流為核心，推動無人載具技術與人才發展。')}/>
  <div className="card-grid card-grid--4 card-grid--stretch card-rail">{data.missions.map((mission,index)=>{const Icon=missionIcons[index]||FlaskConical;return <Card key={mission.title} icon={<Icon size={24}/>} title={mission.title} to={missionLinks[index]}><p>{mission.text}</p></Card>;})}</div>
  <RailHint/>
 </div></section>;
}

function FeaturedProjects(){
 const {t,data}=useSite();
 const projects=sortProjects(data.projects).slice(0,3);
 if(!projects.length)return null;
 return <section className="section" aria-labelledby="home-projects-heading"><div className="container">
  <SectionHeading id="home-projects-heading" eyebrow="研究計畫" title={t('近期研究計畫')} action={{to:'/collaboration/projects/',label:'所有研究計畫'}}/>
  <div className="card-grid card-grid--3 card-rail" role="region" tabIndex={0} aria-label={t('近期研究計畫')}>{projects.map(project=><Card key={project.id} title={project.title} meta={<Tag>{t(projectStatusLabels[project.status])}</Tag>}>
   <dl className="detail-list">
    {project.investigator&&<div><dt>{t('計畫主持人')}</dt><dd>{project.investigator}</dd></div>}
    <div><dt>{t('中心角色')}</dt><dd>{project.centerRole}</dd></div>
   </dl>
  </Card>)}</div>
  <RailHint/>
 </div></section>;
}

/** Phone-only hint under a horizontal card rail (hidden ≥701px by CSS). */
function RailHint(){
 const {t}=useSite();
 return <p className="rail-hint" aria-hidden="true">{t('左右滑動查看更多')}<ChevronsRight size={16}/></p>;
}

export function Home(){
 return <>
  <Hero/>
  <LatestNews/>
  <Missions/>
  <FeaturedProjects/>
 </>;
}
