// Each mission has its own environment and a clearly marked obstacle.
const worlds = {
  forest: {name: 'Baza robotike', obstacle: 'Gjenerator elektrik', shape: 'generator'},
  farm: {name: 'Çatitë e qytetit', obstacle: 'Oxhak', shape: 'chimney'},
  space: {name: 'Sipërfaqja e Marsit', obstacle: 'Shkëmb hapësinor', shape: 'asteroid'},
  ocean: {name: 'Stacioni nënujor', obstacle: 'Shkëmb nënujor', shape: 'reef'},
  castle: {name: 'Rrjeti i sigurisë', obstacle: 'Firewall i mbyllur', shape: 'firewall'},
  jungle: {name: 'Fabrika automatike', obstacle: 'Mekanizëm në punë', shape: 'machine'},
  ice: {name: 'Laboratori i të dhënave', obstacle: 'Server i zënë', shape: 'server'},
  desert: {name: 'Zona e sensorëve', obstacle: 'Fushë elektrike', shape: 'electric'},
  city: {name: 'Qyteti inteligjent', obstacle: 'Barrierë rrugore', shape: 'barrier'},
  final: {name: 'Qendra e inteligjencës artificiale', obstacle: 'Nyje e bllokuar', shape: 'node'}
};

function worldObstacle(shape) {
  const art = {
    generator: '<rect x="12" y="15" width="40" height="35" rx="7" fill="#304b77" stroke="#a6c7ff" stroke-width="2"/><rect x="17" y="20" width="30" height="23" rx="3" fill="#162a50"/><path d="M35 19L25 33H33L29 45L42 29H34Z" fill="#ffda66"/><path d="M21 51V55M43 51V55" stroke="#89a9d7" stroke-width="4"/>',
    chimney: '<path d="M8 52L32 34L56 52Z" fill="#a8483c" stroke="#5f2a26" stroke-width="2"/><rect x="22" y="18" width="20" height="28" fill="#c9705a" stroke="#5f2a26" stroke-width="2"/><path d="M22 27H42M22 36H42M32 18V27M27 27V36M37 27V36" stroke="#5f2a26" stroke-width="1.5"/><rect x="19" y="13" width="26" height="7" rx="1" fill="#8a3e34" stroke="#5f2a26" stroke-width="2"/><path d="M29 10Q25 6 31 3M37 10Q33 6 39 3" fill="none" stroke="#e8edf2" stroke-width="3" stroke-linecap="round"/>',
    asteroid: '<path d="M11 26L22 12L42 10L55 25L51 45L35 55L14 46Z" fill="#9b706a" stroke="#e4aca0" stroke-width="2"/><path d="M22 12L27 31L11 26M27 31L35 55M27 31L55 25" fill="none" stroke="#654952" stroke-width="2"/><ellipse cx="39" cy="23" rx="6" ry="5" fill="#654952"/><ellipse cx="21" cy="41" rx="4" ry="3" fill="#704f54"/>',
    reef: '<path d="M9 49L16 29L29 21L39 28L47 22L56 49Z" fill="#367d8b" stroke="#8dcbd1" stroke-width="2"/><path d="M26 49V27M26 38L19 33M26 34L34 27" stroke="#fc929f" stroke-width="4" stroke-linecap="round"/><path d="M42 49V35L49 30" stroke="#f7c46b" stroke-width="4" stroke-linecap="round"/><circle cx="12" cy="17" r="3" fill="#a6e5f4"/><circle cx="48" cy="12" r="2" fill="#a6e5f4"/>',
    firewall: '<path d="M32 7L53 16V32Q51 47 32 57Q13 47 11 32V16Z" fill="#552b72" stroke="#eb94ff" stroke-width="2"/><rect x="23" y="28" width="18" height="16" rx="3" fill="#ff6783"/><path d="M26 28V23A6 6 0 0 1 38 23V28" fill="none" stroke="#ffd7e2" stroke-width="3"/><path d="M32 34V39" stroke="#552b72" stroke-width="3"/>',
    machine: '<rect x="9" y="14" width="46" height="38" rx="5" fill="#4e535d" stroke="#ced4de" stroke-width="2"/><path d="M10 45H54" stroke="#f6ba45" stroke-width="5"/><path d="M14 45L19 49M27 45L32 49M40 45L45 49" stroke="#353d49" stroke-width="4"/><path d="M32 19V23M32 37V41M21 30H25M39 30H43M24 22L27 25M37 35L40 38M24 38L27 35M37 25L40 22" stroke="#ffce70" stroke-width="5"/><circle cx="32" cy="30" r="9" fill="#e88c41"/><circle cx="32" cy="30" r="4" fill="#48505d"/>',
    server: '<rect x="14" y="9" width="36" height="47" rx="5" fill="#bfd4e6" stroke="#487998" stroke-width="2"/><rect x="19" y="14" width="26" height="10" rx="2" fill="#284b64"/><rect x="19" y="28" width="26" height="10" rx="2" fill="#284b64"/><rect x="19" y="42" width="26" height="9" rx="2" fill="#284b64"/><path d="M24 19H34M24 33H34M24 46H34" stroke="#7fcce9" stroke-width="2"/><circle cx="40" cy="19" r="2" fill="#ff7e80"/><circle cx="40" cy="33" r="2" fill="#ff7e80"/><circle cx="40" cy="46" r="2" fill="#ff7e80"/>',
    electric: '<path d="M13 51V20M51 51V20" stroke="#6a5251" stroke-width="6"/><circle cx="13" cy="18" r="6" fill="#ffc168" stroke="#f5e0ac" stroke-width="2"/><circle cx="51" cy="18" r="6" fill="#ffc168" stroke="#f5e0ac" stroke-width="2"/><path d="M15 30L24 23L27 37L35 25L39 39L49 31" fill="none" stroke="#fff07c" stroke-width="4" stroke-linejoin="round"/><path d="M8 53H19M45 53H56" stroke="#bda091" stroke-width="5"/>',
    barrier: '<path d="M17 40V55M47 40V55" stroke="#9badc2" stroke-width="5"/><rect x="7" y="21" width="50" height="22" rx="3" fill="#ffd469" stroke="#495366" stroke-width="2"/><path d="M10 22L22 42M24 22L36 42M38 22L50 42" stroke="#4a4f60" stroke-width="7"/><circle cx="15" cy="16" r="4" fill="#ff9570"/><circle cx="49" cy="16" r="4" fill="#ff9570"/>',
    node: '<path d="M12 23L32 11L52 23V45L32 56L12 45Z" fill="#542957" stroke="#f4a3d9" stroke-width="2"/><path d="M12 23L32 35L52 23M32 35V56" fill="none" stroke="#a865a4" stroke-width="2"/><path d="M25 21L39 30M39 21L25 30" stroke="#ff818f" stroke-width="4" stroke-linecap="round"/><path d="M4 34H10M54 34H60M32 2V8" stroke="#ee8dc4" stroke-width="3"/>'
  };
  return `<span class="obstacleIcon" aria-hidden="true"><svg viewBox="0 0 64 64">${art[shape]}</svg></span>`;
}

