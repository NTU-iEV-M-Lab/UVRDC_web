import type {ResearchProject} from '../../content/types';
import {useSite} from '../lib/site-context';
import {displayDate,projectDate,projectStatusLabels,sortProjects} from '../lib/format';
import {TextLink} from '../components/Button';
import {PageBody} from '../components/PageBody';
import {PageHeader} from '../components/PageHeader';
import {StatList,type StatItem} from '../components/StatList';
import {Tag} from '../components/Tag';

function ProjectCard({project}:{project:ResearchProject}){
 const {t,locale}=useSite();
 return <li className="project" id={`project-${project.id}`} data-project={project.id}>
  <div className="project__meta">
   <Tag>{t(projectStatusLabels[project.status])}</Tag>
   {project.documentDate&&<span>{t('文件日期')}{locale==='en'?': ':'：'}<time dateTime={project.documentDate}>{displayDate(project.documentDate)}</time></span>}
  </div>
  <h3>{project.title}</h3>
  <dl className="project__facts">
   {project.investigator&&<div><dt>{t('計畫主持人')}</dt><dd>{project.investigator}</dd></div>}
   <div><dt>{t('中心角色')}</dt><dd>{project.centerRole}</dd></div>
   {project.startDate&&<div><dt>{t('執行期間')}</dt><dd>{displayDate(project.startDate)}{project.endDate&&` — ${displayDate(project.endDate)}`}</dd></div>}
  </dl>
  {project.summary&&<p className="project__summary">{project.summary}</p>}
  {project.url&&<TextLink href={project.url}>{t('公開計畫資料')}</TextLink>}
 </li>;
}

export function Projects(){
 const {t,data}=useSite();
 const projects=sortProjects(data.projects);
 const years=projects.map(p=>projectDate(p).slice(0,4)).filter(Boolean).sort();
 const range=years.length?(years[0]===years[years.length-1]?years[0]:`${years[0]}–${years[years.length-1]}`):'—';
 const stats:StatItem[]=[
  {key:'total',value:projects.length,label:t('計畫總數'),attributes:{'data-project-stat':'total'}},
  ...(['ongoing','completed','historical'] as const).map(status=>({status,count:projects.filter(p=>p.status===status).length}))
   .filter(item=>item.count>0)
   .map(({status,count})=>({key:status,value:count,label:t(projectStatusLabels[status]),attributes:{'data-project-stat':status}})),
  {key:'years',value:range,label:t('資料年份'),detail:t('依文件日期或執行起始日'),attributes:{'data-project-stat':'years'}},
 ];
 return <>
  <PageHeader title={t('研究計畫')} description={t('彙整中心參與之研究合作與歷年計畫，呈現主持人、研究內容及中心角色。')}>
   <StatList className="projects-stats" label={t('研究計畫概覽')} items={stats}/>
  </PageHeader>
  {/* One list for all projects (no split by team): each card already names its investigator. */}
  <PageBody sections={[]} aside={<div className="projects-aside"><TextLink to="/collaboration/">{t('產學合作')}</TextLink></div>}>
   <p className="projects-scope">{t('本頁收錄計畫文件或官方資料明列中心之計畫。文件日期為報告或官方資料所載日期；執行期間僅於來源明載時列示。')}</p>
   <section id="project-list" className="page-section" aria-label={t('研究計畫')}>
    <ol className="project-list">{projects.map(project=><ProjectCard key={project.id} project={project}/>)}</ol>
   </section>
  </PageBody>
 </>;
}
