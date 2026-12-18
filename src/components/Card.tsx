/**
 * Card — white surface, 1px line, `--r-lg`, `--s-5` padding. One style only.
 * With `to` (internal) or `href` (external) the title becomes a link whose hit area
 * covers the whole card ("stretched link") and the border turns primary on hover.
 * Cards never force equal heights; put them in `.card-grid` (align-items: start).
 * Usage:
 *   <div className="card-grid card-grid--4">
 *    <Card icon={<GraduationCap/>} title={m.title} to="/education/">{m.text}</Card>
 *   </div>
 *   <Card as="li" title={name} meta={<Tag>…</Tag>} footer={<TextLink …/>}>…</Card>
 */
import type {ReactNode} from 'react';
import {Link} from './Link';

export type CardProps={
 title?:ReactNode;
 /** Heading level of the title (default 3). */
 level?:2|3|4;
 /** Internal path: makes the whole card clickable. */
 to?:string;
 /** External URL: makes the whole card clickable (opens a new tab). */
 href?:string;
 /** Decorative icon shown above the title (aria-hidden). */
 icon?:ReactNode;
 /** Content above the title (tags, dates). */
 meta?:ReactNode;
 /** Content pinned below the body (links, tags). */
 footer?:ReactNode;
 children?:ReactNode;
 as?:'article'|'div'|'li';
 className?:string;
 /** Extra attributes for the root element, e.g. data-* hooks. */
 attributes?:Record<string,string|undefined>;
};

export function Card({title,level=3,to,href,icon,meta,footer,children,as='article',className='',attributes}:CardProps){
 const Root=as;
 const Heading=`h${level}` as 'h2'|'h3'|'h4';
 const interactive=Boolean(to||href);
 const titleNode=to?<Link to={to} className="card__link">{title}</Link>:href?<a href={href} className="card__link" target="_blank" rel="noreferrer">{title}</a>:title;
 return <Root className={`card${interactive?' card--interactive':''} ${className}`.trim()} {...attributes}>
  {icon&&<span className="card__icon" aria-hidden="true">{icon}</span>}
  {meta&&<div className="card__meta">{meta}</div>}
  {title&&<Heading className="card__title">{titleNode}</Heading>}
  {children&&<div className="card__body">{children}</div>}
  {footer&&<div className="card__footer">{footer}</div>}
 </Root>;
}
