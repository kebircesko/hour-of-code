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
const aiClassName = label => label === 'cat' ? 'MACË' : 'QEN';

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
    prediction: null, feedback: '', reviewed: false, correcting: false,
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

function renderAILab() {
  const host = document.getElementById('aiOutcome');
  host.setAttribute('aria-busy', String(aiLab.busy));
  const stageIndex = aiLab.stage === 'label' ? 0 : aiLab.stage === 'done' ? 2 : 1;
  const steps = ['1. Etiketo', '2. Trajno dhe testo', '3. Rezultati'];
  let content = `<div class="aiLabSteps">${steps.map((text, i) => `<span class="${i === stageIndex ? 'current' : i < stageIndex ? 'done' : ''}">${text}</span>`).join('')}</div>`;
  if (aiLab.stage === 'label') {
    const count = Object.keys(aiLab.labels).length;
    const labels = new Set(Object.values(aiLab.labels));
    content += `<h2>Kartat e misionit u hapën! 🐱 🐶 🏷️</h2><p>Etiketo katër shembujt që roboti të mësojë dallimin. Shiko veshët, feçkën dhe mustaqet.</p>
      <div class="aiCards">${aiTrainingCards.map(card => `<article class="aiAnimalCard"><b>${card.name}</b>${aiAnimal(card)}
      <div class="aiLabelChoices">${['cat', 'dog'].map(label => `<button type="button" data-ai="label" data-card="${card.id}" data-label="${label}" aria-pressed="${aiLab.labels[card.id] === label}">${aiClassName(label)}</button>`).join('')}</div></article>`).join('')}</div>
      <p class="aiLabNotice" role="status">${count}/4 karta të etiketuara${count === 4 && labels.size < 2 ? ' — shto shembuj për të dyja kategoritë.' : ''}</p>
      <button type="button" class="btn aiPrimary" data-ai="train" ${count < 4 || labels.size < 2 ? 'disabled' : ''}>🧠 TRAJNO ROBOTIN</button>`;
  } else if (aiLab.stage === 'training') {
    content += '<div class="aiTraining"><span class="aiRobot">🤖</span><h2 role="status">Roboti po mëson nga shembujt…</h2><div class="aiTrainingBar"></div><p>Etiketat e tua po bëhen pjesë e modelit.</p></div>';
  } else if (aiLab.stage === 'test') {
    const card = aiTestCards[aiLab.index];
    content += `<div class="aiTestHeading"><h2>Prova ${aiLab.index + 1} / ${aiTestCards.length}</h2><span>🧠 Trajnime: ${aiLab.rounds}</span></div>
      <p>Kjo figurë është e re. A do ta njohë roboti?</p><div class="aiTestGrid"><div class="aiNewCard">${aiAnimal(card)}<b>FIGURË E RE</b></div>
      <div class="aiPrediction"><span class="aiRobot">🤖</span>`;
    if (!aiLab.prediction) {
      content += '<p>Jam gati ta provoj!</p><button type="button" class="btn aiPrimary" data-ai="predict">BËJ PARASHIKIMIN ✨</button>';
    } else {
      content += `<p>Roboti parashikon</p><strong>${aiClassName(aiLab.prediction)}</strong>`;
      if (!aiLab.reviewed && !aiLab.correcting) content += '<div class="aiReview"><button type="button" data-ai="confirm">✓ Është saktë</button><button type="button" data-ai="correct">✎ Korrigjoje</button></div>';
      if (aiLab.correcting) content += `<p>Cila është etiketa e saktë?</p><div class="aiLabelChoices">${['cat', 'dog'].map(label => `<button type="button" data-ai="teach" data-label="${label}">${aiClassName(label)}</button>`).join('')}</div>`;
    }
    content += `</div></div><p class="aiLabNotice" role="status">${aiLab.feedback || 'Shiko figurën dhe kontrollo përgjigjen e robotit.'}</p>`;
    if (aiLab.reviewed) content += `<button type="button" class="btn aiPrimary" data-ai="next">${aiLab.index === aiTestCards.length - 1 ? 'SHIKO REZULTATIN 🏆' : 'FIGURA TJETËR →'}</button>`;
  } else {
    content += `<div class="aiLabFinished"><span class="aiRobot">🎓🤖</span><h2>E trajnove robotin!</h2><div class="aiLabStats"><div><b>${aiLab.correctFirst}/${aiTestCards.length}</b><span>Saktë në provën e parë</span></div><div><b>${aiLab.corrections}</b><span>Korrigjime të mësuara</span></div><div><b>${aiLab.rounds}</b><span>Trajnime</span></div></div>
      <p>${aiLab.corrections ? 'Korrigjimet e tua iu shtuan shembujve dhe ndryshuan parashikimin e robotit.' : 'Shembujt e etiketuar e ndihmuan robotin t’i dallojë figurat.'}</p><p><b>AI mund të gabojë.</b> Kontrollimi dhe shembujt e mirë e ndihmojnë të përmirësohet.</p></div>`;
  }
  content += '<p class="aiSimulationNote">Simulim mësimor: roboti krahason veshët, feçkën dhe mustaqet me shembujt që ti ke etiketuar.</p>';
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
    const before = lab.prediction;
    lab.prediction = predictAnimal(aiTestCards[lab.index].features, lab.model);
    lab.correcting = false;
    lab.reviewed = true;
    lab.feedback = `✅ Roboti mësoi nga korrigjimi: ${aiClassName(before)} → ${aiClassName(lab.prediction)}. Ky shembull u shtua në trajnim.`;
    soundCollect();
  } else lab.feedback = 'Trajnimi u krye! Tani testo robotin me figura që nuk i ka parë.';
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
      aiLab.feedback = 'Ti je kontrolluesi! A përputhet përgjigjja me figurën?';
      soundConnect();
    } else if (action === 'confirm' && aiLab.prediction && !aiLab.reviewed) {
      if (aiLab.prediction === card.truth) {
        aiLab.correctFirst++;
        aiLab.reviewed = true;
        aiLab.feedback = '✅ Saktë! Roboti e njohu figurën e re.';
        soundCollect();
      } else aiLab.feedback = '🔍 Shiko edhe një herë veshët dhe mustaqet. Roboti gaboi — ndihmoje me “Korrigjoje”.';
    } else if (action === 'correct' && aiLab.prediction && !aiLab.reviewed) {
      aiLab.correcting = true;
      aiLab.feedback = 'Zgjidh etiketën e saktë, pastaj roboti do të ritrajnohet.';
    } else if (action === 'teach' && aiLab.correcting) {
      if (label !== card.truth) {
        aiLab.feedback = '🔍 Kontrollo tiparet e figurës: veshët me majë dhe mustaqet tregojnë macen; veshët e varur dhe feçka e gjatë tregojnë qenin.';
      } else if (aiLab.prediction === label) {
        aiLab.correctFirst++;
        aiLab.reviewed = true;
        aiLab.correcting = false;
        aiLab.feedback = '✅ Përgjigjja ishte e saktë. Nuk nevojitet korrigjim.';
      } else {
        aiLab.examples.push({id: card.id, features: [...card.features], label});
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
        aiLab.correcting = false;
        aiLab.feedback = '';
      }
    } else return;
  } else return;
  renderAILab();
  const target = action === 'label' ? document.querySelector(`[data-card="${button.dataset.card}"][data-label="${label}"]`) :
    document.querySelector('#aiOutcome [data-ai="next"], #aiOutcome [data-ai="predict"], #aiOutcome [data-ai="confirm"], #aiOutcome [data-ai="teach"]');
  (target || document.getElementById('nextLevelBtn')).focus({preventScroll: true});
}
document.getElementById('aiOutcome').addEventListener('click', handleAILabAction);
