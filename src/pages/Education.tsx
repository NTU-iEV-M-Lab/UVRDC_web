import {ChevronDown,Compass,Workflow} from 'lucide-react';
import {useEffect,useState} from 'react';
import {useSite} from '../lib/site-context';
import {eventsBySlug,sortEvents} from '../lib/format';
import {TextLink} from '../components/Button';
import {Card} from '../components/Card';
import {EventRow} from '../components/EventRow';
import {Media} from '../components/Media';
import {PageBody,type TocEntry} from '../components/PageBody';
import {PageHeader} from '../components/PageHeader';
import {StepList} from '../components/StepList';

const relatedSlugs=['taiwan-defense-tech-hackathon-2026','fu-kuo-chang-structures-that-feel-2026','university-of-guam-exchange-2026'];

/** Splits a course text into its first sentence (introduction) and the rest. */
function splitCourse(text:string){
 const introduction=text.match(/^.*?[。.!?]/u)?.[0]||text;
 return {introduction,explanation:text.slice(introduction.length).trim()};
}

const phoneQuery='(max-width:700px)';
const isPhone=()=>typeof window!=='undefined'&&window.matchMedia(phoneQuery).matches;

export function Education(){
 const {t,data}=useSite();
 // Modules are open in the static HTML (desktop, no-JS); on phones they start collapsed.
 const [modulesOpen,setModulesOpen]=useState(true);
 useEffect(()=>{
  const query=window.matchMedia(phoneQuery);
  const sync=()=>setModulesOpen(!query.matches);
  sync();query.addEventListener('change',sync);
  return()=>query.removeEventListener('change',sync);
 },[]);
 const related=sortEvents(eventsBySlug(data.events,relatedSlugs));
 const sections:TocEntry[]=[
  {id:'tracks',label:t('雙軌培育')},
  {id:'modules',label:t('課程模組')},
  {id:'validation',label:t('實作與驗證')},
  ...(related.length?[{id:'related',label:t('相關活動')}]:[]),
 ];
 const tracks=[
  {icon:Compass,title:'飛手操作與任務應用',text:'飛手操作軌著重任務準備、飛行操作與異常處置。透過模擬訓練及任務情境，研習姿態與航線控制、航點設定、返航及人工接管；並配合操作紀錄分析，建立航跡偏差、通訊異常及任務中止之判斷能力，支援操作與研發團隊之技術回饋。'},
  {icon:Workflow,title:'工程研發與系統整合',text:'工程研發軌著重需求規格、系統設計與整合驗證。依酬載、重量、供電及介面需求，研習飛控、定位、通訊與應用軟體之配置；透過模擬、資料回放及分階段測試，分析誤差與故障原因，並以設計文件、系統配置及測試報告呈現技術成果。'},
 ];
 const steps=[
  {title:t('模擬與需求分析'),body:t('依任務範圍、酬載及操作限制建立需求規格，選定比較基準與評估指標。運用一致之資料集或模擬情境比較不同設定，保留參數、操作條件及測試結果，作為後續驗證依據。')},
  {title:t('地面整合與檢查'),body:t('逐項檢查機構固定、供電、感測器校正、座標與時間同步，以及地面站指令回饋。先用地面測試確認介面與異常處理，再進入完整任務驗證。')},
  {title:t('實機測試與改善'),body:t('在符合安全與場域條件的測試中，記錄軌跡、控制反應、通訊狀態與任務結果。將誤差和異常對照環境、參數及操作紀錄，區分改善效果與仍未解決的限制。')},
 ];
 return <>
  <PageHeader eyebrow="教育訓練" image="assets/event-tdth.webp" title={t('無人載具人才培育')} description={t('以共同基礎與雙軌培育架構，涵蓋飛行原理、任務操作、載具設計、飛控及感測整合，強化工程實作與驗證能力。')}/>
  <PageBody sections={sections}>
   <section id="tracks" className="page-section">
    <h2>{t('培育架構與專業能力')}</h2>
    <p className="section-lead">{t('人才培育以操作能力與工程分析並重，涵蓋任務條件評估、系統狀態判讀、載具設計及整合驗證。共同基礎銜接飛手操作與工程研發兩軌，使不同專業背景之學習者能依任務需求進行技術分工，並以操作紀錄及實驗資料檢視系統性能。')}</p>
    <div className="card-grid card-grid--2 card-grid--stretch training-tracks">{tracks.map(({icon:Icon,title,text})=><Card key={title} icon={<Icon size={22}/>} title={t(title)}><p>{t(text)}</p></Card>)}</div>
   </section>

   <section id="modules" className="page-section">
    <h2>{t('課程模組與實作內容')}</h2>
    <p className="section-lead">{t('課程架構分為六個模組，依專題需求組合系統基礎、操作訓練及研發實作。各模組列明技術重點、實作項目與工程紀錄，供學習者了解專業範圍及實作要求。')}</p>
    <ul className="module-grid">{data.courses.map(course=>{const {introduction,explanation}=splitCourse(course.text);return <li key={course.title} className="module">
     <h3>{course.title}</h3>
     <p className="module__intro">{introduction}</p>
     <details className="module__details" open={modulesOpen} onToggle={event=>{const open=(event.currentTarget as HTMLDetailsElement).open;if(!open&&!isPhone())event.currentTarget.open=true;}}>
      <summary>{t('技術重點與實作項目')}<ChevronDown size={18} aria-hidden="true"/></summary>
      {explanation&&<p>{explanation}</p>}
      <h4>{t('技術重點')}</h4>
      <ul className="module__focus">{course.focus.map(point=><li key={point}>{point}</li>)}</ul>
      <div className="module__exercise"><h4>{t('實作項目')}</h4><p>{course.exercise}</p></div>
     </details>
    </li>;})}</ul>
   </section>

   <section id="validation" className="page-section">
    <h2>{t('分階段實作與驗證')}</h2>
    <p className="section-lead">{t('驗證流程依任務需求、酬載配置及操作環境設定測試條件，分階段檢視定位精度、路徑追蹤、通訊品質與任務完成情形。各項性能指標應與環境條件、參數配置及測試紀錄交互比對。')}</p>
    <div className="validation">
     <div className="validation__steps">
      <StepList items={steps}/>
      <div className="learning-records">
       <h3>{t('專題文件與成果紀錄')}</h3>
       <p>{t('專題文件涵蓋需求規格與評估標準、設計及介面配置、操作或程式流程，以及測試資料與修正前後比較。系統方塊圖、接線圖、參數表、航跡曲線及異常紀錄，作為技術審閱、重複驗證與後續改良之依據。')}</p>
      </div>
     </div>
     <Media file="assets/facility-uav.webp" className="validation__photo" caption/>
    </div>
   </section>

   {related.length>0&&<section id="related" className="page-section">
    <h2>{t('相關活動')}</h2>
    <ol className="event-list">{related.map(item=><li key={item.slug}><EventRow item={item}/></li>)}</ol>
    <div className="section-actions"><TextLink to="/news/">{t('查看活動與交流紀錄')}</TextLink><TextLink to="/contact/">{t('洽詢人才培育與交流')}</TextLink></div>
   </section>}
  </PageBody>
 </>;
}
