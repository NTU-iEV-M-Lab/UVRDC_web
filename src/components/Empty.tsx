/**
 * Empty — empty-result state with a reset action.
 * Usage: <Empty reset={()=>setYear(null)}/>
 */
import {SearchX} from 'lucide-react';
import {useSite} from '../lib/site-context';
import {Button} from './Button';

export function Empty({reset}:{reset:()=>void}){
 const {t}=useSite();
 return <div className="empty-state">
  <SearchX size={32} aria-hidden="true"/>
  <h3>{t('目前沒有符合的內容')}</h3>
  <p>{t('歡迎查看其他主題，或回到全部內容。')}</p>
  <Button variant="outline" onClick={reset}>{t('查看全部內容')}</Button>
 </div>;
}
