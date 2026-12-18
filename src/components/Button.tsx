/**
 * Button and TextLink — the only two action styles.
 * Button variants: `primary` (filled), `outline`, `on-dark` (filled light, for dark bands).
 *   <Button asChild><Link to="/contact/">聯絡我們</Link></Button>
 *   <Button variant="outline" onClick={reset}>查看全部內容</Button>
 * TextLink: inline link with an arrow (internal `to`, or external `href` opens in a new tab).
 *   <TextLink to="/news/">所有最新消息</TextLink>
 *   <TextLink href="https://…">中心設置辦法</TextLink>
 */
import type {ComponentProps,ReactNode} from 'react';
import {Slot} from '@radix-ui/react-slot';
import {ArrowRight,ArrowUpRight} from 'lucide-react';
import {Link} from './Link';

export type ButtonProps=ComponentProps<'button'>&{asChild?:boolean;variant?:'primary'|'outline'|'on-dark'};

export function Button({asChild=false,variant='primary',className='',...props}:ButtonProps){
 const Comp=asChild?Slot:'button';
 return <Comp className={`button button--${variant} ${className}`.trim()} {...props}/>;
}

export type TextLinkProps={children:ReactNode;className?:string;tone?:'default'|'on-dark'}&({to:string;href?:never}|{href:string;to?:never})&Omit<ComponentProps<'a'>,'href'|'children'>;

export function TextLink({to,href,children,className='',tone='default',...props}:TextLinkProps){
 const cls=`text-link${tone==='on-dark'?' text-link--on-dark':''} ${className}`.trim();
 if(to!==undefined)return <Link to={to} className={cls} {...props}>{children}<ArrowRight size={18} aria-hidden="true"/></Link>;
 return <a href={href} className={cls} target="_blank" rel="noreferrer" {...props}>{children}<ArrowUpRight size={18} aria-hidden="true"/></a>;
}