// One continuous scene behind each map. Drawn in code, so it works offline and stays static.
const worldScenes = {};
function worldScene(theme) {
  return worldScenes[theme] ??= `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 700">' + drawScene(theme) + '</svg>')}")`;
}
function drawScene(theme) {
  const rect = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
  const circle = (x, y, r, fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
  const line = (d, stroke, width = 4, extra = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const shape = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
  const sky = (from, to) => `<defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs>${rect(0, 0, 700, 700, 'url(#g)')}`;
  const gear = (x, y, r, fill, hole) => circle(x, y, r, 'none', `stroke="${fill}" stroke-width="${r * .4}" stroke-dasharray="${r * .3927}"`) + circle(x, y, r * .85, fill) + circle(x, y, r * .35, hole);
  const tree = (x, y, r) => circle(x, y, r, '#3f7a52') + circle(x - r * .25, y - r * .25, r * .6, '#549466');
  const scenes = {
    // Robot base: charging pad and circuit tracks.
    forest: () => sky('#27507e', '#152f56') + circle(350, 350, 235, '#2f6296') + circle(350, 350, 180, '#234c7b') + circle(350, 350, 180, 'none', 'stroke="#58b8ee" stroke-width="7" stroke-dasharray="60 26"') + shape('M375 230L285 365H345L320 470L420 325H358Z', '#4a8cc0') +
      ['M0 90H120L175 145', 'M0 250H60L105 295', 'M700 110H590L530 170', 'M700 420H640L595 375', 'M90 700V600L175 530', 'M610 700V600L530 530', 'M350 0V80'].map(d => line(d, '#4c9fd6', 6)).join('') + [[175, 145], [105, 295], [530, 170], [595, 375], [175, 530], [530, 530], [350, 85]].map(([x, y]) => circle(x, y, 12, '#7fdcff')).join(''),
    // City seen from the drone: roofs, trees and a landing pad.
    farm: () => rect(0, 0, 700, 700, '#8fa3b3') + [[15, 15, 190, 170, '#c98f7a'], [240, 15, 210, 120, '#9db7cf'], [485, 15, 200, 190, '#d8bd8a'], [15, 225, 150, 210, '#a9c3a4'], [500, 245, 185, 180, '#c98f7a'], [15, 475, 200, 210, '#9db7cf'], [255, 545, 200, 140, '#d8bd8a'], [495, 465, 190, 220, '#a9c3a4']].map(([x, y, w, h, fill]) => rect(x + 8, y + 10, w, h, '#6b7f8f', 'rx="6"') + rect(x, y, w, h, fill, 'rx="6"') + line(`M${x + 12} ${y + h / 2}H${x + w - 12}`, '#ffffff66', 5) + rect(x + w * .62, y + 18, 34, 26, '#ffffff66', 'rx="3"')).join('') +
      circle(155, 550, 88, '#6f8798') + circle(155, 550, 76, 'none', 'stroke="#f4e6b0" stroke-width="8"') + line('M118 510V590M192 510V590M118 550H192', '#f4e6b0', 11) + tree(222, 200, 24) + tree(475, 230, 22) + tree(235, 455, 24) + tree(472, 450, 22),
    // Mars: craters, dunes and rover tracks.
    space: () => sky('#b5674a', '#7c3b38') + ['M0 120Q180 60 350 130T700 100V0H0Z', 'M0 640Q200 560 380 630T700 590V700H0Z'].map(d => shape(d, '#8f4a40')).join('') + line('M0 230Q190 180 370 240T700 210', '#cf8460', 9) + line('M0 520Q210 450 400 530T700 480', '#cf8460', 9) +
      [[130, 330, 62], [540, 330, 80], [330, 420, 42], [610, 580, 48], [250, 110, 40], [90, 590, 36]].map(([x, y, r]) => circle(x, y, r, '#cd8160') + circle(x + 4, y + 5, r * .82, '#6d3535') + circle(x + 9, y + 11, r * .62, '#874640')).join('') +
      line('M700 640C520 520 460 640 390 540S420 300 330 200S150 170 120 100', '#5d2e30', 9, 'stroke-dasharray="5 15"') + line('M700 668C510 548 440 668 364 550S392 312 304 218S132 198 92 112', '#5d2e30', 9, 'stroke-dasharray="5 15"'),
    // Sea floor: light rays, fish, seaweed and sand.
    ocean: () => sky('#2ba6bd', '#0a4567') + [[60, 90], [250, 120], [470, 90], [620, 70]].map(([x, w]) => shape(`M${x} 0H${x + w}L${x + w - 90} 560H${x - 150}Z`, '#c5fbff', 'opacity=".13"')).join('') + shape('M0 610Q150 560 330 605T700 580V700H0Z', '#c9a874') + shape('M0 655Q200 610 420 655T700 635V700H0Z', '#ad8a5b') +
      [[70, 620], [110, 630], [590, 610], [630, 625], [330, 625]].map(([x, y]) => line(`M${x} ${y}q-28 -40 0 -75t0 -75t0 -60`, '#2f9a72', 13)).join('') + [[190, 190, 1], [500, 270, -1], [260, 440, 1], [560, 90, -1]].map(([x, y, d]) => `<g transform="translate(${x} ${y}) scale(${d} 1)" fill="#0d5c7b"><ellipse rx="42" ry="22"/><path d="M-34 0L-68 -22V22Z"/><circle cx="24" cy="-6" r="4" fill="#9ae6ee"/></g>`).join('') + [[130, 330, 12], [150, 290, 8], [420, 160, 13], [440, 120, 8], [610, 400, 12], [625, 365, 7], [360, 500, 9]].map(([x, y, r]) => circle(x, y, r, 'none', 'stroke="#c5fbff" stroke-width="4" opacity=".6"')).join(''),
    // Security network: shield, linked nodes and data.
    castle: () => sky('#4a2f78', '#24163f') + ['M60 80L210 190L90 370L220 540L80 640', 'M640 80L500 190L610 370L480 540L630 640', 'M210 190L350 70L500 190', 'M220 540L350 640L480 540'].map(d => line(d, '#8558bd', 5)).join('') + shape('M350 140L530 205V345Q520 495 350 575Q180 495 170 345V205Z', '#5b3a8e', 'stroke="#b184ea" stroke-width="9"') + circle(350, 315, 44, '#9a6ad6') + shape('M330 330H370L385 440H315Z', '#9a6ad6') +
      [[60, 80], [210, 190], [90, 370], [220, 540], [80, 640], [640, 80], [500, 190], [610, 370], [480, 540], [630, 640], [350, 70], [350, 640]].map(([x, y]) => circle(x, y, 15, '#c79cf5')).join(''),
    // Factory: conveyor belts, gears and safety stripes.
    jungle: () => sky('#8a7455', '#57493a') + gear(140, 190, 95, '#6d5a43', '#8a7455') + gear(575, 480, 115, '#6b5842', '#57493a') + gear(290, 95, 50, '#7a664c', '#8a7455') + rect(0, 330, 700, 74, '#443c35') + line('M0 330H700M0 404H700', '#b59a68', 7) + Array.from({length: 12}, (_, i) => line(`M${20 + i * 60} 345l22 22l-22 22`, '#7c6b51', 7)).join('') +
      Array.from({length: 18}, (_, i) => shape(`M${i * 40} 700l22 -34h20l-22 34Z`, '#e3ab3d') + shape(`M${i * 40} 34l22 -34h20l-22 34Z`, '#e3ab3d')).join('') + rect(70, 520, 190, 110, '#4b423a', 'rx="10"') + [105, 165, 225].map((x, i) => circle(x, 575, 17, ['#7fae62', '#dba23f', '#b9614a'][i])).join(''),
    // Laboratory: atom, flask and measurement lines.
    ice: () => sky('#eaf6fc', '#bcd9e8') + [0, 60, 120].map(a => `<ellipse cx="350" cy="330" rx="215" ry="82" fill="none" stroke="#8fc2dc" stroke-width="9" transform="rotate(${a} 350 330)"/>`).join('') + circle(350, 330, 36, '#6fb0d2') + [[135, 330], [457, 516], [457, 144]].map(([x, y]) => circle(x, y, 17, '#6fb0d2')).join('') + shape('M82 480V560L38 660Q34 680 56 680H156Q178 680 174 660L130 560V480Z', '#d9eef8', 'stroke="#8fc2dc" stroke-width="8"') + shape('M62 610H150L172 662Q174 676 156 676H56Q38 676 40 662Z', '#93d3c5') +
      [[540, 60], [580, 110], [620, 85], [660, 140]].map(([x, h]) => rect(x - 14, 680 - h, 28, h, '#9ccbe2', 'rx="4"')).join('') + line('M20 95H150L175 45L205 145L230 95H330', '#e59aa3', 7) + rect(540, 30, 130, 120, '#d5eaf5', 'rx="10" stroke="#8fc2dc" stroke-width="7"') + line('M560 65H650M560 90H630M560 115H645', '#8fc2dc', 7),
    // Sensor testing ground: waves spreading from sensor posts.
    desert: () => sky('#c98d5e', '#8b5a44') + shape('M0 520Q180 440 360 520T700 480V700H0Z', '#a66e4c') + [[130, 150], [560, 300], [220, 560]].map(([x, y]) => [150, 110, 70].map(r => circle(x, y, r, 'none', 'stroke="#f3cd92" stroke-width="7" opacity=".55"')).join('') + circle(x, y, 26, '#6d4636') + circle(x, y, 12, '#ffd97e')).join('') + line('M130 150C260 260 420 160 560 300S380 480 220 560', '#6d4636', 8, 'stroke-dasharray="2 18"') + [[420, 80], [640, 130], [60, 400], [420, 420], [600, 600], [430, 640]].map(([x, y]) => shape(`M${x} ${y}l16 -20l24 6l8 20l-20 14Z`, '#8f5e45')).join(''),
    // Smart city: streets, crosswalks, houses and parks from above.
    city: () => rect(0, 0, 700, 700, '#46525f') + line('M0 350H700M350 0V700', '#edd37c', 6, 'stroke-dasharray="26 22"') + [[20, 20], [420, 20], [20, 420], [420, 420]].map(([x, y], i) => rect(x, y, 260, 260, i % 3 ? '#5f7466' : '#667382', 'rx="18"')).join('') +
      [[40, 40, 105, 95, '#a8705d'], [165, 60, 95, 120, '#77879a'], [440, 45, 120, 90, '#77879a'], [585, 150, 80, 110, '#a8705d'], [45, 555, 120, 105, '#b0935f'], [185, 440, 75, 95, '#a8705d'], [445, 445, 95, 125, '#b0935f'], [565, 575, 95, 85, '#77879a']].map(([x, y, w, h, fill]) => rect(x, y, w, h, fill, 'rx="5"') + line(`M${x + 8} ${y + h / 2}H${x + w - 8}`, '#ffffff44', 5)).join('') + [[75, 215], [125, 235], [225, 225], [480, 200], [530, 235], [620, 70], [80, 480], [130, 465], [225, 610], [595, 480], [635, 520], [490, 625]].map(([x, y]) => tree(x, y, 21)).join('') +
      Array.from({length: 5}, (_, i) => rect(292 + i * 25, 284, 14, 28, '#d5dce3') + rect(292 + i * 25, 388, 14, 28, '#d5dce3')).join(''),
    // AI centre: a neural network.
    final: () => {
      const layers = [[90, 170, 290, 410, 530], [265, 110, 230, 350, 470, 590], [440, 170, 290, 410, 530], [610, 230, 350, 470]].map(([x, ...ys]) => ys.map(y => [x, y]));
      return sky('#3a3a78', '#1b1d42') + layers.slice(1).map((layer, i) => layer.map(([x, y]) => layers[i].map(([a, b]) => line(`M${a} ${b}L${x} ${y}`, '#6a63b8', 3, 'opacity=".7"')).join('')).join('')).join('') + layers.map((layer, i) => layer.map(([x, y]) => circle(x, y, 25, ['#4c86c6', '#7d64cf', '#a45fc4', '#cf6aa8'][i]) + circle(x, y, 11, '#e6dcff')).join('')).join('');
    }
  };
  return (scenes[theme] || scenes.forest)();
}
