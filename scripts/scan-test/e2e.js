const { chromium } = require('playwright');
const B='http://localhost:4173/';
const args=(f)=>['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--use-file-for-fake-video-capture='+process.cwd()+'/'+f+'.y4m'];
const track=`(()=>{window.__streams=[];const g=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);navigator.mediaDevices.getUserMedia=async(c)=>{const s=await g(c);window.__streams.push(s);return s}})()`;
let fails=0;const ok=(n,c,x='')=>{console.log((c?'PASS ':'FAIL ')+n+(x?'  '+x:''));if(!c)fails++};
async function run(video,fn,lang='en',init){
  const b=await chromium.launch({args:args(video)});const c=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,permissions:['camera']});
  const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
  await p.addInitScript(l=>localStorage.setItem('athari.lang',l),lang);
  if(init)await p.addInitScript(init);
  await p.goto(B);await p.waitForTimeout(500);
  try{await fn(p,errs)}finally{await b.close()}
}
(async()=>{
 // A valid booth code
 await run('booth',async(p,errs)=>{
  await p.addInitScript(track);await p.reload();await p.waitForTimeout(400);
  await p.getByRole('button',{name:/Scan Booth QR/i}).click();
  await p.waitForURL(/#\/maker\/sadu-weaving-madinat-zayed/,{timeout:15000}).catch(()=>{});
  ok('A valid QR opens the right maker',/maker\/sadu-weaving-madinat-zayed/.test(p.url()),p.url());
  await p.waitForTimeout(800);
  ok('A maker saved to My Pass',(await p.evaluate(()=>localStorage.getItem('athari.saved')||'')).includes('sadu-weaving-madinat-zayed'));
  ok('A camera switched off after success',await p.evaluate(()=>(window.__streams||[]).every(s=>s.getTracks().every(t=>t.readyState==='ended'))&&window.__streams.length>0));
  ok('A no page errors',errs.length===0,errs.join('|').slice(0,200));
 });
 // B foreign code rejected
 await run('foreign',async(p)=>{
  await p.getByRole('button',{name:/Scan Booth QR/i}).click();await p.waitForTimeout(3500);
  ok('B foreign QR rejected with message',await p.getByText('not an Athari booth code',{exact:false}).isVisible());
  ok('B still on home, dialog open',/#\/?$|localhost:4173\/$/.test(p.url())&&await p.getByRole('dialog').isVisible());
 });
 // C landing code
 await run('landing',async(p)=>{
  await p.getByRole('button',{name:/Scan Booth QR/i}).click();await p.waitForTimeout(3500);
  ok('C landing QR gets its own message',await p.getByText('home page code',{exact:false}).isVisible());
 });
 // D unknown maker id
 await run('unknown',async(p)=>{
  await p.getByRole('button',{name:/Scan Booth QR/i}).click();await p.waitForTimeout(3500);
  ok('D unknown maker id rejected',await p.getByText('not an Athari booth code',{exact:false}).isVisible());
 });
 // E closing stops camera
 await run('booth',async(p)=>{
  await p.addInitScript(track);await p.reload();await p.waitForTimeout(400);
  await p.getByRole('button',{name:/Scan Booth QR/i}).click();await p.waitForTimeout(400);
  await p.keyboard.press('Escape');await p.waitForTimeout(400);
  ok('E Escape closes dialog and stops camera',await p.evaluate(()=>window.__streams.length>0&&window.__streams.every(s=>s.getTracks().every(t=>t.readyState==='ended'))));
 });
 // F permission denied -> demo fallback
 await run('booth',async(p)=>{
  await p.addInitScript(()=>{navigator.mediaDevices.getUserMedia=()=>Promise.reject(new DOMException('no','NotAllowedError'))});await p.reload();await p.waitForTimeout(400);
  await p.getByRole('button',{name:/Scan Booth QR/i}).click();await p.waitForTimeout(600);
  ok('F denied message shown',await p.getByText('Camera access was blocked',{exact:false}).isVisible());
  await p.getByRole('button',{name:/demo scan/i}).click();await p.waitForTimeout(2500);
  ok('F demo fallback opens a maker',/#\/maker\//.test(p.url()),p.url());
 });
 // G no camera API
 await run('booth',async(p)=>{
  await p.addInitScript(()=>{Object.defineProperty(navigator,'mediaDevices',{value:undefined,configurable:true})});await p.reload();await p.waitForTimeout(400);
  await p.getByRole('button',{name:/Scan Booth QR/i}).click();await p.waitForTimeout(600);
  ok('G unavailable message shown',await p.getByText('camera is not available',{exact:false}).isVisible());
 });
 // H Arabic
 await run('booth',async(p)=>{
  await p.getByRole('button').filter({hasText:'امسح رمز الجناح'}).click();
  await p.waitForURL(/#\/maker\/sadu/,{timeout:15000}).catch(()=>{});
  ok('H Arabic UI scan works',/maker\/sadu-weaving/.test(p.url()),p.url());
 },'ar');
 console.log(fails?`\n${fails} FAILED`:'\nALL PASSED');process.exit(fails?1:0);
})();
