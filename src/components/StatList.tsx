/**
 * StatList — a row of 3–5 key figures as a <dl>. Every value must be computed from data.
 * Usage:
 *   <StatList label={t('中心概覽')} items={[
 *    {key:'year',value:2020,label:t('成立年')},
 *    {key:'organized',value:6,label:t('主辦／共同籌辦活動'),attributes:{'data-impact':'organized'}},
 *   ]} note={t('統計範圍…')} tone="on-dark"/>
 */
import type {ReactNode} from 'react';

export type StatItem={
 key:string;
 value:ReactNode;
 label:ReactNode;
 /** Small supporting text under the label (e.g. a year range). */
 detail?:ReactNode;
 /** Extra attributes on the value <dd>, e.g. data-impact. */
 attributes?:Record<string,string>;
};

export type StatListProps={items:StatItem[];/** Accessible name of the list. */label?:string;note?:ReactNode;tone?:'default'|'on-dark';className?:string};

export function StatList({items,label,note,tone='default',className=''}:StatListProps){
 return <div className={`stat-list${tone==='on-dark'?' stat-list--on-dark':''} ${className}`.trim()}>
  <dl aria-label={label} style={{['--stat-count' as string]:items.length}}>
   {items.map(item=><div className="stat-list__item" key={item.key}>
    <dt>{item.label}{item.detail&&<span className="stat-list__detail">{item.detail}</span>}</dt>
    <dd {...item.attributes}>{item.value}</dd>
   </div>)}
  </dl>
  {note&&<p className="stat-list__note">{note}</p>}
 </div>;
}
