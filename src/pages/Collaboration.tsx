// Legacy body (phase 2 redesigns it): markup and legacy.css rules moved unchanged apart from the new PageHeader/SectionHeading.
import {ArrowRight,ArrowUpRight} from 'lucide-react';
import {useSite} from '../lib/site-context';
import {Button} from '../components/Button';
import {Link} from '../components/Link';
import {PageHeader} from '../components/PageHeader';
import {SectionHeading} from '../components/SectionHeading';
import {Tag,TagList} from '../components/Tag';
import {InquiryPreparation} from './legacy-shared';

export function Collaboration() {
 const {t,data}=useSite();
 const process=[
  [t("需求交流"),t("先說明任務情境、現有系統與目前限制，討論希望解決的問題，以及什麼樣的進展對使用者有意義。")],
  [t("共同評估"),t("對照可取得的資料、設備與人力，釐清技術可行性、合作範圍及驗證條件；必要的保密與成果歸屬一併討論。")],
  [t("研發與整合"),t("依雙方確認的內容安排研究、設計或系統整合，釐清介面、分工、階段目標及需要保留的工程紀錄。")],
  [t("驗證與回饋"),t("依約定的情境與指標檢視測試資料，整理達成情形、限制與改善方向，作為後續合作是否延伸的依據。")],
 ];
 return <><PageHeader eyebrow="產學合作" image="assets/event-uav-aam-2026-discussion.webp" title={t("產學研合作")} description={t("從應用情境、現有系統與驗證需求切入，討論共同研究、工程整合及人才交流的合作方向。")}/>
  <div className="container reading-actions project-entry"><Button asChild><Link to="/collaboration/projects/">{t("研究計畫")}<ArrowUpRight size={18}/></Link></Button></div>
  <section className="section"><div className="container">
   <div className="collaboration-overview prose"><h2>{t("合作範圍與技術評估")}</h2><p>{t("合作評估涵蓋載具本體、感測與控制、通訊介面及任務流程之整合需求。依應用情境、既有系統架構與測試資料，分析技術瓶頸、研究方法及驗證條件，並研議工作範圍、分工及階段成果。")}</p></div>
   <div className="collaboration-list">{data.collaborations.map((item,i)=><article key={item.title}><span className="large-index">0{i+1}</span><div><h2>{item.title}</h2><p>{item.text}</p><TagList>{item.areas.map(area=><Tag key={area}>{area}</Tag>)}</TagList></div><Link to="/contact/#inquiry" className="round-link" aria-label={t("洽詢{0}",item.title)}><ArrowUpRight/></Link></article>)}</div>
  </div></section>
  <section className="section section--surface"><div className="container">
   <SectionHeading title={t("合作研議與執行程序")} description={<>{t("合作研議分為需求交流、技術評估、研發整合及驗證回饋四個環節，實際工作內容與進度依個案共同確認。")}</>}/>
   <ol className="process-grid">{process.map(([title,body],i)=><li key={title}><span className="step-number" aria-hidden="true">0{i+1}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol>
   <p className="information-note">{t("合作形式、經費、時程、場域使用、資料處理及智慧財產條件，需經雙方討論及相關程序確認。")}</p>
  </div></section>
  <section className="section"><div className="container"><InquiryPreparation/><div className="reading-actions"><Button asChild><Link to="/contact/#inquiry">{t("聯繫中心")}<ArrowUpRight size={18}/></Link></Button><Link to="/international/" className="text-link">{t("相關國際交流紀錄")}<ArrowRight size={18}/></Link></div></div></section>
 </>;
}
