import {useEffect,type ReactNode} from 'react';
import {translate} from './lib/i18n';
import {contentPath,localeFromPath} from './lib/locale';
import {resolveRoute} from './lib/routes';
import {SiteContext,publicContent} from './lib/site-context';
import {Header} from './components/Header';
import {Footer} from './components/Footer';
import {CtaBand} from './components/CtaBand';
import {Home} from './pages/Home';
import {About} from './pages/About';
import {Projects} from './pages/Projects';
import {Education} from './pages/Education';
import {Collaboration} from './pages/Collaboration';
import {News} from './pages/News';
import {EventDetail} from './pages/EventDetail';
import {Contact} from './pages/Contact';
import {NotFound} from './pages/NotFound';

const pages:Record<string,()=>ReactNode>={
 '/':()=><Home/>,
 '/about/':()=><About/>,
 // Former sub-pages: the same page; About moves them to /about/#director and /about/#facilities.
 '/about/people/':()=><About/>,
 '/about/facilities/':()=><About/>,
 '/education/':()=><Education/>,
 '/collaboration/':()=><Collaboration/>,
 '/collaboration/projects/':()=><Projects/>,
 '/international/':()=><News view="international"/>,
 '/news/':()=><News view="all"/>,
 '/contact/':()=><Contact/>,
};

/** Shell: site context, route resolution, header, main (page + CTA band) and footer. */
export function App({base='/',path='/'}:{base?:string;path?:string}){
 const locale=localeFromPath(path),pagePath=contentPath(path),data=publicContent[locale==='en'?'en':'zh'];
 const t=(message:string,...values:Array<string|number>)=>translate(locale,message,...values);
 const route=resolveRoute(path,data,locale);
 useEffect(()=>{document.documentElement.lang=locale;if(route.kind==='not-found')document.title=t('找不到頁面')+' | '+data.institution.shortName;},[locale,route.kind]);
 let page:ReactNode;
 if(route.kind==='event')page=<EventDetail item={data.events.find(event=>event.slug===route.slug)!}/>;
 else if(route.kind==='not-found')page=<NotFound/>;
 else page=pages[pagePath]?.();
 const showCta=route.kind!=='not-found'&&pagePath!=='/contact/';
 return <SiteContext.Provider value={{base,path:pagePath,locale,data,t}}>
  <Header/>
  <main id="main" tabIndex={-1}>{page}{showCta&&<CtaBand showColleges={pagePath==='/'}/>}</main>
  <Footer/>
 </SiteContext.Provider>;
}
