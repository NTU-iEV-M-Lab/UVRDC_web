// Pieces shared by the legacy page bodies (About*, Collaboration, Contact). Phase 2 replaces them.
import type {ReactNode} from 'react';
import {FlaskConical,Landmark,Users} from 'lucide-react';
import {aboutNavigation} from '../lib/about-navigation';
import {useSite} from '../lib/site-context';
import {Link} from '../components/Link';
import {PageHeader} from '../components/PageHeader';
import {SectionHeading} from '../components/SectionHeading';

export function AboutMenuIcon({type}:{type:string}) {
 const Icon=type==='people'?Users:type==='facilities'?FlaskConical:Landmark;
 return <Icon size={22} aria-hidden="true"/>;
}

export function AboutSubnav() {
 const {t,path}=useSite();
 return <nav className="about-subnav" aria-label={t("關於中心次導覽")}><div className="container">{aboutNavigation.map(item=><Link key={item.path} to={item.path} aria-current={path===item.path?'page':undefined}><AboutMenuIcon type={item.icon}/><span>{t(item.label)}</span></Link>)}</div></nav>;
}
/** About-section frame: PageHeader (breadcrumb under 關於中心) + the three-page sub-navigation. */
export function AboutFrame({title,description,image,children}:{title:string;description:string;image?:string;children:ReactNode}) {
 const {t,path}=useSite();
 return <div className="about-page"><PageHeader eyebrow="關於中心" title={title} description={description} image={image} parents={path==='/about/'?undefined:[{to:'/about/',label:'關於中心'}]}/><AboutSubnav/>{children}</div>;
}
export function InquiryPreparation() {
 const {t}=useSite();
 return <div className="inquiry-preparation">
  <SectionHeading title={t("合作洽詢應備資訊")} description={<>{t("為利初步評估，請提供應用需求、既有系統、驗證目標及合作窗口等資訊，作為後續技術交流與範圍研議之依據。")}</>}/>
  <ol className="preparation-grid"><li><span className="step-number" aria-hidden="true">01</span><div><h3>{t("應用情境與問題")}</h3><p>{t("說明預定應用場域、使用對象、任務目的及現行限制，並列出擬改善之技術項目與預期成效。")}</p></div></li>
<li><span className="step-number" aria-hidden="true">02</span><div><h3>{t("現有系統與資源")}</h3><p>{t("提供載具構型、感測器配置、軟體架構及可供分析之資料；概念驗證階段可先提出需求規格與已知條件。")}</p></div></li>
<li><span className="step-number" aria-hidden="true">03</span><div><h3>{t("驗證目標與時程")}</h3><p>{t("列明階段目標、評估指標、可用測試條件及重要時程，以利研擬合作範圍與驗證方式。")}</p></div></li>
<li><span className="step-number" aria-hidden="true">04</span><div><h3>{t("合作構想與聯絡窗口")}</h3><p>{t("註明共同研究、系統整合、人才培育或國際交流等合作類型，並提供參與單位、聯絡人及聯繫方式。")}</p></div></li></ol>
 </div>;
}
