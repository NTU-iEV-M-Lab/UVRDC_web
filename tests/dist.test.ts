import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp,writeFile,rm,mkdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { checkDist,hasRetiredResearchLink } from '../scripts/dist';

test('官方外部研究資源可連結，站內撤下的研究路徑仍受阻擋',()=>{
 assert.equal(hasRetiredResearchLink('<a href="https://seagrant.uog.edu/research/">Official research</a>'),false);
 for(const href of ['/research/','/UVRDC_web/research/','/UVRDC_web/en/research/','research/localization-integrity/'])assert.equal(hasRetiredResearchLink(`<a href="${href}">Retired</a>`),true);
});
import { projectContent } from '../scripts/content';
import { catalog } from '../content/catalog';
import { releaseConfig } from '../scripts/build';
import verificationFiles from '../content/site-verification.json';

test('指定Google驗證檔須保留原內容，其他HTML仍禁止發布',async()=>{const dir=await mkdtemp(join(tmpdir(),'uvrdc-verification-'));try{
 const name=verificationFiles[0];await writeFile(join(dir,name),'<script>unapproved content</script>');
 await assert.rejects(()=>checkDist(dir,projectContent(catalog),{base:'/',production:false,site:''}),/驗證檔案內容不符/);
 await writeFile(join(dir,name),`google-site-verification: ${name}`);await writeFile(join(dir,'google-unselected.html'),'unselected');
 await assert.rejects(()=>checkDist(dir,projectContent(catalog),{base:'/',production:false,site:''}),/不允許的發布檔案: google-unselected.html/);
}finally{await rm(dir,{recursive:true,force:true});}});
test('未選定檔案不能作為成功產物發布',async()=>{const dir=await mkdtemp(join(tmpdir(),'uvrdc-artifact-'));try{await writeFile(join(dir,'private.docx'),'fixture');await assert.rejects(()=>checkDist(dir,projectContent(catalog),{base:'/',production:false,site:''}),/不允許的發布檔案/);}finally{await rm(dir,{recursive:true,force:true});}});
test('放入 assets 的未選定 JavaScript 也不能冒充建置輸出',async()=>{const dir=await mkdtemp(join(tmpdir(),'uvrdc-assets-'));try{await mkdir(join(dir,'assets'));await writeFile(join(dir,'assets','unselected.js'),'console.log("fixture")');await assert.rejects(()=>checkDist(dir,projectContent(catalog),{base:'/',production:false,site:''}),/未選定的素材/);}finally{await rm(dir,{recursive:true,force:true});}});
test('撤下的研究 HTML 不得混入產物',async()=>{const dir=await mkdtemp(join(tmpdir(),'uvrdc-retired-'));try{await mkdir(join(dir,'research'));await writeFile(join(dir,'research','index.html'),'<main>Retired fixture</main>');await assert.rejects(()=>checkDist(dir,projectContent(catalog),{base:'/',production:false,site:''}),/未登錄的公開路由/);}finally{await rm(dir,{recursive:true,force:true});}});
test('正式發布需要真實網址及相符 base',()=>{assert.throws(()=>releaseConfig({BUILD_MODE:'production'}),/SITE_URL/);assert.throws(()=>releaseConfig({BUILD_MODE:'production',SITE_URL:'https://example.com'}),/有效/);assert.throws(()=>releaseConfig({BUILD_MODE:'production',SITE_URL:'https://uvrdc.ntu.edu.tw/other/',BASE_PATH:'/center/'}),/不一致/);assert.equal(releaseConfig({BUILD_MODE:'preview'}).production,false);});
import { eventsFeed } from '../scripts/events-feed';
import { localizeEnglish } from '../scripts/localize';
test('活動清單提供中英標題、日期與各語言網址，供實驗室網站同步',()=>{
 const zh=projectContent(catalog);const feed=eventsFeed({zh,en:localizeEnglish(zh)},{base:'/UVRDC_web/',production:true,site:'https://ntu-iev-m-lab.github.io/UVRDC_web'});
 assert.equal(feed.events.length,zh.events.length);
 const first=feed.events[0];assert.ok(first.title.zh&&first.title.en&&first.date);
 assert.match(first.url.zh,/^https:\/\/ntu-iev-m-lab\.github\.io\/UVRDC_web\/news\/[a-z0-9-]+\/$/);
 assert.match(first.url.en,/^https:\/\/ntu-iev-m-lab\.github\.io\/UVRDC_web\/en\/news\/[a-z0-9-]+\/$/);
 const imaged=feed.events.find(e=>e.image);assert.ok(imaged);assert.match(imaged.image as string,/^https:\/\/ntu-iev-m-lab\.github\.io\/UVRDC_web\/assets\/[^/]+\.(webp|png|jpg)$/);
 for(const e of feed.events)assert.ok(e.image===null||typeof e.image==='string');
 const bare=eventsFeed({zh:{events:[{...zh.events[0],image:undefined}]},en:{events:[]}},{base:'/UVRDC_web/',production:true,site:'https://x.test/UVRDC_web'});assert.equal(bare.events[0].image,null);
 for(let i=1;i<feed.events.length;i++)assert.ok(feed.events[i-1].date>=feed.events[i].date);
 for(const lang of ['zh','en'] as const)assert.ok(feed.events.some(e=>e.sections[lang].length>0&&e.sections[lang][0].paragraphs.length>0),`sections ${lang}`);
 for(const e of feed.events){
  if(e.image)assert.equal(e.gallery[0].url,e.image);else assert.deepEqual(e.gallery,[]);
  for(const g of e.gallery){assert.match(g.url,/^https:\/\//);assert.ok(g.width>0&&g.height>0);assert.ok(g.alt.zh&&g.caption.zh);}
  const src=zh.events.find(x=>x.slug===e.slug)!;assert.equal(e.gallery.length,new Set([...(src.image?[src.image]:[]),...src.gallery]).size);
 }
 assert.deepEqual(bare.events[0].gallery,[]);
});
