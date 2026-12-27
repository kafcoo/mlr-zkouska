// Otevře stránku v Chromiu bez okna (z instalace Playwright). Používá ho vytahni-data.mjs a kontroly.
import {spawn} from 'child_process';import fs from 'fs';import {globSync} from 'fs';import os from 'os';
export async function open(file,{w=1180,h=900,dark=false}={}){
 const bin=globSync(os.homedir()+'/Library/Caches/ms-playwright/chromium_headless_shell-*/*/chrome-headless-shell').filter(f=>fs.statSync(f).isFile())[0];
 const p=spawn(bin,['--remote-debugging-port=0','--user-data-dir='+fs.mkdtempSync(os.tmpdir()+'/k1-'),'--allow-file-access-from-files']);
 const url=await new Promise(r=>{let b='';p.stderr.on('data',d=>{b+=d;const m=b.match(/ws:\/\/\S+/);if(m)r(m[0])})});
 const ws=new WebSocket(url);await new Promise(r=>ws.onopen=r);let id=0;const wait={},errs=[];let sid;
 ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id&&wait[d.id]){wait[d.id](d);delete wait[d.id]}else if(d.method=='Runtime.exceptionThrown')errs.push(d.params.exceptionDetails.exception?.description||d.params.exceptionDetails.text);else if(d.method=='Runtime.consoleAPICalled'&&d.params.type=='error')errs.push(JSON.stringify(d.params.args))};
 const send=(method,params={})=>new Promise(r=>{wait[++id]=r;ws.send(JSON.stringify({id,method,params,sessionId:sid}))});
 const t=await send('Target.createTarget',{url:'about:blank'});const a=await send('Target.attachToTarget',{targetId:t.result.targetId,flatten:true});sid=a.result.sessionId;
 await send('Runtime.enable');await send('Page.enable');
 const size=(w,h)=>send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:false});
 await size(w,h);if(dark)await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:'dark'}]});
 await send('Page.navigate',{url:'file://'+encodeURI(file)});await new Promise(r=>setTimeout(r,900));
 const ev=async e=>{const r=await send('Runtime.evaluate',{expression:e,returnByValue:true,awaitPromise:true});if(r.result.exceptionDetails)throw new Error(r.result.exceptionDetails.exception?.description);return r.result.result.value};
 const shot=async(path,clip)=>{const r=await send('Page.captureScreenshot',{captureBeyondViewport:true,...(clip?{clip:{scale:1,...clip}}:{})});fs.writeFileSync(path,Buffer.from(r.result.data,'base64'))};
 const box=s=>ev(`(()=>{const r=document.querySelector(${JSON.stringify(s)}).getBoundingClientRect();return{x:r.x+scrollX,y:r.y+scrollY,width:r.width,height:r.height}})()`);
 return{send,ev,shot,box,size,errs,close:()=>{ws.close();p.kill()}}}
