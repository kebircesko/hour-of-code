// Event lessons extend the existing robot missions without changing the sequence editor.
const eventMissionLevels = [
  {
    theme: 'forest', name: 'KOMANDO ROBOTIN ME EVENTE', actorName: 'Roboti i eventeve',
    s: [3, 3, 0], g: [-1, -1], walls: ['2,2', '4,4'], icon: '🔋', character: 0, events: 1, rep: false,
    text: 'Lidh secilën shigjetë me lëvizjen përkatëse, pastaj drejto robotin te 4 bateritë.',
    tip: 'Zgjidh një event të gjelbër dhe shto move up/down/left/right. RUN aktivizon shigjetat; këtu lëvizjet janë absolute.',
    objects: [{r:0,c:3,kind:'good'}, {r:3,c:6,kind:'good'}, {r:6,c:3,kind:'good'}, {r:3,c:0,kind:'good'}]
  },
  {
    theme: 'ice', name: 'KUR ROBOTI PREK BATERINË', actorName: 'Roboti i energjisë',
    s: [6, 0, 0], g: [-1, -1], walls: ['4,2', '2,4'], icon: '🔋', events: 2, rep: false,
    text: 'Shigjetat janë gati. Programo eventin “when get battery”: luaj një tingull dhe shto 100 pikë për çdo bateri. Mblidh 3 bateritë për 300 pikë.',
    tip: 'Te when get battery lidh play sound dhe add 100 points. Pastaj RUN dhe drejto robotin me shigjeta.',
    objects: [{r:4,c:0,kind:'good'}, {r:1,c:2,kind:'good'}, {r:3,c:5,kind:'good'}]
  },
  {
    theme: 'castle', name: 'EVENTE QË JAPIN DHE HEQIN PIKË', actorName: 'Roboti i sigurisë',
    s: [6, 3, 0], g: [-1, -1], walls: ['3,1', '3,5'], icon: '🔋', character: 4, events: 3, rep: false, targetPoints: 300,
    text: 'Programo 3 evente: bateria jep 100 pikë, virusi heq 100 pikë dhe çipi bonus jep 100 pikë. Mblidh 2 bateritë dhe çipin për 300 pikë. Shmang viruset!',
    tip: 'Çdo objekt aktivizon vetëm eventin e vet. Nëse prek një virus, 300 pikë nuk arrihen më: shtyp RESET, blloqet mbeten.',
    objects: [{r:1,c:0,kind:'good'}, {r:1,c:6,kind:'good'}, {r:2,c:3,kind:'bad'}, {r:4,c:3,kind:'bad'}, {r:0,c:3,kind:'bonus'}]
  },
  {
    theme:'space', name:'PERSONALIZO ROBOTIN', actorName:'Roboti i mesazheve',
    s:[6,0,0], g:[-1,-1], walls:['2,2','4,4'], icon:'✉️', events:4, rep:false, targetPoints:300,
    text:'Te when run lidh set character dhe set speed. Zgjidh një robot tjetër dhe shpejtësinë. Mund të ndryshosh edhe sfondin dhe hartën. Kur roboti merr një mesazh, shto 100 pikë. Mblidhi të 3 mesazhet duke e lëvizur robotin me shigjeta.',
    tip:'Blloqet e personalizimit lidhen poshtë when run. Mesazhet përdorin when get message dhe add 100 points.',
    objects:[{r:1,c:0,kind:'good'},{r:3,c:5,kind:'good'},{r:0,c:6,kind:'good'}]
  }
];
const eventDirections = {up:0, right:1, down:2, left:3};
const eventLabels = {up:'when ↑ pressed', down:'when ↓ pressed', left:'when ← pressed', right:'when → pressed', good:'when get battery 🔋', bad:'when get virus 🦠', bonus:'when get chip 💎'};
const eventActionLabels = {up:'move up ↑', down:'move down ↓', left:'move left ←', right:'move right →', sound:'play sound ♫', add:'add 100 points', remove:'remove 100 points'};
eventLabels.start = 'when run';
const eventSettings = {
  character:{label:'set character',default:'0',options:[['0','Explorer'],['1','Drone'],['2','Rover'],['3','Underwater'],['4','Security'],['5','Automation'],['6','Lab robot'],['7','Sensor robot'],['8','Delivery'],['9','AI robot']]},
  speed:{label:'set speed',default:'fast',options:[['slow','slow'],['normal','normal'],['fast','fast']]},
  background:{label:'set background',default:'space',options:[['space','space'],['forest','forest'],['city','city']]},
  map:{label:'set map',default:'open',options:[['open','open'],['cross','cross'],['zigzag','zigzag']]}
};
Object.entries(eventSettings).forEach(([key,setting])=>{eventActionLabels[key]=setting.label;});
const eventObjectIcons = {good:'🔋', bad:'🦠', bonus:'💎'};
let eventState = null;
let eventEditor = null;

