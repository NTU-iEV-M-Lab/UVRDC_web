import {ArrowRight} from 'lucide-react';
import {useSite} from '../lib/site-context';
import {eventsBySlug,sortEvents,sortProjects} from '../lib/format';
import {Button,TextLink} from '../components/Button';
import {EventRow} from '../components/EventRow';
import {InquiryPreparation} from '../components/InquiryPreparation';
import {Link} from '../components/Link';
import {PageBody,type TocEntry} from '../components/PageBody';
import {PageHeader} from '../components/PageHeader';
import {StepList} from '../components/StepList';
import {Tag,TagList} from '../components/Tag';

const relatedSlugs=['taiwan-us-uas-supply-chain-workshop-2025','taiwan-us-uav-aam-roundtable-2026','taiwan-us-ai-semiconductor-roundtable-2026'];

export function Collaboration(){
 const {t,data}=useSite();
 const related=sortEvents(eventsBySlug(data.events,relatedSlugs));
 const projects=sortProjects(data.projects);
 const process=[
  {title:t('需求交流'),body:t('先說明任務情境、現有系統與目前限制，討論希望解決的問題，以及什麼樣的進展對使用者有意義。')},
  {title:t('共同評估'),body:t('對照可取得的資料、設備與人力，釐清技術可行性、合作範圍及驗證條件；必要的保密與成果歸屬一併討論。')},
  {title:t('研發與整合'),body:t('依雙方確認的內容安排研究、設計或系統整合，釐清介面、分工、階段目標及需要保留的工程紀錄。')},
  {title:t('驗證與回饋'),body:t('依約定的情境與指標檢視測試資料，整理達成情形、限制與改善方向，作為後續合作是否延伸的依據。')},
 ];
 const sections:TocEntry[]=[
  {id:'scope',label:t('合作範圍')},
  {id:'process',label:t('合作程序')},
  ...(projects.length?[{id:'projects',label:t('研究計畫')}]:[]),
  ...(related.length?[{id:'related',label:t('相關活動')}]:[]),
  {id:'prepare',label:t('洽詢應備資訊')},
 ];
 return <>
  <PageHeader eyebrow="產學合作" image="assets/event-uav-aam-2026-discussion.webp" title={t('產學研合作')} description={t('從應用情境、現有系統與驗證需求切入，討論共同研究、工程整合及人才交流的合作方向。')}/>
  <PageBody sections={sections}>
   <section id="scope" className="page-section">
    <h2>{t('合作範圍與技術評估')}</h2>
    <p className="section-lead">{t('合作評估涵蓋載具本體、感測與控制、通訊介面及任務流程之整合需求。依應用情境、既有系統架構與測試資料，分析技術瓶頸、研究方法及驗證條件，並研議工作範圍、分工及階段成果。')}</p>
    <ul className="scope-list">{data.collaborations.map(item=><li key={item.title} className="scope-item">
     <div className="scope-item__head">
      <h3>{item.title}</h3>
      <TagList>{item.areas.map(area=><Tag key={area}>{area}</Tag>)}</TagList>
     </div>
     <p>{item.text}</p>
    </li>)}</ul>
   </section>

   <section id="process" className="page-section">
    <h2>{t('合作研議與執行程序')}</h2>
    <p className="section-lead">{t('合作研議分為需求交流、技術評估、研發整合及驗證回饋四個環節，實際工作內容與進度依個案共同確認。')}</p>
    <StepList items={process} layout="grid"/>
    <p className="note">{t('合作形式、經費、時程、場域使用、資料處理及智慧財產條件，需經雙方討論及相關程序確認。')}</p>
   </section>

   {projects.length>0&&<section id="projects" className="page-section">
    <h2>{t('研究計畫')}</h2>
    <p className="section-lead">{t('計畫文件或官方資料明列中心之研究計畫，依日期排列。')}</p>
    <ul className="project-summary">{projects.map(project=><li key={project.id}>
     <Link to={`/collaboration/projects/#project-${project.id}`} className="project-summary__link">{project.title}</Link>
     <p>{project.centerRole}</p>
    </li>)}</ul>
    <TextLink to="/collaboration/projects/" className="section-more">{t('所有研究計畫')}</TextLink>
   </section>}

   {related.length>0&&<section id="related" className="page-section">
    <h2>{t('相關活動')}</h2>
    <ol className="event-list">{related.map(item=><li key={item.slug}><EventRow item={item}/></li>)}</ol>
    <TextLink to="/international/" className="section-more">{t('相關國際交流紀錄')}</TextLink>
   </section>}

   <section id="prepare" className="page-section">
    <h2>{t('合作洽詢應備資訊')}</h2>
    <InquiryPreparation/>
    <div className="section-actions"><Button asChild><Link to="/contact/#inquiry">{t('聯繫中心')}<ArrowRight size={18} aria-hidden="true"/></Link></Button></div>
   </section>
  </PageBody>
 </>;
}
