import { test,expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFile,mkdir } from 'node:fs/promises';
import type {News} from '../../content/types';
const config=JSON.parse(await readFile('.local/generated/build-info.json','utf8'));
const bilingualContent=JSON.parse(await readFile('.local/generated/public-content.json','utf8'));
const content=bilingualContent.zh;
const historical=(content.events as News[]).filter(event=>event.publicationState==='published'&&event.recordType!=='announcement'&&event.endDate<content.asOf.slice(0,event.endDate.length));
const organized=historical.filter(event=>event.recordType!=='program'&&(event.participation==='host'||event.participation==='co-organizer'));
const base=config.base;
const origin=process.env.TEST_BASE_URL||'http://127.0.0.1:4173';
const retired=['research/','research/rain-fog-perception/','research/localization-integrity/','research/port-autonomy/','research/fiber-optic-gyroscope/','research/robust-uav-control/','research/savlink/','news/rayvatek-uav-industry-visit-2026/'];

/** Former 關於中心 sub-pages: same merged page; with JS they move to this anchor on /about/. */
const aboutAliases:Record<string,string>={'about/people/':'#director','about/facilities/':'#facilities'};
/** Open a site path (relative to base, e.g. 'en/about/people/') and wait for an About alias to settle on its anchor. */
async function visit(page:import('@playwright/test').Page,path:string){
 const response=await page.goto(base+path);
 const anchor=aboutAliases[path.replace(/^en\//,'')];
 if(anchor)await page.waitForURL(url=>url.pathname===base+(path.startsWith('en/')?'en/':'')+'about/'&&url.hash===anchor);
 return response;
}

test.beforeEach(async({page})=>{await page.clock.setFixedTime(new Date(content.asOf+'T08:00:00Z'));});

test('四十二個公開路徑直連與重新整理，舊研究路徑及未知頁回應404',async({page,request})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 expect(config.routes).toHaveLength(42);
 for(const route of config.routes){
  const res=await visit(page,route.slice(1));expect(res?.status()).toBe(200);
  await expect(page.locator('main h1')).toHaveCount(1);await page.reload();await expect(page.locator('main')).toBeVisible();
 }
 expect(errors).toEqual([]);
 for(const route of [...retired,...retired.map(r=>'en/'+r),'missing-page/','en/missing-page/']){
  const res=await request.get(base+route);expect(res.status(),route).toBe(404);expect(await res.text()).toContain(route.startsWith('en/')?'Page not found':'找不到頁面');
 }
 await page.goto(base+'research/');await page.getByRole('link',{name:'返回首頁',exact:true}).click();await expect(page).toHaveURL(origin+base);
});

test('首頁四種寬度及手機七入口、鍵盤焦點與目前頁',async({page})=>{
 await mkdir('.local/screenshots',{recursive:true});
 for(const width of [360,768,1280,1440]){
  await page.setViewportSize({width,height:1000});await page.goto(base);
  await page.locator('.home-hero__media img').evaluate((el:HTMLImageElement)=>el.decode());
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
  await page.screenshot({path:`.local/screenshots/home-${width}.png`,fullPage:true});
  await page.screenshot({path:`.local/screenshots/home-viewport-${width}.png`});
 }
 await page.setViewportSize({width:360,height:800});await page.goto(base);
 await page.keyboard.press('Tab');await expect(page.getByRole('link',{name:'跳至主要內容'})).toBeFocused();
 await page.keyboard.press('Enter');await expect(page.locator('main')).toBeFocused();
 // 手機：頁首單列（品牌＋選單按鈕），選單是精簡單欄：六個入口與語言切換
 await expect(page.getByRole('navigation',{name:'主要導覽'})).toBeHidden();
 const trigger=page.getByRole('button',{name:'開啟選單'});await expect(trigger).toBeVisible();
 expect(await page.locator('.site-header').evaluate(e=>e.getBoundingClientRect().height)).toBeLessThanOrEqual(72);
 await trigger.click();
 const nav=page.getByRole('navigation',{name:'手機導覽'});await expect(nav.getByRole('link')).toHaveCount(6);
 const xs=await nav.getByRole('link').evaluateAll(links=>links.map(l=>Math.round(l.getBoundingClientRect().left)));expect(new Set(xs).size).toBe(1);
 for(const link of await nav.getByRole('link').all())expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
 await expect(page.getByRole('dialog').locator('.language-switch')).toBeVisible();
 await expect(nav).not.toContainText('研究與成果');await expect(nav).not.toContainText('國際交流');
 // 再按一次按鈕、Esc、點選單外都會收起
 await page.getByRole('button',{name:'關閉選單'}).click();await expect(nav).toBeHidden();
 await trigger.click();await page.keyboard.press('Escape');await expect(nav).toBeHidden();
 await trigger.click();await page.mouse.click(180,700);await expect(nav).toBeHidden();await expect(page).toHaveURL(new RegExp(base+'(#main)?$'));
 await trigger.click();await nav.getByRole('link',{name:'研究計畫'}).click();await expect(page).toHaveURL(new RegExp('/collaboration/projects/$'));
 await expect(nav).toBeHidden();
 await trigger.click();await expect(nav.locator('a[aria-current="page"]')).toHaveText('研究計畫');
 expect((await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa']).analyze()).violations).toEqual([]);
 await page.goto(base+'international/');await trigger.click();await expect(nav.locator('a[aria-current="page"]')).toHaveText('最新消息');
});

test('平板與小筆電是上方橫列主選單：寬時單列，窄時為頁首第二列，不溢出',async({page})=>{
 const check=async(prefix:string,width:number,horizontal:boolean)=>{
  await page.setViewportSize({width,height:800});await page.goto(base+prefix);
  const nav=page.locator('.desktop-nav');
  await expect(nav).toBeVisible();await expect(page.locator('.menu-trigger')).toBeHidden();
  if(horizontal){
   await expect(nav).toBeVisible();await expect(page.locator('.header-contact')).toBeVisible();
   await expect(nav.locator('.primary-nav-list>li:visible')).toHaveCount(5);
   // 每個項目單行、觸控高度至少44px
   // 主選單只有單層連結：沒有下拉子選單
   await expect(nav.locator('button,[aria-haspopup],[aria-expanded]')).toHaveCount(0);
   for(const item of await nav.locator('.primary-nav-list>li>a:visible').all()){
    const box=await item.boundingBox();expect(box!.height,`${prefix} ${width}`).toBeGreaterThanOrEqual(44);expect(box!.height).toBeLessThan(60);
   }
  }else{
   // 第二列：聯絡我們併入主選單，選單在品牌下方、不需左右捲動
   await expect(page.locator('.header-contact')).toBeHidden();
   await expect(nav.locator('.primary-nav-list>li:visible')).toHaveCount(6);
   const below=await page.evaluate(()=>document.querySelector('.desktop-nav')!.getBoundingClientRect().top>=document.querySelector('.brand')!.getBoundingClientRect().bottom-1);expect(below,`${prefix} ${width}`).toBe(true);
   expect(await nav.locator('ul').evaluate(e=>e.scrollWidth<=e.clientWidth)).toBe(true);
   for(const item of await nav.locator('.primary-nav-list>li>a').all())expect((await item.boundingBox())!.height).toBeGreaterThanOrEqual(40);
  }
  const fit=await page.locator('.site-header__inner').evaluate(inner=>{
   const bounds=inner.getBoundingClientRect();
   const boxes=[...inner.querySelectorAll<HTMLElement>('.brand,.desktop-nav .primary-nav-list>li,.language-switch--header a,.header-contact')].filter(e=>e.getClientRects().length).map(e=>e.getBoundingClientRect());
   const overlap=boxes.some((a,i)=>boxes.some((b,j)=>j>i&&a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1));
   return {overlap,inside:boxes.every(b=>b.left>=bounds.left-1&&b.right<=bounds.right+1&&b.top>=0&&b.bottom<=(inner.parentElement as HTMLElement).getBoundingClientRect().bottom+1),height:(inner.parentElement as HTMLElement).getBoundingClientRect().height};
  });
  expect(fit.overlap,`${prefix} ${width} 重疊`).toBe(false);expect(fit.inside,`${prefix} ${width} 超出頁首`).toBe(true);
  expect(fit.height).toBeLessThanOrEqual(horizontal?80:170);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${prefix} ${width}`).toBe(true);
 };
 for(const width of [860,900,1024,1180,1440])await check('',width,true);
 for(const width of [601,768,859])await check('',width,false);
 for(const width of [1024,1180,1440])await check('en/',width,true);
 for(const width of [601,768,860,900,1023])await check('en/',width,false);
});

test('交流年份篩選、消息分類空結果重設與共用詳細網址',async({page})=>{
 await page.goto(base+'international/');await expect(page.locator('.event-row')).toHaveCount(11);
 const views=page.getByRole('navigation',{name:'消息分類'});
 await expect(views.locator('a[aria-current="page"]')).toHaveText('國際交流');
 await expect(page.locator('.desktop-nav a[aria-current="page"]')).toHaveText('最新消息');
 await page.getByRole('button',{name:'2024',exact:true}).click();await expect(page.locator('.event-row')).toHaveCount(3);
 await expect(page.getByRole('button',{name:'2024',exact:true})).toHaveAttribute('aria-pressed','true');
 const forumLink=await page.locator('.event-row__link[href$="/news/taiwan-us-unmanned-vehicle-forum-2024/"]').getAttribute('href');
 await page.getByRole('button',{name:'2026',exact:true}).click();await expect(page.locator('.event-row')).toHaveCount(7);
 await page.getByRole('button',{name:'全部年份',exact:true}).click();await expect(page.locator('.event-row')).toHaveCount(11);
 await views.getByRole('link',{name:'全部消息'}).click();await expect(page).toHaveURL(new RegExp('/news/$'));
 await expect(page.locator('.event-row')).toHaveCount(11);
 expect(await page.locator(`.event-row a[href="${forumLink}"]`).count()).toBe(1);
 await page.goto(base+'news/?year=2019');await expect(page.getByText('目前沒有符合的內容')).toBeVisible();
 await page.getByRole('button',{name:'查看全部內容'}).click();await expect(page.locator('.event-row')).toHaveCount(11);
 await expect(page).toHaveURL(new RegExp('/news/$'));
 await expect(page.getByRole('link',{name:'立即報名'})).toHaveCount(0);
});

test('雙語首頁依建置日期呈現實績與完整依據，停用JS仍可閱讀與開啟',async({page,browser})=>{
 test.setTimeout(90000);
 const sorted=[...content.events].sort((a:News,b:News)=>b.date.localeCompare(a.date));
 const isPhoto=(file?:string)=>Boolean(file&&content.media.find((m:{file:string;kind:string})=>m.file===file)?.kind==='photo');
 const lead=sorted.find((e:News)=>isPhoto(e.image))??sorted[0];
 const rows=sorted.filter((e:News)=>e!==lead).slice(0,3);
 const latest=[lead,...rows];
 for(const locale of ['zh','en']){
  await page.goto(base+(locale==='en'?'en/':''));
  const impact=page.locator('#center-impact');
  await expect(impact.locator('[data-impact="organized"]')).toHaveText(String(organized.length));
  await expect(impact.locator('[data-impact="records"]')).toHaveText(String(historical.length));
  await expect(impact.locator('[data-impact="years"]')).toHaveText('2024–2026');
  await expect(impact.locator('[data-impact="projects"]')).toHaveText(String(content.projects.length));
  await expect(impact).toContainText(String(content.institution.foundingYear));
  await expect(impact).toContainText(locale==='en'?'Figures cover historical records':'統計範圍為本站已收錄的歷史紀錄');
  // 首頁五段：大卡為最新一筆有照片的活動，其餘依日期取三筆；每筆活動只出現一次
  await expect(page.locator('.home-news__lead .home-news__lead-link')).toHaveAttribute('href',new RegExp(`/news/${lead.slug}/$`));
  await expect(page.locator('.home-news__lead img')).toHaveClass(/is-photo/);
  expect(await page.locator('.home-news .event-list .event-row__link').evaluateAll(links=>links.map(a=>(a as HTMLAnchorElement).getAttribute('href')))).toEqual(rows.map((e:News)=>base+(locale==='en'?'en/':'')+`news/${e.slug}/`));
  for(const event of content.events as News[]){
   const count=await page.locator(`main a[href$="/news/${event.slug}/"]`).count();
   expect(count,event.slug).toBe(latest.some(e=>e.slug===event.slug)?1:0);
  }
  await expect(page.locator('main .card-grid--4 .card')).toHaveCount(content.missions.length);
  await expect(page.locator('main a[href$="/collaboration/projects/"]')).toHaveCount(1);
  expect(await impact.evaluate(e=>Boolean(e.compareDocumentPosition(document.querySelector('#home-missions-heading')!)&Node.DOCUMENT_POSITION_FOLLOWING))).toBe(true);
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.locator('.home-hero__actions').getByRole('link',{name:locale==='en'?'News':'最新消息',exact:true}).click();
  await expect(page).toHaveURL(new RegExp((locale==='en'?'/en':'')+'/news/$'));await page.goBack();
  for(const width of [360,768,1280,1440]){
   await page.setViewportSize({width,height:1000});await page.goto(base+(locale==='en'?'en/':''));
   await impact.locator('img').evaluateAll(async images=>{await Promise.all(images.map(image=>{const img=image as HTMLImageElement;img.loading='eager';return img.decode();}));});
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
   const audit=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa']).analyze();expect(audit.violations).toEqual([]);
   const small=await impact.evaluate(element=>{
    const found:string[]=[];const walker=document.createTreeWalker(element,NodeFilter.SHOW_TEXT);let node:Node|null;
    while((node=walker.nextNode())){const parent=node.parentElement;if(!parent||!node.textContent?.trim()||parent.closest('[aria-hidden="true"]')||!parent.getClientRects().length)continue;if(parseFloat(getComputedStyle(parent).fontSize)<14)found.push(node.textContent.trim());}
    return found;
   });expect(small).toEqual([]);
   await page.locator('html').evaluate(element=>{element.style.fontSize='125%';});
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  }
 }
 const context=await browser.newContext({javaScriptEnabled:false});
 try{
  const staticPage=await context.newPage();await staticPage.goto(origin+base+'en/');
  await expect(staticPage.locator('[data-impact="records"]')).toHaveText(String(historical.length));
  await staticPage.locator('.home-news a[href*="university-of-guam-exchange-2026"]').click();
  await expect(staticPage.locator('main h1')).toHaveText('University of Guam Exchange Visit');
 }finally{await context.close();}
});

test('十一篇紀錄都有完整正文、角色、可讀議程與正確活動照片',async({page})=>{
 await mkdir('.local/screenshots',{recursive:true});
 for(const event of content.events){
  await page.goto(base+`news/${event.slug}/`);
  await expect(page.locator('.article-prose>section')).toHaveCount(event.sections.length);
  await expect(page.locator('.event-facts')).toContainText(event.centerRole);
  await expect(page.locator('.event-facts')).toContainText(event.recordType==='announcement'?'活動預告':event.endDate>=content.asOf?'活動資訊':event.recordType==='program'?'歷史議程':'活動回顧');
  if(event.agenda.length){
   const agenda=page.locator('.event-agenda');
   await expect(agenda.locator('details')).toHaveCount(0);
   await expect(agenda.locator('li')).toHaveCount(event.agenda.length);await expect(agenda.locator('li').last()).toBeVisible();
  }
  await expect(page.getByRole('navigation',{name:'本頁目錄'}).locator('a')).toHaveCount(1+event.sections.length+(event.agenda.length?1:0)+(event.resources.length?1:0)+(event.gallery.length?1:0));
  await expect(page.locator('.event-return a')).toHaveAttribute('href',base+'news/');
  if(event.image)await expect(page.locator('.event-media img')).toHaveAttribute('src',base+event.image);
  else await expect(page.locator('.event-topic-cover')).toContainText('議題示意');
  await expect(page.locator('.gallery-grid .media')).toHaveCount(event.gallery.length);
 }
 await page.goto(base+'news/university-of-guam-exchange-2026/');
 await expect(page.locator('.article-prose')).toContainText('關島經濟發展局');
 await page.screenshot({path:'.local/screenshots/guam-desktop.png',fullPage:true});
 await page.setViewportSize({width:360,height:900});await page.screenshot({path:'.local/screenshots/guam-mobile.png',fullPage:true});
 await page.goto(base+'news/taiwan-us-unmanned-vehicle-forum-2024/');await expect(page.locator('.gallery-grid')).toContainText('參展單位');
 await page.screenshot({path:'.local/screenshots/forum-mobile.png',fullPage:true});
});

test('課程方向及聯絡信箱可讀可用',async({page})=>{
 for(const language of ['','en/']){
  await page.goto(base+language+'education/');
  await expect(page.locator('.training-tracks .card')).toHaveCount(2);
  await expect(page.locator('main')).not.toContainText(/依公告辦理|計畫書撰寫中|Subject to announcement/);
  // 桌機六個課程模組直接展開：不需點擊即可看到技術重點與實作項目，也不顯示收合按鈕
  const modules=page.locator('#modules .module');await expect(modules).toHaveCount(6);
  await expect(page.locator('#modules summary').first()).toBeHidden();
  for(const module of await modules.all()){
   await expect(module.locator('.module__focus li')).toHaveCount(3);
   await expect(module.locator('.module__focus li').last()).toBeVisible();await expect(module.locator('.module__exercise p')).toBeVisible();
  }
  await expect(page.locator('#related .event-row')).toHaveCount(3);
 }
 // 手機寬度：課程模組先顯示名稱與摘要，技術重點收合，點開後可見
 await page.setViewportSize({width:390,height:844});
 await page.goto(base+'education/');
 const first=page.locator('#modules .module').first();
 await expect(first.locator('.module__intro')).toBeVisible();
 await expect(first.locator('.module__focus')).toBeHidden();
 await first.locator('summary').click();
 await expect(first.locator('.module__focus li').last()).toBeVisible();
 await page.setViewportSize({width:1280,height:800});
 await page.goto(base+'contact/');await expect(page.locator('main').getByRole('link',{name:'kangli@ntu.edu.tw'})).toHaveAttribute('href','mailto:kangli@ntu.edu.tw');
});

test('新增歷史活動的報告角色、日期與海報呈現正確',async({page})=>{
 await page.goto(base+'international/');await page.getByRole('button',{name:'2024',exact:true}).click();
 const conference=page.locator('.event-row').filter({has:page.getByRole('heading',{name:'2024 第七屆人工智慧與法律國際學術研討會',exact:true})});
 await expect(conference).toContainText('主任報告・依議程');await conference.locator('.event-row__link').click();
 await expect(page.locator('.event-facts')).toContainText('歷史議程');await expect(page.locator('.event-facts')).not.toContainText('活動回顧');
 await expect(page.locator('.event-facts')).toContainText('中心未列主辦單位');await expect(page.locator('.event-topic-cover')).toContainText('AI & LAW');
 await expect(page.locator('.event-agenda li')).toHaveCount(11);
 await expect(page.locator('.event-agenda li').filter({hasText:'10:55–12:20'})).toContainText('李綱主任');
 await page.goto(base+'news/pqc-automotive-cybersecurity-2024/');
 await expect(page.locator('.event-facts')).toContainText('2024.11.07');await expect(page.locator('.event-facts')).toContainText('共同主辦');
 await expect(page.locator('.event-agenda .agenda-time')).toHaveText(['10:00–10:10','10:10–11:00','11:00–11:15','11:15–11:45','11:45–12:15']);
 await expect(page.locator('.event-media figcaption')).toContainText('不代表目前開放報名');
 const poster=page.locator('.event-media img');await expect(poster).toHaveClass(/is-figure/);
 expect(await poster.evaluate(e=>getComputedStyle(e).objectFit)).toBe('contain');expect(await poster.evaluate(e=>getComputedStyle(e).maxHeight)).toBe('none');
 await expect(page.locator('.resources a[href*="accupass"]')).toHaveCount(0);
 await page.locator('.language-switch').getByRole('link',{name:'EN',exact:true}).click();
 await expect(page.locator('.event-media figcaption')).toContainText('historical');
 await page.goto(base+'en/news/ai-law-generative-ai-conference-2024/');await expect(page.locator('.event-facts')).toContainText('Historical program');
});

test('中心主任、組織架構及實體設備來源各自清楚',async({page})=>{
 await page.goto(base+'about/');const director=page.getByRole('article',{name:'現任中心主任介紹'});
 await expect(director.getByRole('heading',{name:'李綱',exact:true})).toBeVisible();
 await expect(director).toContainText('加州大學柏克萊分校機械工程博士（2009）');
 // 背景、兩段經歷與外部連結收在預設關閉的「完整學經歷」
 const more=director.locator('details.director__more');await expect(more).not.toHaveAttribute('open','');
 await expect(more.getByRole('link',{name:'工學院・115 學年度主管名冊'})).toBeHidden();
 await more.locator('summary').click();
 await expect(more.getByRole('link',{name:'工學院・115 學年度主管名冊'})).toHaveAttribute('href',/www\.eng\.ntu\.edu\.tw/);
 await expect(page.locator('#organization')).toContainText('由主任統籌業務推動');
 await expect(page.locator('#organization a[href*="設置辦法"]')).toHaveCount(1);
 await expect(page.locator('#facilities')).toContainText('中心目前多數實體設備來自臺大機械工程學系智慧型載具與機電整合實驗室');
 await expect(page.locator('#facilities a[href*="/research/"]')).toHaveCount(0);
 for(const language of ['','en/']){
  await page.goto(base+language+'about/');
  await expect(page.locator('.director__portrait img')).toHaveAttribute('src',base+'assets/director-kang-li.webp');
  await expect(page.locator('.portrait-credit')).toContainText(language?'provided by the Center':'中心提供');
  await expect(page.locator('.director-experience')).toContainText('Berkeley DeepDrive');
  await expect(page.locator('.director-experience')).toContainText('2019–2023');
  expect(await page.locator('.director__portrait img').evaluate(async(image:HTMLImageElement)=>{image.loading='eager';await image.decode();return image.naturalWidth;})).toBe(492);
  await expect(page.locator('.advisory-current tbody tr')).toHaveCount(17);
  await expect(page.locator('.advisory-current thead th[scope="col"]')).toHaveCount(3);
  await expect(page.locator('.advisory-current tbody th[scope="row"]')).toHaveCount(17);
  await expect(page.locator('.advisory-ex-officio')).toHaveCount(0);
  await expect(page.locator('[data-team-member]')).toHaveCount(4);
  // 中心成員只列姓名與身分：無照片、無學經歷、無空白預留
  await expect(page.locator('#center-members img,#center-members h4')).toHaveCount(0);
  for(const member of content.teamMembers as Array<{id:string;role?:string}>){
   const item=page.locator(`[data-team-member="${member.id}"]`);
   await expect(item.locator('[data-person-name]')).toHaveCount(1);await expect(item.locator('p')).toHaveCount(member.role?1:0);
  }
  // 諮詢委員直接展開：姓名、單位職稱與當然委員備註皆可見
  await expect(page.locator('.advisory-current button,.advisory-current summary')).toHaveCount(0);
  const dean=page.locator('.advisory-current [data-member="wu-tzong-lin"]');
  await expect(dean).toContainText(language?'Ex officio member':'當然委員');await expect(dean.locator('td').first()).toBeVisible();
  await expect(page.locator('#advisory-committee')).not.toContainText(/Convener|召集人/);
  const former=page.locator('.advisory-former');await former.locator('summary').click();
  await expect(former.locator('tbody tr')).toHaveCount(2);await expect(former).toContainText('2026-06-30');
  expect(await page.locator('main').innerText()).not.toMatch(/@|住址|Email:|簽新聘|簽縮減/);
  await expect(page.locator('#equipment-avl img')).toHaveCount(2);
  await expect(page.locator('#equipment-avl')).toContainText('HBM');
  await expect(page.locator('#vehicle-platforms [data-platform]')).toHaveCount(3);
 }
});

test('研究計畫全部展開並由資料計算概覽，產學合作摘要連到各計畫',async({page})=>{
 const projects=content.projects as Array<{id:string;status:string;summary?:string}>;
 for(const language of ['','en/']){
  await page.goto(base+language+'collaboration/projects/');
  await expect(page.locator('[data-project]')).toHaveCount(projects.length);
  // 單一清單：不依團隊分段，也沒有頁內目錄
  await expect(page.locator('.project-list')).toHaveCount(1);await expect(page.locator('.page-body h2')).toHaveCount(0);await expect(page.locator('.page-toc')).toHaveCount(0);
  await expect(page.locator('main details,main summary')).toHaveCount(0);
  await expect(page.locator('[data-project-stat="total"]')).toHaveText(String(projects.length));
  for(const status of ['ongoing','completed','historical']){
   const count=projects.filter(p=>p.status===status).length;
   await expect(page.locator(`[data-project-stat="${status}"]`)).toHaveCount(count?1:0);
   if(count)await expect(page.locator(`[data-project-stat="${status}"]`)).toHaveText(String(count));
  }
  for(const project of projects.filter(p=>p.summary))await expect(page.locator(`[data-project="${project.id}"] .project__summary`)).toBeVisible();
  await expect(page.locator('.breadcrumb li')).toHaveCount(2);
  await page.goto(base+language+'collaboration/');
  const links=page.locator('#projects .project-summary__link');await expect(links).toHaveCount(projects.length);
  await expect(page.locator('#related .event-row')).toHaveCount(3);
  await links.first().click();await expect(page).toHaveURL(new RegExp('/collaboration/projects/#project-'));
  await page.goto(base+language+'contact/');
  await expect(page.locator('main')).not.toContainText(/地址|電話|Address|Phone/);
 }
});

test('關於中心單頁：錨點列、舊子頁網址轉到錨點、頁首無子選單與無JS閱讀',async({page,browser})=>{
 const sections=['overview','mission','director','organization','advisory-committee','facilities','timeline'];
 for(const language of ['','en/']){
  await page.setViewportSize({width:1440,height:1000});await page.goto(base+language+'about/');
  // 三頁合併為一頁：七個全寬區塊依序排列，不再有連結面板、頁內側欄目錄或分頁
  expect(await page.locator('main section.section[id]').evaluateAll(nodes=>nodes.map(n=>n.id))).toEqual(sections);
  await expect(page.locator('main h1')).toHaveText(language?'About':'關於中心');
  await expect(page.locator('#explore,.about-panel,.page-toc,.about-tabs')).toHaveCount(0);
  await expect(page.locator('#timeline .timeline__link')).toHaveCount(content.events.length);
  await expect(page.locator('#timeline .timeline__year')).toHaveCount(1+new Set((content.events as News[]).map(e=>e.date.slice(0,4))).size);
  await expect(page.locator('#overview dd').first()).toHaveText(String(content.institution.foundingYear));
  await expect(page.locator('#overview .stat-list dd')).toHaveCount(5);
  await expect(page.locator('#mission .feature-columns>li')).toHaveCount(content.missions.length);
  // 標題層級連續
  const levels=await page.locator('main :is(h1,h2,h3,h4,h5,h6)').evaluateAll(nodes=>nodes.map(n=>Number(n.tagName[1])));
  levels.forEach((level,i)=>{if(i)expect(level-levels[i-1]).toBeLessThanOrEqual(1);});
  // 頁首：關於中心是單一連結，沒有下拉子選單
  const nav=page.locator('.desktop-nav');
  await expect(nav.locator('button,[aria-haspopup],[aria-expanded],.nav-submenu-panel')).toHaveCount(0);
  await expect(nav.locator('a[aria-current="page"]')).toHaveAttribute('href',base+language+'about/');
  // 錨點列：七個頁內連結、sticky，跳到錨點時標題不被頁首與錨點列遮住，目前區塊標示 aria-current="location"
  const anchors=page.getByRole('navigation',{name:language?'On this page':'本頁目錄'});
  expect(await anchors.locator('a').evaluateAll(links=>links.map(a=>a.getAttribute('href')))).toEqual(sections.map(id=>'#'+id));
  expect(await anchors.evaluate(e=>getComputedStyle(e).position)).toBe('sticky');
  await page.emulateMedia({reducedMotion:'reduce'});
  for(const id of ['director','advisory-committee','facilities']){
   await anchors.locator(`a[href="#${id}"]`).click();await expect(page).toHaveURL(new RegExp(`#${id}$`));
   await expect(anchors.locator('a[aria-current="location"]')).toHaveAttribute('href','#'+id);
   const gap=await page.evaluate(i=>document.querySelector(`#${i} h2`)!.getBoundingClientRect().top-document.querySelector('.about-anchors')!.getBoundingClientRect().bottom,id);
   expect(gap,id).toBeGreaterThanOrEqual(0);
  }
  await expect(anchors.locator('a[aria-current]')).toHaveCount(1);
  expect((await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa']).analyze()).violations).toEqual([]);
  // 舊子頁網址：同一頁（同一個 h1），有 JS 時轉到對應錨點；片段保留
  for(const [old,anchor] of [['about/people/','#director'],['about/facilities/','#facilities'],['about/people/#advisory-committee','#advisory-committee'],['about/facilities/#equipment-avl','#equipment-avl'],['about/facilities/#research-foundation','#facilities']]){
   await page.goto(base+language+old);await expect(page).toHaveURL(origin+base+language+'about/'+anchor);
   await expect(page.locator('main h1')).toHaveText(language?'About':'關於中心');
  }
  // 窄螢幕：錨點列可橫向捲動且不撐出頁面，表格改為逐列堆疊；手機選單的關於中心是單一連結
  await page.setViewportSize({width:360,height:800});await page.goto(base+language+'about/');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  expect(await anchors.locator('ul').evaluate(e=>e.scrollWidth>e.clientWidth&&getComputedStyle(e).overflowX==='auto')).toBe(true);
  const member=page.locator('.advisory-current tbody tr').first();
  expect(await member.evaluate(e=>getComputedStyle(e).display)).toBe('block');
  for(const link of await anchors.locator('a').all())expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await page.getByRole('button',{name:language?'Open menu':'開啟選單'}).click();
  const mainNav=page.getByRole('navigation',{name:language?'Mobile navigation':'手機導覽'});
  await expect(mainNav.getByRole('link')).toHaveCount(6);await expect(mainNav.locator('button')).toHaveCount(0);
  await expect(mainNav.locator('a[aria-current="page"]')).toHaveAttribute('href',base+language+'about/');
  await page.keyboard.press('Escape');await expect(mainNav).toBeHidden();
  // 手機諮詢委員先列 6 位，「顯示全部」後列出完整名單
  const rows=page.locator('.advisory-current tbody tr');const total=await rows.count();
  await expect(page.locator('.advisory-current tbody tr:visible')).toHaveCount(6);
  await page.locator('#advisory-committee .list-toggle').click();await expect(page.locator('.advisory-current tbody tr:visible')).toHaveCount(total);
  expect((await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa']).analyze()).violations).toEqual([]);
 }
 // 沒有 JavaScript：舊網址直接呈現完整合併頁，錨點列是一般頁內連結
 const context=await browser.newContext({javaScriptEnabled:false});
 try{
  const staticPage=await context.newPage();
  for(const language of ['','en/']){
   for(const old of ['about/people/','about/facilities/']){
    await staticPage.goto(origin+base+language+old);await expect(staticPage).toHaveURL(origin+base+language+old);
    await expect(staticPage.locator('main h1')).toHaveText(language?'About':'關於中心');
    await expect(staticPage.locator('main section.section[id]')).toHaveCount(sections.length);
    await expect(staticPage.locator('.advisory-current tbody tr')).toHaveCount(17);
    await expect(staticPage.locator('#vehicle-platforms [data-platform]')).toHaveCount(3);await expect(staticPage.locator('#equipment-avl img')).toHaveCount(2);
   }
   await staticPage.locator('.about-anchors a[href="#advisory-committee"]').click();
   await expect(staticPage).toHaveURL(origin+base+language+'about/facilities/#advisory-committee');
   await expect(staticPage.locator('.about-anchors a[aria-current]')).toHaveCount(0);
  }
 }finally{await context.close();}
});

test('四十二頁WCAG AA與降低動畫設定',async({page})=>{
 test.setTimeout(120000);
 for(const route of config.routes){
  await visit(page,route.slice(1));const results=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
  expect(results.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),route).toEqual([]);
 }
 await page.emulateMedia({reducedMotion:'reduce'});expect(await page.locator('html').evaluate(e=>getComputedStyle(e).scrollBehavior)).toBe('auto');
});

for(const width of [360,768,1280,1440])test(`四十二頁於 ${width}px 無橫向溢出且圖片正常`,async({page})=>{
 test.setTimeout(90000);await page.setViewportSize({width,height:900});
 for(const route of config.routes){
  await visit(page,route.slice(1));expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),route).toBe(true);
  await page.locator('img').evaluateAll(async imgs=>{await Promise.all(imgs.map(el=>{const img=el as HTMLImageElement;img.loading='eager';return img.decode();}));});
  expect(await page.locator('img').evaluateAll(imgs=>imgs.every(i=>(i as HTMLImageElement).naturalWidth>0)),route).toBe(true);
 }
 await mkdir('.local/screenshots',{recursive:true});await page.goto(base+'international/');
 await page.locator('img').evaluateAll(async imgs=>{await Promise.all(imgs.map(el=>{const img=el as HTMLImageElement;img.loading='eager';return img.decode();}));});
 await page.screenshot({path:`.local/screenshots/international-${width}.png`,fullPage:true});
});

test('沒有JavaScript仍能閱讀活動、展開議程與查看完整照片',async({browser})=>{
 const context=await browser.newContext({javaScriptEnabled:false});
 try{
  const page=await context.newPage();await page.goto(origin+base+'news/taiwan-us-unmanned-vehicle-forum-2024/');
 await expect(page.getByRole('heading',{level:1})).toContainText('2024 台美國際無人載具科技及應用論壇');
  await expect(page.locator('.article-prose>section')).toHaveCount(4);
  await expect(page.locator('.event-agenda li').last()).toBeVisible();
  await expect(page.locator('.event-media').getByRole('link',{name:'檢視完整圖片'})).toHaveAttribute('href',base+'assets/event-forum-2024-main.webp');
  await page.goto(origin+base+'news/taiwan-defense-tech-hackathon-2026/');
  await expect(page.locator('.event-agenda li')).toHaveCount(17);await expect(page.locator('.event-agenda li').last()).toBeVisible();
  for(const language of ['','en/']){
   await page.goto(origin+base+language+'education/');
   await expect(page.locator('#modules .module')).toHaveCount(6);
   const module=page.locator('#modules .module').first();
   await expect(module.locator('.module__focus li')).toHaveCount(3);await expect(module.locator('p').last()).toBeVisible();
   await expect(page.locator('#validation .step-list>li')).toHaveCount(3);
   await page.goto(origin+base+language+'collaboration/');
   await expect(page.locator('#process .step-list>li')).toHaveCount(4);
   await page.locator('#prepare a[href$="/contact/#inquiry"]').click();
   await expect(page).toHaveURL(origin+base+language+'contact/#inquiry');
   await expect(page.locator('.inquiry-preparation>li')).toHaveCount(4);
   // 常見問題直接展開為問答清單
   await expect(page.locator('#faq details')).toHaveCount(0);
   await expect(page.locator('#faq dt')).toHaveCount(4);await expect(page.locator('#faq dd').last()).toBeVisible();
   await expect(page.locator('.contact-channels a[href="mailto:kangli@ntu.edu.tw"]')).toBeVisible();
  }
 }finally{await context.close();}
});

test('全站可見文字至少14px，主要正文與字級放大後仍可閱讀',async({page})=>{
 test.setTimeout(90000);
 for(const width of [360,1440]){
  await page.setViewportSize({width,height:1000});
  for(const route of config.routes){
   await visit(page,route.slice(1));
   const small=await page.evaluate(()=>{
    const found:string[]=[];const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    let node:Node|null;
    while((node=walker.nextNode())){
     const parent=node.parentElement;
     if(!parent||!node.textContent?.trim()||parent.closest('[aria-hidden="true"],.sr-only,script,style'))continue;
     const style=getComputedStyle(parent);
     if(style.visibility==='hidden'||!parent.getClientRects().length)continue;
     if(parseFloat(style.fontSize)<14)found.push(`${parent.tagName}.${parent.className}: ${style.fontSize}: ${node.textContent.trim().slice(0,35)}`);
    }
    return found;
   });
   expect(small,`${width}px ${route}`).toEqual([]);
   const paragraphs=page.locator('.page-section p:not(.event-row p),.event-row__summary,.home-hero__lead,.home-news__summary,.card__body p,.page-header__lead,.module li,.step-list p,.scope-item p,.faq dd,.project__summary,.advisory-table td,.member-list p,.timeline__item p,.check-list li,.about-intro__text p,.about-lead,.director__highlight,.feature-columns p,.director-experience p,.about-org__text,.platform__body p,.avl__text p,.avl__features p');
   expect(await paragraphs.evaluateAll(nodes=>nodes.every(n=>parseFloat(getComputedStyle(n).fontSize)>=16)),`${width}px ${route} 正文`).toBe(true);
  }
 }
 for(const width of [360,1440]){
  await page.setViewportSize({width,height:1000});
  for(const route of ['/','/international/','/news/university-of-guam-exchange-2026/','/about/','/about/people/','/about/facilities/','/education/','/collaboration/','/contact/','/en/','/en/international/','/en/news/university-of-guam-exchange-2026/','/en/about/','/en/about/people/','/en/about/facilities/','/en/education/','/en/collaboration/','/en/contact/']){
   await visit(page,route.slice(1));
   const before=await page.locator('main p').first().evaluate(e=>parseFloat(getComputedStyle(e).fontSize));
   await page.locator('html').evaluate(e=>{e.style.fontSize='125%';});
   expect(await page.locator('main p').first().evaluate(e=>parseFloat(getComputedStyle(e).fontSize))).toBeGreaterThan(before);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${width}px ${route} 125% 字級`).toBe(true);
  }
 }
});

test('時間軸與進場動畫尊重降低動畫，卡片仍可操作',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto(base+'international/');
 await expect(page.locator('.news-year__heading')).toHaveText(['2026','2025','2024']);
 await expect(page.locator('.event-row')).toHaveCount(11);
 const animationCount=await page.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running').length);
 expect(animationCount).toBe(0);
 await page.getByRole('button',{name:'2025',exact:true}).click();
 await page.locator('.event-row__link').click();await expect(page.locator('main h1')).toContainText('供應鏈');
});

test('二十一組中英頁面切換保留同頁，英文正文無漏譯',async({page})=>{
 test.setTimeout(90000);
 for(const route of config.routes.filter((p:string)=>!p.startsWith('/en/'))){
  await visit(page,route.slice(1));
  // 舊關於中心子頁已轉到合併頁錨點，語言切換保留該錨點
  const landed=aboutAliases[route.slice(1)]?'/about/'+aboutAliases[route.slice(1)]:route;
  await page.locator('.language-switch').getByRole('link',{name:'EN',exact:true}).click();
  await expect(page).toHaveURL(origin+base+'en'+landed);
  await expect(page.locator('html')).toHaveAttribute('lang','en');
  const prose=await page.locator('main').evaluate(node=>{const copy=node.cloneNode(true) as HTMLElement;copy.querySelectorAll('[data-person-name][lang=\"zh-Hant\"]').forEach(name=>name.remove());return copy.innerText||copy.textContent||'';});
  expect(prose,route).not.toMatch(/\p{Script=Han}/u);
  await page.locator('.language-switch').getByRole('link',{name:'繁中',exact:true}).click();
  await expect(page).toHaveURL(origin+base+landed.slice(1));
 }
 await page.goto(base+'en/news/university-of-guam-exchange-2026/#gallery');
 await page.locator('.language-switch').getByRole('link',{name:'繁中',exact:true}).click();
 await expect(page).toHaveURL(origin+base+'news/university-of-guam-exchange-2026/#gallery');
 await page.goto(base+'en/');await expect(page.locator('.desktop-nav')).not.toContainText('International Exchange');
 await page.locator('.desktop-nav').getByRole('link',{name:'News',exact:true}).click();await expect(page).toHaveURL(origin+base+'en/news/');
 await page.getByRole('navigation',{name:'News category'}).getByRole('link',{name:'International Exchange',exact:true}).click();
 await expect(page).toHaveURL(origin+base+'en/international/');
 await page.getByRole('button',{name:'2025',exact:true}).click();await expect(page.locator('.event-row')).toHaveCount(1);
 await page.locator('.event-row__link').click();await expect(page.locator('main')).toContainText('Betsy Shieh');
 await expect(page.locator('.agenda-time')).toHaveText(['Topic 1','Topic 2','Topic 3','Topic 4']);
});

test('英文手機主選單與無JS完整專文可閱讀',async({page,browser})=>{
 await page.setViewportSize({width:360,height:900});await page.goto(base+'en/');
 await page.getByRole('button',{name:'Open menu'}).click();
 const nav=page.getByRole('navigation',{name:'Mobile navigation'});await expect(nav.getByRole('link')).toHaveCount(6);
 await nav.getByRole('link',{name:'Education'}).click();await expect(page).toHaveURL(origin+base+'en/education/');
 const context=await browser.newContext({javaScriptEnabled:false});
 try{
  const staticPage=await context.newPage();await staticPage.goto(origin+base+'en/news/university-of-guam-exchange-2026/');
  await expect(staticPage.locator('html')).toHaveAttribute('lang','en');await expect(staticPage.locator('.article-prose>section')).toHaveCount(bilingualContent.en.events.find((event:{slug:string})=>event.slug==='university-of-guam-exchange-2026').sections.length);
  await expect(staticPage.locator('.brand .center-brand__copy')).toContainText('Unmanned Vehicles');
  await expect(staticPage.locator('.brand img')).toHaveAttribute('src',base+'assets/center-icon.png');
  await expect(staticPage.locator('.resources a')).toHaveCount(4);
  await expect(staticPage.locator('main')).toContainText('Guam Economic Development Authority');
  expect(await staticPage.locator('main').innerText()).not.toMatch(/\p{Script=Han}/u);
  await staticPage.locator('.language-switch').getByRole('link',{name:'繁中',exact:true}).click();await expect(staticPage).toHaveURL(origin+base+'news/university-of-guam-exchange-2026/');
 }finally{await context.close();}
});

test('GitHub根404回應英文未知路徑時安全接管',async({page,request})=>{
 const fallback=await(await request.get(base+'404.html')).text();
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error'&&/hydrat|Minified React|did not match/i.test(m.text()))errors.push(m.text());});
 await page.route('**/en/unknown-language-page/',route=>route.fulfill({status:404,contentType:'text/html',body:fallback}));
 await page.goto(base+'en/unknown-language-page/');await expect(page.locator('html')).toHaveAttribute('lang','en');
 await expect(page.locator('main h1')).toHaveText('Page not found');expect(errors).toEqual([]);
 await page.getByRole('link',{name:'Back to home',exact:true}).click();await expect(page).toHaveURL(origin+base+'en/');
});

test('手機版：頁內目錄固定、活動精簡列、首頁卡片直排',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto(base+'education/');
 // 390px 字級：內文 16px、頁面標題約 26px
 expect(await page.locator('.page-section p').first().evaluate(e=>parseFloat(getComputedStyle(e).fontSize))).toBeCloseTo(16,0);
 expect(await page.locator('main h1').evaluate(e=>parseFloat(getComputedStyle(e).fontSize))).toBeGreaterThan(24);
 // 往下捲：單列頁首留著，頁內目錄緊貼在頁首下方
 for(let i=0;i<10;i++){await page.mouse.wheel(0,300);await page.waitForTimeout(50);}
 const toc=page.locator('.page-toc');await expect(toc).toBeVisible();
 await expect(page.getByRole('button',{name:'開啟選單'})).toBeInViewport();
 await expect.poll(async()=>{const header=await page.locator('.site-header').evaluate(e=>e.getBoundingClientRect().bottom);return Math.abs((await toc.boundingBox())!.y-header);}).toBeLessThanOrEqual(2);
 await page.goto(base+'news/');
 const row=page.locator('.event-row').first();
 await expect(row.locator('.event-row__summary')).toBeHidden();
 expect((await row.locator('.event-thumb').boundingBox())!.width).toBeLessThanOrEqual(100);
 await page.goto(base);
 const cards=page.locator('.home-missions .card');
 const xs=await cards.evaluateAll(els=>els.map(e=>Math.round(e.getBoundingClientRect().left)));expect(new Set(xs).size).toBe(1);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(390);
});
