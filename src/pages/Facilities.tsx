import {Crosshair,Gauge,MessageSquare} from 'lucide-react';
import {vehiclePlatforms} from '../lib/platforms';
import {useSite} from '../lib/site-context';
import {AboutHeader} from '../components/AboutNav';
import {TextLink} from '../components/Button';
import {Media} from '../components/Media';
import {SectionHeading} from '../components/SectionHeading';
import {Tag,TagList} from '../components/Tag';

const equipmentFeatures=[
 {icon:Crosshair,title:'待測件固定與定位',text:'以支撐治具與轉接盤界定待測件的安裝位置。不同元件的固定方式、安裝空間及介面條件，是測試準備時需要先釐清的項目。'},
 {icon:Gauge,title:'傳動與扭力量測介面',text:'轉接軸與法蘭介面連接待測件及 HBM 扭力計。從機構配置到量測端的銜接，可作為討論載具動力元件整合與測試需求的基礎。'},
 {icon:MessageSquare,title:'由測試需求開始評估',text:'若有設備合作需求，可先提供待測元件、安裝介面、希望量測的項目與測試條件，再由中心評估適用的配置與合作方式。'},
];

export function Facilities(){
 const {t,data}=useSite();
 return <>
  <AboutHeader title={t('載具平台與設備資源')} description={t('從地面到空中的系統整合，了解實驗室研究基礎與 AVL 動力測試設備。')}/>

  <section id="research-foundation" className="section" aria-labelledby="foundation-heading"><div className="container">
   <SectionHeading id="foundation-heading" eyebrow="研究基礎" title={t('設備與研究基礎')}/>
   <div className="foundation">
    <div className="foundation__text">
     <h3>{data.facilities.provider}</h3>
     <p>{data.facilities.description}</p>
     <p>{t('從感測與控制研究，到載具整合及驗證，透過實驗室的研究基礎，連結中心的跨領域合作。')}</p>
     <h4>{t('研究範疇')}</h4>
     <TagList className="foundation__areas">{data.facilities.areas.map(area=><Tag key={area}>{area}</Tag>)}</TagList>
     <TextLink to="/collaboration/">{t('討論研究合作')}</TextLink>
    </div>
    <Media file="assets/facility-uav.webp" className="foundation__photo" caption/>
   </div>
  </div></section>

  <section id="vehicle-platforms" className="section section--surface" aria-labelledby="platforms-heading"><div className="container">
   <SectionHeading id="platforms-heading" eyebrow="載具平台" title={t('從地面到空中，理解載具系統整合')} description={t('不同載具的運動方式與任務環境各異，但都需要串接感測、決策與控制。以實驗室簡報中的三類平台，說明系統整合時關注的問題。')}/>
   <div className="platform-grid">{vehiclePlatforms.map(platform=><article className="platform" key={platform.id} data-platform={platform.id}>
    <div className="platform__image"><Media file={platform.image}/></div>
    <div className="platform__body">
     <Tag tone="neutral">{t(platform.type)}</Tag>
     <h3>{t(platform.title)}</h3>
     <p>{t(platform.description)}</p>
    </div>
   </article>)}</div>
   <div className="platform-note">
    <p>{t('圖像採自 2024 年實驗室介紹簡報，呈現載具平台與機型概念。研究合作可從任務情境、現有系統與希望驗證的問題開始討論。')}</p>
    <TextLink to="/collaboration/">{t('討論載具整合與驗證')}</TextLink>
   </div>
  </div></section>

  <section id="equipment-avl" className="section" aria-labelledby="avl-heading"><div className="container">
   <SectionHeading id="avl-heading" eyebrow="AVL 動力測試設備" title={t('AVL 動力測試設備與安裝治具')} description={t('設備配置涵蓋待測件固定、軸系連接及扭力量測介面，支援動力元件於明確安裝條件下之整合測試。')}/>
   <div className="equipment-photos"><Media file="assets/facility-avl-front.webp" caption/><Media file="assets/facility-avl-side.webp" caption/></div>
   <ul className="feature-columns">{equipmentFeatures.map(({icon:Icon,title,text})=><li key={title}>
    <Icon size={28} aria-hidden="true" className="feature-columns__icon"/>
    <h3>{t(title)}</h3>
    <p>{t(text)}</p>
   </li>)}</ul>
   <TextLink to="/contact/#inquiry" className="section-more">{t('洽詢設備與測試合作')}</TextLink>
  </div></section>
 </>;
}