// Event blocks use the same lists, block renderer and drag handlers as every other mission.
function initEventMission() {
  const isEvent = !!levels[lvl].events;
  workspace.classList.toggle('event-mode', isEvent);
  palette.classList.toggle('event-mode', isEvent);
  palette.querySelectorAll('.eventPaletteBlock').forEach(el => el.remove());
  palette.querySelectorAll('[data-type]').forEach(el => el.hidden = isEvent);
  document.getElementById('eventControls')?.remove();
  document.getElementById('stepBtn').hidden = isEvent;
  eventEditor = isEvent ? workspace : null;
  if (!isEvent) { eventState = null; return; }
  const stage = levels[lvl].events;
  eventLabels.good = stage === 4 ? "when get message ✉️" : "when get battery 🔋";
  const keys = [...(stage === 4 ? ['start'] : []), ...(stage > 1 ? ['good'] : []), ...(stage === 3 ? ['bad','bonus'] : []), 'up','down','left','right'];
  eventState = {handlers:{}, active:false, busy:false, points:0, touched:new Set(), history:[], heldKeys:new Set(), character:levels[lvl].character ?? 6, speed:'normal', background:null, walls:null};
  looseStacks = keys.map(key => {
    const hat = makeBlock('EV_' + key);
    if (stage > 1 && key in eventDirections) hat.body.push(makeBlock('EA_' + key));
    const stack = [hat]; stack.auto = true; return stack;
  });
  selectedContainer = looseStacks[0][0].body;
  const actions = [...(stage === 4 ? Object.keys(eventSettings) : []),'up','down','left','right', ...(stage > 1 ? ['sound','add'] : []), ...(stage === 3 ? ['remove'] : [])];
  [...actions.map(key => ['EA_' + key,eventActionLabels[key]]), ...keys.map(key => ['EV_' + key,eventLabels[key]])].forEach(([type,label]) => {
    const block = document.createElement('div');
    block.className = 'block eventPaletteBlock ' + (type.startsWith('EV_') ? 'start eventHat' : 'eventCommand');
    block.dataset.type = type; block.textContent = label; block.draggable = true;
    if (eventSettings[type.slice(3)]) renderEventSetting(block, makeBlock(type));
    palette.appendChild(block);
  });
  const controls = document.createElement('div');
  controls.id = 'eventControls';
  controls.innerHTML = '<span class="eventScore" aria-live="polite"></span><div class="eventArrows" role="group" aria-label="Drejto robotin"><button data-dir="left" aria-label="Majtas">←</button><button data-dir="down" aria-label="Poshtë">↓</button><button data-dir="up" aria-label="Lart">↑</button><button data-dir="right" aria-label="Djathtas">→</button></div>';
  document.getElementById('mapCaption').after(controls);
  controls.querySelectorAll('button').forEach(button => button.onclick = () => triggerRobotEvent(button.dataset.dir));
  syncEventHandlers(); updateEventScore();
}

function eventTargetPoints() {
  return levels[lvl].targetPoints ?? (levels[lvl].events === 2 ? 300 : 200);
}

function renderEventSetting(element, item) {
  const setting = eventSettings[item.type.slice(3)];
  element.textContent = setting.label + ' ';
  const select = document.createElement('select');
  select.className = 'blockSetting';
  select.setAttribute('aria-label', setting.label);
  for (const [value,label] of setting.options) select.add(new Option(label,value));
  select.value = item.value ?? setting.default;
  select.disabled = running;
  ['click','mousedown','pointerdown'].forEach(type => select.addEventListener(type,event=>event.stopPropagation()));
  select.addEventListener('dragstart',event=>{event.preventDefault();event.stopPropagation();});
  select.addEventListener('change',()=>{
    if (running) return;
    if (!element.closest('.palette')) rememberEventEdit();
    item.value = select.value;
    if (!element.closest('.palette')) renderProgram();
  });
  element.appendChild(select);
}

