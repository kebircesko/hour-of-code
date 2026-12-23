// Internal block clipboard: text fields keep their usual system copy/paste.
let copiedBlock = null;
let selectedBlockId = null;
let blockMenuTarget = null;
let blockMenu;

function locateEditorBlock(id) {
  const find = list => {
    for (let index=0;index<list.length;index++) {
      const item=list[index];
      if (item.id===id) return {item,list,index};
      if (item.body) { const nested=find(item.body); if (nested) return nested; }
    }
  };
  return find(program) || looseStacks.map(find).find(Boolean);
}
function refreshBlockSelection() {
  workspace.querySelectorAll('.clipboard-selected').forEach(el=>el.classList.remove('clipboard-selected'));
  if (selectedBlockId) [...workspace.querySelectorAll('[data-block-id]')].find(el=>el.dataset.blockId===selectedBlockId)?.classList.add('clipboard-selected');
}
function hideBlockMenu() { if (blockMenu) blockMenu.hidden=true; }
function copyEditorBlock() {
  const source = blockMenuTarget?.source || locateEditorBlock(selectedBlockId)?.item;
  if (!source) return;
  copiedBlock=JSON.parse(JSON.stringify(source));
  status.textContent='📋 Blloku u kopjua. Përdor Paste ose Ctrl+V për ta ngjitur.';
  hideBlockMenu();
}
function pasteEditorBlock() {
  if (!copiedBlock || running || levelTransition) return;
  const isEvent=!!levels[lvl].events;
  const eventBlock=copiedBlock.type==='EV' || copiedBlock.type.startsWith('EA_');
  if (eventBlock!==isEvent || (copiedBlock.type==='REP'&&!levels[lvl].rep) || (eventSettings[copiedBlock.type.slice(3)]&&levels[lvl].events!==4)) {
    showProgramFeedback('Ky bllok nuk përdoret në këtë detyrë. Kopjo një bllok nga detyra aktuale.'); hideBlockMenu();return;
  }
  const clone=item=>{
    const fresh={...item,id:`b${++blockId}`};
    if (item.body) fresh.body=item.body.map(clone);
    return fresh;
  };
  const item=clone(copiedBlock);
  const selected=locateEditorBlock(selectedBlockId);
  let target=blockMenuTarget?.container || (selected?.item.body ?? selected?.list ?? currentTarget());
  let index=blockMenuTarget?.index ?? (selected&&!selected.item.body ? selected.index+1 : target?.length);
  const point=blockMenuTarget?.point;
  const anchor=blockMenuTarget ? locateEditorBlock(blockMenuTarget.source?.id) : selected;
  if (!point && item.type==='REP' && anchor?.item.type==='REP') {target=anchor.list;index=anchor.index+1;}
  if (!point && item.type==='REP' && [...program,...looseStacks.flat()].some(block=>block.type==='REP'&&block.body===target)) {
    showProgramFeedback('Repeat nuk mund të futet brenda një Repeat tjetër. Zgjidh Workspace ose një bllok jashtë Repeat-it.');hideBlockMenu();return;
  }
  begin();
  rememberEdit();
  if (point || item.type==='EV' || !target || (isEvent&&target===program)) {
    if (isEvent) looseStacks.forEach(stack=>{stack.auto=false;});
    const stack=[item];stack.auto=false;
    stack.x=Math.max(8,Math.min(point?.x ?? 24,workspace.clientWidth-230));stack.y=Math.max(isEvent?60:12,point?.y ?? 90);
    looseStacks.push(stack);target=item.body || stack;
  } else {
    target.splice(Math.min(index??target.length,target.length),0,item);
    if (item.body) target=item.body;
  }
  selectedContainer=target;selectedBlockId=item.id;
  clearProgramFeedback();hideBlockMenu();renderProgram();soundConnect();scrollToAddedBlock(item.id);
  status.textContent='📋 Blloku u ngjit si kopje e re.';
  blockMenuTarget=null;
}
function initializeBlockClipboard() {
  blockMenu=document.createElement('div');blockMenu.className='blockContextMenu';blockMenu.hidden=true;blockMenu.setAttribute('role','menu');
  blockMenu.innerHTML='<button type="button" data-action="copy" role="menuitem">Copy <kbd>Ctrl+C</kbd></button><button type="button" data-action="paste" role="menuitem">Paste <kbd>Ctrl+V</kbd></button>';
  document.body.appendChild(blockMenu);
  blockMenu.addEventListener('click',event=>{
    const action=event.target.closest('[data-action]')?.dataset.action;
    if(action==='copy')copyEditorBlock();if(action==='paste')pasteEditorBlock();
  });
  workspace.addEventListener('click',event=>{
    const block=event.target.closest('[data-block-id]');
    if (block) {selectedBlockId=block.dataset.blockId;blockMenuTarget=null;refreshBlockSelection();}
  },true);
  const context=event=>{
    if (running || levelTransition || event.target.closest('input,select,textarea')) return;
    event.preventDefault();
    const block=event.target.closest('[data-block-id]'),paletteBlock=event.target.closest('.palette [data-type]');
    const source=block?locateEditorBlock(block.dataset.blockId):null;
    const zone=event.target.closest('.eventBody,.repeatBody,.dropzone');
    selectedBlockId=block?.dataset.blockId || null;
    blockMenuTarget={source:source?.item || (paletteBlock?makeBlock(paletteBlock.dataset.type):null)};
    if (source) {
      blockMenuTarget.container=source.item.body || source.list;
      blockMenuTarget.index=source.item.body?source.item.body.length:source.index+1;
    } else if(zone) {
      blockMenuTarget.container=zoneContainers.get(zone);blockMenuTarget.index=blockMenuTarget.container?.length;
    } else if(workspace.contains(event.target)) {
      const rect=workspace.getBoundingClientRect();blockMenuTarget.point={x:event.clientX-rect.left+workspace.scrollLeft,y:event.clientY-rect.top+workspace.scrollTop};
    }
    blockMenu.querySelector('[data-action="copy"]').disabled=!blockMenuTarget.source;
    blockMenu.querySelector('[data-action="paste"]').disabled=!copiedBlock;
    blockMenu.hidden=false;
    blockMenu.style.left=Math.max(4,Math.min(event.clientX,innerWidth-blockMenu.offsetWidth-6))+'px';
    blockMenu.style.top=Math.max(4,Math.min(event.clientY,innerHeight-blockMenu.offsetHeight-6))+'px';
    refreshBlockSelection();
    blockMenu.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
  };
  workspace.addEventListener('contextmenu',context);palette.addEventListener('contextmenu',context);
  document.addEventListener('pointerdown',event=>{if(!blockMenu.contains(event.target)){hideBlockMenu();blockMenuTarget=null;}},true);
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape')hideBlockMenu();
    if(!(event.ctrlKey||event.metaKey)||event.altKey||event.target.closest('input,select,textarea,[contenteditable="true"]'))return;
    if(document.querySelector('dialog[open]')||levelModal.style.display==='grid'||finishModal.style.display==='grid')return;
    if(event.key.toLowerCase()==='c'&&!window.getSelection()?.toString()&&selectedBlockId&&!running){event.preventDefault();blockMenuTarget=null;copyEditorBlock();}
    if(event.key.toLowerCase()==='v'&&copiedBlock&&!running){event.preventDefault();blockMenuTarget=null;pasteEditorBlock();}
  });
  window.addEventListener('resize',hideBlockMenu);window.addEventListener('blur',hideBlockMenu);
}
