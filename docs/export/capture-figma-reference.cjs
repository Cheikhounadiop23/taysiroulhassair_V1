const {openBrowser}=require('./browser-session.cjs');
(async()=>{
 const b=await openBrowser(9364);
 try {
  await b.viewport(1440,1000);
  // Isolated local capture only; no change to the site's production CSP.
  await b.send('Page.setBypassCSP',{enabled:true});
  const endpoint='https://mcp.figma.com/mcp/capture/0eebb4cd-6921-452f-b462-739e1bfed6e0/submit?bindVariables=true&promptId=5e1d9831-39d1-4ca5-8502-5f2615fef956';
  await b.send('Page.navigate',{url:'http://localhost:3000/#figmacapture=0eebb4cd-6921-452f-b462-739e1bfed6e0&figmaendpoint='+encodeURIComponent(endpoint)+'&figmadelay=10000'});
  await b.wait('document.querySelector(".hero-h1")',120000);
  await b.evaluate('document.fonts.ready.then(()=>{document.querySelectorAll(".reveal").forEach(n=>{n.style.opacity="1";n.style.transform="none"});return true})');
  console.log('Page locale et script de capture chargés.');
  for(let i=0;i<9;i++)await b.sleep(5000);
  console.log(JSON.stringify(await b.evaluate('({title:document.title,captureScript:!!document.querySelector("script[src*=capture]"),captureReady:!!window.figma})')));
 } finally {await b.close()}
})().catch(e=>{console.error(e.message);process.exitCode=1});
