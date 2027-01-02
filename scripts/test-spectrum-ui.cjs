const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE}:{}),headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 const base=process.env.NEXUS_UI_TEST_URL||'http://127.0.0.1:3102';
 if(!['localhost','127.0.0.1'].includes(new URL(base).hostname))throw new Error('Use a local instance only; all tests mock paid API routes.');
 const errors=[];
 let sent=0, generated=0;
 async function setup(width,height,reducedMotion='no-preference',imagesEnabled=false){
  const context=await browser.newContext({viewport:{width,height},reducedMotion});
  const page=await context.newPage();
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/api/auth/session',r=>r.fulfill({json:{}}));
  await page.route('**/api/usage',r=>r.fulfill({json:{plan:'free',messagesLeft:30-sent,imagesLeft:3,messageLimit:30,imageLimit:3,authenticated:false,networkVerified:true,imagesEnabled,billingEnabled:false,billingManagementEnabled:false}}));
  await page.route('**/api/chat',r=>{sent++;return r.fulfill({contentType:'application/x-ndjson',body:JSON.stringify({type:'token',data:'Hello from the Nexus test response.'})+'\n'+JSON.stringify({type:'done',data:{}})+'\n'});});
  await page.route('**/api/image',r=>{
    generated++;
    assert.deepEqual(r.request().postDataJSON(),{prompt:'A blue planet'});
    return r.fulfill({json:{mediaType:'image/png',b64:'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/a14AAAAASUVORK5CYII='}});
  });
  await page.route('**/api/billing/**',r=>r.abort());
  await page.addInitScript(()=>{window.__longTasks=[];try{new PerformanceObserver(l=>window.__longTasks.push(...l.getEntries().map(x=>x.duration))).observe({entryTypes:['longtask']});}catch{}});
  return {context,page};
 }
 async function noOverflow(page){const s=await page.evaluate(()=>({w:document.documentElement.scrollWidth,v:innerWidth}));assert(s.w<=s.v+1,JSON.stringify(s));}
 const {context,page}=await setup(1440,900);
 await page.goto(base);await page.getByRole('heading',{name:'One question. Many minds.'}).waitFor();await noOverflow(page);await page.screenshot({path:'/tmp/nx-landing-desktop.png',fullPage:true});
 await page.getByRole('button',{name:'Build',exact:true}).click();
 assert.equal(await page.getByRole('button',{name:'Build',exact:true}).getAttribute('aria-pressed'),'true');
 await page.getByRole('link',{name:'Try this prompt'}).click();
 await page.getByRole('textbox',{name:'Message Nexus AI'}).waitFor();
 await page.waitForFunction(()=>document.querySelector('textarea[aria-label="Message Nexus AI"]')?.value?.startsWith('Help me build a small web app'));
 assert.equal(sent,0,'A landing example must not send an AI request');
 await page.getByRole('heading',{name:"What's on your mind?"}).waitFor();await page.getByText('30/30').waitFor();
 assert.equal(await page.getByRole('button',{name:'Toggle sidebar'}).count(),0,'No duplicate sidebar toggle');
 await page.getByRole('button',{name:'Close sidebar'}).click();
 await page.getByRole('button',{name:'Toggle sidebar'}).click();
 await page.getByRole('button',{name:'Close sidebar'}).waitFor();
 await page.getByRole('button',{name:'Tools',exact:true}).click();
 assert.equal(await page.getByRole('button',{name:'Image generation is not available yet'}).isDisabled(),true);
 await page.keyboard.press('Escape');
 await page.screenshot({path:'/tmp/nx-workspace-desktop.png'});
 const composer=page.getByRole('textbox',{name:'Message Nexus AI'});
 await page.locator('.nx-atmosphere-particles[data-motion=running] canvas').waitFor();
 assert.ok(['webgl','canvas2d'].includes(await page.locator('.nx-atmosphere-particles').getAttribute('data-engine')));
 assert.equal(await page.locator('.nx-atmosphere-particles').evaluate(e=>getComputedStyle(e).animationName),'none');
 await page.getByRole('button',{name:'Build or code'}).click();assert.match(await composer.inputValue(),/Help me build/);
 const cdp=await context.newCDPSession(page);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
 await page.evaluate(()=>{window.__longTasks=[]});
 await composer.fill('');await composer.pressSequentially('Hello Nexus. This is a performance test.',{delay:15});
 const perf=await page.evaluate(async()=>{const deltas=[];let start=performance.now();let prev=start;await new Promise(resolve=>{function frame(t){deltas.push(t-prev);prev=t;if(t-start>=1200)resolve();else requestAnimationFrame(frame);}requestAnimationFrame(frame);});return {frames:deltas.length,over34ms:deltas.filter(d=>d>34).length,longTasks:window.__longTasks};});
 console.log('Desktop throttled typing/ambient sample',JSON.stringify(perf));
 await cdp.send('Emulation.setCPUThrottlingRate',{rate:1});
 await page.getByRole('button',{name:'Send message'}).click();await page.getByText('Hello from the Nexus test response.').waitFor({timeout:20000});await page.locator('.nx-atmosphere-particles').waitFor({state:'detached'});await page.getByText('29/30').waitFor();await noOverflow(page);await page.screenshot({path:'/tmp/nx-chat-desktop.png'});
 await page.getByRole('button',{name:'Search chats'}).click();await page.getByRole('dialog').waitFor();await page.getByRole('textbox',{name:'Search conversations'}).fill('Hello');await page.getByRole('dialog').getByRole('button',{name:/Hello Nexus/i}).click();
 await page.getByRole('button',{name:/Rename Hello/}).click();await page.getByRole('textbox',{name:'Conversation name'}).fill('Spectrum test');await page.getByRole('button',{name:'Save',exact:true}).click();await page.getByRole('button',{name:'Spectrum test',exact:true}).waitFor();
 await page.getByRole('button',{name:'Settings',exact:true}).click();await page.getByRole('button',{name:'Sign in with Google'}).waitFor();await page.keyboard.press('Escape');await page.getByRole('dialog').waitFor({state:'hidden'});
 await page.getByRole('button',{name:'Help & information'}).click();
 for(const [label,url] of [['Privacy Policy','/privacy'],['Terms of Service','/terms'],['Legal, refunds and contact','/legal']]){
  assert.equal(await page.getByRole('dialog').getByRole('link',{name:label}).getAttribute('href'),url);
 }
 await page.getByRole('button',{name:'Report a bug'}).click();
 assert.match(await page.getByRole('link',{name:'Open email draft'}).getAttribute('href'),/^mailto:/);
 await page.keyboard.press('Escape');
 await page.getByRole('button',{name:/Delete Spectrum test/}).click();await page.getByRole('dialog').getByRole('button',{name:'Delete',exact:true}).click();await page.getByRole('button',{name:'Spectrum test',exact:true}).waitFor({state:'hidden'});
 await page.getByRole('link',{name:'Get Pro · ₹300/mo'}).click();await page.getByRole('heading',{name:'Make more possible.'}).waitFor();await noOverflow(page);await page.screenshot({path:'/tmp/nx-pro-desktop.png'});await context.close();
 const m=await setup(390,844);
 await m.page.goto(base);await noOverflow(m.page);await m.page.screenshot({path:'/tmp/nx-landing-mobile.png',fullPage:true});
 await m.page.goto(base+'/chat');await m.page.getByRole('heading',{name:"What's on your mind?"}).waitFor();await m.page.getByText('29/30').waitFor();await noOverflow(m.page);await m.page.screenshot({path:'/tmp/nx-workspace-mobile.png'});
 await m.page.getByRole('button',{name:'Toggle sidebar'}).click();await m.page.getByRole('button',{name:'Close sidebar',exact:true}).waitFor();await m.page.screenshot({path:'/tmp/nx-sidebar-mobile.png'});await m.page.getByRole('button',{name:'Close sidebar',exact:true}).click();await m.page.getByRole('button',{name:'Toggle sidebar'}).waitFor();
 await m.page.getByRole('textbox',{name:'Message Nexus AI'}).fill('Mobile test');await m.page.screenshot({path:'/tmp/nx-focus-mobile.png'});
 await m.page.getByRole('button',{name:'Send message'}).click();await m.page.getByText('Hello from the Nexus test response.').waitFor();await noOverflow(m.page);
 await m.page.goto(base+'/pro');await m.page.getByRole('heading',{name:'Make more possible.'}).waitFor();await noOverflow(m.page);await m.page.screenshot({path:'/tmp/nx-pro-mobile.png',fullPage:true});await m.context.close();
 const image=await setup(390,844,'no-preference',true);
 await image.page.goto(base+'/chat');
 const beforeImageDraft=sent;
 const ip=image.page;
 const btn=name=>ip.getByRole('button',{name,exact:true});
 await ip.getByText('3/3',{exact:true}).waitFor();
 await btn('Toggle sidebar').click();
 await btn('Settings').click();
 for(const name of ['Starter prompts','Enter to send','Nearby results','Ambient motion']){
  await ip.getByRole('switch',{name}).click();
 }
 await ip.reload();
 await ip.locator('.nx-app-shell[data-motion=false]').waitFor();
 assert.equal(await btn('Learn something').count(),0);
 const field=ip.getByRole('textbox',{name:'Message Nexus AI'});
 await field.fill('A blue planet');
 await field.press('Enter');
 assert.equal(sent,beforeImageDraft);
 await field.fill('A blue planet');
 await btn('Tools').click();
 await ip.locator('input[type=file]').setInputFiles({name:'test.txt',mimeType:'text/plain',buffer:Buffer.from('hello')});
 await btn('Remove test.txt').click();
 await btn('Tools').click();
 await btn('Create an image').click();
 await btn('Exit image mode').click();
 await btn('Tools').click();
 await btn('Create an image').click();
 assert.equal(await field.inputValue(),'A blue planet');
 assert.equal(generated,0);
 await btn('Send message').click();
 await ip.getByRole('link',{name:'Download image'}).waitFor();
 assert.equal(generated,1);assert.equal(sent,beforeImageDraft);
 for(const path of ['/legal','/privacy','/terms']){
  const response=await ip.goto(base+path);assert.equal(response.status(),200);await noOverflow(ip);
 }
 await image.context.close();
 const r=await setup(320,640,'reduce');await r.page.goto(base+'/chat');await r.page.getByRole('heading',{name:"What's on your mind?"}).waitFor();await noOverflow(r.page);assert.equal(await r.page.locator('.nx-atmosphere-light').evaluate(e=>getComputedStyle(e).animationName),'none');assert.equal(await r.page.locator('.nx-workspace-emblem .nx-mark-glint').evaluate(e=>getComputedStyle(e).animationName),'none');await r.page.locator('.nx-atmosphere-particles[data-motion=still] canvas').waitFor();assert.equal(await r.page.locator('.nx-atmosphere-particles').evaluate(e=>getComputedStyle(e).animationName),'none');await r.context.close();
 assert.deepEqual(errors,[]);console.log('PASS: landing, workspace, simulated messages, quota, history search/rename/delete, settings, mobile drawer, Pro, narrow width and reduced motion.');await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
