import { languagePath } from '../src/lib/locale';
import { withBase } from '../src/lib/paths';

type FeedEvent={slug:string;title:string;summary:string;date:string;endDate?:string;venue?:string;category?:string;image?:string;recordType?:string;
 format?:string;organizers?:string;topics?:string[];sections?:{title:string;paragraphs:string[]}[];
 agenda?:{time:string;title:string;description:string}[];agendaLabel?:string;resources?:{label:string;url:string}[];gallery?:string[]};
type FeedMedia={file:string;alt?:string;caption?:string;width:number;height:number};
type FeedData={zh:{events:FeedEvent[];media?:FeedMedia[]};en:{events:FeedEvent[];media?:FeedMedia[]}};
const key=(file:string)=>file.replace(/^\/+/,'');

// Public list of center events for partner sites (for example the NTU iEV&M Lab site),
// so they can show the same activities without maintaining a second copy.
export function eventsFeed(data:FeedData,{base,production,site}:{base:string;production:boolean;site:string}){
 const url=(path:string)=>production?site+path:withBase(path,base);
 const en=new Map(data.en.events.map(e=>[e.slug,e]));
 const zhMedia=new Map((data.zh.media||[]).map(m=>[key(m.file),m]));
 const enMedia=new Map((data.en.media||[]).map(m=>[key(m.file),m]));
 const gallery=(zh:FeedEvent)=>[...new Set([...(zh.image?[zh.image]:[]),...(zh.gallery||[])].map(key))].flatMap(file=>{
  const m=zhMedia.get(file);if(!m)return[];const e=enMedia.get(file);
  return[{url:url('/'+file),width:m.width,height:m.height,alt:{zh:m.alt||null,en:e?.alt||null},caption:{zh:m.caption||null,en:e?.caption||null}}];});
 const events=data.zh.events.map(zh=>{const e=en.get(zh.slug)||zh;return{
  slug:zh.slug,date:zh.date,endDate:zh.endDate||null,recordType:zh.recordType||'record',category:zh.category||null,
  title:{zh:zh.title,en:e.title},summary:{zh:zh.summary,en:e.summary},venue:{zh:zh.venue||null,en:e.venue||null},
  format:{zh:zh.format||null,en:e.format||null},organizers:{zh:zh.organizers||null,en:e.organizers||null},
  topics:{zh:zh.topics||[],en:e.topics||[]},
  sections:{zh:(zh.sections||[]).map(s=>({title:s.title,paragraphs:s.paragraphs})),en:(e.sections||[]).map(s=>({title:s.title,paragraphs:s.paragraphs}))},
  agenda:{zh:zh.agenda||[],en:e.agenda||[]},agendaLabel:{zh:zh.agendaLabel||null,en:e.agendaLabel||null},
  resources:{zh:zh.resources||[],en:e.resources||[]},
  gallery:gallery(zh),
  image:zh.image?url('/'+zh.image.replace(/^\/+/,'')):null,
  url:{zh:url(languagePath(`/news/${zh.slug}/`,'zh-Hant')),en:url(languagePath(`/news/${zh.slug}/`,'en'))}};})
  .sort((a,b)=>b.date.localeCompare(a.date));
 return {version:1,source:production?site+'/':withBase('/',base),events};
}
