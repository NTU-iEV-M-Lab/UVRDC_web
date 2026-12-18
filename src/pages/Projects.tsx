// Legacy body (phase 2 redesigns it): markup and legacy.css rules moved unchanged apart from the new PageHeader/SectionHeading.
import {ArrowUpRight,ChevronDown} from 'lucide-react';
import {useSite} from '../lib/site-context';
import {displayDate,projectStatusLabels} from '../lib/format';
import {Link} from '../components/Link';
import {PageHeader} from '../components/PageHeader';
import {SectionHeading} from '../components/SectionHeading';
import {Tag} from '../components/Tag';

export function Projects(){
 const {t,data}=useSite();
 return <><PageHeader title={t("研究計畫")} description={t("彙整中心參與之研究合作與歷年計畫，呈現主持人、研究內容及中心角色。")}/>
  <nav className="project-navigation container" aria-label={t("研究計畫導覽")}><Link to="/collaboration/">{t("產學合作")}<ArrowUpRight size={16}/></Link><a href="#collaborative-projects">{t("研究合作計畫")}</a><a href="#wu-projects">{t("吳瑞北教授主持計畫")}</a></nav>
  <section className="section"><div className="container"><p className="project-scope">{t("本頁收錄計畫文件或官方資料明列中心之計畫。文件日期為報告或官方資料所載日期；執行期間僅於來源明載時列示。")}</p>
  {(['lab','ruey-bee-wu'] as const).map(team=><section className="project-group" id={team==='lab'?'collaborative-projects':'wu-projects'} key={team}><SectionHeading title={t(team==='lab'?'研究合作計畫':'吳瑞北教授主持計畫')}/><div className="project-list">{data.projects.filter(p=>p.team===team).sort((a,b)=>(b.documentDate||b.startDate||'').localeCompare(a.documentDate||a.startDate||'')).map(project=><details className="project-card" key={project.id} data-project={project.id} open={team==='lab'}><summary><div><Tag className="project-status">{t(projectStatusLabels[project.status])}</Tag><h3>{project.title}</h3>{project.documentDate&&<span className="project-date">{t("文件日期")}：<time dateTime={project.documentDate}>{displayDate(project.documentDate)}</time></span>}</div><ChevronDown size={20}/></summary><div className="project-content"><dl>{project.investigator&&<div><dt>{t("計畫主持人")}</dt><dd>{project.investigator}</dd></div>}<div><dt>{t("中心角色")}</dt><dd>{project.centerRole}</dd></div>{project.startDate&&<div><dt>{t("執行期間")}</dt><dd>{displayDate(project.startDate)}{project.endDate&&` — ${displayDate(project.endDate)}`}</dd></div>}</dl>{project.summary&&<p>{project.summary}</p>}{project.url&&<a className="text-link" href={project.url} target="_blank" rel="noreferrer">{t("公開計畫資料")}<ArrowUpRight size={16}/></a>}</div></details>)}</div></section>)}
  </div></section>
 </>;
}
