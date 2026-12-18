/** The bands of the single 關於中心 page (/about/), in page order: id + anchor-bar label (zh, translate with t()). */
export const aboutSections=[
 {id:'overview',label:'中心簡介'},
 {id:'mission',label:'核心業務'},
 {id:'director',label:'中心主任'},
 {id:'organization',label:'組織與成員'},
 {id:'advisory-committee',label:'諮詢委員'},
 {id:'facilities',label:'設備與平台'},
 {id:'timeline',label:'發展歷程'},
] as const;

/**
 * Former sub-pages. They stay as routes (same merged page, own title) and, with JS,
 * immediately move to the matching anchor on /about/.
 */
export const aboutAliases=[
 {path:'/about/people/',label:'組織人員',anchor:'#director'},
 {path:'/about/facilities/',label:'設備與平台',anchor:'#facilities'},
] as const;

/** Every anchor that exists on /about/ (bands and sub-blocks). */
const pageAnchors=new Set<string>([...aboutSections.map(s=>'#'+s.id),'#center-members','#vehicle-platforms','#equipment-avl']);
/** Anchors of the former sub-pages that have no element of their own on the merged page. */
const legacyAnchors:Record<string,string>={'#research-foundation':'#facilities'};

/**
 * Where a former sub-page URL goes: /about/ plus the same hash when it exists on the
 * merged page (or its legacy equivalent), else the sub-page's own anchor.
 * Returns undefined for any other path. Paths are zh content paths (add locale/base later).
 */
export function aboutAliasTarget(path:string,hash:string){
 const alias=aboutAliases.find(item=>item.path===path);
 if(!alias)return undefined;
 const mapped=legacyAnchors[hash]??hash;
 return '/about/'+(pageAnchors.has(mapped)?mapped:alias.anchor);
}
