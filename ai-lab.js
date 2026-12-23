// A small nearest-example classifier: predictions use only learner-labelled features.
const aiTrainingCards = [
  {id: 'cat-a', name: 'Karta 1', features: [.95, .15, .70], fur: '#e7a35f'},
  {id: 'dog-a', name: 'Karta 2', features: [.15, .90, .25], fur: '#ae805f'},
  {id: 'cat-b', name: 'Karta 3', features: [.79, .22, .62], fur: '#b3b9cd'},
  {id: 'dog-b', name: 'Karta 4', features: [.33, .72, .35], fur: '#e9c395'}
];
const aiTestCards = [
  {id: 'test-a', features: [.84, .18, .68], fur: '#f2bd7c', truth: 'cat'},
  {id: 'test-b', features: [.22, .84, .30], fur: '#c5a088', truth: 'dog'},
  {id: 'test-c', features: [.50, .50, .57], fur: '#aeb6ce', truth: 'cat'},
  {id: 'test-d', features: [.30, .79, .30], fur: '#ead1ad', truth: 'dog'}
];
let aiLab = null;
const aiClassName = label => label === 'cat' ? '🐱 MACË' : '🐶 QEN';

function aiAnimal(card) {
  const [ears, muzzle, whiskers] = card.features;
  const pointed = ears >= .45;
  const earShapes = pointed ?
    '<path d="M35 62L29 17L64 41M96 41L131 17L125 62" fill="'+card.fur+'" stroke="#59465b" stroke-width="3"/><path d="M38 40L36 28L50 43M110 43L124 28L122 40" fill="#efb3b8"/>' :
    '<ellipse cx="31" cy="67" rx="19" ry="39" fill="#82644f"/><ellipse cx="129" cy="67" rx="19" ry="39" fill="#82644f"/>';
  return `<svg viewBox="0 0 160 150" role="img" aria-label="Figurë kafshe: ${pointed ? 'veshë me majë' : 'veshë të varur'}, ${whiskers > .45 ? 'mustaqe të dukshme' : 'feçkë e zgjatur'}">
    <circle cx="80" cy="77" r="69" fill="#f4f0ff"/>${earShapes}
    <ellipse cx="80" cy="79" rx="49" ry="46" fill="${card.fur}" stroke="#59465b" stroke-width="2"/>
    <ellipse cx="80" cy="99" rx="${20 + muzzle * 14}" ry="${10 + muzzle * 12}" fill="#fff0db"/>
    <circle cx="61" cy="73" r="5" fill="#30253d"/><circle cx="99" cy="73" r="5" fill="#30253d"/>
    <circle cx="62" cy="71" r="1.5" fill="white"/><circle cx="100" cy="71" r="1.5" fill="white"/>
    <path d="M73 89Q80 85 87 89L80 96Z" fill="#725060"/><path d="M80 96V102M70 102Q80 111 90 102" fill="none" stroke="#725060" stroke-width="2" stroke-linecap="round"/>
    ${whiskers > .45 ? '<path d="M53 94L20 89M53 102L21 106M107 94L140 89M107 102L139 106" stroke="#725060" stroke-width="2" stroke-linecap="round"/>' : ''}
  </svg>`;
}

function startAILab() {
  aiLab = {stage: 'label', labels: {}, examples: [], model: [], index: 0,
    prediction: null, feedback: '', reviewed: false,
    correctFirst: 0, corrections: 0, rounds: 0, busy: false, complete: false};
  document.querySelector('#levelModal .modal').classList.add('aiLabModal');
  document.getElementById('levelModalTitle').textContent = 'TRAJNO ROBOTIN TËND';
  document.getElementById('nextLevelBtn').disabled = true;
  renderAILab();
}

function predictAnimal(features, model) {
  let closest = null, distance = Infinity;
  for (const example of model) {
    const current = example.features.reduce((sum, value, i) => sum + (value - features[i]) ** 2, 0);
    if (current < distance) { closest = example; distance = current; }
  }
  return closest ? closest.label : null;
}