function applyRobotSettings() {
  const commands = eventHats().find(hat=>hat.eventKey==='start').body;
  if (!commands.some(item=>item.type==='EA_character') || !commands.some(item=>item.type==='EA_speed')) {
    showProgramFeedback('Te when run lidh set character dhe set speed. Pastaj zgjidh robotin dhe shpejtësinë.'); return false;
  }
  if (eventHats().some(hat=>hat.eventKey!=='start' && hat.body.some(item=>eventSettings[item.type.slice(3)])) || commands.some(item=>!eventSettings[item.type.slice(3)])) {
    showProgramFeedback('Blloqet set character, set speed, set background dhe set map lidhen vetëm te when run.'); return false;
  }
  const next={character:6,speed:'normal',background:null,walls:null};
  for (const command of commands) {
    const key=command.type.slice(3),setting=eventSettings[key],value=command.value ?? setting.default;
    if (!setting.options.some(option=>option[0]===value)) { showProgramFeedback('Zgjidh një vlerë nga lista e bllokut.'); return false; }
    if (key==='character') next.character=Number(value);
    if (key==='speed') next.speed=value;
    if (key==='background') next.background=value;
    if (key==='map') next.walls={open:[],cross:['2,2','2,3','2,4','4,2','4,3','4,4'],zigzag:['5,1','4,1','2,3','1,3']}[value];
  }
  if (next.character===6) { showProgramFeedback('Zgjidh një karakter tjetër nga Lab robot te set character.'); return false; }
  Object.assign(eventState,next);
  draw();
  return true;
}

function eventHats() {
  return looseStacks.flat().filter(item => item.type === 'EV');
}
function syncEventHandlers() {
  if (!eventState) return;
  const handlers = {up:[],down:[],left:[],right:[],good:[],bad:[],bonus:[],start:[]};
  for (const hat of eventHats()) handlers[hat.eventKey].push(...hat.body.filter(item => item.type.startsWith('EA_')).map(item => item.type.slice(3)));
  eventState.handlers = handlers;
  const containers = [...looseStacks, ...eventHats().map(hat => hat.body)];
  if (!containers.includes(selectedContainer)) selectedContainer = eventHats()[0]?.body || null;
}
function layoutEventStacks() {
  const compact = window.matchMedia('(max-width:1100px)').matches;
  const columns = Math.max(1, Math.floor((workspace.clientWidth - 32) / (compact ? 170 : 210)));
  let column = 0, rowY = 68, rowHeight = 0;
  looseStacks.filter(stack => stack.auto).forEach(stack => {
    if (column === columns) { column = 0; rowY += rowHeight + (compact ? 18 : 24); rowHeight = 0; }
    stack.x = 16 + column * ((workspace.clientWidth - 32) / columns);
    stack.y = rowY;
    rowHeight = Math.max(rowHeight, compact ? 82 : 104, 36 + (stack[0].body?.length || 0) * 30);
    column++;
  });
}
function separateEventStacks() {
  const gap = 16, minX = 8, minY = 60;
  const placed = [];
  const overlaps = (a, b) => a.x < b.x + b.width + gap && a.x + a.width + gap > b.x &&
    a.y < b.y + b.height + gap && a.y + a.height + gap > b.y;
  [...looseZone.children].forEach((element, index) => {
    const stack = looseStacks[index];
    if (!stack) return;
    const width = Math.max(element.offsetWidth, element.scrollWidth);
    const height = Math.max(element.offsetHeight, element.scrollHeight);
    const maxX = Math.max(minX, workspace.clientWidth - width - 12);
    const clampX = x => Math.max(minX, Math.min(x, maxX));
    const desired = {x:clampX(stack.x ?? 16), y:Math.max(minY, stack.y ?? 68), width, height};
    let position = desired;
    if (placed.some(other => overlaps(desired, other))) {
      const xs = [desired.x, minX, maxX, ...placed.flatMap(other => [clampX(other.x - width - gap), clampX(other.x + other.width + gap)])];
      const ys = [desired.y, minY, ...placed.flatMap(other => [Math.max(minY, other.y - height - gap), other.y + other.height + gap])];
      let nearest = Infinity;
      for (const x of xs) for (const y of ys) {
        const candidate = {x, y, width, height};
        const distance = (x - desired.x) ** 2 + (y - desired.y) ** 2;
        if (distance < nearest && !placed.some(other => overlaps(candidate, other))) {
          position = candidate;
          nearest = distance;
        }
      }
    }
    stack.x = position.x; stack.y = position.y;
    element.style.left = `${position.x}px`; element.style.top = `${position.y}px`;
    placed.push(position);
  });
}

