/**
 * Media — a project image from content/media.json with intrinsic width/height,
 * lazy loading (unless `priority`) and an optional caption from media.json.
 * Photos get `.is-photo`, posters/figures `.is-figure` (styled `object-fit: contain`
 * on a surface background so documents are never cropped). Wrap it in a sized box
 * and set `fit="cover"` to crop photos to that box (thumbnails).
 * Usage: <Media file="assets/event-tdth.webp" caption fit="cover"/>
 */
import {ArrowUpRight} from 'lucide-react';
import {useSite} from '../lib/site-context';
import {withBase} from '../lib/paths';

export type MediaProps={
 file:string;
 /** Eager, high-priority loading for the first visible image. */
 priority?:boolean;
 className?:string;
 /** `true`: media.json caption + "view full image" link; `'text'`: caption only. */
 caption?:boolean|'text';
 /** `cover` crops photos to the parent box; figures are always contained. */
 fit?:'natural'|'cover';
};

export function Media({file,priority=false,className='',caption=false,fit='natural'}:MediaProps){
 const {t,data,base}=useSite();
 const m=data.media.find(item=>item.file===file);
 const kind=m?.kind==='photo'?'is-photo':'is-figure';
 return <figure className={`media media--${fit} ${className}`.trim()}>
  <img className={`media-image ${kind}`} src={withBase(file,base)} alt={m?.alt||t('研究相關影像')} width={m?.width||1200} height={m?.height||800} loading={priority?'eager':'lazy'} fetchPriority={priority?'high':'auto'} decoding="async"/>
  {caption&&m?.caption&&<figcaption>{m.caption}{caption===true&&<a className="media-full-link" href={withBase(file,base)} target="_blank" rel="noreferrer">{t('檢視完整圖片')}<ArrowUpRight size={14} aria-hidden="true"/></a>}</figcaption>}
 </figure>;
}
