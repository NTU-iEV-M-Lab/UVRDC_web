/**
 * Tag — small label (`--fs-sm`, primary-soft background, `--r-sm`).
 * Usage: <Tag>執行中</Tag>, <Tag tone="neutral">國際論壇</Tag>, <Tag tone="on-dark">…</Tag>
 * Group several with <TagList> (a wrapping flex row).
 */
import type {ReactNode} from 'react';

export type TagProps={children:ReactNode;tone?:'primary'|'neutral'|'on-dark';className?:string};

export function Tag({children,tone='primary',className=''}:TagProps){
 return <span className={`tag tag--${tone} ${className}`.trim()}>{children}</span>;
}

export function TagList({children,className=''}:{children:ReactNode;className?:string}){
 return <div className={`tag-list ${className}`.trim()}>{children}</div>;
}
