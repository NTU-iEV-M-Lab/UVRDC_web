import type {News,ResearchProject} from '../../content/types';

/** `2026-10-22` → `2026.10.22`; month-only dates stay month-only. */
export function displayDate(date:string){return date.replaceAll('-','.');}

/** Single date, or `start — end` when the record spans several days. */
export function displayDateRange(start:string,end:string){return end&&end!==start?`${displayDate(start)} — ${displayDate(end)}`:displayDate(start);}

/** The date a research project is ordered by (document date, else start date). */
export function projectDate(project:ResearchProject){return project.documentDate||project.startDate||'';}

/** Newest projects first. */
export function sortProjects(projects:readonly ResearchProject[]){return [...projects].sort((a,b)=>projectDate(b).localeCompare(projectDate(a)));}

/** Newest events first. */
export function sortEvents(events:readonly News[]){return [...events].sort((a,b)=>b.date.localeCompare(a.date));}

/** Unique years of a list of events, newest first. */
export function eventYears(events:readonly News[]){return [...new Set(events.map(e=>e.date.slice(0,4)))].sort().reverse();}

export const projectStatusLabels={ongoing:'執行中',completed:'已完成',historical:'歷年紀錄'} as const;

/** "A, B, and C" / 「A、B、C」 — a localized list of names (no Intl, so SSR and browser agree). */
export function joinList(items:readonly string[],locale:string){
 if(locale!=='en')return items.join('、');
 return items.length<3?items.join(' and '):`${items.slice(0,-1).join(', ')}, and ${items[items.length-1]}`;
}

/** Events picked by slug, in the given order; unknown slugs are skipped. */
export function eventsBySlug<T extends {slug:string}>(events:readonly T[],slugs:readonly string[]){return slugs.map(slug=>events.find(e=>e.slug===slug)).filter((e):e is T=>Boolean(e));}
