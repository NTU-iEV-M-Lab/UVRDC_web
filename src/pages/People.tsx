// Legacy body (phase 2 redesigns it): markup and legacy.css rules moved unchanged apart from the new PageHeader/SectionHeading.
import {useEffect,useState} from 'react';
import * as Accordion from '@radix-ui/react-accordion';
import {ArrowUpRight,ChevronDown,ChevronRight} from 'lucide-react';
import {useSite} from '../lib/site-context';
import {Media} from '../components/Media';
import {SectionHeading} from '../components/SectionHeading';
import {Tag,TagList} from '../components/Tag';
import {AboutFrame} from './legacy-shared';

export function People() {
 const {t,data}=useSite();const director=data.director;
 return <AboutFrame title={t("組織人員")} description={t("認識中心主任、跨院組織與提供專業建議的諮詢委員。")}> <section className="section" id="director"><div className="container">
  <SectionHeading title={t("中心主任")}/>
  <article className="director-card" aria-label={t("現任中心主任介紹")}>
   <div className="director-identity"><span className="director-label">{t("現任主管")}</span><div className="director-portrait"><Media file="assets/director-kang-li.webp"/><p className="portrait-credit">{t("照片：中心提供")}</p></div><h3>{director.name}</h3><p className="director-english">{director.englishName}</p><div className="director-rule"/><p>{director.role}</p><p>{director.affiliation}</p></div>
   <div className="director-details"><h3>{t("學歷與研究背景")}</h3><p className="director-education">{director.education}</p><p>{director.background}</p>
    <h3>{t("研究專長")}</h3><TagList>{director.interests.map(item => <Tag key={item}>{item}</Tag>)}</TagList>
    <div className="director-highlight"><span>{t("研究與應用經歷")}</span><p>{director.highlight}</p></div>
    <div className="director-resources">{director.resources.map(r => <a key={r.url} href={r.url} target="_blank" rel="noreferrer">{r.label}<ArrowUpRight size={15}/></a>)}</div>
   </div>
  </article>
  <div className="director-experience">{director.experience.map(section=><article key={section.title}><h3>{section.title}</h3>{section.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}</article>)}</div>
 </div></section>
 <section className="section section--surface" id="organization"><div className="container about-grid">
  <aside className="side-label">{t("02 / 組織人員")}</aside>
  <div className="prose"><h2>{t("以跨院合作，支持中心發展")}</h2>
   <p>{t("依中心設置辦法，中心由三院共同參與，諮詢委員會負責發展方針、工作規劃及業務監督，由主任統籌業務推動。")}</p>
   <div className="org-chart governance-chart" aria-label={t("依設置辦法呈現的組織架構")}><div><small>{t("跨院基礎")}</small><strong>{t("三院合作平台")}</strong></div><ChevronRight aria-hidden="true"/><div><small>{t("諮詢與監督")}</small><strong>{t("諮詢委員會")}</strong></div><ChevronRight aria-hidden="true"/><div><small>{t("業務推動")}</small><strong>{t("主任・")}{director.name}</strong></div></div>
   <p>{t("設置辦法另保留依業務需要設置副主任、執行長及應用研究、教育訓練、產學合作、國際交流等功能性分組的彈性。目前現任主管為李綱主任。")}</p>
   <a className="text-link" href={t("https://eecs.ntu.edu.tw/uploads/archive_file_multiple/file/5e5609791d41c8661400000b/無人載具研發設計中心設置辦法-3059次行政會議通過.pdf")} target="_blank" rel="noreferrer">{t("中心設置辦法")}<ArrowUpRight size={16}/></a>
  </div>
 </div></section>
 <TeamRoster/>
 <CommitteeRoster/>
</AboutFrame>;
}
export function TeamRoster(){
 const {t,data,locale}=useSite();
 return <section className="section section--surface" id="center-members"><div className="container"><SectionHeading title={t("中心成員")}/><div className="team-grid">{data.teamMembers.map(member=><article className={`team-member${member.image?' has-portrait':''}`} key={member.id} data-team-member={member.id}>
  {member.image&&<div className="team-portrait"><Media file={member.image}/></div>}
  <div><h3><span data-person-name lang={locale==='en'&&/\p{Script=Han}/u.test(member.name)?'zh-Hant':undefined}>{member.name}</span></h3>{member.role&&<p className="team-role">{member.role}</p>}
   {member.education?.length?<div className="team-bio"><h4>{t("學歷")}</h4>{member.education.map(text=><p key={text}>{text}</p>)}</div>:null}
   {member.experience?.length?<div className="team-bio"><h4>{t("經歷")}</h4>{member.experience.map(text=><p key={text}>{text}</p>)}</div>:null}
   {member.interests?.length?<div className="team-bio"><h4>{t("研究專長")}</h4><TagList>{member.interests.map(text=><Tag key={text}>{text}</Tag>)}</TagList></div>:null}
  </div>
 </article>)}</div></div></section>;
}
export function CommitteeRoster() {
 const {t,data}=useSite();
 const [enhanced,setEnhanced]=useState(false);
 useEffect(()=>setEnhanced(true),[]);
 const listed=data.advisoryMembers.filter(member=>!member.termEnd||member.termEnd>=data.asOf);
 const former=data.advisoryMembers.filter(member=>member.termEnd&&member.termEnd<data.asOf);
 const details=(member:typeof listed[number])=><><p>{member.affiliation}</p>{member.note&&<span className="advisory-note">{member.note}</span>}{member.termEnd&&<span className="advisory-note">{t("任期至 {0}",member.termEnd)}</span>}</>;
 const cards=(members:typeof listed)=>{
  if(!enhanced)return <ul className="advisory-list">{members.map(member=><li key={member.id} data-member={member.id}><details className="advisory-native"><summary><h3>{member.name}<ChevronDown size={18}/></h3></summary><div className="advisory-content">{details(member)}</div></details></li>)}</ul>;
  return <Accordion.Root type="multiple" asChild><ul className="advisory-list">{members.map(member=><Accordion.Item value={member.id} key={member.id} asChild><li data-member={member.id}><Accordion.Header asChild><h3><Accordion.Trigger className="advisory-trigger">{member.name}<ChevronDown size={18} aria-hidden="true"/></Accordion.Trigger></h3></Accordion.Header><Accordion.Content className="advisory-content" forceMount>{details(member)}</Accordion.Content></li></Accordion.Item>)}</ul></Accordion.Root>;
 };
 return <section className="section" id="advisory-committee"><div className="container">
  <SectionHeading title={t("諮詢委員")} description={<>{t("諮詢委員會負責中心發展方針、工作規劃與業務監督。三院院長依設置辦法擔任當然委員；其餘委員之職稱與所屬單位依115年名冊列示。")}</>}/>
  <p className="roster-help">{t("點選姓名查看名冊所列單位與職稱。")}</p>
  <div className="advisory-current">{cards(listed)}</div>
  <details className="advisory-former"><summary>{t("任期已屆委員紀錄（{0} 位）",former.length)}</summary>{cards(former)}</details>
 </div></section>;
}
