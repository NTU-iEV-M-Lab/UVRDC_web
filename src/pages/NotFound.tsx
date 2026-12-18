import {ArrowRight} from 'lucide-react';
import {useSite} from '../lib/site-context';
import {Button} from '../components/Button';
import {Link} from '../components/Link';

export function NotFound(){
 const {t}=useSite();
 return <section className="not-found"><div className="container not-found__inner">
  <p className="not-found__code" aria-hidden="true">404</p>
  <h1>{t('找不到頁面')}</h1>
  <p>{t('您所查詢的頁面不存在或網址已變更，請返回首頁繼續瀏覽。')}</p>
  <Button asChild><Link to="/">{t('返回首頁')}<ArrowRight size={18} aria-hidden="true"/></Link></Button>
 </div></section>;
}
