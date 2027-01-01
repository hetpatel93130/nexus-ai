const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE}:{}),headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 const base=process.env.NEXUS_UI_TEST_URL||'http://127.0.0.1:3102';
 if(!['localhost','127.0.0.1'].includes(new URL(base).hostname))throw new Error('Use a local instance only; all tests mock paid API routes.');
 const errors=[];
 let sent=0;
 async function setup(width,height,reducedMotion='no-preference'){
  const context=await browser.newContext({viewport:{width,height},reducedMotion});
  const page=await context.newPage();
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/api/auth/session',r=>r.fulfill({json:{}}));
  await page.route('**/api/usage',r=>r.fulfill({json:{plan:'free',messagesLeft:30-sent,imagesLeft:3,messageLimit:30,imageLimit:3,authenticated:false,networkVerified:true,imagesEnabled:false,billingEnabled:false,billingManagementEnabled:false}}));
  await page.route('**/api/chat',r=>{sent++;return r.fulfill({contentType:'application/x-ndjson',body:JSON.stringify({type:'token',data:'Hello from the Nexus test response.'})+'\n'+JSON.stringify({type:'done',data:{}})+'\n'});});
  await page.route('**/api/billing/**',r=>r.abort());
  await page.addInitScript(()=>{window.__longTasks=[];try{new PerformanceObserver(l=>window.__longTasks.push(...l.getEntries().map(x=>x.duration))).observe({entryTypes:['longtask']});}catch{}});
  return {context,page};
 }
 async function noOverflow(page){const s=await page.evaluate(()=>({w:document.documentElement.scrollWidth,v:innerWidth}));assert(s.w<=s.v+1,JSON.stringify(s));}
 const {context,page}=await setup(1440,900);
 await page.goto(base);await page.getByRole('heading',{name:'Clarity begins with a question.'}).waitFor();await noOverflow(page);await page.screenshot({path:'/tmp/nx-landing-desktop.png',fullPage:true});
 await page.getByRole('link',{name:'Start a conversation'}).click();
 await page.getByRole('heading',{name:"What's on your mind?"}).waitFor();await page.getByText('30/30').waitFor();
 await page.screenshot({path:'/tmp/nx-workspace-desktop.png'});
 const composer=page.getByRole('textbox',{name:'Message Nexus AI'});
 await page.getByRole('button',{name:'Build or code'}).click();assert.match(await composer.inputValue(),/Help me build/);
 const cdp=await context.newCDPSession(page);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
 await page.evaluate(()=>{window.__longTasks=[]});
 await composer.fill('');await composer.pressSequentially('Hello Nexus. This is a performance test.',{delay:15});
 const perf=await page.evaluate(async()=>{const deltas=[];let start=performance.now();let prev=start;await new Promise(resolve=>{function frame(t){deltas.push(t-prev);prev=t;if(t-start>=1200)resolve();else requestAnimationFrame(frame);}requestAnimationFrame(frame);});return {frames:deltas.length,over34ms:deltas.filter(d=>d>34).length,longTasks:window.__longTasks};});
 console.log('Desktop throttled typing/ambient sample',JSON.stringify(perf));
 await cdp.send('Emulation.setCPUThrottlingRate',{rate:1});
 await page.getByRole('button',{name:'Send message'}).click();await page.getByText('Hello from the Nexus test response.').waitFor({timeout:20000});await page.getByText('29/30').waitFor();await noOverflow(page);await page.screenshot({path:'/tmp/nx-chat-desktop.png'});
 await page.getByRole('button',{name:'Search chats'}).click();await page.getByRole('dialog').waitFor();await page.getByRole('textbox',{name:'Search conversations'}).fill('Hello');await page.getByRole('dialog').getByRole('button',{name:/Hello Nexus/i}).click();
 await page.getByRole('button',{name:/Rename Hello/}).click();await page.getByRole('textbox',{name:'Conversation name'}).fill('Spectrum test');await page.getByRole('button',{name:'Save',exact:true}).click();await page.getByRole('button',{name:'Spectrum test',exact:true}).waitFor();
 await page.getByRole('button',{name:'Settings',exact:true}).click();await page.getByRole('button',{name:'Sign in with Google'}).waitFor();await page.keyboard.press('Escape');await page.getByRole('dialog').waitFor({state:'hidden'});
 await page.getByRole('button',{name:/Delete Spectrum test/}).click();await page.getByRole('dialog').getByRole('button',{name:'Delete',exact:true}).click();await page.getByRole('button',{name:'Spectrum test',exact:true}).waitFor({state:'hidden'});
 await page.getByRole('link',{name:'Get Pro · ₹300/mo'}).click();await page.getByRole('heading',{name:'Make more possible.'}).waitFor();await noOverflow(page);await page.screenshot({path:'/tmp/nx-pro-desktop.png'});await context.close();
 const m=await setup(390,844);
 await m.page.goto(base);await noOverflow(m.page);await m.page.screenshot({path:'/tmp/nx-landing-mobile.png',fullPage:true});
 await m.page.goto(base+'/chat');await m.page.getByRole('heading',{name:"What's on your mind?"}).waitFor();await m.page.getByText('29/30').waitFor();await noOverflow(m.page);await m.page.screenshot({path:'/tmp/nx-workspace-mobile.png'});
 await m.page.getByRole('button',{name:'Toggle sidebar'}).click();await m.page.getByRole('button',{name:'Close sidebar',exact:true}).waitFor();await m.page.screenshot({path:'/tmp/nx-sidebar-mobile.png'});await m.page.getByRole('button',{name:'Close sidebar',exact:true}).click();await m.page.getByRole('button',{name:'Toggle sidebar'}).waitFor();
 await m.page.getByRole('textbox',{name:'Message Nexus AI'}).fill('Mobile test');await m.page.screenshot({path:'/tmp/nx-focus-mobile.png'});
 await m.page.getByRole('button',{name:'Send message'}).click();await m.page.getByText('Hello from the Nexus test response.').waitFor();await noOverflow(m.page);
 await m.page.goto(base+'/pro');await m.page.getByRole('heading',{name:'Make more possible.'}).waitFor();await noOverflow(m.page);await m.page.screenshot({path:'/tmp/nx-pro-mobile.png',fullPage:true});await m.context.close();
 const r=await setup(320,640,'reduce');await r.page.goto(base+'/chat');await r.page.getByRole('heading',{name:"What's on your mind?"}).waitFor();await noOverflow(r.page);assert.equal(await r.page.locator('.nx-atmosphere-light').evaluate(e=>getComputedStyle(e).animationName),'none');await r.context.close();
 assert.deepEqual(errors,[]);console.log('PASS: landing, workspace, simulated messages, quota, history search/rename/delete, settings, mobile drawer, Pro, narrow width and reduced motion.');await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
