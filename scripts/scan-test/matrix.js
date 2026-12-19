const { chromium } = require('playwright');const {execSync}=require('child_process');const fs=require('fs');
const B='http://localhost:4173/';
(async()=>{
 const b0=await chromium.launch();const c0=await b0.newContext({viewport:{width:900,height:1500},deviceScaleFactor:2});const p0=await c0.newPage();
 await p0.goto(B+'#/makers');await p0.waitForTimeout(500);
 const ids=[...new Set(await p0.evaluate(()=>[...document.querySelectorAll('a[href*="#/maker/"]')].map(a=>a.getAttribute('href').split('/').pop())))].filter(i=>!/rouie|redel/.test(i));
 for(const id of ids){await p0.goto(B+'#/maker/'+id);await p0.waitForTimeout(400);await p0.getByRole('button',{name:/Booth QR/i}).first().click();await p0.waitForTimeout(400);await (await p0.$('[data-athari-qr]')).screenshot({path:`m_${id}.png`});await p0.keyboard.press('Escape');}
 await b0.close();
 let ok=0,n=0;const rows=[];
 for(const id of ids)for(const sc of [0.45,0.65,0.9]){
  execSync(`python3 -c "
from PIL import Image
w,h=640,480
im=Image.open('m_${id}.png').convert('RGB');s=min(w,h)*${sc}/max(im.size);im=im.resize((int(im.width*s),int(im.height*s)))
bg=Image.new('RGB',(w,h),(225,225,225));bg.paste(im,((w-im.width)//2,(h-im.height)//2))
Y,Cb,Cr=bg.convert('YCbCr').split();Cb=Cb.resize((w//2,h//2));Cr=Cr.resize((w//2,h//2))
f=b'FRAME\\n'+Y.tobytes()+Cb.tobytes()+Cr.tobytes()
o=open('cur.y4m','wb');o.write(('YUV4MPEG2 W%d H%d F10:1 Ip A1:1 C420jpeg\\n'%(w,h)).encode())
[o.write(f) for _ in range(30)];o.close()"`);
  const b=await chromium.launch({args:['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--use-file-for-fake-video-capture='+process.cwd()+'/cur.y4m']});
  const c=await b.newContext({viewport:{width:390,height:844},isMobile:true,permissions:['camera']});const p=await c.newPage();
  await p.goto(B);await p.waitForTimeout(300);await p.getByRole('button',{name:/Scan Booth QR/i}).click();
  const hit=await p.waitForURL(new RegExp('#/maker/'+id),{timeout:15000}).then(()=>true).catch(()=>false);
  n++;if(hit)ok++;rows.push(id.slice(0,6)+'@'+sc+':'+(hit?'ok':'FAIL'));await b.close();}
 console.log(ok+'/'+n,rows.join(' '));
 process.exit(ok===n?0:1);
})();
