// Legacy body (phase 2 redesigns it): markup and legacy.css rules moved unchanged apart from the new PageHeader/SectionHeading.
import {ArrowUpRight,Check} from 'lucide-react';
import {useSite} from '../lib/site-context';
import {Link} from '../components/Link';
import {Media} from '../components/Media';
import {SectionHeading} from '../components/SectionHeading';
import {AboutFrame} from './legacy-shared';

export function Facilities() {
 const {t,data}=useSite();
 return <AboutFrame title={t("載具平台與設備資源")} description={t("從地面到空中的系統整合，了解實驗室研究基礎與 AVL 動力測試設備。")}> <section className="section" id="research-foundation"><div className="container">
  <SectionHeading title={t("設備與研究基礎")}/>
  <div className="facility-grid"><div className="prose"><h3>{data.facilities.provider}</h3><p>{data.facilities.description}</p><p>{t("從感測與控制研究，到載具整合及驗證，透過實驗室的研究基礎，連結中心的跨領域合作。")}</p>
   <div className="facility-areas">{data.facilities.areas.map(t => <span key={t}><Check size={16}/>{t}</span>)}</div>
   <Link className="text-link" to="/collaboration/">{t("討論研究合作")}<ArrowUpRight size={17}/></Link>
  </div><Media file="assets/facility-uav.webp" className="facility-photo" caption/></div>
  <VehiclePlatforms/>
 </div></section>

 <section className="section section--surface" id="equipment-avl"><div className="container">
  <SectionHeading title={t("AVL 動力測試設備與安裝治具")} description={<>{t("設備配置涵蓋待測件固定、軸系連接及扭力量測介面，支援動力元件於明確安裝條件下之整合測試。")}</>}/>
  <div className="equipment-photos"><Media file="assets/facility-avl-front.webp" caption/><Media file="assets/facility-avl-side.webp" caption/></div>
  <div className="equipment-features">
   <article><h3>{t("待測件固定與定位")}</h3><p>{t("以支撐治具與轉接盤界定待測件的安裝位置。不同元件的固定方式、安裝空間及介面條件，是測試準備時需要先釐清的項目。")}</p></article>
   <article><h3>{t("傳動與扭力量測介面")}</h3><p>{t("轉接軸與法蘭介面連接待測件及 HBM 扭力計。從機構配置到量測端的銜接，可作為討論載具動力元件整合與測試需求的基礎。")}</p></article>
   <article><h3>{t("由測試需求開始評估")}</h3><p>{t("若有設備合作需求，可先提供待測元件、安裝介面、希望量測的項目與測試條件，再由中心評估適用的配置與合作方式。")}</p></article>
  </div>
  <Link to="/contact/#inquiry" className="text-link">{t("洽詢設備與測試合作")}<ArrowUpRight size={18}/></Link>
 </div></section>
</AboutFrame>;
}
export function VehiclePlatforms() {
 const {t}=useSite();
 const platforms=[
  {id:'amr',image:'assets/platform-amr-concept.webp',label:'GROUND AUTONOMY',type:'模型示意',title:'自主移動機器人（AMR）',description:'地面載具的任務需要連結環境感知、定位建圖與路徑規劃，再由運動控制完成移動。以 AMR 的系統構成為例，可討論感測資料、導航流程與底盤介面如何整合。'},
  {id:'bus',image:'assets/platform-autonomous-bus.webp',label:'VEHICLE INTEGRATION',type:'實車照片',title:'自駕巴士',description:'自駕巴士將感測器、定位資訊、路徑規劃與車輛控制整合到實車。從感測器配置到車輛介面，可進一步討論訊號如何傳遞，以及模擬情境與實車測試如何相互對照。'},
  {id:'uav',image:'assets/platform-uav-concept.webp',label:'AERIAL CONTROL',type:'機型示意',title:'無人機',description:'空中載具需要同時考量姿態、位置與任務航線。研究基礎涵蓋飛行控制、感測通訊及風擾下的運動反應，透過模擬與實驗情境，討論控制方法與系統整合。'},
 ];
 return <section className="vehicle-platforms" id="vehicle-platforms" aria-labelledby="platforms-heading">
  <div className="platforms-heading"><h3 id="platforms-heading">{t("從地面到空中，理解載具系統整合")}</h3><p>{t("不同載具的運動方式與任務環境各異，但都需要串接感測、決策與控制。以實驗室簡報中的三類平台，說明系統整合時關注的問題。")}</p></div>
  <div className="vehicle-platform-grid">{platforms.map(platform=><article className="platform-card" key={platform.id} data-platform={platform.id}>
   <Media file={platform.image} caption/>
   <div className="platform-copy"><span className="platform-type">{t(platform.type)}</span><p className="platform-label">{platform.label}</p><h4>{t(platform.title)}</h4><p>{t(platform.description)}</p></div>
  </article>)}</div>
  <div className="platforms-followup"><p>{t("圖像採自 2024 年實驗室介紹簡報，呈現載具平台與機型概念。研究合作可從任務情境、現有系統與希望驗證的問題開始討論。")}</p><Link className="text-link" to="/collaboration/">{t("討論載具整合與驗證")}<ArrowUpRight size={17}/></Link></div>
 </section>;
}