// Every stage shows one large instruction and only the buttons needed right now.
function renderAILab() {
  const host = document.getElementById('aiOutcome');
  host.setAttribute('aria-busy', String(aiLab.busy));
  const stageIndex = aiLab.stage === 'label' ? 0 : aiLab.stage === 'done' ? 2 : 1;
  const steps = ['1. Mësoje', '2. Testoje', '3. Gati!'];
  const task = (icon, title, text = '') => `<div class="aiTask" role="status"><span aria-hidden="true">${icon}</span><div><h2>${title}</h2>${text ? `<p>${text}</p>` : ''}</div></div>`;
  let content = `<div class="aiLabSteps">${steps.map((text, i) => `<span class="${i === stageIndex ? 'current' : i < stageIndex ? 'done' : ''}">${i < stageIndex ? '✓ ' : ''}${text}</span>`).join('')}</div>`;
  if (aiLab.stage === 'label') {
    const count = Object.keys(aiLab.labels).length;
    const ready = count === 4 && new Set(Object.values(aiLab.labels)).size === 2;
    const nextCard = aiTrainingCards.find(card => !aiLab.labels[card.id])?.id;
    content += ready ? task('🧠', 'Shumë mirë! Tani shtyp TRAJNO ROBOTIN.') :
      count === 4 ? task('🔍', 'Shiko përsëri: ka edhe mace, edhe qen.', 'Ndrysho përgjigjen te karta që nuk përputhet.') :
      task('👆', 'Çka është në figurë? Shtyp MACË ose QEN.', `Roboti mëson nga përgjigjet e tua. Mbeten ${4 - count} nga 4.`);
    content += `<div class="aiCards">${aiTrainingCards.map(card => {
      const chosen = aiLab.labels[card.id];
      return `<article class="aiAnimalCard ${chosen ? 'is-' + chosen : card.id === nextCard ? 'is-next' : ''}">${aiAnimal(card)}
      <div class="aiLabelChoices">${['cat', 'dog'].map(label => `<button type="button" data-ai="label" data-card="${card.id}" data-label="${label}" aria-label="${card.name}: ${aiClassName(label)}" aria-pressed="${chosen === label}">${aiClassName(label)}</button>`).join('')}</div></article>`;
    }).join('')}</div>`;
    if (ready) content += '<button type="button" class="btn aiPrimary" data-ai="train">🧠 TRAJNO ROBOTIN</button>';
  } else if (aiLab.stage === 'training') {
    content += '<div class="aiTraining"><span class="aiRobot">🤖</span><h2 role="status">Roboti po mëson…</h2><div class="aiTrainingBar"></div></div>';
  } else if (aiLab.stage === 'test') {
    const card = aiTestCards[aiLab.index];
    content += aiLab.reviewed ? task('✅', aiLab.feedback) :
      aiLab.prediction ? task('🤔', 'A e ka qëlluar roboti?', 'Shiko figurën dhe shtyp PO ose JO.') :
      task('👆', 'Figurë e re! Pyete robotin çka është.', 'Këtë figurë roboti nuk e ka parë kurrë.');
    content += `<div class="aiTestDots" role="img" aria-label="Figura ${aiLab.index + 1} nga ${aiTestCards.length}">${aiTestCards.map((_, i) => `<i class="${i < aiLab.index || (i === aiLab.index && aiLab.reviewed) ? 'done' : i === aiLab.index ? 'current' : ''}"></i>`).join('')}</div>
      <div class="aiTestGrid"><div class="aiNewCard">${aiAnimal(card)}</div>
      <div class="aiPrediction"><span class="aiRobot">🤖</span><div class="aiBubble">${aiLab.prediction ? `Mendoj se është<strong>${aiClassName(aiLab.prediction)}</strong>` : 'Jam gati!'}</div></div></div>`;
    if (aiLab.feedback && !aiLab.reviewed) content += `<p class="aiLabNotice" role="status">${aiLab.feedback}</p>`;
    if (!aiLab.prediction) content += '<button type="button" class="btn aiPrimary" data-ai="predict">🤖 PYETE ROBOTIN</button>';
    else if (!aiLab.reviewed) content += '<div class="aiReview"><button type="button" class="btn aiYes" data-ai="confirm">👍 PO, e qëlloi</button><button type="button" class="btn aiNo" data-ai="correct">👎 JO, gaboi</button></div>';
    else content += `<button type="button" class="btn aiPrimary" data-ai="next">${aiLab.index === aiTestCards.length - 1 ? 'SHIKO REZULTATIN 🏆' : 'FIGURA TJETËR ➜'}</button>`;
  } else {
    content += `<div class="aiLabFinished"><span class="aiRobot">🎓🤖</span><h2>E trajnove robotin!</h2><div class="aiLabStats"><div><b>${aiLab.correctFirst} nga ${aiTestCards.length}</b><span>i qëlloi vetë roboti</span></div><div><b>${aiLab.corrections}</b><span>ia mësove ti pas gabimit</span></div></div>
      <p><b>Mbaje mend:</b> AI mëson nga shembujt dhe mund të gabojë. Prandaj njeriu e kontrollon.</p>
      <p class="aiSimulationNote">Simulim mësimor: roboti krahason veshët, feçkën dhe mustaqet me shembujt e tu.</p></div>`;
  }
  host.innerHTML = content;
}

