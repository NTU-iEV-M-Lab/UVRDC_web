// Legacy body (phase 2 redesigns it): markup and legacy.css rules moved unchanged apart from the new PageHeader/SectionHeading.
import {ArrowRight,ArrowUpRight,ChevronDown,Compass,Workflow} from 'lucide-react';
import {useSite} from '../lib/site-context';
import {Link} from '../components/Link';
import {PageHeader} from '../components/PageHeader';
import {SectionHeading} from '../components/SectionHeading';

export function Education() {
 const {t,data}=useSite();
 return <>
  <PageHeader eyebrow="教育訓練" image="assets/facility-uav.webp" title={t("無人載具人才培育")} description={t("以共同基礎與雙軌培育架構，涵蓋飛行原理、任務操作、載具設計、飛控及感測整合，強化工程實作與驗證能力。")}/>
  <section className="section"><div className="container">
   <div className="education-intro"><div><h2>{t("培育架構與專業能力")}</h2></div><div>
    <p className="muted">{t("人才培育以操作能力與工程分析並重，涵蓋任務條件評估、系統狀態判讀、載具設計及整合驗證。共同基礎銜接飛手操作與工程研發兩軌，使不同專業背景之學習者能依任務需求進行技術分工，並以操作紀錄及實驗資料檢視系統性能。")}</p>
   </div></div>
   <div className="training-tracks"><article><span className="track-icon"><Compass size={31}/></span><small>TRACK 01</small><h3>{t("飛手操作與任務應用")}</h3>
    <p>{t("飛手操作軌著重任務準備、飛行操作與異常處置。透過模擬訓練及任務情境，研習姿態與航線控制、航點設定、返航及人工接管；並配合操作紀錄分析，建立航跡偏差、通訊異常及任務中止之判斷能力，支援操作與研發團隊之技術回饋。")}</p></article>
    <article><span className="track-icon"><Workflow size={31}/></span><small>TRACK 02</small><h3>{t("工程研發與系統整合")}</h3>
    <p>{t("工程研發軌著重需求規格、系統設計與整合驗證。依酬載、重量、供電及介面需求，研習飛控、定位、通訊與應用軟體之配置；透過模擬、資料回放及分階段測試，分析誤差與故障原因，並以設計文件、系統配置及測試報告呈現技術成果。")}</p></article></div>
  </div></section>
  <section className="section section--surface"><div className="container">
   <SectionHeading title={t("課程模組與實作內容")} description={<>{t("課程架構分為六個模組，依專題需求組合系統基礎、操作訓練及研發實作。各模組列明技術重點、實作項目與工程紀錄，供學習者了解專業範圍及實作要求。")}</>}/>
   <div className="course-grid">{data.courses.map((course,i)=>{const introduction=course.text.match(/^.*?[。.!?]/u)?.[0]||course.text;const explanation=course.text.slice(introduction.length).trim();return <article key={course.title}><span>0{i+1}</span><h3>{course.title}</h3><p>{introduction}</p><details className="course-details"><summary>{t("學習重點與實作內容")}<ChevronDown size={18} aria-hidden="true"/></summary><div>{explanation&&<p className="course-explanation">{explanation}</p>}<h4>{t("技術重點")}</h4><ul>{course.focus.map(point=><li key={point}>{point}</li>)}</ul><h4>{t("實作項目")}</h4><p>{course.exercise}</p></div></details></article>})}</div>
  </div></section>
  <section className="section"><div className="container">
   <SectionHeading title={t("分階段實作與驗證")} description={<>{t("驗證流程依任務需求、酬載配置及操作環境設定測試條件，分階段檢視定位精度、路徑追蹤、通訊品質與任務完成情形。各項性能指標應與環境條件、參數配置及測試紀錄交互比對。")}</>}/>
   <ol className="learning-path"><li><span className="step-number" aria-hidden="true">01</span><div><h3>{t("模擬與需求分析")}</h3><p>{t("依任務範圍、酬載及操作限制建立需求規格，選定比較基準與評估指標。運用一致之資料集或模擬情境比較不同設定，保留參數、操作條件及測試結果，作為後續驗證依據。")}</p></div></li>
<li><span className="step-number" aria-hidden="true">02</span><div><h3>{t("地面整合與檢查")}</h3><p>{t("逐項檢查機構固定、供電、感測器校正、座標與時間同步，以及地面站指令回饋。先用地面測試確認介面與異常處理，再進入完整任務驗證。")}</p></div></li>
<li><span className="step-number" aria-hidden="true">03</span><div><h3>{t("實機測試與改善")}</h3><p>{t("在符合安全與場域條件的測試中，記錄軌跡、控制反應、通訊狀態與任務結果。將誤差和異常對照環境、參數及操作紀錄，區分改善效果與仍未解決的限制。")}</p></div></li></ol>
   <div className="learning-records"><h3>{t("專題文件與成果紀錄")}</h3><p>{t("專題文件涵蓋需求規格與評估標準、設計及介面配置、操作或程式流程，以及測試資料與修正前後比較。系統方塊圖、接線圖、參數表、航跡曲線及異常紀錄，作為技術審閱、重複驗證與後續改良之依據。")}</p></div>
   <div className="reading-actions"><Link to="/news/" className="text-link">{t("查看活動與交流紀錄")}<ArrowUpRight size={18}/></Link><Link to="/contact/" className="text-link">{t("洽詢人才培育與交流")}<ArrowRight size={18}/></Link></div>
  </div></section>
 </>;
}
