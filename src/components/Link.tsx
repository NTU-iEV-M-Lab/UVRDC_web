/**
 * Link — internal link that adds the deploy base and the current locale prefix.
 * Usage: <Link to="/news/">…</Link>  (always pass the zh content path, e.g. "/about/people/#director")
 */
import type {ComponentProps,ReactNode} from 'react';
import {useSite} from '../lib/site-context';
import {languagePath} from '../lib/locale';
import {withBase} from '../lib/paths';

export type LinkProps={to:string;children:ReactNode}&Omit<ComponentProps<'a'>,'href'>;

export function Link({to,children,...props}:LinkProps){
 const {base,locale}=useSite();
 return <a href={withBase(languagePath(to,locale),base)} {...props}>{children}</a>;
}
