// Run against an isolated Chrome or Electron window with remote debugging enabled.
// Example: google-chrome --remote-debugging-port=9335 --user-data-dir=/tmp/codequest-drag-tests
// Then: node tests/drag-smoke.cjs
// Optional: CODEQUEST_DEBUG_PORT and CODEQUEST_TEST_URL for a packaged Electron app.
const fs = require('fs');
const assert = require('assert');
(async () => {
 const tabs = await (await fetch(`http://127.0.0.1:${process.env.CODEQUEST_DEBUG_PORT || 9335}/json`)).json();
 const ws = new WebSocket(tabs.find(tab => tab.type === "page").webSocketDebuggerUrl);
 await new Promise(r => ws.addEventListener('open',r,{once:true}));
 let id=0; const pending=new Map(); const errors=[];
 ws.addEventListener('message',e=>{const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);pending.delete(m.id);m.error?p.reject(m.error):p.resolve(m.result);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.text);});
 const call=(method,params={})=>new Promise((resolve,reject)=>{const n=++id;pending.set(n,{resolve,reject});ws.send(JSON.stringify({id:n,method,params}));});
 const ev=async expression=>{const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;};
 const pause=()=>new Promise(r=>setTimeout(r,70));
 const rect=selector=>ev(`(()=>{const r=document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();return {x:r.left+15,y:r.top+12};})()`);
 const mouse=async(type,p)=>{await call('Input.dispatchMouseEvent',{type,...p,button:type==='mouseMoved'?'none':'left',buttons:type==='mouseReleased'?0:1,clickCount:1});await pause();};
 const begin=async(selector,target)=>{const p=await rect(selector);await mouse('mouseMoved',p);await mouse('mousePressed',p);await mouse('mouseMoved',{x:p.x+12,y:p.y+12});await mouse('mouseMoved',target);};
 const drag=async(selector,target)=>{await begin(selector,target);await mouse('mouseReleased',target);};
 await call('Runtime.enable');
 await call('Emulation.setDeviceMetricsOverride',{width:1440,height:960,deviceScaleFactor:1,mobile:false});
 await call('Page.navigate',{url:process.env.CODEQUEST_TEST_URL || require('url').pathToFileURL(require('path').resolve(__dirname, '../index.html')).href});
 await new Promise(r=>setTimeout(r,700));
 assert(await ev('typeof renderProgram === "function"'), JSON.stringify({errors,page:await ev('location.href')}));
 const target=await ev('(()=>{const r=document.querySelector(".start").getBoundingClientRect();return {x:r.left+15,y:r.bottom+6};})()');
 await drag('.palette [data-type="F"]',target);
 assert.strictEqual(await ev('program.length'),1,'palette block must connect with mouse');
 await ev('program.push(makeBlock("F"),makeBlock("F"));renderProgram()');
 const free=await ev('(()=>{const r=workspace.getBoundingClientRect();return {x:r.left+280,y:r.top+230};})()');
 // Simulate an old text selection before dragging an entire chain.
 await ev('(()=>{const r=document.createRange();r.selectNodeContents(document.querySelector(".start"));getSelection().addRange(r)})()');
 await begin('#rootZone > .workBlock',free);
 assert.strictEqual(await ev('getSelection().toString()'),'','drag must clear existing selection');
 assert.strictEqual(await ev('document.querySelectorAll(".dragGhost > .workBlock").length'),3,'preview includes entire tail');
 assert(await ev('(()=>{const g=document.querySelector(".dragGhost");const r=g.getBoundingClientRect();return r.left>0 && r.top>0 && [...g.children].every(e=>getComputedStyle(e).backgroundImage.includes("data:image/svg+xml") && e.getBoundingClientRect().height>20)})()'),'preview must render colored blocks on screen');
 fs.writeFileSync(require('path').join(require('os').tmpdir(), 'codequest-drag-preview.png'),Buffer.from((await call('Page.captureScreenshot',{format:'png'})).data,'base64'));
 await mouse('mouseReleased',free);
 assert.strictEqual(await ev('program.length'),0);
 assert.strictEqual(await ev('looseStacks[0].length'),3);
 assert.strictEqual(await ev('document.querySelectorAll(".dragGhost,.dragging").length'),0,'drop cleans up');
 await drag('.looseStack > .workBlock',target);
 assert.strictEqual(await ev('program.length'),3,'chain reconnects');
 const trash=await rect('.palette');
 await drag('#rootZone > .workBlock:nth-child(2)',trash);
 assert.strictEqual(await ev('program.length'),1,'drag to palette deletes selected tail');
 await ev('undo()');
 assert.strictEqual(await ev('program.length'),3,'Undo restores the deleted tail');
 await ev('program=[makeBlock("L")];renderProgram();(()=>{const s=document.querySelector("#rootZone .turnChoice");s.value="R";s.dispatchEvent(new Event("change"))})()');
 assert.deepStrictEqual(await ev('[program[0].type,flatten(program)[0].type,document.querySelector("#rootZone .turnChoice").value]'),['R','R','R'],'turn dropdown changes direction');
 await ev('undo()');
 assert.strictEqual(await ev('program[0].type'),'L','Undo restores turn direction');
 await drag('#rootZone > .workBlock',free);
 assert.strictEqual(await ev('looseStacks.length'),1,'turn block still drags by its label');
 // Mission 12 completes only after all examples are sorted; a wrong answer does not advance.
 await new Promise(r=>setTimeout(r,450)); // clicks are ignored briefly after a drag
 await ev('lvl=11;init();levels[11].collectibles.forEach(i=>collected.add(i.r+","+i.c));[bot.r,bot.c]=levels[11].g;session={};finishExecution()');
 assert.strictEqual(await ev('completedLevels.has(11)'),false,'mission 12 waits for the sorting game');
 await ev('document.querySelector("#aiOutcome [data-sort=audio]").click()');
 assert.deepStrictEqual(await ev('[dataGame.index,dataGame.solved,dataGame.wrong.join()]'),[0,false,'audio'],'wrong type does not advance');
 await ev('dataSamples.forEach(s=>{document.querySelector("#aiOutcome [data-sort="+s.type+"]").click();document.querySelector("#aiOutcome [data-sort=next]").click()})');
 assert.deepStrictEqual(await ev('[completedLevels.has(11),document.getElementById("nextLevelBtn").disabled,dataGame.firstTry]'),[true,false,5],'sorting game completes mission 12');
 await ev('completedLevels.delete(11);levelModal.style.display="none";lvl=0;init()');
 // Dragging Repeat from the palette preserves its selected count and unique control ID.
 await ev('selectLevel(5)');
 for (const count of [4,6,2,8]) {
  await ev(`program=[];looseStacks=[];renderProgram();repeatCount.value="${count}"`);
  const target=await ev('(()=>{const r=document.querySelector(".start").getBoundingClientRect();return {x:r.left+15,y:r.bottom+6}})()');
  await begin('.palette [data-type="REP"]',target);
  assert.strictEqual(await ev('document.querySelectorAll("#repeatCount").length'),1,'drag preview must not duplicate the palette control ID');
  assert.strictEqual(await ev('document.querySelector(".dragGhost select").value'),String(count),'preview shows the chosen number');
  await mouse('mouseReleased',target);
  assert.strictEqual(await ev('program[0].count'),count,'new Repeat retains its selected number');
  assert.strictEqual(await ev('document.querySelector(".repeatCountEdit").value'),String(count),'Repeat number is visible immediately');
 }
 // Repeat group and nested blocks keep their shapes and move together.
 await ev('program=[makeBlock("REP")];program[0].body=[makeBlock("F"),makeBlock("L")];renderProgram()');
 await begin('.repeatHead',free);
 assert.strictEqual(await ev('document.querySelectorAll(".dragGhost .workBlock").length'),2);
 await mouse('mouseReleased',free);
 assert.strictEqual(await ev('looseStacks[0][0].body.length'),2);
 // Text controls keep normal editing, without starting a block drag.
 await ev('document.querySelector(".repeatCountEdit").value="6";document.querySelector(".repeatCountEdit").dispatchEvent(new Event("input",{bubbles:true}))');
 assert.strictEqual(await ev('looseStacks[0][0].count'),6);
 assert.strictEqual(await ev('getComputedStyle(document.querySelector(".repeatCountEdit")).userSelect'),'text');
 assert.strictEqual(await ev('getComputedStyle(playerName).userSelect'),'text');
 assert.deepStrictEqual(errors,[]);
 // A native dragstart is cancelled, so the browser cannot display a text-only drag image.
 assert.strictEqual(await ev('(()=>{const e=new DragEvent("dragstart",{bubbles:true,cancelable:true});document.querySelector(".palette [data-type=F]").dispatchEvent(e);return e.defaultPrevented})()'),true);
 // Real touch input also renders the visible block before dropping.
 await call('Emulation.setTouchEmulationEnabled',{enabled:true});
 const tp=await rect('.palette [data-type="F"]');
 await call('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:tp.x,y:tp.y}]});
 await call('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:free.x,y:free.y}]});
 await pause();
 assert.strictEqual(await ev('document.querySelectorAll(".dragGhost").length'),1,'touch preview');
 await call('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 assert.strictEqual(await ev('document.querySelectorAll(".dragGhost,.dragging").length'),0);
 await call('Emulation.setTouchEmulationEnabled',{enabled:false});
 await ev('selectLevel(7)');
 await new Promise(r=>setTimeout(r,500));
 const ep=await ev('(()=>{const r=workspace.getBoundingClientRect();return {x:r.right-170,y:r.bottom-100}})()');
 await begin('.eventHat',ep);
 assert.strictEqual(await ev('document.querySelectorAll(".dragGhost .eventHat").length'),1);
 await mouse('mouseReleased',ep);
 assert.strictEqual(await ev('document.querySelectorAll(".dragGhost,.dragging").length'),0,'event cleanup');
 assert.deepStrictEqual(errors,[]);
 console.log('PASS: real mouse add, colored chain preview, selection clearing, loose drop, reconnect, trash, undo, repeat, number editing, touch and events.');
 ws.close();
})().catch(e=>{console.error(e);process.exit(1)});