function renderEventHat(item, list, index, parent) {
  const group = document.createElement('div');
  group.className = 'eventGroup'; group.dataset.blockId = item.id; group.dataset.event = item.eventKey;
  const header = document.createElement('div');
  header.className = 'start eventHat'; header.textContent = eventLabels[item.eventKey];
  header.onclick = e => { if (running) return; e.stopPropagation(); selectedContainer = item.body; renderProgram(); };
  const body = document.createElement('div');
  body.className = 'eventBody' + (selectedContainer === item.body ? ' active' : '');
  if (item.body.length) renderList(item.body,body);
  else body.innerHTML = '<span class="eventEmpty">Tërhiq një bllok këtu ↓</span>';
  group.append(header,body); parent.appendChild(group);
  wireWorkBlock(group,list,index); wireZone(body,item.body);
}
function rememberEventEdit() {
  if (!eventState || eventState.active) return;
  begin();
  eventState.history.push(JSON.stringify(looseStacks.map(stack => ({items:stack,x:stack.x,y:stack.y,auto:stack.auto}))));
}
function undoEventBlock() {
  if (!eventState || eventState.active || !eventState.history.length) return;
  looseStacks = JSON.parse(eventState.history.pop()).map(saved => Object.assign(saved.items,{x:saved.x,y:saved.y,auto:saved.auto}));
  selectedContainer = null; renderProgram();
}
function clearEventBlocks() {
  if (!eventState || eventState.active) return;
  rememberEventEdit(); looseStacks = []; selectedContainer = null; renderProgram();
}
function addSharedEventBlock(item) {
  rememberEventEdit();
  if (item.type === 'EV') {
    const stack = [item]; stack.auto = true; looseStacks.push(stack); selectedContainer = item.body;
  } else {
    const target = selectedContainer;
    if (target && target !== program) target.push(item);
    else { const stack = [item]; stack.x = 16; stack.y = 68; looseStacks.push(stack); selectedContainer = stack; }
  }
  renderProgram(); soundConnect(); scrollToAddedBlock(item.id);
}
// A small adapter for mission checks; UI additions use addFromPalette directly.
function addEventBlock(key, action) {
  const hat = eventHats().find(item => item.eventKey === key);
  if (!hat || eventState.active) return;
  selectedContainer = hat.body; addFromPalette('EA_' + action);
}
function resetEventMission() {
  if (!eventState) return;
  eventState.active = false; eventState.busy = false; eventState.heldKeys.clear(); actorElement?.classList.remove('is-walking'); eventState.points = 0; eventState.touched.clear();
  eventState.character = levels[lvl].character ?? 6; eventState.speed = 'normal'; eventState.background = null; eventState.walls = null;
  running = false; renderProgram(); updateEventScore();
}
function drawEventObjects() {
  const L = levels[lvl];
  document.querySelector('.goalLegend').textContent = L.events === 4 ? '✉️ MBLIDH 3 MESAZHE' : L.events === 3 ? '🔋 +100 · 🦠 −100 · 💎 +100' : '🔋 MBLIDH BATERITË';
  L.objects.forEach((item, index) => {
    if (eventState.touched.has(index)) return;
    const tile = board.querySelector(`[data-cell="${item.r},${item.c}"]`);
    tile.classList.add('eventObject', 'eventObject-' + item.kind);
    tile.innerHTML = `<span class="missionIcon">${L.events === 4 ? '✉️' : eventObjectIcons[item.kind]}</span>`;
    tile.setAttribute('aria-label', {good:L.events === 4 ? 'Mesazh' : 'Bateri',bad:'Virus: kujdes',bonus:'Çip bonus'}[item.kind]);
  });
}
function updateEventScore() {
  if (!eventState) return;
  const goodCount = levels[lvl].objects.filter((item,index) => item.kind === 'good' && eventState.touched.has(index)).length;
  document.querySelector('.eventScore').textContent = `${levels[lvl].events === 4 ? '✉️' : '🔋'} ${goodCount}/${levels[lvl].objects.filter(item => item.kind === 'good').length}` + (levels[lvl].events > 1 ? ` · ${eventState.points} / ${eventTargetPoints()} pikë` : '');
  document.querySelectorAll('.eventArrows button').forEach(button => button.disabled = !eventState.active || eventState.busy);
  updateRunButton();
}
function startEventMission() {
  if (eventState.active) return;
  clearProgramFeedback();
  syncEventHandlers();
  const requiredKeys = ['up','down','left','right', ...(levels[lvl].events > 1 ? ['good'] : []), ...(levels[lvl].events === 3 ? ['bad','bonus'] : []), ...(levels[lvl].events === 4 ? ['start'] : [])];
  if (requiredKeys.some(key => eventHats().filter(hat => hat.eventKey === key).length !== 1)) {
    showProgramFeedback('Vendos nga një event për secilën shigjetë dhe secilin objekt të misionit. Eventet e fshira i gjen te BLLOQET.'); return;
  }
  const H = eventState.handlers, stage = levels[lvl].events;
  const correctArrows = Object.keys(eventDirections).every(key => H[key].length === 1 && H[key][0] === key);
  if (!correctArrows) { showProgramFeedback('Lidh secilën shigjetë me saktësisht një lëvizje në drejtimin e saj (p.sh. when ↑ pressed → move up).'); return; }
  if (stage > 1 && (H.good.filter(a => a === 'add').length !== 1 || H.good.includes('remove') || (stage === 2 && !H.good.includes('sound')))) {
    showProgramFeedback((stage === 4 ? 'Mesazhi' : 'Bateria') + ' duhet të japë 100 pikë: lidh një add 100 points' + (stage === 2 ? ' dhe play sound.' : '.')); return;
  }
  if (stage === 3 && (H.bad.filter(a => a === 'remove').length !== 1 || H.bad.includes('add') || H.bonus.filter(a => a === 'add').length !== 1 || H.bonus.includes('remove'))) {
    showProgramFeedback('Virusi duhet të heqë 100 pikë; çipi bonus duhet të shtojë 100 pikë. Lidh nga një bllok përkatës.'); return;
  }
  if (stage === 4 && !applyRobotSettings()) return;
  syncEventHandlers();
  revealGameOnPhone();
  begin(); runs++; totalRuns++; eventState.active = true; running = true; attemptStarted = true;
  getAudioContext(); renderProgram(); updateControls(); updateEventScore();
  status.textContent = '🎮 Eventet janë aktive! Përdor shigjetat e tastierës ose butonat poshtë hartës.';
}
async function triggerRobotEvent(key) {
  if (!eventState?.active || eventState.busy || !(key in eventDirections)) return;
  clearProgramFeedback();
  const state = eventState, version = executionVersion, L = levels[lvl];
  state.busy = true; updateEventScore();
  const group = eventEditor.querySelector(`[data-event="${key}"]`);
  group.classList.add('eventFired');
  let blocked = false;
  try {
    const direction = eventDirections[state.handlers[key][0]];
    const [dr,dc] = dirs[direction], nr = bot.r + dr, nc = bot.c + dc;
    bot.d = direction; positionActor();
    if (nr < 0 || nr > 6 || nc < 0 || nc > 6 || (state.walls || L.walls).includes(`${nr},${nc}`)) {
      blocked = true; actorElement.classList.remove('is-walking');
      if (!await crashInto(nr, nc, dr, dc, version) || state !== eventState) return;
      showProgramFeedback('Këtu ka pengesë. Provo një drejtim tjetër.', eventHats().find(hat => hat.eventKey === key)?.body[0]?.id); return;
    }
    const stride = {slow:600,normal:340,fast:180}[state.speed];
    soundMove(stride);
    if (!await moveCharacterTo(nr, nc, version, stride) || state !== eventState) return;
    const index = L.objects.findIndex(item => item.r === nr && item.c === nc);
    if (index >= 0 && !state.touched.has(index)) {
      const item = L.objects[index]; state.touched.add(index);
      const tile = board.querySelector(`[data-cell="${nr},${nc}"]`);
      tile.className = 'tile'; tile.replaceChildren(); tile.removeAttribute('aria-label');
      const icon = L.events === 4 ? L.icon : eventObjectIcons[item.kind];
      collectEffect(nr, nc, icon);
      // In mission 9 the learner programs the sound; elsewhere the item always makes its own.
      if (L.events !== 2) soundCollect(icon);
      if (L.events === 1) { /* This mission has no pickup events. */ }
      else {
        const reaction = eventEditor.querySelector(`[data-event="${item.kind}"]`);
        reaction?.classList.add('eventFired');
        for (const action of state.handlers[item.kind]) {
          if (action === 'sound' && L.events === 2) soundCollect(icon);
          if (action === 'add') state.points += 100;
          if (action === 'remove') state.points -= 100;
        }
        setTimeout(() => reaction?.classList.remove('eventFired'), 450);
      }
      status.textContent = `${L.events === 4 ? L.icon : eventObjectIcons[item.kind]} U aktivizua ${L.events === 1 ? 'eventi i lëvizjes' : eventLabels[item.kind]}!`;
    }
    updateEventScore();
    const allGood = L.objects.every((item,index) => item.kind !== 'good' || state.touched.has(index));
    if (allGood && (L.events === 1 || state.points >= eventTargetPoints())) {
      if (!await celebrateGoal(version) || state !== eventState) return;
      markLevelComplete();
      state.active = false; running = false; updateControls(); renderProgram(); soundSuccess();
      levelModalTitle.textContent = 'MISIONI U KRYE!';
      levelResult.textContent = `Koha: ${fmt(secs())} • Ekzekutime: ${runs}` + (L.events > 1 ? ` • Pikë: ${state.points}` : ' • 4 bateri');
      aiOutcome.hidden = true; document.querySelector('#levelModal .modal').classList.remove('aiLabModal');
      document.getElementById('nextLevelBtn').disabled = false; levelModal.style.display = 'grid';
    } else if (L.events === 3) {
      const available = L.objects.filter((item,i) => item.kind !== 'bad' && !state.touched.has(i)).length * 100;
      if (state.points + available < eventTargetPoints()) showProgramFeedback('Preke virusin dhe humbe 100 pikë. Shtyp RESET dhe gjej një rrugë pa viruse.');
      else if (allGood) showProgramFeedback('I ke të dy bateritë. Merr edhe çipin 💎 për 300 pikë.');
    }
  } finally {
    group.classList.remove('eventFired');
    if (version === executionVersion && state === eventState) {
      state.busy = false; updateEventScore();
      const next = [...state.heldKeys].at(-1);
      if (next && state.active) setTimeout(() => {
        if (version === executionVersion && state === eventState && state.heldKeys.has(next)) triggerRobotEvent(next);
      }, blocked ? 180 : 0);
      else actorElement?.classList.remove('is-walking');
    }
  }
}
document.addEventListener('keydown', event => {
  const keys = {ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'};
  if (!eventState?.active || !keys[event.key] || event.target.closest?.('input,select,textarea,[contenteditable="true"]')) return;
  event.preventDefault();
  if (event.repeat) return;
  eventState.heldKeys.add(keys[event.key]);
  triggerRobotEvent(keys[event.key]);
});

document.addEventListener('keyup', event => {
  const keys = {ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'};
  if (eventState && keys[event.key]) eventState.heldKeys.delete(keys[event.key]);
});
window.addEventListener('blur', () => eventState?.heldKeys.clear());

// Animate the original atlas in layers; no replacement artwork or altered image files.
function characterArtwork(character) {
  const walking = [0,4,6,9].includes(character);
  const motion = walking ? 'walk' : character === 1 ? 'fly' : character === 3 ? 'swim' : 'roll';
  let parts = '';
  if (walking) {
    parts = ['body','armLeft','armRight','legLeft','legRight'].map(part => `<span class="spritePart sprite-${part}"></span>`).join('');
  } else {
    const wheels = {
      2: [[20,75,13],[59,79,14],[81,75,11]],
      5: [[23,81,10],[57,82,10]],
      7: [[24,83,11],[74,82,11]],
      8: [[26,80,12],[58,83,12],[80,77,10]]
    };
    parts = (wheels[character] || []).map(([x,y,r]) => `<span class="spriteWheelMask"><span class="spritePart sprite-wheel" style="--wheel-x:${x}%;--wheel-y:${y}%;clip-path:circle(${Math.min(r,7)}% at ${x}% ${y}%)"></span></span>`).join('');
  }
  const positions = ['0% 0%','25% 0%','50% 0%','75% 0%','100% 0%','0% 100%','25% 100%','50% 100%','75% 100%','100% 100%'];
  return `<span class="actorFacing motion-${motion}"><span class="actorIcon${walking ? ' articulated' : ''}" style="--sprite-position:${positions[character]}">${parts}</span></span>`;
}
