// Legacy body (phase 2 redesigns it): markup and legacy.css rules moved unchanged apart from the new PageHeader/SectionHeading.
import {useEffect} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {aboutNavigation,aboutAnchorTarget} from '../lib/about-navigation';
import {languagePath} from '../lib/locale';
import {withBase} from '../lib/paths';
import {useSite} from '../lib/site-context';
import {Link} from '../components/Link';
import {SectionHeading} from '../components/SectionHeading';
import {AboutFrame,AboutMenuIcon} from './legacy-shared';

export function About() {
 const {t,data,base,locale}=useSite();
 useEffect(()=>{const target=aboutAnchorTarget(window.location.hash);if(target)window.location.replace(withBase(languagePath(target,locale),base));},[base,locale]);
 return <AboutFrame title={t("中心簡介")} description={data.institution.intro} image="assets/event-forum-2024-main.webp">
 <section className="section"><div className="container about-grid">
  <aside className="side-label">{t("01 / 中心簡介")}</aside>
  <div className="prose"><h2>{t("中心設立與發展定位")}</h2><p>{data.institution.description}</p>
   <p>{t("中心於 2020 年成立，整合三院及校內相關系所的研究能量與設備，促進前瞻性、實用性的無人載具系統研究，並以跨領域交流連結不同專業。")}</p>
   <div className="college-grid">{data.colleges.map((c, i) => <div key={c}><span>0{i + 1}</span><h3>{c}</h3></div>)}</div>
   <h2>{t("跨院研發與人才培育任務")}</h2><p>{t("中心任務涵蓋研究交流、無人載具系統研發與應用、政策諮詢及人才培育。透過應用研究、教育訓練、產學合作與國際交流，推進校內外合作。")}</p>
   <p>{t("無人載具系統整合涉及環境感知、定位導航、任務規劃、運動控制及機電介面等技術。中心依設置辦法所涵蓋之人工智慧、通訊網路、自動化科技與應用服務，促進跨領域研究合作，探討軟硬體配置、系統性能與應用條件之關聯。")}</p>
  </div>
 </div></section>
 <section className="section section--surface"><div className="container">
  <SectionHeading title={t("核心業務")}/>
  <div className="four-grid">{data.missions.map((m, i) => <article className="numbered-block" key={m.title}><span>0{i + 1}</span><small>{m.english}</small><h3>{m.title}</h3><p>{m.text}</p></article>)}</div>
 </div></section>

 <section className="section"><div className="container about-entry-grid">{aboutNavigation.slice(1).map(item=><Link to={item.path} className="about-entry-card" key={item.path}><span className="about-entry-icon"><AboutMenuIcon type={item.icon}/></span><div><h2>{t(item.label)}</h2><p>{t(item.description)}</p></div><ArrowUpRight size={22}/></Link>)}</div></section>
 </AboutFrame>;
}