async function trainAIRobot(correction = false) {
  if (!aiLab || aiLab.busy) return;
  if (!correction) {
    if (Object.keys(aiLab.labels).length !== 4 || new Set(Object.values(aiLab.labels)).size < 2) return;
    aiLab.examples = aiTrainingCards.map(card => ({id: card.id, features: [...card.features], label: aiLab.labels[card.id]}));
  }
  const lab = aiLab;
  lab.busy = true;
  lab.stage = 'training';
  renderAILab();
  soundCollect();
  await new Promise(resolve => setTimeout(resolve, 700));
  if (aiLab !== lab) return;
  lab.model = lab.examples.map(example => ({...example, features: [...example.features]}));
  lab.rounds++;
  lab.busy = false;
  lab.stage = 'test';
  if (correction) {
    lab.prediction = predictAnimal(aiTestCards[lab.index].features, lab.model);
    lab.reviewed = true;
    lab.feedback = `Bravo! Ia mësove robotit: kjo është ${aiClassName(lab.prediction)}.`;
    soundCollect();
  }
  renderAILab();
  document.querySelector('#aiOutcome [data-ai="predict"], #aiOutcome [data-ai="next"]')?.focus({preventScroll: true});
}

function handleAILabAction(event) {
  const button = event.target.closest('[data-ai]');
  if (!button || !aiLab || aiLab.busy || button.disabled) return;
  const action = button.dataset.ai;
  const label = button.dataset.label;
  if (action === 'label' && aiLab.stage === 'label') {
    aiLab.labels[button.dataset.card] = label;
    soundConnect();
  } else if (action === 'train' && aiLab.stage === 'label') {
    trainAIRobot(); return;
  } else if (aiLab.stage === 'test') {
    const card = aiTestCards[aiLab.index];
    if (action === 'predict' && !aiLab.prediction) {
      aiLab.prediction = predictAnimal(card.features, aiLab.model);
      aiLab.feedback = '';
      soundConnect();
    } else if (action === 'confirm' && aiLab.prediction && !aiLab.reviewed) {
      if (aiLab.prediction === card.truth) {
        aiLab.correctFirst++;
        aiLab.reviewed = true;
        aiLab.feedback = 'Saktë! Roboti e njohu figurën.';
        soundCollect();
      } else aiLab.feedback = '🔍 Shiko mirë veshët dhe mustaqet: a është vërtet ' + aiClassName(aiLab.prediction) + '?';
    } else if (action === 'correct' && aiLab.prediction && !aiLab.reviewed) {
      if (aiLab.prediction === card.truth) {
        aiLab.feedback = '🔍 Shiko mirë veshët dhe mustaqet: roboti këtë herë ka të drejtë.';
      } else {
        // Only two classes: saying the robot is wrong also gives the right label.
        aiLab.examples.push({id: card.id, features: [...card.features], label: card.truth});
        aiLab.corrections++;
        trainAIRobot(true); return;
      }
    } else if (action === 'next' && aiLab.reviewed) {
      aiLab.index++;
      if (aiLab.index === aiTestCards.length) {
        aiLab.stage = 'done';
        aiLab.complete = true;
        markLevelComplete();
        document.getElementById('nextLevelBtn').disabled = false;
        document.getElementById('levelModalTitle').textContent = 'ROBOTI YT MËSOI!';
        soundSuccess();
      } else {
        aiLab.prediction = null;
        aiLab.reviewed = false;
        aiLab.feedback = '';
      }
    } else return;
  } else return;
  renderAILab();
  const target = action === 'label' ? document.querySelector(`[data-card="${button.dataset.card}"][data-label="${label}"]`) :
    document.querySelector('#aiOutcome [data-ai="next"], #aiOutcome [data-ai="predict"], #aiOutcome [data-ai="confirm"]');
  (target || document.getElementById('nextLevelBtn')).focus({preventScroll: true});
}
document.getElementById('aiOutcome').addEventListener('click', handleAILabAction);


