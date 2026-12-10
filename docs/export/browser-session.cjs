// Isolated Chromium session for reproducible screenshots and functional checks.
const fs=require('fs'),path=require('path'),os=require('os'),{spawn}=require('child_process');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function openBrowser(port=9341){
 const profile=fs.mkdtempSync(path.join(os.tmpdir(),'memoire-browser-'));
 const child=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new',`--remote-debugging-port=${port}`,`--user-data-dir=${profile}`,'--no-first-run','--no-default-browser-check','--hide-scrollbars','about:blank'],{stdio:'ignore',windowsHide:true});
 child.on('error',e=>console.error(e.message));
 let info;for(let i=0;i<60;i++){try{info=await(await fetch(`http://127.0.0.1:${port}/json/list`)).json();if(info.some(x=>x.type==='page'))break;}catch{}await sleep(300);}
 if(!info)throw Error('Chrome unavailable');
 const socket=new WebSocket(info.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise((r,j)=>{socket.onopen=r;socket.onerror=j;});
 let id=0;const pending=new Map(),events=[];
 socket.onmessage=({data})=>{const m=JSON.parse(data);if(m.id){const p=pending.get(m.id);if(p){pending.delete(m.id);clearTimeout(p.timer);m.error?p.j(Error(m.error.message)):p.r(m.result);}}else events.push(m);};
 const send=(method,params={})=>new Promise((r,j)=>{const n=++id,timer=setTimeout(()=>{pending.delete(n);j(Error('Timeout '+method));},45000);pending.set(n,{r,j,timer});socket.send(JSON.stringify({id:n,method,params}));});
 await send('Page.enable');await send('Runtime.enable');await send('Network.enable');
 const evaluate=async expression=>{const v=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(v.exceptionDetails)throw Error(v.exceptionDetails.text+': '+v.exceptionDetails.exception?.description);return v.result?.value;};
 const wait=async(expression,timeout=45000)=>{const start=Date.now();while(Date.now()-start<timeout){try{if(await evaluate(expression))return;}catch{}await sleep(200);}throw Error('Condition non atteinte: '+expression.slice(0,150));};
 const viewport=(width,height)=>send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});
 const navigate=async url=>{await send('Page.navigate',{url});await wait('document.readyState === "complete"');await sleep(1400);};
 const shot=async(file,full=false)=>{await evaluate('document.fonts.ready.then(()=>true)');await sleep(400);const metrics=await send('Page.getLayoutMetrics');const p={format:'png',captureBeyondViewport:true};if(full)p.clip={x:0,y:0,width:metrics.cssContentSize.width,height:metrics.cssContentSize.height,scale:1};const r=await send('Page.captureScreenshot',p);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,Buffer.from(r.data,'base64'));};
 return {send,evaluate,wait,viewport,navigate,shot,events,sleep,close:async()=>{try{await send('Browser.close');}catch{}socket.close();child.unref();}};
}
module.exports={openBrowser,sleep};
