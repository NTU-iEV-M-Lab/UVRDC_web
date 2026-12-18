/**
 * Site footer: brand + positioning line, site navigation (same entries as the main
 * navigation), related links (content/related-links.ts), contact e-mail when published,
 * and the copyright row with the NTU link.
 */
import {ArrowUpRight,Mail} from 'lucide-react';
import {relatedLinks} from '../../content/related-links';
import {navigation} from '../lib/routes';
import {useSite} from '../lib/site-context';
import {Brand} from './Brand';
import {Link} from './Link';

export function Footer(){
 const {t,data,locale,base}=useSite();
 const email=data.contact.email;
 return <footer className="site-footer"><div className="container">
  <div className="site-footer__top">
   <div className="site-footer__identity">
    <Link to="/" className="footer-brand"><Brand locale={locale} base={base}/><span className="sr-only">{t('首頁')}</span></Link>
    <p>{t('跨域研發整合・自主系統應用')}</p>
    {email&&<a className="site-footer__email" href={'mailto:'+email}><Mail size={18} aria-hidden="true"/>{email}</a>}
   </div>
   <nav className="site-footer__nav" aria-label={t('頁尾導覽')}>
    <h2>{t('網站導覽')}</h2>
    <ul>{navigation.map(([to,label])=><li key={to}><Link to={to}>{t(label)}</Link></li>)}</ul>
   </nav>
   <section className="site-footer__related" id="related-links" aria-labelledby="related-links-title">
    <h2 id="related-links-title">{t('相關連結')}</h2>
    <ul>{relatedLinks.map(item=><li key={item.id}><a href={item.url} target="_blank" rel="noreferrer"><strong>{t(item.title)}<ArrowUpRight size={16} aria-hidden="true"/></strong><span>{t(item.description)}</span></a></li>)}</ul>
   </section>
  </div>
  <div className="site-footer__bottom">
   <p>© {data.asOf.slice(0,4)} {t('國立臺灣大學無人載具研發設計中心')}</p>
   <a href="https://www.ntu.edu.tw/" target="_blank" rel="noreferrer">{t('國立臺灣大學')}<ArrowUpRight size={14} aria-hidden="true"/></a>
  </div>
 </div></footer>;
}
