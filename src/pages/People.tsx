import {ArrowRight,ArrowUpRight} from 'lucide-react';
import type {AdvisoryMember} from '../../content/types';
import {joinList} from '../lib/format';
import {useSite} from '../lib/site-context';
import {AboutHeader} from '../components/AboutNav';
import {TextLink} from '../components/Button';
import {Media} from '../components/Media';
import {SectionHeading} from '../components/SectionHeading';
import {Tag,TagList} from '../components/Tag';
import {charterUrl,currentAdvisory} from './About';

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
    <h3 className="director__name">{director.name}</h3>
    {locale==='zh-Hant'&&<p className="director__english" lang="en">{director.englishName}</p>}
    <p className="director__role">{director.role}</p>
    <p className="director__affiliation">{director.affiliation}</p>
    <h4>{t('學歷與研究背景')}</h4>
    <p className="director__education">{director.education}</p>
    <p>{director.background}</p>
    <h4>{t('研究專長')}</h4>
    <TagList>{director.interests.map(item=><Tag key={item}>{item}</Tag>)}</TagList>
    <h4>{t('研究與應用經歷')}</h4>
    <p>{director.highlight}</p>
   </div>
  </div>
  <div className="director-experience">{director.experience.map(section=><div key={section.title} className="director-experience__column">
   <h3>{section.title}</h3>
   {section.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}
  </div>)}</div>
  <ul className="director__resources" aria-label={t('相關連結')}>{director.resources.map(r=><li key={r.url}><a className="text-link" href={r.url} target="_blank" rel="noreferrer">{r.label}<ArrowUpRight size={16} aria-hidden="true"/></a></li>)}</ul>
 </article>;
}

function Organization(){
 const {t,data,locale}=useSite();
 const steps=[
  {label:'跨院基礎',title:t('三院合作平台'),detail:joinList(data.colleges,locale)},
  {label:'諮詢與監督',title:t('諮詢委員會'),detail:t('發展方針、工作規劃與業務監督')},
  {label:'業務推動',title:t('中心主任'),detail:data.director.name},
 ];
 return <>
  <ol className="org-flow" aria-label={t('依設置辦法呈現的組織架構')}>
   {steps.map((step,index)=><li key={step.label}>
    <span className="org-flow__label">{t(step.label)}</span>
    <strong>{step.title}</strong>
    <span className="org-flow__detail">{step.detail}</span>
    {index<steps.length-1&&<ArrowRight className="org-flow__arrow" size={20} aria-hidden="true"/>}
   </li>)}
  </ol>
  <div className="org-text">
   <p>{t('依中心設置辦法，中心由三院共同參與，諮詢委員會負責發展方針、工作規劃及業務監督，由主任統籌業務推動。')}</p>
   <p>{t('設置辦法另保留依業務需要設置副主任、執行長及應用研究、教育訓練、產學合作、國際交流等功能性分組的彈性。目前現任主管為李綱主任。')}</p>
   <TextLink href={charterUrl}>{t('中心設置辦法')}</TextLink>
  </div>
 </>;
}

function TeamRoster(){
 const {data,locale}=useSite();
 return <ul className="member-list">{data.teamMembers.map(member=><li key={member.id} className="member-list__item" data-team-member={member.id}>
  <span className="member-list__name" data-person-name lang={locale==='en'&&/\p{Script=Han}/u.test(member.name)?'zh-Hant':undefined}>{member.name}</span>
  {member.role&&<p>{member.role}</p>}
 </li>)}</ul>;
}

function AdvisoryTable({members,caption}:{members:readonly AdvisoryMember[];caption:string}){
 const {t}=useSite();
 return <table className="advisory-table">
  <caption className="sr-only">{caption}</caption>
  <thead><tr><th scope="col">{t('姓名')}</th><th scope="col">{t('單位與職稱')}</th><th scope="col">{t('備註')}</th></tr></thead>
  <tbody>{members.map(member=><tr key={member.id} data-member={member.id}>
   <th scope="row">{member.name}</th>
   <td>{member.affiliation}</td>
   <td className="advisory-table__notes">{member.note||member.termEnd?<>
    {member.note&&<Tag tone={member.appointment==='ex-officio'?'primary':'neutral'}>{member.note}</Tag>}
    {member.termEnd&&<Tag tone="neutral">{t('任期至 {0}',member.termEnd)}</Tag>}
   </>:<span className="advisory-table__empty" aria-hidden="true">—</span>}</td>
  </tr>)}</tbody>
 </table>;
}

export function People(){
 const {t,data}=useSite();
 const listed=currentAdvisory(data.advisoryMembers,data.asOf);
 const former=data.advisoryMembers.filter(member=>member.termEnd&&member.termEnd<data.asOf);
 return <>
  <AboutHeader title={t('組織人員')} description={t('認識中心主任、跨院組織與提供專業建議的諮詢委員。')}/>
  <section id="director" className="section" aria-labelledby="director-heading"><div className="container">
   <SectionHeading id="director-heading" eyebrow="現任主管" title={t('中心主任')}/>
   <Director/>
  </div></section>
  <section id="organization" className="section section--surface" aria-labelledby="organization-heading"><div className="container">
   <SectionHeading id="organization-heading" eyebrow="組織架構" title={t('以跨院合作，支持中心發展')} className="section-heading--center"/>
   <Organization/>
  </div></section>
  <section id="center-members" className="section" aria-labelledby="members-heading"><div className="container">
   <SectionHeading id="members-heading" eyebrow="中心團隊" title={t('中心成員')}/>
   <TeamRoster/>
  </div></section>
  <section id="advisory-committee" className="section section--surface" aria-labelledby="advisory-heading"><div className="container">
   <SectionHeading id="advisory-heading" eyebrow="諮詢與監督" title={t('諮詢委員')} description={t('諮詢委員會負責中心發展方針、工作規劃與業務監督。三院院長依設置辦法擔任當然委員；其餘委員之職稱與所屬單位依115年名冊列示。')}/>
   <div className="advisory-current"><AdvisoryTable members={listed} caption={t('諮詢委員')}/></div>
   {former.length>0&&<details className="advisory-former">
    <summary>{t('任期已屆委員紀錄（{0} 位）',former.length)}</summary>
    <AdvisoryTable members={former} caption={t('任期已屆委員紀錄（{0} 位）',former.length)}/>
   </details>}
  </div></section>
 </>;
}
