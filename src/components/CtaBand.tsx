/**
 * CtaBand — the collaboration call-to-action shown before the footer (dark band,
 * one sentence + one button). The shell renders it on every page except 聯絡我們 and 404.
 * Usage: <CtaBand/>  or  <CtaBand showColleges/> (home: lists the three partner colleges)
 */
import {ArrowRight} from 'lucide-react';
import {useSite} from '../lib/site-context';
import {Button} from './Button';
import {Link} from './Link';

export function CtaBand({showColleges=false}:{showColleges?:boolean}){
 const {t,data}=useSite();
 return <section className="cta-band" aria-labelledby="cta-heading">
  <div className="container cta-band__inner">
   <div className="cta-band__text">
    <h2 id="cta-heading">{t('產學研合作與技術交流')}</h2>
    <p>{t('結合學術專業與產業需求，研議無人載具技術研發、系統整合與人才培育之合作。')}</p>
    {showColleges&&<p className="cta-band__colleges"><span>{t('跨院合作平台')}</span>{data.colleges.map(college=><span key={college} className="cta-band__college">{college}</span>)}</p>}
   </div>
   <Button asChild variant="on-dark"><Link to="/contact/">{t('合作洽詢')}<ArrowRight size={18} aria-hidden="true"/></Link></Button>
  </div>
 </section>;
}
