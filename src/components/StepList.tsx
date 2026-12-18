/**
 * StepList — an ordered sequence of steps. The only place "01／02" numbering is used
 * (design.md §2: numbers only for ordered steps such as 合作程序 and 驗證階段).
 * `layout="grid"` puts the steps in a 2-column grid; `"list"` stacks them on a rail.
 * Usage: <StepList items={[{title:t('需求交流'),body:t('…')}]} layout="grid"/>
 */
export type Step={title:string;body:string};

export function StepList({items,layout='list',className=''}:{items:Step[];layout?:'list'|'grid';className?:string}){
 return <ol className={`step-list step-list--${layout} ${className}`.trim()}>
  {items.map((step,index)=><li key={step.title} className="step-list__item">
   <span className="step-list__number" aria-hidden="true">{String(index+1).padStart(2,'0')}</span>
   <div className="step-list__body"><h3>{step.title}</h3><p>{step.body}</p></div>
  </li>)}
 </ol>;
}
