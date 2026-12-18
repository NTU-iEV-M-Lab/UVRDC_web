import { languagePath } from '../src/lib/locale';
import { withBase } from '../src/lib/paths';

type FeedEvent={slug:string;title:string;summary:string;date:string;endDate?:string;venue?:string;category?:string;image?:string;recordType?:string};
type FeedData={zh:{events:FeedEvent[]};en:{events:FeedEvent[]}};

// Public list of center events for partner sites (for example the NTU iEV&M Lab site),
// so they can show the same activities without maintaining a second copy.
export function eventsFeed(data:FeedData,{base,production,site}:{base:string;production:boolean;site:string}){
 const url=(path:string)=>production?site+path:withBase(path,base);
 const en=new Map(data.en.events.map(e=>[e.slug,e]));
 const events=data.zh.events.map(zh=>{const e=en.get(zh.slug)||zh;return{
  slug:zh.slug,date:zh.date,endDate:zh.endDate||null,recordType:zh.recordType||'record',category:zh.category||null,
  title:{zh:zh.title,en:e.title},summary:{zh:zh.summary,en:e.summary},venue:{zh:zh.venue||null,en:e.venue||null},
  image:zh.image?url('/'+zh.image.replace(/^\/+/,'')):null,
  url:{zh:url(languagePath(`/news/${zh.slug}/`,'zh-Hant')),en:url(languagePath(`/news/${zh.slug}/`,'en'))}};})
  .sort((a,b)=>b.date.localeCompare(a.date));
 return {version:1,source:production?site+'/':withBase('/',base),events};
}
