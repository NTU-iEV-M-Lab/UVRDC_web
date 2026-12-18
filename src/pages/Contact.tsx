// Legacy body (phase 2 redesigns it): markup and legacy.css rules moved unchanged apart from the new PageHeader/SectionHeading.
import {ArrowRight,ArrowUpRight,Check,Globe2,Mail,MapPin,Phone} from 'lucide-react';
import {useSite} from '../lib/site-context';
import {Link} from '../components/Link';
import {PageHeader} from '../components/PageHeader';
import {InquiryPreparation} from './legacy-shared';

export function Contact() {
 const {t,data}=useSite();const c=data.contact;
 const questions=[
  [t("合作構想尚未定案時，如何提出洽詢？"),t("可先提供應用情境、技術問題、既有資源及預期目標之摘要；如已有系統配置或測試資料，請一併說明，以利進行初步技術評估。")],
  [t("如何詢問課程或專題合作？"),t("請提供學習背景、培育主題及可參與時程；專題或團體合作請另附任務構想、現有設備與所需支援，以利研議適用模組及合作方式。")],
  [t("設備與場域使用如何洽詢？"),t("設備與場域使用須依研究需求、資源配置及相關使用條件評估。請提供載具規格、任務內容、測試需求及驗證目標，以利個案研議；目前未設線上預約服務。")],
  [t("合作範圍與成果歸屬如何確認？"),t("合作項目之工作範圍、分工、時程、經費、保密及智慧財產條件，須於洽談階段共同研議，並依雙方確認內容及相關程序辦理。")],
 ];
 return <><PageHeader eyebrow="聯絡我們" title={t("合作洽詢與聯絡資訊")} description={t("研究合作、系統整合、人才培育及國際交流等事項，請透過下列公開信箱洽詢，並提供需求與聯絡資訊。")}/>
  <section className="section" id="inquiry"><div className="container contact-grid"><div><h2>{t("國立臺灣大學")}<br/>{t("無人載具研發設計中心")}</h2><p className="muted">{t("洽詢時請提供單位名稱、應用情境、技術需求與聯絡方式，並參照下列項目檢附初步資訊，以利後續評估。")}</p>
   <div className="contact-details">{c.email&&<a href={'mailto:'+c.email}><Mail size={21}/>{c.email}<ArrowUpRight size={15}/></a>}{c.phone&&<a href={'tel:'+c.phone.replace(/\s/g,'')}><Phone size={21}/>{c.phone}</a>}{c.address&&<a href={'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(c.address)} target="_blank" rel="noreferrer"><MapPin size={21}/>{c.address}<ArrowUpRight size={15}/></a>}{c.url&&<a href={c.url} target="_blank" rel="noreferrer"><Globe2 size={21}/>{t("正式聯絡入口")}<ArrowUpRight size={15}/></a>}{!c.email&&!c.phone&&!c.url&&<div className="contact-pending"><Mail size={25}/><h3>{t("對外聯絡資訊更新中")}</h3><p>{t("中心的公開信箱、電話與聯絡窗口將於確認後更新。")}</p></div>}</div>
   {c.email&&<p className="information-note">{t("洽詢信件建議以「合作洽詢／單位名稱／討論主題」為主旨，並附需求摘要及聯絡資訊。")}</p>}
  </div><div className="contact-panel"><h3>{t("合作洽詢項目")}</h3>{[t("共同研究與技術研發"),t("系統整合與驗證"),t("人才培育與技術交流"),t("國際學研與產業合作")].map(label=><p key={label}><Check size={16}/>{label}</p>)}<Link to="/collaboration/" className="text-link">{t("合作範圍與程序")}<ArrowRight size={17}/></Link></div></div></section>
  <section className="section section--surface"><div className="container"><InquiryPreparation/></div></section>
  <section className="section"><div className="container faq-layout"><div><h2>{t("洽詢事項說明")}</h2></div><div className="contact-faq">{questions.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>
 </>;
}
