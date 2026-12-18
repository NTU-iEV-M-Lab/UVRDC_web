/**
 * InquiryPreparation — the four kinds of information to prepare for a collaboration
 * inquiry (產學合作 #prepare and 聯絡我們 #prepare). Not an ordered sequence, so no numbers.
 * Renders the lead and the card grid; the page supplies the section and its h2.
 * Usage: <section id="prepare" className="page-section"><h2>…</h2><InquiryPreparation/></section>
 */
import {ClipboardList,Cpu,Target,Users} from 'lucide-react';
import {useSite} from '../lib/site-context';
import {Card} from './Card';

export function InquiryPreparation(){
 const {t}=useSite();
 const items=[
  {icon:ClipboardList,title:'應用情境與問題',text:'說明預定應用場域、使用對象、任務目的及現行限制，並列出擬改善之技術項目與預期成效。'},
  {icon:Cpu,title:'現有系統與資源',text:'提供載具構型、感測器配置、軟體架構及可供分析之資料；概念驗證階段可先提出需求規格與已知條件。'},
  {icon:Target,title:'驗證目標與時程',text:'列明階段目標、評估指標、可用測試條件及重要時程，以利研擬合作範圍與驗證方式。'},
  {icon:Users,title:'合作構想與聯絡窗口',text:'註明共同研究、系統整合、人才培育或國際交流等合作類型，並提供參與單位、聯絡人及聯繫方式。'},
 ];
 return <>
  <p className="section-lead">{t('為利初步評估，請提供應用需求、既有系統、驗證目標及合作窗口等資訊，作為後續技術交流與範圍研議之依據。')}</p>
  <ul className="card-grid card-grid--2 card-grid--stretch inquiry-preparation">
   {items.map(({icon:Icon,title,text})=><Card as="li" key={title} icon={<Icon size={22}/>} title={t(title)}><p>{t(text)}</p></Card>)}
  </ul>
 </>;
}
