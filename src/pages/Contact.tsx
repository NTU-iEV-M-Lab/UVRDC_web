import {ArrowUpRight,Check,Globe2,Mail,MapPin,Phone} from 'lucide-react';
import {useSite} from '../lib/site-context';
import {TextLink} from '../components/Button';
import {InquiryPreparation} from '../components/InquiryPreparation';
import {PageBody} from '../components/PageBody';
import {PageHeader} from '../components/PageHeader';

export function Contact(){
 const {t,data}=useSite();
 const c=data.contact;
 const channels=[
  c.email&&{key:'email',icon:Mail,label:t('電子郵件'),value:c.email,href:'mailto:'+c.email},
  c.phone&&{key:'phone',icon:Phone,label:t('電話'),value:c.phone,href:'tel:'+c.phone.replace(/\s/g,'')},
  c.address&&{key:'address',icon:MapPin,label:t('地址'),value:c.address,href:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(c.address),external:true},
  c.url&&{key:'url',icon:Globe2,label:t('網址'),value:t('正式聯絡入口'),href:c.url,external:true},
 ].filter((item):item is {key:string;icon:typeof Mail;label:string;value:string;href:string;external?:boolean}=>Boolean(item));
 const topics=['共同研究與技術研發','系統整合與驗證','人才培育與技術交流','國際學研與產業合作'];
 const questions=[
  ['合作構想尚未定案時，如何提出洽詢？','可先提供應用情境、技術問題、既有資源及預期目標之摘要；如已有系統配置或測試資料，請一併說明，以利進行初步技術評估。'],
  ['如何詢問課程或專題合作？','請提供學習背景、培育主題及可參與時程；專題或團體合作請另附任務構想、現有設備與所需支援，以利研議適用模組及合作方式。'],
  ['設備與場域使用如何洽詢？','設備與場域使用須依研究需求、資源配置及相關使用條件評估。請提供載具規格、任務內容、測試需求及驗證目標，以利個案研議；目前未設線上預約服務。'],
  ['合作範圍與成果歸屬如何確認？','合作項目之工作範圍、分工、時程、經費、保密及智慧財產條件，須於洽談階段共同研議，並依雙方確認內容及相關程序辦理。'],
 ];
 return <>
  <PageHeader eyebrow="聯絡我們" title={t('合作洽詢與聯絡資訊')} description={t('研究合作、系統整合、人才培育及國際交流等事項，請透過下列公開信箱洽詢，並提供需求與聯絡資訊。')}/>
  <PageBody sections={[
   {id:'inquiry',label:t('聯絡方式')},
   {id:'prepare',label:t('洽詢應備資訊')},
   {id:'faq',label:t('常見問題')},
  ]}>
   <section id="inquiry" className="page-section">
    <h2>{t('聯絡方式')}</h2>
    <div className="contact-grid">
     <div className="contact-card">
      <h3>{t('國立臺灣大學無人載具研發設計中心')}</h3>
      {channels.length>0&&<dl className="contact-channels">{channels.map(({key,icon:Icon,label,value,href,external})=><div key={key}>
       <dt><Icon size={18} aria-hidden="true"/>{label}</dt>
       <dd><a href={href} {...(external?{target:'_blank',rel:'noreferrer'}:{})}>{value}{external&&<ArrowUpRight size={16} aria-hidden="true"/>}</a></dd>
      </div>)}</dl>}
      <p>{t('洽詢時請提供單位名稱、應用情境、技術需求與聯絡方式，並參照下列項目檢附初步資訊，以利後續評估。')}</p>
      {c.email&&<p className="note">{t('洽詢信件建議以「合作洽詢／單位名稱／討論主題」為主旨，並附需求摘要及聯絡資訊。')}</p>}
     </div>
     <div className="contact-topics">
      <h3>{t('合作洽詢項目')}</h3>
      <ul className="check-list">{topics.map(label=><li key={label}><Check size={18} aria-hidden="true"/>{t(label)}</li>)}</ul>
      <TextLink to="/collaboration/">{t('合作範圍與程序')}</TextLink>
     </div>
    </div>
   </section>

   <section id="prepare" className="page-section">
    <h2>{t('合作洽詢應備資訊')}</h2>
    <InquiryPreparation/>
   </section>

   <section id="faq" className="page-section">
    <h2>{t('洽詢事項說明')}</h2>
    <dl className="faq">{questions.map(([question,answer])=><div key={question}><dt>{t(question)}</dt><dd>{t(answer)}</dd></div>)}</dl>
   </section>
  </PageBody>
 </>;
}