// Mission 12: sort examples by data type before giving them to the AI.
const dataTypes = {image: '📷 PAMJE', audio: '🎙️ ZË', text: '✍️ SHKRIM'};
const dataSamples = [
  {icon: '🖼️', name: 'Foto e një mali', type: 'image', why: 'Foton e shohim.'},
  {icon: '🎵', name: 'Një këngë', type: 'audio', why: 'Këngën e dëgjojmë.'},
  {icon: '✉️', name: 'Një letër', type: 'text', why: 'Letrën e lexojmë.'},
  {icon: '🐕', name: 'Lehja e qenit', type: 'audio', why: 'Lehjen e dëgjojmë.'},
  {icon: '🎨', name: 'Një vizatim', type: 'image', why: 'Vizatimin e shohim.'},
  {icon: '📖', name: 'Një tregim në libër', type: 'text', why: 'Tregimin e lexojmë.'}
];
let dataGame = null;

function startDataGame() {
  dataGame = {index: 0, wrong: [], solved: false, firstTry: 0};
  document.querySelector('#levelModal .modal').classList.add('aiLabModal');
  document.getElementById('levelModalTitle').textContent = 'NDIHMOJE AI-NË T’I NDAJË SHEMBUJT';
  document.getElementById('nextLevelBtn').disabled = true;
  renderDataGame();
}

function renderDataGame() {
  const game = dataGame, sample = dataSamples[game.index];
  const task = (icon, title, text) => `<div class="aiTask" role="status"><span aria-hidden="true">${icon}</span><div><h2>${title}</h2><p>${text}</p></div></div>`;
  let content;
  if (!sample) {
    content = `<div class="aiLabFinished"><span class="aiRobot">🎉🤖</span><h2>Shembujt janë gati për AI!</h2>
      <div class="dataGroups">${Object.entries(dataTypes).map(([type, label]) => `<div><b>${label}</b><span>${dataSamples.filter(item => item.type === type).map(item => item.icon).join(' ')}</span></div>`).join('')}</div>
      <p>I qëllove me të parën: <b>${game.firstTry} nga ${dataSamples.length}</b></p>
      <p><b>Mbaje mend:</b> një grup shembujsh për AI quhet <b>dataset</b>.</p></div>`;
  } else {
    content = game.solved ? task('✅', 'Saktë!', sample.why) :
      task('👆', 'Çfarë lloji është ky shembull?', 'A e sheh, e dëgjon apo e lexon? Shtyp një buton.');
    content += `<div class="aiTestDots" role="img" aria-label="Shembulli ${game.index + 1} nga ${dataSamples.length}">${dataSamples.map((_, i) => `<i class="${i < game.index || (i === game.index && game.solved) ? 'done' : i === game.index ? 'current' : ''}"></i>`).join('')}</div>
      <div class="dataSample"><span aria-hidden="true">${sample.icon}</span><b>${sample.name}</b></div>`;
    if (game.wrong.length && !game.solved) content += `<p class="aiLabNotice" role="status">🔍 Jo ${dataTypes[game.wrong.at(-1)]}. Provo një tjetër!</p>`;
    content += game.solved ? `<button type="button" class="btn aiPrimary" data-sort="next">${game.index === dataSamples.length - 1 ? 'PËRFUNDO 🏆' : 'SHEMBULLI TJETËR ➜'}</button>` :
      `<div class="dataChoices">${Object.entries(dataTypes).map(([type, label]) => `<button type="button" class="btn sort-${type}" data-sort="${type}" ${game.wrong.includes(type) ? 'disabled' : ''}>${label}</button>`).join('')}</div>`;
  }
  document.getElementById('aiOutcome').innerHTML = content;
}

document.getElementById('aiOutcome').addEventListener('click', event => {
  const button = event.target.closest('[data-sort]');
  if (!button || button.disabled || !dataGame) return;
  const choice = button.dataset.sort, sample = dataSamples[dataGame.index];
  if (choice === 'next' && dataGame.solved) {
    dataGame.index++;
    dataGame.wrong = [];
    dataGame.solved = false;
    if (dataGame.index === dataSamples.length) {
      markLevelComplete();
      document.getElementById('nextLevelBtn').disabled = false;
      document.getElementById('levelModalTitle').textContent = 'MISIONI U KRYE!';
      soundSuccess();
    }
  } else if (choice === sample?.type && !dataGame.solved) {
    dataGame.solved = true;
    if (!dataGame.wrong.length) dataGame.firstTry++;
    soundCollect();
  } else if (sample && !dataGame.solved) {
    dataGame.wrong.push(choice);
    soundWrong();
  } else return;
  renderDataGame();
  (document.querySelector('#aiOutcome [data-sort]:not(:disabled)') || document.getElementById('nextLevelBtn')).focus({preventScroll: true});
});
