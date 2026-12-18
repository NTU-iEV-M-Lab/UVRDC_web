import {ArrowRight,ArrowUpRight} from 'lucide-react';
import type {AdvisoryMember} from '../../content/types';
import {joinList} from '../lib/format';
import {useSite} from '../lib/site-context';
import {AboutHeader} from '../components/AboutTabs';
import {TextLink} from '../components/Button';
import {Media} from '../components/Media';
import {PageBody} from '../components/PageBody';
import {Tag,TagList} from '../components/Tag';
import {charterUrl,currentAdvisory} from './About';

function Director(){
 const {t,data,locale}=useSite();
 const director=data.director;
 return <>
  <article className="director" aria-label={t('現任中心主任介紹')}>
   <div className="director__identity">
    <figure className="director__portrait">
     <Media file="assets/director-kang-li.webp"/>
     <figcaption className="portrait-credit">{t('照片：中心提供')}</figcaption>
    </figure>
    <h3>{director.name}</h3>
    {locale==='zh-Hant'&&<p className="director__english" lang="en">{director.englishName}</p>}
    <p className="director__role">{director.role}</p>
    <p className="director__affiliation">{director.affiliation}</p>
   </div>
   <div className="director__details">
    <h4>{t('學歷與研究背景')}</h4>
    <p className="director__education">{director.education}</p>
    <p>{director.background}</p>
    <h4>{t('研究專長')}</h4>
    <TagList>{director.interests.map(item=><Tag key={item}>{item}</Tag>)}</TagList>
    <h4>{t('研究與應用經歷')}</h4>
    <p>{director.highlight}</p>
    <ul className="director__resources">{director.resources.map(r=><li key={r.url}><a href={r.url} target="_blank" rel="noreferrer">{r.label}<ArrowUpRight size={16} aria-hidden="true"/></a></li>)}</ul>
   </div>
  </article>
  <div className="director-experience card-grid card-grid--2 card-grid--stretch">{director.experience.map(section=><article key={section.title} className="card">
   <h3 className="card__title">{section.title}</h3>
   <div className="card__body">{section.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}</div>
  </article>)}</div>
 </>;
}

function Organization(){
 const {t,data,locale}=useSite();
 const steps=[
  {label:'跨院基礎',title:t('三院合作平台'),detail:joinList(data.colleges,locale)},
  {label:'諮詢與監督',title:t('諮詢委員會'),detail:t('發展方針、工作規劃與業務監督')},
  {label:'業務推動',title:t('中心主任'),detail:data.director.name},
 ];
 return <>
  <p>{t('依中心設置辦法，中心由三院共同參與，諮詢委員會負責發展方針、工作規劃及業務監督，由主任統籌業務推動。')}</p>
  <ol className="org-flow" aria-label={t('依設置辦法呈現的組織架構')}>
   {steps.map((step,index)=><li key={step.label}>
    <span className="org-flow__label">{t(step.label)}</span>
    <strong>{step.title}</strong>
    <span className="org-flow__detail">{step.detail}</span>
    {index<steps.length-1&&<ArrowRight className="org-flow__arrow" size={20} aria-hidden="true"/>}
   </li>)}
  </ol>
  <p>{t('設置辦法另保留依業務需要設置副主任、執行長及應用研究、教育訓練、產學合作、國際交流等功能性分組的彈性。目前現任主管為李綱主任。')}</p>
  <TextLink href={charterUrl}>{t('中心設置辦法')}</TextLink>
 </>;
}

function TeamRoster(){
 const {data,locale}=useSite();
 return <ul className="member-list">{data.teamMembers.map(member=><li key={member.id} className="member-list__item" data-team-member={member.id}>
  <h3><span data-person-name lang={locale==='en'&&/\p{Script=Han}/u.test(member.name)?'zh-Hant':undefined}>{member.name}</span></h3>
  {member.role&&<p>{member.role}</p>}
 </li>)}</ul>;
}

function AdvisoryList({members}:{members:readonly AdvisoryMember[]}){
 const {t}=useSite();
 return <ul className="advisory-list">{members.map(member=><li key={member.id} data-member={member.id}>
  <h3>{member.name}</h3>
  <p>{member.affiliation}</p>
  {(member.note||member.termEnd)&&<p className="advisory-list__notes">
   {member.note&&<Tag tone={member.appointment==='ex-officio'?'primary':'neutral'}>{member.note}</Tag>}
   {member.termEnd&&<Tag tone="neutral">{t('任期至 {0}',member.termEnd)}</Tag>}
  </p>}
 </li>)}</ul>;
}

export function People(){
 const {t,data}=useSite();
 const listed=currentAdvisory(data.advisoryMembers,data.asOf);
 const former=data.advisoryMembers.filter(member=>member.termEnd&&member.termEnd<data.asOf);
 return <>
  <AboutHeader title={t('組織人員')} description={t('認識中心主任、跨院組織與提供專業建議的諮詢委員。')}/>
  <PageBody sections={[
   {id:'director',label:t('中心主任')},
   {id:'organization',label:t('組織架構')},
   {id:'center-members',label:t('中心成員')},
   {id:'advisory-committee',label:t('諮詢委員')},
  ]}>
   <section id="director" className="page-section">
    <h2>{t('中心主任')}</h2>
    <Director/>
   </section>
   <section id="organization" className="page-section">
    <h2>{t('以跨院合作，支持中心發展')}</h2>
    <Organization/>
   </section>
   <section id="center-members" className="page-section">
    <h2>{t('中心成員')}</h2>
    <TeamRoster/>
   </section>
   <section id="advisory-committee" className="page-section">
    <h2>{t('諮詢委員')}</h2>
    <p className="section-lead">{t('諮詢委員會負責中心發展方針、工作規劃與業務監督。三院院長依設置辦法擔任當然委員；其餘委員之職稱與所屬單位依115年名冊列示。')}</p>
    <div className="advisory-current"><AdvisoryList members={listed}/></div>
    {former.length>0&&<details className="advisory-former">
     <summary>{t('任期已屆委員紀錄（{0} 位）',former.length)}</summary>
     <AdvisoryList members={former}/>
    </details>}
   </section>
  </PageBody>
 </>;
}
