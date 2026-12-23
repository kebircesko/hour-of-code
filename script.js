    const status = document.getElementById("status");
    const repeatCount = document.getElementById("repeatCount");
    const levels = [{
        theme: "forest",
        name: "BAZA ROBOTIKE",
        actorName: "Roboti eksplorues",
        s: [6, 1, 0],
        g: [1, 1],
        walls: ["3,4", "4,4"],
        icon: "🔋",
        actor: "🤖",
        text: "Roboti eksplorues kërkon baterinë e energjisë. Ec drejt!",
        tip: "Vetëm Përpara.",
        rep: false
      },
      {
        theme: "farm",
        name: "DRONI I DËRGESAVE",
        actorName: "Droni i dërgesave",
        s: [5, 1, 0],
        g: [2, 5],
        walls: ["4,3", "3,3", "2,3"],
        icon: "📦",
        actor: "🤖",
        text: "Droni duhet ta marrë pakon me komponentë elektronikë.",
        tip: "Shiko shigjetën ↑ te droni: ajo tregon nga do të ecë. Pas kthesës shto move forward.",
        rep: false
      },
      {
        theme: "space",
        name: "ROVERI HAPËSINOR",
        actorName: "Roveri hapësinor",
        s: [6, 5, 3],
        g: [1, 1],
        walls: ["5,3", "4,3", "2,4"],
        icon: "📡",
        actor: "🤖",
        text: "Çoje roverin te antena 📡, që t’i dërgojë të dhënat në Tokë.",
        tip: "Kujdes drejtimin e roverit.",
        rep: false
      },
      {
        theme: "ocean",
        name: "ROBOTI NËNUJOR",
        actorName: "Roboti nënujor",
        s: [5, 1, 0],
        g: [1, 5],
        walls: ["4,2", "3,2", "3,3", "3,4", "1,2", "2,4"],
        icon: "🐚",
        actor: "🤖",
        text: "Mblidh të 2 guackat 🐚 nga fundi i detit.",
        tip: "Merr të dyja guackat, në cilëndo radhë. Shmang shkëmbinjtë.",
        rep: false,
        collectOnly: true,
        collectibles: [{r:3,c:1,icon:'🐚',label:'guacka'}, {r:1,c:5,icon:'🐚',label:'guacka'}]
      },
      {
        theme: "castle",
        name: "SIGURIA DIGJITALE",
        actorName: "Roboti i sigurisë",
        s: [6, 0, 0],
        g: [2, 6],
        walls: ["5,1", "4,1", "3,3", "2,3", "1,4"],
        icon: "🔑",
        actor: "🤖",
        text: "Mblidh të 3 çelësat e enkriptimit 🔑.",
        tip: "Merr të tre çelësat, në cilëndo radhë. Planifiko rrugën para RUN.",
        rep: false,
        collectOnly: true,
        collectibles: [{r:6,c:2,icon:'🔑',label:'çelësi i enkriptimit'}, {r:2,c:4,icon:'🔑',label:'çelësi i enkriptimit'}, {r:2,c:6,icon:'🔑',label:'çelësi i enkriptimit'}]
      },
      {
        theme: "jungle",
        name: "AUTOMATIZIMI",
        actorName: "Roboti i automatizimit",
        s: [6, 3, 0],
        g: [0, 3],
        walls: ["4,1", "4,5"],
        icon: "⚙️",
        actor: "🤖",
        text: "Mblidh të 3 mekanizmat ⚙️. Përdor Repeat!",
        tip: "Vendos Repeat dhe fut Përpara brenda. Merr të tre mekanizmat.",
        rep: true,
        collectOnly: true,
        collectibles: [{r:4,c:3,icon:'⚙️',label:'mekanizmi'}, {r:2,c:3,icon:'⚙️',label:'mekanizmi'}, {r:0,c:3,icon:'⚙️',label:'mekanizmi'}]
      },
      {
        theme: "ice",
        name: "LABORATORI AI",
        actorName: "Roboti i laboratorit",
        s: [6, 0, 0],
        g: [1, 5],
        walls: ["5,2", "4,2", "3,4", "2,4"],
        icon: "🖥️",
        actor: "🤖",
        text: "1️⃣ Mblidh 📊 të dhënat, 🏷️ etiketat dhe 🧠 modelin. 2️⃣ Pastaj shko te kompjuteri 🖥️.",
        tip: "Kalo mbi 📊, 🏷️ dhe 🧠 para se të arrish te stacioni.",
        rep: true,
        collectibles: [
          {r: 4, c: 0, icon: "📊", label: "të dhënat"},
          {r: 1, c: 2, icon: "🏷️", label: "etiketat"},
          {r: 1, c: 4, icon: "🧠", label: "modeli AI"}
        ]
      },
      ...eventMissionLevels,
      {
        theme: "desert",
        name: "ROBOTI I SENSORËVE",
        actorName: "Roboti i sensorëve",
        s: [6, 6, 3],
        g: [1, 0],
        walls: ["5,4", "4,4", "3,2", "2,2"],
        icon: "🧠",
        actor: "🤖",
        text: "1️⃣ Mblidh 3 shembujt: 📷 fotografinë, 🎙️ zërin dhe ✍️ shkrimin. 2️⃣ Pastaj çoji te AI 🧠.",
        tip: "Dataset-i duhet të ketë 📷, 🎙️ dhe ✍️ para trajnimit.",
        rep: true,
        collectibles: [
          {r: 4, c: 6, icon: "📷", label: "fotografia"},
          {r: 1, c: 4, icon: "🎙️", label: "zëri"},
          {r: 1, c: 2, icon: "✍️", label: "shkrimi"}
        ],
        sortGame: true
      },
      {
        theme: "city",
        name: "DËRGESA AUTONOME",
        actorName: "Roboti i dërgesave autonome",
        s: [6, 0, 0],
        g: [0, 6],
        walls: ["5,1", "3,1", "4,3", "1,3", "2,5"],
        icon: "🏠",
        actor: "🤖",
        text: "1️⃣ Mblidh 📡 radarin, 📷 kamerën dhe 🗺️ hartën. 2️⃣ Pastaj çoje dërgesën te shtëpia 🏠.",
        tip: "Rruga është si shkallë: gjej hapat që përsëriten dhe vendosi brenda një Repeat.",
        rep: true,
        collectibles: [
          {r: 4, c: 1, icon: "📡", label: "radari"},
          {r: 2, c: 3, icon: "📷", label: "kamera"},
          {r: 0, c: 5, icon: "🗺️", label: "harta"}
        ]
      },
      {
        theme: "final",
        name: "TRAJNO ROBOTIN TËND",
        actorName: "Roboti i avancuar AI",
        s: [6, 0, 0],
        g: [0, 6],
        walls: ["5,0", "5,1", "3,1", "2,1", "1,3", "2,3", "3,3", "4,5", "3,5",
          "2,5"
        ],
        icon: "💻",
        actor: "🤖",
        text: "1️⃣ Mblidh kartat 🐱 dhe 🐶 dhe etiketat 🏷️. 2️⃣ Pastaj shko te kompjuteri 💻 dhe trajno robotin!",
        tip: "Mblidh 🐱, 🐶 dhe 🏷️. Në fund do ta trajnosh dhe testosh vetë robotin!",
        rep: true,
        collectibles: [
          {r: 6, c: 2, icon: "🐱", label: "shembulli MACË"},
          {r: 3, c: 2, icon: "🐶", label: "shembulli QEN"},
          {r: 0, c: 4, icon: "🏷️", label: "etiketat e të dhënave"}
        ]
      }
    ];
    let lvl = 0,
      program = [],
      looseStacks = [],
      bot, running = false,
      started = null,
      ticker = null,
      totalRuns = 0,
      runs = 0,
      dragData = null;
    let finishedTime = null;
    let scoreSaved = false;
    let scoreRecordId = null;
    let scoreExportTimer = null;
    let exportedScoreSignature = "";
    const completedLevels = new Set();
    let completedAIResult = null;
    let levelTransition = null;
    let feedbackMessage = null;
    let feedbackBlockId = null;
    let session = null;
    let attemptStarted = false;
    let executionVersion = 0;
    let actorElement = null;
    let collected = new Set();
    let audioContext = null;
    const dirs = [
        [-1, 0],
        [0, 1],
        [1, 0],
        [0, -1]
      ],
      arrows = ["↑", "→", "↓", "←"];

    let audioBus = null;
    let soundEnabled = true;
    let moveBeat = 0;
    const soundVoices = new Set();

    function getAudioContext() {
      if (!soundEnabled) return null;
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return null;
      if (!audioContext) {
        audioContext = new AudioContext();
        audioBus = audioContext.createGain();
        audioBus.gain.value = .7;
        const compressor = audioContext.createDynamicsCompressor();
        compressor.threshold.value = -16;
        compressor.ratio.value = 4;
        audioBus.connect(compressor);
        compressor.connect(audioContext.destination);
        // A quiet, short echo adds space to the chimes.
        const echo = audioContext.createDelay(.5);
        const echoGain = audioContext.createGain();
        echo.delayTime.value = .105;
        echoGain.gain.value = .13;
        audioBus.connect(echo);
        echo.connect(echoGain);
        echoGain.connect(compressor);
      }
      if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
      return audioContext;
    }

    function tone(frequency, duration = .2, options = {}) {
      const context = getAudioContext();
      if (!context) return;
      const start = context.currentTime + (options.delay || 0);
      // Warm, decaying harmonics instead of a flat electronic beep.
      const partials = options.partials || [1, .28, .09];
      partials.forEach((strength, index) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(frequency * (index + 1), start);
        if (options.to) oscillator.frequency.exponentialRampToValueAtTime(
          options.to * (index + 1), start + duration);
        gain.gain.setValueAtTime(.0001, start);
        gain.gain.exponentialRampToValueAtTime((options.volume || .075) * strength,
          start + .006);
        gain.gain.exponentialRampToValueAtTime(.0001, start + duration);
        oscillator.connect(gain);
        gain.connect(audioBus);
        soundVoices.add(oscillator);
        oscillator.start(start);
        oscillator.stop(start + duration + .02);
        oscillator.onended = () => { soundVoices.delete(oscillator); oscillator.disconnect(); gain.disconnect(); };
      });
    }

    function swish(duration = .14, frequency = 1800, volume = .025, delay = 0) {
      const context = getAudioContext();
      if (!context) return;
      const start = context.currentTime + delay;
      const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * duration), context.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      const source = context.createBufferSource();
      const filter = context.createBiquadFilter();
      const gain = context.createGain();
      source.buffer = buffer;
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(frequency, start);
      filter.frequency.exponentialRampToValueAtTime(frequency * .45, start + duration);
      filter.Q.value = .7;
      gain.gain.setValueAtTime(.0001, start);
      gain.gain.exponentialRampToValueAtTime(volume, start + .025);
      gain.gain.exponentialRampToValueAtTime(.0001, start + duration);
      source.connect(filter); filter.connect(gain); gain.connect(audioBus);
      soundVoices.add(source);
      source.start(start);
      source.onended = () => { soundVoices.delete(source); source.disconnect(); filter.disconnect(); gain.disconnect(); };
    }

    function soundConnect() {
      tone(740, .12, {volume: .065, to: 880});
      tone(1175, .16, {volume: .025, delay: .035});
    }
    // Short, filtered motor voices keep mechanical characters distinct without a loud drone.
    function motorSound(frequency, duration = .3, options = {}) {
      const context = getAudioContext();
      if (!context) return;
      const start = context.currentTime + (options.delay || 0);
      const motor = context.createOscillator();
      const filter = context.createBiquadFilter();
      const envelope = context.createGain();
      const pulse = context.createGain();
      const lfo = context.createOscillator();
      const depth = context.createGain();
      motor.type = options.type || "triangle";
      motor.frequency.setValueAtTime(frequency, start);
      motor.frequency.exponentialRampToValueAtTime(options.to || frequency * .8, start + duration);
      filter.type = "lowpass";
      filter.frequency.value = options.cutoff || 1100;
      filter.Q.value = .5;
      envelope.gain.setValueAtTime(.0001, start);
      envelope.gain.exponentialRampToValueAtTime(options.volume || .06, start + .025);
      envelope.gain.setValueAtTime(options.volume || .06, start + duration * .55);
      envelope.gain.exponentialRampToValueAtTime(.0001, start + duration);
      pulse.gain.value = .7;
      lfo.frequency.value = options.pulse || 10;
      depth.gain.value = options.depth || .22;
      lfo.connect(depth); depth.connect(pulse.gain);
      motor.connect(filter); filter.connect(envelope); envelope.connect(pulse); pulse.connect(audioBus);
      soundVoices.add(motor);
      motor.start(start); lfo.start(start);
      motor.stop(start + duration + .02); lfo.stop(start + duration + .02);
      motor.onended = () => {
        soundVoices.delete(motor);
        [motor, filter, envelope, pulse, lfo, depth].forEach(node => node.disconnect());
      };
    }

    // Low knock with a falling pitch: footsteps, wheels and impacts.
    function thump(frequency, delay = 0, volume = .09, duration = .1) {
      tone(frequency, duration, {delay, to: frequency * .5, volume, partials: [1, .3]});
    }
    function bubbles(count = 4, delay = 0, volume = .045) {
      for (let i = 0; i < count; i++) {
        const pitch = 320 + Math.random() * 380;
        tone(pitch, .09, {delay: delay + i * .07, to: pitch * 1.9, volume, partials: [1]});
      }
    }
    // Every robot moves with its own sound; "d" is the length of one step in seconds.
    const characterSoundProfiles = [
      {name: "Hapat e robotit eksplorues", pitch: 659, turn: 520, motor: 190,
        move: d => { [0, d / 2].forEach(t => { thump(210, t, .1); swish(.05, 1500, .02, t); }); motorSound(190, d * .6, {to: 130, pulse: 12, volume: .022}); }},
      {name: "Rotorët e dronit", pitch: 880, turn: 760, motor: 175,
        move: d => { motorSound(165, d, {type: "sawtooth", cutoff: 1250, to: 190, pulse: 34, depth: .3, volume: .045}); swish(d * .9, 2100, .036); }},
      {name: "Motori dhe rrotat e roverit", pitch: 440, turn: 240, motor: 85,
        move: d => { motorSound(80, d, {type: "sawtooth", cutoff: 620, to: 98, pulse: 9, volume: .07}); [0, .3, .62].forEach(t => swish(.1, 750, .04, t * d)); }},
      {name: "Flluskat e robotit nënujor", pitch: 587, turn: 480, motor: 65,
        move: d => { motorSound(65, d, {volume: .03, cutoff: 420, pulse: 5}); swish(d, 420, .035); bubbles(d < .3 ? 2 : 4, .04); }},
      {name: "Hapat e rëndë të robotit të sigurisë", pitch: 740, turn: 660, motor: 220,
        move: d => [0, d / 2].forEach(t => { thump(125, t, .14, .14); tone(1180, .07, {delay: t + .01, volume: .018, partials: [1, .5, .3]}); })},
      {name: "Zinxhirët e robotit të fabrikës", pitch: 392, turn: 310, motor: 72,
        move: d => { motorSound(72, d, {type: "sawtooth", cutoff: 480, pulse: 14, depth: .38, volume: .065}); [0, .25, .5, .75].forEach(t => { thump(165, t * d, .05, .05); swish(.04, 1700, .02, t * d); }); }},
      {name: "Hapat e lehtë të robotit të laboratorit", pitch: 1047, turn: 940, motor: 280,
        move: d => { [0, d / 2].forEach(t => thump(290, t, .075, .08)); tone(1320, .09, {delay: d * .25, to: 1560, volume: .02, partials: [1]}); }},
      {name: "Skaneri i robotit të sensorëve", pitch: 784, turn: 1250, motor: 235,
        move: d => { motorSound(150, d, {to: 175, cutoff: 800, pulse: 11, volume: .05}); tone(1650, .08, {delay: d * .3, to: 1050, volume: .03, partials: [1, .04]}); }},
      {name: "Motori elektrik i robotit të dërgesave", pitch: 523, turn: 390, motor: 135,
        move: d => { motorSound(130, d, {to: 185, cutoff: 850, pulse: 5, depth: .12, volume: .065}); swish(d * .7, 900, .022); }},
      {name: "Hapat e robotit AI", pitch: 988, turn: 1175, motor: 330,
        move: d => { [0, d / 2].forEach((t, i) => { thump(250, t, .075, .08); tone(i ? 784 : 659, .16, {delay: t, volume: .024, partials: [1, .12]}); }); }}
    ];

    // Collected items sound like themselves.
    const itemSounds = {
      "🔋": () => { motorSound(180, .42, {to: 760, cutoff: 1800, pulse: 22, volume: .055}); [880, 1175].forEach((n, i) => tone(n, .2, {delay: .34 + i * .08, volume: .05})); },
      "📦": () => { thump(150, 0, .16, .16); swish(.13, 900, .05, .03); [659, 880].forEach((n, i) => tone(n, .18, {delay: .2 + i * .09, volume: .045})); },
      "📡": () => [1400, 1400, 1850].forEach((n, i) => tone(n, .09, {delay: i * .13, volume: .045, partials: [1, .08]})),
      "🐚": () => { bubbles(6, 0, .06); swish(.4, 600, .04); tone(1175, .35, {delay: .3, volume: .035, partials: [1, .05]}); },
      "🔑": () => [2093, 2637, 2349, 3136].forEach((n, i) => tone(n, .16, {delay: i * .055, volume: .035, partials: [1, .5, .25]})),
      "⚙️": () => { [0, .07, .14, .21].forEach(t => { thump(330, t, .06, .05); tone(1500, .04, {delay: t, volume: .025, partials: [1, .6]}); }); tone(784, .22, {delay: .3, volume: .05}); },
      "📊": () => [523, 659, 587, 880, 1047].forEach((n, i) => tone(n, .07, {delay: i * .06, volume: .045, partials: [1, .2]})),
      "🏷️": () => { swish(.06, 2600, .06); thump(420, .06, .08, .05); tone(1047, .2, {delay: .14, volume: .045}); },
      "🧠": () => [523, 659, 784, 988, 1319].forEach((n, i) => tone(n, .4, {delay: i * .06, volume: .035, partials: [1, .1]})),
      "✉️": () => { swish(.16, 2200, .045); [1319, 1760].forEach((n, i) => tone(n, .28, {delay: .12 + i * .12, volume: .05, partials: [1, .15]})); },
      "📷": () => { swish(.05, 3200, .09); thump(500, .01, .05, .04); swish(.07, 2400, .07, .1); thump(380, .11, .05, .04); },
      "🎙️": () => [392, 494, 587, 494].forEach((n, i) => tone(n, .14, {delay: i * .11, volume: .06, partials: [1, .5, .25]})),
      "✍️": () => [0, .1, .19, .3].forEach((t, i) => swish(.07, 3000 + i % 2 * 900, .055, t)),
      "🗺️": () => { [0, .11].forEach(t => swish(.12, 1700, .055, t)); tone(988, .25, {delay: .24, volume: .045}); },
      "🐱": () => { motorSound(520, .2, {type: "sawtooth", to: 860, cutoff: 1500, pulse: 6, depth: .05, volume: .06}); motorSound(860, .32, {type: "sawtooth", to: 480, cutoff: 1300, pulse: 6, depth: .05, volume: .055, delay: .17}); },
      "🐶": () => [0, .22].forEach(t => { motorSound(330, .13, {type: "sawtooth", to: 170, cutoff: 1100, pulse: 30, depth: .1, volume: .1, delay: t}); swish(.07, 900, .04, t); }),
      "💎": () => [1568, 2093, 2637, 3136].forEach((n, i) => tone(n, .4, {delay: i * .07, volume: .035, partials: [1, .2]})),
      "🦠": () => { motorSound(240, .45, {type: "sawtooth", to: 75, cutoff: 700, pulse: 17, depth: .4, volume: .08}); tone(311, .3, {to: 208, volume: .045, delay: .1}); }
    };

    // Obstacles sound like what they are made of.
    const crashSounds = {
      generator: () => { thump(120, 0, .18, .2); motorSound(110, .3, {type: "sawtooth", to: 60, cutoff: 1800, pulse: 45, depth: .4, volume: .06, delay: .04}); },
      chimney: () => { thump(105, 0, .2, .18); [.05, .11, .19].forEach(t => swish(.06, 900, .05, t)); },
      asteroid: () => { thump(80, 0, .22, .26); swish(.22, 480, .06, .02); },
      reef: () => { thump(95, 0, .16, .24); bubbles(6, .06, .05); },
      firewall: () => { thump(130, 0, .14); [392, 311].forEach((n, i) => motorSound(n, .16, {type: "sawtooth", to: n, cutoff: 1100, pulse: 40, depth: .1, volume: .055, delay: .05 + i * .17})); },
      machine: () => { thump(140, 0, .18, .16); [880, 1310].forEach((n, i) => tone(n, .35, {delay: .02 + i * .05, volume: .035, partials: [1, .7, .45]})); },
      server: () => { thump(150, 0, .16); [660, 520, 390].forEach((n, i) => tone(n, .09, {delay: .08 + i * .09, volume: .045, partials: [1, .4]})); },
      electric: () => { [0, .09, .2].forEach(t => swish(.06, 4200, .08, t)); motorSound(95, .32, {type: "sawtooth", to: 130, cutoff: 2400, pulse: 48, depth: .45, volume: .075}); },
      barrier: () => { thump(170, 0, .18, .14); tone(620, .3, {delay: .01, volume: .04, partials: [1, .6, .4]}); },
      node: () => { thump(130, 0, .15); [784, 415, 622].forEach((n, i) => tone(n, .07, {delay: .05 + i * .07, to: n * .6, volume: .045, partials: [1, .5]})); },
      edge: () => { thump(120, 0, .15, .16); tone(240, .2, {to: 160, delay: .06, volume: .05}); }
    };

    function characterIndex() {
      return levels[lvl].events ? (eventState?.character ?? 6) : lvl > 10 ? lvl - 4 : lvl;
    }

    function currentCharacterSound() {
      return characterSoundProfiles[characterIndex()];
    }
    function soundMove(duration = 460) {
      if (!soundEnabled) return;
      moveBeat++;
      currentCharacterSound().move(duration / 1000);
    }
    function soundTurn(direction) {
      if (!soundEnabled) return;
      const profile = currentCharacterSound();
      const left = direction === "L";
      if (characterIndex() === 1) {
        motorSound(profile.motor, .25, {type: "sawtooth", cutoff: 1400, to: left ? 125 : 230, pulse: 36, volume: .045});
        swish(.2, 2200, .03);
      } else if (characterIndex() === 3) {
        swish(.2, 550, .025);
        tone(profile.turn, .27, {to: left ? 330 : 720, volume: .065, partials: [1, .06]});
      } else {
        motorSound(profile.motor, .2, {to: profile.motor * (left ? .65 : 1.3), pulse: characterIndex() === 5 ? 16 : 9, volume: .038});
        tone(profile.turn, .17, {to: profile.turn * (left ? .76 : 1.3), volume: .039, partials: [1, .1]});
        if (characterIndex() === 7) tone(profile.turn * 1.25, .06, {delay: .15, volume: .025});
        if (characterIndex() === 9) tone(profile.turn * 1.5, .22, {delay: .08, volume: .023});
      }
    }
    function soundCollect(icon) {
      if (itemSounds[icon]) return itemSounds[icon]();
      const root = currentCharacterSound().pitch;
      [1, 1.25, 1.5, 2].forEach((ratio, i) =>
        tone(root * ratio, .28, {volume: .052, delay: i * .065, partials: [1, .15, .04]}));
    }
    function soundCrash(shape) {
      (crashSounds[shape] || crashSounds.edge)();
    }
    function soundWrong() {
      const profile = currentCharacterSound();
      swish(.13, 450 + profile.motor, .035);
      tone(profile.motor, .22, {volume: .07, to: profile.motor * .55, partials: [1, .18]});
      tone(profile.pitch * .5, .2, {volume: .034, delay: .11, to: profile.pitch * .35});
    }
    function soundSuccess() {
      const root = Math.min(660, currentCharacterSound().pitch * .8);
      [1, 1.25, 1.5, 2, 1.875, 2.25, 3].forEach((ratio, i) =>
        tone(root * ratio, .38, {volume: .065, delay: i * .105}));
      [1, 1.25, 1.5].forEach(ratio => tone(root * ratio, .65, {volume: .025, delay: .66}));
    }
    function stopCharacterSounds() {
      soundVoices.forEach(voice => { try { voice.stop(); } catch { /* Already stopped. */ } });
      soundVoices.clear();
    }
    function toggleSound() {
      soundEnabled = !soundEnabled;
      if (audioBus) audioBus.gain.value = soundEnabled ? .7 : 0;
      const button = document.getElementById("soundBtn");
      button.textContent = soundEnabled ? "♫" : "♪";
      button.setAttribute("aria-pressed", String(!soundEnabled));
      button.setAttribute("aria-label", soundEnabled ? "Fik tingujt" : "Aktivizo tingujt");
      if (soundEnabled) soundConnect();
    }

    function fmt(n) {
      return String(Math.floor(n / 60)).padStart(2, "0") + ":" + String(n % 60)
        .padStart(2, "0")
    }

    function secs() {
      return finishedTime !== null ? finishedTime : started ? Math.floor((Date.now() - started) / 1000) : 0
    }

    function begin() {
      if (started) return;
      started = Date.now();
      ticker = setInterval(() => timer.textContent = fmt(secs()), 250)
    }

    function init() {
      document.getElementById('clearConfirmDialog').close('no');
      let L = levels[lvl];
      cancelExecution();
      program = [];
      looseStacks = [];
      editHistory = [];
      selectedContainer = null;
      runs = 0;
      bot = {
        r: L.s[0],
        c: L.s[1],
        d: L.s[2]
      };
      lvlTxt.textContent = `NIVELI ${lvl+1} / ${levels.length}`;
      renderIntroduction();
      tip.textContent = L.tip;
      repeatPalette.style.display = L.rep ? "block" : "none";
      collected = new Set();
      initEventMission();
      renderDots();
      renderProgram();
      draw();
      if (L.events) { status.textContent = "💡 Lidh blloqet me eventet, shtyp RUN dhe përdor shigjetat."; return; }
      status.textContent = (!started ?
        "💡 Timeri fillon kur shton bllokun e parë." : "💡 Ndërto algoritmin."
        );
    }

    function renderDots() {
      dots.innerHTML = "";
      levels.forEach((level, i) => {
        const d = document.createElement("button");
        d.type = "button";
        d.className = "dot" + (completedLevels.has(i) ? " done" : "") + (i === lvl ? " current" : "");
        d.textContent = i + 1;
        d.title = `Detyra ${i + 1}: ${level.name}`;
        d.setAttribute("aria-label", d.title + (completedLevels.has(i) ? " — e përfunduar" : ""));
        if (i === lvl) d.setAttribute("aria-current", "step");
        d.addEventListener("click", () => selectLevel(i));
        dots.appendChild(d)
      })
    }

    async function selectLevel(index, notice = "") {
      if (levelTransition || !Number.isInteger(index) || index < 0 || index >= levels.length || index === lvl) return;
      const transition = {};
      levelTransition = transition;
      cancelExecution();
      if (eventState) {
        eventState.active = false;
        eventState.heldKeys.clear();
      }
      aiLab = null;
      levelModal.style.display = "none";
      finishModal.style.display = "none";
      const dialog = document.getElementById("levelTransition");
      document.getElementById("transitionNumber").textContent = `DETYRA ${index + 1} / ${levels.length}`;
      document.getElementById("transitionTitle").textContent = levels[index].name;
      dialog.classList.remove("is-leaving");
      dialog.showModal();
      await new Promise(resolve => setTimeout(resolve, 650));
      if (levelTransition !== transition) return;
      aiOutcome.hidden = true;
      aiOutcome.replaceChildren();
      document.querySelector("#levelModal .modal").classList.remove("aiLabModal");
      document.getElementById("nextLevelBtn").disabled = false;
      lvl = index;
      init();
      if (notice) status.textContent = notice;
      workspace.scrollTop = 0;
      dialog.classList.add("is-leaving");
      await new Promise(resolve => setTimeout(resolve, 160));
      if (levelTransition !== transition) return;
      dialog.close();
      levelTransition = null;
      dots.children[index].focus({preventScroll: true});
    }

    function markLevelComplete() {
      if (lvl === levels.length - 1) {
        if (!aiLab?.complete) return;
        completedAIResult = {correctFirst: aiLab.correctFirst, corrections: aiLab.corrections};
      }
      completedLevels.add(lvl);
      renderDots();
    }

    function allLevelsComplete() {
      return completedAIResult !== null && levels.every((_, index) => completedLevels.has(index));
    }

    function draw() {
      let L = levels[lvl];
      const world = worlds[eventState?.background || L.theme];
      board.dataset.world = eventState?.background || L.theme;
      // A veil in the floor color keeps the scene quiet, also in the gaps between tiles.
      const veil = "color-mix(in srgb, var(--floor-bottom) 62%, transparent)";
      board.style.backgroundImage = `linear-gradient(${veil}, ${veil}), ${worldScene(board.dataset.world)}`;
      board.setAttribute("aria-label", `Harta: ${world.name}`);
      const caption = document.getElementById("mapCaption");
      caption.replaceChildren();
      const goalLabel = document.createElement("span");
      goalLabel.className = "goalLegend" + (L.collectOnly || L.events ? " collectOnly" : "");
      goalLabel.textContent = L.collectOnly ?
        `${L.icon} TË MBLEDHURA: ${collected.size}/${L.collectibles.length}` : `${L.icon} CAKU`;
      if (L.collectOnly || L.events || !(L.collectibles || []).length) caption.appendChild(goalLabel);
      else {
        const checklist = document.createElement("div");
        checklist.id = "missionChecklist";
        caption.appendChild(checklist);
      }
      const obstacleLabel = document.createElement("span");
      obstacleLabel.className = "obstacleLegend";
      obstacleLabel.textContent = `✕ MOS KALO: ${world.obstacle}`;
      caption.appendChild(obstacleLabel);
      board.innerHTML = "";
      for (let r = 0; r < 7; r++)
        for (let c = 0; c < 7; c++) {
          let e = document.createElement("div");
          e.className = "tile";
          if ((eventState?.walls || L.walls).includes(`${r},${c}`)) {
            e.className = "tile obstacle";
            e.innerHTML = worldObstacle(world.shape);
            e.setAttribute("aria-label", `Pengesë: ${world.obstacle}`);
          }
          const collectible = (L.collectibles || []).find(item =>
            item.r === r && item.c === c && !collected.has(`${r},${c}`));
          if (collectible) {
            e.className = "tile collectible";
            const icon = document.createElement("span");
            icon.className = "missionIcon";
            icon.textContent = collectible.icon;
            e.appendChild(icon);
            e.setAttribute("aria-label", `Mblidh: ${collectible.label}`);
          }
          if (!L.collectOnly && r === L.g[0] && c === L.g[1]) {
            e.className = "tile goal";
            const icon = document.createElement("span");
            icon.className = "missionIcon";
            icon.textContent = L.icon;
            e.replaceChildren(icon);
            e.setAttribute("aria-label", `Caku i misionit: ${L.icon}`);
          }
          if (r === L.s[0] && c === L.s[1]) e.classList.add("spawn");
          e.dataset.cell = `${r},${c}`;
          board.appendChild(e)
        }
      actorElement = document.createElement("span");
      actorElement.className = `actor character${characterIndex()}`;
      actorElement.innerHTML = characterArtwork(characterIndex()) + '<span class="actorArrow">↑</span>';
      board.appendChild(actorElement);
      positionActor();
      if (L.events) drawEventObjects();
      updateMissionChecklist();
    }

    // Collect-then-deliver missions: tick items off and unlock the goal when all are collected.
    function updateMissionChecklist() {
      const list = document.getElementById("missionChecklist");
      if (!list) return;
      const L = levels[lvl];
      const ready = collected.size === L.collectibles.length;
      const chip = (className, text) => {
        const el = document.createElement("span");
        el.className = className;
        el.textContent = text;
        return el;
      };
      const collectRow = chip("checklistRow", ""), goalRow = chip("checklistRow", "");
      collectRow.append(chip("checklistTitle", "1. MBLIDH:"), ...L.collectibles.map(item => {
        const done = collected.has(`${item.r},${item.c}`);
        return chip("collectibleLegend" + (done ? " is-done" : ""), `${done ? "✓ " : ""}${item.icon} ${item.label}`);
      }));
      goalRow.append(chip("checklistTitle", "2. PASTAJ SHKO TE:"), chip("goalLegend" + (ready ? "" : " is-locked"), `${ready ? "" : "🔒 "}${L.icon} CAKU`));
      list.replaceChildren(collectRow, goalRow);
      board.querySelector(".tile.goal")?.classList.toggle("locked", !ready);
    }

    function positionActor() {
      if (!actorElement) return;
      const tile = board.querySelector(`[data-cell="${bot.r},${bot.c}"]`);
      if (!tile) return;
      actorElement.style.left = `${tile.offsetLeft}px`;
      actorElement.style.top = `${tile.offsetTop}px`;
      actorElement.style.width = `${tile.offsetWidth}px`;
      actorElement.style.height = `${tile.offsetHeight}px`;
      actorElement.querySelector(".actorArrow").textContent = arrows[bot.d];
      actorElement.dataset.direction = bot.d;
      actorElement.setAttribute("aria-label", `${levels[lvl].actorName}, rreshti ${bot.r + 1}, kolona ${bot.c + 1}, drejtimi ${arrows[bot.d]}`);
    }
    new ResizeObserver(positionActor).observe(board);
    let selectedContainer = null;
    let editHistory = [];
    let activeDrag = null;
    let dragGhost = null;
    let blockId = 0;
    const palette = document.querySelector(".palette");
    const workspace = document.querySelector(".workspace");
    const zoneContainers = new WeakMap();

    document.addEventListener('selectstart', e => {
      if (!e.target.closest('input,textarea,[contenteditable="true"]')) e.preventDefault();
    });

    function makeBlock(type) {
      if (type.startsWith('EV_')) return {id:`b${++blockId}`,type:'EV',eventKey:type.slice(3),body:[]};
      return type === "REP" ? {
        id: `b${++blockId}`,
        type: "REP",
        count: +repeatCount.value || 4,
        body: []
      } : {
        id: `b${++blockId}`,
        type,
        cmd: type,
        ...(eventSettings[type.slice(3)] ? {value:document.querySelector(`.palette [data-type="${type}"] select`)?.value ?? eventSettings[type.slice(3)].default} : {})
      };
    }

    palette.addEventListener('dragstart', e => {
      // Pointer dragging renders the actual blocks, without a browser drag image.
      e.preventDefault();
    });
    palette.addEventListener('dragend',finishDrag);

    palette.ondragover = e => {
      if (!activeDrag || activeDrag.source !== "workspace") return;
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
      palette.classList.add("trash-over");
    };
    palette.ondragleave = () => palette.classList.remove("trash-over");
    palette.ondrop = e => {
      if (!activeDrag || activeDrag.source !== "workspace") return;
      e.preventDefault();
      e.stopPropagation();
      removeDraggedChain();
      status.textContent = "🗑 Blloqet u kthyen në toolbox dhe u fshinë.";
      finishDrag();
      renderProgram();
    };

    workspace.ondragover = previewWorkspaceDrop;
    workspace.ondragleave = e => {
      if (!workspace.contains(e.relatedTarget)) clearSnapPreview();
    };
    workspace.ondrop = handleWorkspaceDrop;

    function clearSnapPreview() {
      document.querySelectorAll(".drop-after,.drop-before").forEach(el =>
        el.classList.remove("drop-after", "drop-before"));
    }

    function nearbyChainEnd(x, y) {
      if (!activeDrag) return null;
      // Event hats are independent starting points, never snap connectors.
      if (levels[lvl].events && (activeDrag.source === 'palette' ?
        activeDrag.type.startsWith('EV_') :
        activeDrag.list.slice(activeDrag.index).some(item => item.type === 'EV'))) return null;
      let best = null;
      const draggedIds = new Set(activeDrag.source === "workspace" ?
        activeDrag.list.slice(activeDrag.index).map(item => item.id) : []);
      const left = x - (activeDrag.offsetX || 0);
      const top = y - (activeDrag.offsetY || 0);
      workspace.querySelectorAll(".dropzone,.repeatBody,.looseStack,.eventBody").forEach(zone => {
        const container = zoneContainers.get(zone);
        if (!container || zone.closest(".dragging") || zone.offsetParent === null) return;
        if (levels[lvl].events && zone.classList.contains('looseStack') && container.some(item => item.type === 'EV')) return;
        const blocks = [...zone.children].filter(el => el.dataset.blockId && !draggedIds.has(el.dataset.blockId));
        const consider = (element, rect, portY, index, before = false) => {
          // Connectors must line up horizontally; the rest of the canvas stays free.
          const dx = Math.abs(left - rect.left);
          const dy = Math.min(Math.abs(top - portY), Math.abs(y - portY));
          if (dx > 36 || dy > 38) return;
          const distance = dx + dy;
          if (!best || distance < best.distance) best = {container, element, index, before, distance};
        };
        if (!blocks.length) {
          // A whole loose stack being moved must not snap back onto itself.
          if (container === activeDrag.list) return;
          const element = zone.classList.contains("eventBody") ? zone.previousElementSibling : zone === rootZone ? workspace.querySelector(".start") : zone;
          const rect = element.getBoundingClientRect();
          consider(element, rect, (zone === rootZone || zone.classList.contains("eventBody")) ? rect.bottom - 6 : rect.top, 0);
        } else blocks.forEach(element => {
          const rect = element.getBoundingClientRect();
          const index = container.findIndex(item => item.id === element.dataset.blockId);
          consider(element, rect, rect.top, index, true);
          consider(element, rect, rect.bottom - 6, index + 1);
        });
      });
      return best;
    }

    function previewWorkspaceDrop(e) {
      if (!activeDrag || running) return;
      e.preventDefault();
      e.stopPropagation();
      e.dataTransfer.dropEffect = activeDrag.source === "palette" ? "copy" : "move";
      clearSnapPreview();
      const target = nearbyChainEnd(e.clientX, e.clientY);
      if (target) target.element.classList.add(target.before ? "drop-before" : "drop-after");
    }

    function handleWorkspaceDrop(e) {
      if (!activeDrag || running) return;
      e.preventDefault();
      e.stopPropagation();
      activeDrag.clientX = e.clientX; activeDrag.clientY = e.clientY;
      const target = nearbyChainEnd(e.clientX, e.clientY);
      if (target) return dropInto(target.container, target.index);
      const rect = workspace.getBoundingClientRect();
      dropLoose(e.clientX - rect.left + workspace.scrollLeft,
        e.clientY - rect.top + workspace.scrollTop);
    }

    function createChainGhost(elements, e) {
      dragGhost = document.createElement("div");
      dragGhost.className = "dragGhost";
      dragGhost.setAttribute("aria-hidden", "true");
      dragGhost.inert = true;
      dragGhost.style.width = `${activeDrag.width}px`;
      elements.forEach(element => {
        const clone = element.cloneNode(true);
        // A visual copy must not duplicate IDs or change window-named controls.
        clone.removeAttribute("id");
        clone.querySelectorAll("[id]").forEach(el => el.removeAttribute("id"));
        // cloneNode retains default select options, not the current selection.
        const controls = element.querySelectorAll("input,select,textarea");
        clone.querySelectorAll("input,select,textarea").forEach((control, index) => {
          control.value = controls[index].value;
          if (control instanceof HTMLInputElement) control.checked = controls[index].checked;
        });
        clone.classList.remove("executing", "dragging", "drop-before", "drop-after");
        clone.querySelectorAll(".executing,.dragging").forEach(el => el.classList.remove("executing", "dragging"));
        dragGhost.appendChild(clone);
      });
      document.body.appendChild(dragGhost);
      e.dataTransfer.setDragImage(dragGhost, activeDrag.offsetX, activeDrag.offsetY);
      // Hide only this drag's lifted tail; a completed drag must not hide new blocks.
      const currentDrag = activeDrag;
      requestAnimationFrame(() => {
        if (activeDrag === currentDrag) elements.forEach(element => element.classList.add("dragging"));
      });
    }

    function finishDrag() {
      clearSnapPreview();
      dragGhost?.remove();
      dragGhost = null;
      activeDrag = null;
      palette.classList.remove("trash-ready", "trash-over");
      document.querySelectorAll(".dragging,.drop-before").forEach(el =>
        el.classList.remove("dragging", "drop-before"));
    }

    function currentTarget() {
      return selectedContainer || program;
    }

    function scrollToAddedBlock(id) {
      requestAnimationFrame(() => {
        const block = document.querySelector(`[data-block-id="${id}"]`);
        if (block) block.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "nearest"
        });
      });
    }

    function addFromPalette(type) {
      if (running || (type === "REP" && !levels[lvl].rep)) return;
      begin();
      const item = makeBlock(type);
      if (levels[lvl].events) return addSharedEventBlock(item);
      const target = type === "REP" ? program : currentTarget();
      target.push(item);
      selectedContainer = type === "REP" ? item.body : target;
      status.textContent = type === "REP" ?
        "🔁 Repeat u lidh. Tani vendosi komandat brenda tij." :
        "🧩 Blloku u lidh në fund të zinxhirit.";
      renderProgram();
      soundConnect();
      scrollToAddedBlock(item.id);
    }

    // Snapshot the workspace before each edit, so Undo restores the last action.
    function rememberEdit() {
      if (levels[lvl].events) return rememberEventEdit();
      editHistory.push(JSON.stringify({program, loose: looseStacks.map(stack => ({items: stack, x: stack.x, y: stack.y}))}));
      if (editHistory.length > 200) editHistory.shift();
    }

    function takeDraggedChain() {
      if (!activeDrag) return [];
      if (activeDrag.source === "palette") {
        if (activeDrag.type === "REP" && !levels[lvl].rep) return [];
        rememberEdit();
        return [makeBlock(activeDrag.type)];
      }
      const {list, index} = activeDrag;
      if (!list || index < 0 || index >= list.length) return [];
      rememberEdit();
      return list.splice(index);
    }

    function removeDraggedChain() {
      if (activeDrag && activeDrag.source === "workspace") {
        const {list, index} = activeDrag;
        rememberEdit();
        list.splice(index);
        if (selectedContainer === list && !list.length) selectedContainer = program;
      }
    }

    function dropLoose(x, y) {
      if (!activeDrag || running) return;
      begin();
      const {offsetX = 0, offsetY = 0, width = 150} = activeDrag;
      const chain = takeDraggedChain();
      if (!chain.length) return finishDrag();
      // Keep the other events where they are when one group is lifted.
      if (levels[lvl].events) looseStacks.forEach(stack => { stack.auto = false; });
      chain.auto = false;
      chain.x = Math.max(8, Math.min(x - offsetX, workspace.clientWidth - width - 12));
      chain.y = Math.max(12, y - offsetY);
      looseStacks.push(chain);
      looseStacks = looseStacks.filter(stack => stack.length);
      selectedContainer = levels[lvl].events && chain[0].type === 'EV' ? chain[0].body : chain;
      finishDrag();
      renderProgram();
      soundConnect();
      status.textContent = levels[lvl].events ?
        (chain.some(item => item.type === 'EV') ? "📌 Eventi u zhvendos. Komandat e tij mbeten të lidhura." : "🧩 Blloqet janë të shkëputura. Lidhi poshtë një eventi për t’i përdorur.") :
        "🧩 Blloqet janë të shkëputura. Lidhi te ‘when run’ për t’i përdorur.";
    }

    function dropInto(container, index = container.length) {
      if (!activeDrag || running) return;
      begin();
      if (levels[lvl].events) {
        const hasHat = activeDrag.source === 'palette' ? activeDrag.type.startsWith('EV_') : activeDrag.list.slice(activeDrag.index).some(item => item.type === 'EV');
        if (hasHat) {
          const rect = workspace.getBoundingClientRect();
          return dropLoose((activeDrag.clientX ?? rect.left + 16) - rect.left + workspace.scrollLeft, (activeDrag.clientY ?? rect.top + 68) - rect.top + workspace.scrollTop);
        }
      }
      const sameList = activeDrag.source === "workspace" && activeDrag.list ===
        container;
      const sourceIndex = sameList ? activeDrag.index : -1;
      const chain = takeDraggedChain();
      if (!chain.length) return finishDrag();
      const isRepeatBody = [...program, ...looseStacks.flat()].some(item => item.type === "REP" && item.body === container);
      if (isRepeatBody && chain.some(item => item.type === "REP")) {
        program.push(...chain);
        selectedContainer = program;
      } else {
        if (sameList && index > sourceIndex) index = container.length;
        container.splice(Math.min(index, container.length), 0, ...chain);
        selectedContainer = container;
      }
      looseStacks = looseStacks.filter(stack => stack.length);
      status.textContent = "🔗 Blloqet u lidhën me sukses.";
      finishDrag();
      renderProgram();
      soundConnect();
      scrollToAddedBlock(chain[chain.length - 1].id);
    }

    function wireZone(zone, container) {
      zoneContainers.set(zone, container);
      zone.ondragover = previewWorkspaceDrop;
      zone.ondragleave = e => {
        e.stopPropagation();
        if (!zone.contains(e.relatedTarget)) clearSnapPreview();
      };
      zone.ondrop = handleWorkspaceDrop;
      zone.onclick = e => {
        if (running) return;
        e.stopPropagation();
        selectedContainer = container;
        renderProgram();
        status.textContent = container === program ?
          "📌 Zinxhiri kryesor është aktiv." :
          zone.classList.contains("eventBody") ? "📌 Eventi është aktiv — lidh komandat poshtë tij." :
          zone.classList.contains("repeatBody") ?
          "🔁 Repeat është aktiv — blloqet e reja hyjnë brenda tij." :
          "🧩 Grupi anash është aktiv. Lidhe te ‘when run’ për ta ekzekutuar.";
      };
    }

    function wireWorkBlock(el, list, index) {
      el.draggable = !running;
      el.ondragstart = e => {
        e.preventDefault();
      };
      el.ondragend = finishDrag;
      el.ondragover = previewWorkspaceDrop;
      el.ondragleave = () => el.classList.remove("drop-before", "drop-after");
      el.ondrop = handleWorkspaceDrop;
    }

    function countBlocks(list) {
      return list.reduce((sum, item) => sum + 1 + (item.body ?
        countBlocks(item.body) : 0), 0);
    }

    function renderProgram() {
      if (levels[lvl].events) { syncEventHandlers(); layoutEventStacks(); }
      rootZone.innerHTML = "";
      looseZone.innerHTML = "";
      if (!program.length) rootZone.innerHTML =
        '<div class="emptyHint" style="opacity:.55;text-align:center;padding:20px">Tërhiq një bllok këtu ↓</div>';
      renderList(program, rootZone);
      wireZone(rootZone, program);
      looseStacks = looseStacks.filter(stack => stack.length);
      looseStacks.forEach(stack => {
        const holder = document.createElement("div");
        holder.className = "looseStack";
        holder.style.left = `${stack.x ?? 220}px`;
        holder.style.top = `${stack.y ?? 90}px`;
        renderList(stack, holder);
        wireZone(holder, stack);
        looseZone.appendChild(holder);
      });
      blockCounter.textContent = `• ${countBlocks(program)} TË LIDHURA${looseStacks.length ? ` • ${looseStacks.reduce((n, stack) => n + countBlocks(stack), 0)} TË LIRA` : ""}`;
      if (levels[lvl].events) blockCounter.textContent = `• ${eventHats().length} EVENTE • ${looseStacks.reduce((n,stack) => n + countBlocks(stack),0)} BLLOQE`;
      if (selectedContainer === program) rootZone.classList.add("over");
      else rootZone.classList.remove("over");
      updateBlockShapes();
      if (levels[lvl].events) separateEventStacks();
      highlightFeedbackBlock();
      refreshBlockSelection();
    }

    function updateBlockShapes() {
      document.querySelectorAll(".block.f,.block.t,.block.eventCommand,.workBlock,.start").forEach(el => {
        const width = Math.max(45, el.offsetWidth);
        const start = el.classList.contains("start");
        const top = start ? "M1 11Q1 1 11 1" : "M1 1H20L25 5Q26 6 28 6H32Q34 6 35 5L40 1";
        const left = start ? "H1Z" : "H9Q1 29 1 21Z";
        const style = getComputedStyle(el);
        const fill = style.getPropertyValue("--block-fill").trim();
        const stroke = style.getPropertyValue("--block-stroke").trim();
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} 36"><path d="${top}H${width-1}V29H40L35 33Q34 34 32 34H28Q26 34 25 33L20 29${left}" fill="${fill}" stroke="${stroke}" stroke-width="1"/></svg>`;
        el.style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
      });
    }
    new ResizeObserver(() => {
      if (levels[lvl].events) renderProgram();
      else updateBlockShapes();
    }).observe(workspace);

    // Turn blocks can switch direction in place, without dragging a new block.
    function renderTurnChoice(element, item) {
      const select = document.createElement("select");
      select.className = "blockSetting turnChoice";
      select.setAttribute("aria-label", "Drejtimi i kthesës");
      select.add(new Option("left ↶", "L"));
      select.add(new Option("right ↷", "R"));
      select.value = item.type;
      select.disabled = running;
      ["click", "mousedown", "pointerdown"].forEach(type => select.addEventListener(type, e => e.stopPropagation()));
      select.addEventListener("change", () => {
        if (running) return;
        rememberEdit();
        item.type = item.cmd = select.value;
        clearProgramFeedback();
        renderProgram();
        status.textContent = `✏️ Kthesa u ndryshua në ${item.type === "L" ? "left ↶" : "right ↷"}.`;
      });
      element.appendChild(select);
    }

    function renderList(list, parent) {
      list.forEach((item, i) => {
        if (item.type === "EV") { renderEventHat(item,list,i,parent); return; }
        if (!item.id) item.id = `b${++blockId}`;
        if (item.type === "REP") {
          if (!Number.isInteger(item.count) || item.count < 2 || item.count > 8) item.count = 4;
          const g = document.createElement("div");
          g.className = "repeatGroup";
          g.dataset.blockId = item.id;
          const isActive = selectedContainer === item.body;
          g.innerHTML =
            `<div class="repeatHead"><span>repeat <input class="repeatCountEdit" type="number" min="2" max="8" value="${item.count}" aria-label="Repeat count"> times</span></div><div class="repeatBody ${isActive?"active":""}"></div>`;
          wireWorkBlock(g, list, i);
          const countEditor = g.querySelector(".repeatCountEdit");
          countEditor.disabled = running;
          countEditor.onmousedown = e => e.stopPropagation();
          countEditor.onclick = e => e.stopPropagation();
          countEditor.oninput = e => {
            const value = Number(e.target.value);
            if (Number.isInteger(value) && value >= 2 && value <= 8 && value !== item.count) {
              rememberEdit();
              item.count = value;
            }
          };
          countEditor.onchange = e => {
            const value = Math.max(2, Math.min(8, Math.round(Number(e.target.value)) || 2));
            if (value !== item.count) rememberEdit();
            item.count = value;
            e.target.value = item.count;
            status.textContent = `✏️ Repeat u ndryshua në ${item.count} herë.`;
          };
          const body = g.querySelector(".repeatBody");
          if (!item.body.length) body.innerHTML =
            '<span class="hint">Tërhiq komandat këtu</span>';
          else renderList(item.body, body);
          wireZone(body, item.body);
          parent.appendChild(g);
        } else {
          const d = document.createElement("div");
          d.className = "workBlock " + (item.type.startsWith("EA_") ? "eventCommand" : item.type === "F" ? "f" : "t");
          d.dataset.blockId = item.id;
          d.textContent = item.type.startsWith("EA_") ? eventActionLabels[item.type.slice(3)] : item.type === "F" ? "move forward" : "turn ";
          if (item.type === "L" || item.type === "R") renderTurnChoice(d, item);
          if (eventSettings[item.type.slice(3)]) renderEventSetting(d,item);
          wireWorkBlock(d, list, i);
          parent.appendChild(d);
        }
      });
    }

    function flatten(list, out = []) {
      for (let x of list) {
        if (x.type === "REP") {
          for (let n = 0; n < x.count; n++) flatten(x.body, out)
        } else out.push(x)
      }
      return out
    }

    function clearProgramFeedback() {
      feedbackMessage = null;
      feedbackBlockId = null;
      document.getElementById('programFeedback').hidden = true;
      status.classList.remove('is-warning');
      document.querySelectorAll('.block-error').forEach(el => el.classList.remove('block-error'));
    }

    function showProgramFeedback(message, blockId = null) {
      clearProgramFeedback();
      feedbackMessage = message;
      feedbackBlockId = blockId;
      status.textContent = message;
      status.classList.add('is-warning');
      document.getElementById('programFeedbackText').textContent = message;
      const banner = document.getElementById('programFeedback');
      banner.hidden = false;
      banner.animate([{transform:'translateX(0)'}, {transform:'translateX(-4px)'}, {transform:'translateX(4px)'}, {transform:'translateX(0)'}], {duration:260});
      highlightFeedbackBlock();
    }

    function highlightFeedbackBlock() {
      if (feedbackBlockId) {
        const block = [...workspace.querySelectorAll('[data-block-id]')].find(el => el.dataset.blockId === feedbackBlockId);
        block?.classList.add('block-error');
      }
    }

    function highlightBlock(id) {
      document.querySelectorAll(".executing").forEach(el => el.classList.remove(
        "executing"));
      const el = document.querySelector(`[data-block-id="${id}"]`);
      if (el) {
        el.classList.add("executing");
        el.scrollIntoView({block: "nearest", behavior: "smooth"})
      }
    }

    function validate(list) {
      for (let x of list)
        if (x.type === "REP" && !x.body.length) return false;
      return true
    }

    function collectMissionItem(L) {
      const item = (L.collectibles || []).find(part =>
        part.r === bot.r && part.c === bot.c);
      if (!item) return;
      const key = `${item.r},${item.c}`;
      if (collected.has(key)) return;
      collected.add(key);
      updateMissionChecklist();
      soundCollect(item.icon);
      collectEffect(item.r, item.c, item.icon);
      if (L.collectOnly) {
        document.querySelector("#mapCaption .goalLegend").textContent =
          `${L.icon} TË MBLEDHURA: ${collected.size}/${L.collectibles.length}`;
      }
      status.textContent =
        `✓ U mblodh ${item.label} (${collected.size}/${L.collectibles.length}).`;
    }

    function updateRunButton() {
      const button = document.getElementById('runBtn');
      button.textContent = attemptStarted ? '↻ RESET' : '▶ RUN';
      button.classList.toggle('is-reset', attemptStarted);
      button.setAttribute('aria-label', attemptStarted ? 'Rinis provën dhe ruaj blloqet' : 'Ekzekuto programin');
      button.disabled = false;
    }

    function updateControls() {
      updateRunButton();
      document.getElementById("stepBtn").disabled = running;
      document.getElementById("undoBtn").disabled = running;
      document.getElementById("clearBtn").disabled = running;
      repeatCount.disabled = running;
      workspace.classList.toggle("is-running", running);
      palette.classList.toggle("is-running", running);
      document.querySelectorAll(".repeatCountEdit,.blockSetting").forEach(el => el.disabled = running);
    }

    function cancelExecution() {
      hideBlockMenu();
      clearProgramFeedback();
      cancelTouchDrag();
      stopCharacterSounds();
      executionVersion++;
      session = null;
      attemptStarted = false;
      running = false;
      if (actorElement) {
        actorElement.classList.remove('is-walking');
        actorElement.getAnimations().forEach(animation => animation.cancel());
      }
      highlightBlock(null);
      updateControls();
    }

    function prepareSession() {
      if (!program.length) {
        showProgramFeedback("Shto blloqe te ‘when run’ para se të ekzekutosh.");
        return false;
      }
      if (!validate(program)) {
        showProgramFeedback("Repeat është bosh — fut komanda brenda.", program.find(block => block.type === 'REP' && !block.body.length)?.id);
        soundWrong();
        return false;
      }
      const signature = JSON.stringify(program);
      if (!session || session.signature !== signature || session.done) {
        cancelExecution();
        session = {signature, commands: flatten(program, []), index: 0, done: false};
        collected = new Set();
        const L = levels[lvl];
        bot = {r: L.s[0], c: L.s[1], d: L.s[2]};
        draw();
        runs++;
        totalRuns++;
      }
      begin();
      getAudioContext();
      attemptStarted = true;
      return true;
    }

    async function animateActor(frames, duration, easing = "ease-in-out") {
      // Movement is part of the lesson, so it ignores the system "disable animations" setting.
      const animation = actorElement.animate(frames, {
        duration, easing
      });
      try { await animation.finished; } catch { /* Reset cancels the current move. */ }
    }

    // Short decorative particles on the map. They never affect the program and remove themselves.
    function mapEffect(row, column, items, duration = 600) {
      const tile = board.querySelector(`[data-cell="${row},${column}"]`);
      if (!tile) return;
      const size = tile.offsetWidth;
      const layer = document.createElement("span");
      layer.className = "mapFx";
      layer.setAttribute("aria-hidden", "true");
      layer.style.cssText = `left:${tile.offsetLeft}px;top:${tile.offsetTop}px;width:${size}px;height:${tile.offsetHeight}px;font-size:${size * .48}px`;
      items.forEach(({text = "", kind = "", x = 0, y = 0, toX = 0, toY = 0, from = .5, to = 1, delay = 0, spin = 0}) => {
        const part = document.createElement("i");
        part.className = kind;
        part.textContent = text;
        layer.appendChild(part);
        part.animate([
          {transform: `translate(-50%,-50%) translate(${x * size}px,${y * size}px) scale(${from})`, opacity: 0},
          {opacity: 1, offset: .2},
          {transform: `translate(-50%,-50%) translate(${toX * size}px,${toY * size}px) scale(${to}) rotate(${spin}deg)`, opacity: 0}
        ], {duration, delay, easing: "ease-out", fill: "both"});
      });
      board.appendChild(layer);
      setTimeout(() => layer.remove(), duration + 250);
    }

    function strideEffect(dr, dc) {
      const motion = actorElement.querySelector(".actorFacing").className.match(/motion-(\w+)/)?.[1];
      const back = (n, side) => ({x: -dc * .3 + (dc ? 0 : side), y: -dr * .3 + (dr ? 0 : .3), toX: -dc * n + (dc ? 0 : side * 1.7), toY: -dr * n + (dr ? 0 : .3)});
      if (motion === "swim") mapEffect(bot.r, bot.c, [-.18, .02, .2].map((x, i) => ({kind: "bubble", x, y: .1, toX: x * 1.5, toY: -.5 - i * .12, from: .4, to: 1.1, delay: i * 70})), 620);
      else if (motion === "fly") mapEffect(bot.r, bot.c, [0, 90].map(delay => ({kind: "airRing", y: .25, toY: .3, from: .3, to: 1.7, delay})), 480);
      else mapEffect(bot.r, bot.c, [-.2, .2].map((side, i) => ({kind: "dust", ...back(motion === "roll" ? .75 : .5, side), from: .4, to: 1.5, delay: i * 90})), 480);
    }

    function collectEffect(row, column, icon) {
      mapEffect(row, column, [{text: icon, kind: "pickedItem", toY: -.95, from: 1, to: 1.5},
        ...[0, 1, 2, 3, 4, 5].map(i => {
          const angle = i * Math.PI / 3;
          return {text: "✨", x: Math.cos(angle) * .2, y: Math.sin(angle) * .2, toX: Math.cos(angle) * .75, toY: Math.sin(angle) * .75, from: .2, to: .8, delay: 60};
        })], 750);
      // A happy hop; it does not delay the next command.
      actorElement.animate([{transform: "translateY(0) scale(1)"}, {transform: "translateY(-22%) scale(1.12)", offset: .4}, {transform: "translateY(0) scale(1.06,.92)", offset: .8}, {transform: "none"}], {duration: 380, easing: "ease-out"});
    }

    // Run into the obstacle, squash, bounce back and see stars.
    async function crashInto(row, column, dr, dc, version) {
      const actor = actorElement;
      const reach = actor.offsetWidth * .4;
      const at = (n, extra = "") => `translate(${dc * reach * n}px, ${dr * reach * n}px) ${extra}`;
      const flat = dc ? "scale(.72,1.16)" : "scale(1.16,.72)";
      await animateActor([{transform: at(0)}, {transform: at(-.3), offset: .35}, {transform: at(1)}], 210, "ease-in");
      if (version !== executionVersion || actor !== actorElement) return false;
      const tile = board.querySelector(`[data-cell="${row},${column}"]`);
      soundCrash(tile ? worlds[board.dataset.world].shape : "edge");
      tile?.animate([0, 5, -5, 3, -3, 0].map(n => ({transform: `translate(${dc ? n : 0}px, ${dr ? n : 0}px) rotate(${n / 2}deg)`})), {duration: 340});
      mapEffect(bot.r, bot.c, [{text: "💥", x: dc * .55, y: dr * .55, toX: dc * .55, toY: dr * .55, from: .4, to: 1.7},
        ...[-1, 0, 1].map(n => ({text: "⭐", x: dc * .5, y: dr * .5, toX: dc * .1 + (dc ? 0 : n * .7) - dc * .35, toY: dr * .1 + (dr ? 0 : n * .7) - dr * .35 - .2, from: .2, to: .65, spin: n * 140}))], 560);
      await animateActor([{transform: at(1, flat)}, {transform: at(-.38, "rotate(-13deg)"), offset: .4}, {transform: at(.1, "rotate(9deg)"), offset: .65}, {transform: at(-.04, "rotate(-4deg)"), offset: .84}, {transform: at(0)}], 460, "ease-out");
      if (version !== executionVersion || actor !== actorElement) return false;
      if (!actor.querySelector(".dizzy")) {
        const dizzy = document.createElement("span");
        dizzy.className = "dizzy";
        dizzy.setAttribute("aria-hidden", "true");
        dizzy.innerHTML = "<i>⭐</i><i>💫</i><i>⭐</i>";
        actor.appendChild(dizzy);
        setTimeout(() => dizzy.remove(), 1600);
      }
      return true;
    }

    // Let the last pickup be seen and heard before the result window opens.
    async function celebrateGoal(version, icon) {
      if (icon) {
        soundCollect(icon);
        collectEffect(bot.r, bot.c, icon);
        const tile = board.querySelector(`[data-cell="${bot.r},${bot.c}"] .missionIcon`);
        if (tile) tile.style.visibility = "hidden";
      }
      await new Promise(resolve => setTimeout(resolve, 650));
      return version === executionVersion;
    }

    async function moveCharacterTo(row, column, version, duration = 460) {
      const actor = actorElement;
      const tile = board.querySelector(`[data-cell="${row},${column}"]`);
      const left = `${tile.offsetLeft}px`, top = `${tile.offsetTop}px`;
      actor.style.setProperty('--stride-duration', `${duration}ms`);
      actor.style.setProperty('--half-stride', `${duration / 2}ms`);
      actor.classList.add('is-walking');
      strideEffect(row - bot.r, column - bot.c);
      const animation = actor.animate([
        {left: actor.style.left, top: actor.style.top},
        {left, top}
      ], {duration, easing: 'cubic-bezier(.35,0,.25,1)'});
      try {
        await animation.finished;
        if (version !== executionVersion || actor !== actorElement) return false;
        // Commit one tile only after its visible step has landed.
        bot.r = row; bot.c = column;
        actor.style.left = left; actor.style.top = top;
        positionActor();
      } catch {
        return false;
      } finally {
        actor.classList.remove('is-walking');
      }
      await new Promise(resolve => setTimeout(resolve, 60));
      return version === executionVersion && actor === actorElement;
    }

    async function executeCommand(command, version) {
      const L = levels[lvl];
      highlightBlock(command.id);
      status.textContent = `▶ Komanda ${session.index + 1}/${session.commands.length}: ${command.type === "F" ? "Përpara" : command.type === "L" ? "Majtas" : "Djathtas"}`;
      if (command.type === "F") {
        const [dr, dc] = dirs[bot.d];
        const nr = bot.r + dr, nc = bot.c + dc;
        if (nr < 0 || nr > 6 || nc < 0 || nc > 6 || L.walls.includes(`${nr},${nc}`)) {
          if (!await crashInto(nr, nc, dr, dc, version)) return false;
          showProgramFeedback("Pengesë! Roboti nuk mund të ecë këtu. Ndrysho bllokun e shënuar me të verdhë dhe provo përsëri.", command.id);
          session.done = true;
          return false;
        }
        soundMove();
        if (!await moveCharacterTo(nr, nc, version)) return false;
        collectMissionItem(L);
        const tile = board.querySelector(`[data-cell="${nr},${nc}"].collectible`);
        if (tile) { tile.className = "tile"; tile.textContent = ""; tile.removeAttribute("aria-label"); }
      } else {
        bot.d = (bot.d + (command.type === "L" ? 3 : 1)) % 4;
        soundTurn(command.type);
        // A short pivot makes turns visible without turning the character upside down.
        await animateActor([
          {transform: "rotate(0deg) scale(1)"},
          {transform: `rotate(${command.type === "L" ? -18 : 18}deg) scale(.94)`, offset: .5},
          {transform: "rotate(0deg) scale(1)"}
        ], 320);
        if (version !== executionVersion) return false;
        positionActor();
      }
      session.index++;
      return true;
    }

    function finishExecution() {
      session.done = true;
      const L = levels[lvl];
      const required = (L.collectibles || []).length;
      const atGoal = L.collectOnly || (bot.r === L.g[0] && bot.c === L.g[1]);
      if (atGoal && collected.size === required) {
        soundSuccess();
        const isFinalAI = lvl === levels.length - 1;
        levelModalTitle.textContent = isFinalAI ? "AI E BËRI PARASHIKIMIN!" : "MISIONI U KRYE!";
        aiOutcome.hidden = !isFinalAI && !L.sortGame;
        if (isFinalAI) startAILab();
        else if (L.sortGame) startDataGame();
        else {
          markLevelComplete();
          document.getElementById("nextLevelBtn").disabled = false;
          document.querySelector("#levelModal .modal").classList.remove("aiLabModal");
        }
        levelResult.textContent = `Koha: ${fmt(secs())} • Ekzekutime: ${runs}` +
          (required ? ` • Objekte: ${collected.size}/${required}` : "");
        levelModal.style.display = "grid";
      } else if (L.collectOnly) {
        showProgramFeedback(`Mblodhe ${collected.size}/${required} objekte. Mblidhi të gjitha për të përfunduar misionin.`);
      } else if (atGoal) {
        const missing = L.collectibles.filter(item => !collected.has(`${item.r},${item.c}`)).map(item => `${item.icon} ${item.label}`).join(", ");
        showProgramFeedback(`Arrite te ${L.icon}, por së pari duhet të mbledhësh: ${missing}. Ndrysho rrugën dhe provo përsëri.`);
      } else showProgramFeedback(required ?
        `Mblodhe ${collected.size}/${required} objekte, por nuk arrite në cak. Ndrysho programin dhe provo përsëri.` :
        "Roboti nuk arriti te destinacioni. Ndrysho programin dhe provo përsëri.");
    }

    function revealGameOnPhone() {
      if (window.matchMedia('(max-width:760px) and (orientation:portrait)').matches) {
        document.querySelector('.game').scrollIntoView({block:'start', behavior:'auto'});
      }
    }

    async function execute(singleStep = false) {
      if (levels[lvl].events) return startEventMission();
      if (running) return;
      clearProgramFeedback();
      if (!prepareSession()) return;
      revealGameOnPhone();
      running = true;
      updateControls();
      const version = executionVersion;
      do {
        const succeeded = await executeCommand(session.commands[session.index], version);
        if (version !== executionVersion) return;
        if (!succeeded) break;
        if (session.index === session.commands.length ||
            (levels[lvl].collectOnly && collected.size === levels[lvl].collectibles.length)) {
          const L = levels[lvl], items = L.collectibles || [];
          const reached = collected.size === items.length && (L.collectOnly || (bot.r === L.g[0] && bot.c === L.g[1]));
          if (reached && !await celebrateGoal(version, L.collectOnly ? null : L.icon)) return;
          finishExecution(); break;
        }
        if (singleStep) {
          status.textContent = `⏯ Hapi ${session.index}/${session.commands.length} u krye. Shtyp STEP për hapin tjetër ose RESET për të rinisur provën.`;
          break;
        }
      } while (true);
      running = false;
      updateControls();
      if (session.done) highlightBlock(null);
    }

    function resetLevel() {
      cancelExecution();
      levelModal.style.display = "none";
      const L = levels[lvl];
      collected = new Set();
      bot = {r: L.s[0], c: L.s[1], d: L.s[2]};
      if (L.events) resetEventMission();
      draw();
      status.textContent = L.events ? "↻ Prova u rinis me pikët zero. Blloqet mbeten; shtyp RUN për të aktivizuar eventet." : "↻ Karakteri u kthye në fillim. Shtyp RUN ose STEP.";
    }

    function undo() {
      if (!running) clearProgramFeedback();
      if (levels[lvl].events) return undoEventBlock();
      if (running || !editHistory.length) return;
      const saved = JSON.parse(editHistory.pop());
      program = saved.program;
      looseStacks = saved.loose.map(({items, x, y}) => Object.assign(items, {x, y}));
      selectedContainer = null;
      renderProgram();
    }

    function clearAll() {
      if (running) return;
      const dialog = document.getElementById('clearConfirmDialog');
      if (dialog.open) return;
      dialog.returnValue = 'no';
      dialog.dataset.level = String(lvl);
      dialog.dataset.version = String(executionVersion);
      dialog.showModal();
    }

    function performClearAll() {
      if (levels[lvl].events) return clearEventBlocks();
      if (!running) {
        if (program.length || looseStacks.length) rememberEdit();
        program = [];
        looseStacks = [];
        selectedContainer = null;
        renderProgram()
      }
    }

    function nextLevel() {
      if (!completedLevels.has(lvl)) return;
      levelModal.style.display = "none";
      if (allLevelsComplete()) {
        finishedTime = secs();
        clearInterval(ticker);
        ticker = null;
        timer.textContent = fmt(finishedTime);
        scoreSaved = false;
        document.getElementById("saveScoreBtn").disabled = false;
        document.getElementById("saveScoreBtn").textContent = "RUAJ REZULTATIN";
        document.getElementById("scoreNotice").textContent = "";
        document.getElementById("downloadNotice").textContent = "";
        finalTime.textContent = fmt(secs());
        finalStats.textContent = `${completedLevels.size}/${levels.length} misione të përfunduara • ${totalRuns} ekzekutime` +
          ` • AI: ${completedAIResult.correctFirst}/4 saktë në provën e parë • ${completedAIResult.corrections} korrigjime`;
        finishModal.style.display = "grid";
        renderBoard();
        playerName.focus();
      } else {
        const remaining = levels.map((_, index) => index).filter(index => !completedLevels.has(index));
        const next = remaining.find(index => index > lvl) ?? remaining[0];
        selectLevel(next, `💡 Për të përfunduar garën duhen të ${levels.length} detyrat. Mbeten ${remaining.length}; vazhdo me detyrën ${next + 1}.`);
      }
    }

    function saveScore({automatic = false} = {}) {
      if (finishedTime === null || !allLevelsComplete()) return;
      const n = playerName.value.trim();
      const notice = document.getElementById("scoreNotice");
      if (!n) {
        if (automatic) return;
        notice.textContent = "Shkruaj emrin e nxënësit ose ekipit para ruajtjes.";
        playerName.focus();
        return;
      }
      try {
        const results = JSON.parse(localStorage.getItem("cq4") || "[]");
        scoreRecordId ||= crypto.randomUUID();
        const result = {id:scoreRecordId, n, t: finishedTime, r: totalRuns, missions:levels.length};
        const existing = results.findIndex(item=>item.id===scoreRecordId);
        if (existing >= 0) results[existing]=result;
        else results.push(result);
        results.sort((x, y) => x.t - y.t || x.r - y.r);
        localStorage.setItem("cq4", JSON.stringify(results));
        scoreSaved = true;
        document.getElementById("saveScoreBtn").disabled = true;
        document.getElementById("saveScoreBtn").textContent = "✓ RUAJTUR AUTOMATIKISHT";
        notice.textContent = `✓ Rezultati i ${n} u ruajt në listë.`;
        queueAutomaticScoreFile(results);
        renderBoard();
      } catch {
        document.getElementById('saveScoreBtn').disabled=false;
        notice.textContent='Ruajtja nuk u krye. Mos e mbyll programin; provo përsëri me RUAJ REZULTATIN ose eksporto CSV.';
      }
    }

    function queueAutomaticScoreFile(results) {
      clearTimeout(scoreExportTimer);
      scoreExportTimer = null;
      if (playerName.value.trim().split(/\s+/).length < 2) {
        document.getElementById('scoreNotice').textContent += ' Shkruaj edhe mbiemrin për ruajtjen automatike të skedarit.';
        return;
      }
      if (window.hourOfCodeFiles) {
        exportScoreFile(results);
      } else if (JSON.stringify(results) !== exportedScoreSignature) {
        document.getElementById('scoreNotice').textContent += ' Skedari do të shkarkohet automatikisht pasi të përfundosh shkrimin.';
        scoreExportTimer = setTimeout(flushAutomaticScoreFile, 1000);
      }
    }

    function flushAutomaticScoreFile() {
      clearTimeout(scoreExportTimer);
      scoreExportTimer = null;
      if (!scoreSaved || playerName.value.trim().split(/\s+/).length < 2 || !allLevelsComplete()) return;
      exportScoreFile(JSON.parse(localStorage.getItem('cq4') || '[]'));
    }

    function exportScoreFile(results) {
      const signature = JSON.stringify(results);
      if (signature === exportedScoreSignature) return;
      const notice = document.getElementById('downloadNotice');
      if (window.hourOfCodeFiles) {
        const saved = window.hourOfCodeFiles.saveResults(results);
        if (!saved.ok) {
          notice.textContent = 'Rezultati është në listë, por skedari nuk u ruajt. Provo përsëri me RUAJ REZULTATIN. ' + saved.error;
          document.getElementById('saveScoreBtn').disabled = false;
          return;
        }
        notice.textContent = `✓ Skedari u ruajt automatikisht: ${saved.path}`;
      } else {
        downloadScores({automatic:true});
      }
      exportedScoreSignature = signature;
    }

    function renderBoard() {
      const results = JSON.parse(localStorage.getItem("cq4") || "[]");
      document.getElementById("downloadScoresBtn").disabled = !results.length;
      leaderboard.replaceChildren();
      if (!results.length) {
        const empty = document.createElement("li");
        empty.className = "scoreEmpty";
        empty.textContent = "Ende pa rezultate.";
        leaderboard.appendChild(empty);
        return;
      }
      results.forEach((result, index) => {
        const row = document.createElement("li");
        row.className = "scoreRow";
        const rank = document.createElement("span");
        rank.className = "scoreRank";
        rank.textContent = `${index + 1}.`;
        const name = document.createElement("span");
        name.className = "scoreName";
        name.textContent = result.n;
        const time = document.createElement("b");
        time.className = "scoreTime";
        time.textContent = fmt(result.t);
        const attempts = document.createElement("span");
        attempts.className = "scoreAttempts";
        attempts.textContent = `${result.r} prova`;
        row.append(rank, name, time, attempts);
        leaderboard.appendChild(row);
      });
    }

    function downloadScores({automatic = false} = {}) {
      const results = JSON.parse(localStorage.getItem("cq4") || "[]");
      const notice = document.getElementById("downloadNotice");
      if (!results.length) {
        notice.textContent = "Ruaj së pari një rezultat me emrin e nxënësit.";
        return;
      }
      const csvCell = value => {
        let text = String(value);
        // Keep names as text when a spreadsheet opens the file.
        if (/^[\s]*[=+@-]/.test(text)) text = "'" + text;
        return '"' + text.replace(/"/g, '""') + '"';
      };
      const rows = [["Renditja", "Emri / Ekipi", "Koha (min:sek)", "Koha (sekonda)", "Ekzekutime"]];
      results.forEach((result, index) => rows.push([index + 1, result.n, fmt(result.t), result.t, result.r]));
      const csv = "\uFEFF" + rows.map(row => row.map(csvCell).join("\t")).join("\r\n") + "\r\n";
      // UTF-16 with tabs: Excel splits columns regardless of the regional list separator.
      const bytes = Uint16Array.from(csv, char => char.charCodeAt(0));
      const url = URL.createObjectURL(new Blob([bytes], {type: "text/csv;charset=utf-16le"}));
      const date = new Date();
      const stamp = [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
      const link = document.createElement("a");
      link.href = url;
      link.download = `Code_Quest_Rezultatet_${stamp}.csv`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      notice.textContent = automatic ?
        '✓ Shkarkimi automatik i rezultateve u nis. Skedari CSV gjendet te Downloads / Shkarkimet. Nëse shfletuesi kërkon leje për shkarkim, lejoje.' :
        `U nis shkarkimi i ${results.length} rezultateve. Skedarin mund ta hapësh në Excel ose ta bashkëngjitësh në email.`;
    }

    function requestNewStudent() {
      if (finishedTime !== null && !scoreSaved) document.getElementById('discardScoreDialog').showModal();
      else newStudent();
    }

    function newStudent() {
      saveScore({automatic:true});
      flushAutomaticScoreFile();
      levelTransition = null;
      document.getElementById("levelTransition").close();
      cancelExecution();
      clearInterval(ticker);
      ticker = null;
      started = null;
      finishedTime = null;
      scoreSaved = false;
      scoreRecordId = null;
      totalRuns = 0;
      completedLevels.clear();
      completedAIResult = null;
      lvl = 0;
      aiLab = null;
      moveBeat = 0;
      timer.textContent = "00:00";
      playerName.value = "";
      levelModal.style.display = "none";
      finishModal.style.display = "none";
      aiOutcome.hidden = true;
      aiOutcome.replaceChildren();
      document.querySelector("#levelModal .modal").classList.remove("aiLabModal");
      document.getElementById("nextLevelBtn").disabled = false;
      document.getElementById("saveScoreBtn").disabled = false;
      document.getElementById("saveScoreBtn").textContent = "RUAJ REZULTATIN";
      document.getElementById("scoreNotice").textContent = "";
      document.getElementById("downloadNotice").textContent = "";
      init();
      status.textContent = "👋 Gati për nxënësin tjetër! Shto bllokun e parë për të nisur kohën.";
      workspace.scrollTop = 0;
      document.getElementById("runBtn").focus();
    }

    // All pointers share one drag renderer and the same snap, loose-stack and trash operations.
    let touchDrag = null;
    let suppressTouchClickUntil = 0;
    function cancelTouchDrag() {
      if (!touchDrag) return;
      if (touchDrag.frame) cancelAnimationFrame(touchDrag.frame);
      try { touchDrag.source.releasePointerCapture(touchDrag.pointerId); } catch {}
      touchDrag = null;
      finishDrag();
    }
    function touchDragEvent(point) {
      return {clientX:point.x, clientY:point.y, preventDefault(){}, stopPropagation(){}, dataTransfer:{dropEffect:'move'}};
    }
    function updateTouchDrag() {
      const touch = touchDrag;
      if (!touch?.started) return;
      dragGhost.style.left = `${touch.x - activeDrag.offsetX}px`;
      dragGhost.style.top = `${touch.y - activeDrag.offsetY}px`;
      const hit = document.elementFromPoint(touch.x,touch.y);
      const overPalette = hit && palette.contains(hit);
      const overWorkspace = hit && workspace.contains(hit);
      palette.classList.toggle('trash-over', !!overPalette && activeDrag.source === 'workspace');
      clearSnapPreview();
      if (overWorkspace) previewWorkspaceDrop(touchDragEvent(touch));
      const scrollArea = overWorkspace ? workspace : overPalette ? palette : null;
      if (scrollArea) {
        const rect = scrollArea.getBoundingClientRect();
        if (touch.y < rect.top + 30) scrollArea.scrollTop -= 7;
        else if (touch.y > rect.bottom - 30) scrollArea.scrollTop += 7;
      }
      if (window.matchMedia('(max-width:760px) and (orientation:portrait)').matches) {
        if (touch.y < 32) window.scrollBy(0,-7);
        else if (touch.y > innerHeight - 32) window.scrollBy(0,7);
      }
      touch.frame = requestAnimationFrame(updateTouchDrag);
    }
    document.addEventListener('pointerdown', e => {
      if (e.button !== 0 || !e.isPrimary || running || touchDrag) return;
      if (e.target.closest('input,select,textarea,button,[contenteditable="true"]')) return;
      const source = e.target.closest('.palette [data-type],.workspace [data-block-id]');
      if (!source || source.hidden) return;
      // Stop native mouse dragging and clear selections left by an earlier interaction.
      e.preventDefault();
      window.getSelection()?.removeAllRanges();
      const fromPalette = palette.contains(source);
      let location = null;
      if (!fromPalette) {
        const find = list => {
          for (let index=0; index<list.length; index++) {
            if (list[index].id === source.dataset.blockId) return {list,index};
            if (list[index].body) { const found = find(list[index].body); if (found) return found; }
          }
        };
        location = find(program) || looseStacks.map(find).find(Boolean);
        if (!location) return;
      }
      touchDrag = {source,fromPalette,location,pointerId:e.pointerId,x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,started:false};
      source.setPointerCapture(e.pointerId);
    });
    document.addEventListener('pointermove', e => {
      const touch = touchDrag;
      if (!touch || e.pointerId !== touch.pointerId) return;
      touch.x = e.clientX; touch.y = e.clientY;
      if (!touch.started && Math.hypot(touch.x-touch.startX,touch.y-touch.startY) < 8) return;
      e.preventDefault();
      if (!touch.started) {
        touch.started = true;
        const rect = touch.source.getBoundingClientRect();
        const tail = touch.fromPalette ? [touch.source] : [...touch.source.parentElement.children].filter(el => touch.location.list.slice(touch.location.index).some(item => item.id === el.dataset.blockId));
        activeDrag = {source:touch.fromPalette ? 'palette' : 'workspace',type:touch.source.dataset.type,...touch.location,offsetX:touch.startX-rect.left,offsetY:touch.startY-rect.top,width:Math.max(...tail.map(el => el.getBoundingClientRect().width))};
        createChainGhost(tail,{dataTransfer:{setDragImage(){}}});
        dragGhost.classList.add('touchDragGhost');
        if (!touch.fromPalette) palette.classList.add('trash-ready');
        updateTouchDrag();
      }
    }, {passive:false});
    document.addEventListener('pointerup', e => {
      const touch = touchDrag;
      if (!touch || e.pointerId !== touch.pointerId) return;
      if (touch.started) {
        e.preventDefault();
        suppressTouchClickUntil = Date.now() + 400;
        const hit = document.elementFromPoint(e.clientX,e.clientY);
        if (hit && palette.contains(hit) && activeDrag.source === 'workspace') palette.ondrop(touchDragEvent({x:e.clientX,y:e.clientY}));
        else if (hit && workspace.contains(hit)) handleWorkspaceDrop(touchDragEvent({x:e.clientX,y:e.clientY}));
      }
      cancelTouchDrag();
    }, {passive:false});
    document.addEventListener('pointercancel', e => {
      if (touchDrag?.pointerId === e.pointerId) cancelTouchDrag();
    });
    document.addEventListener('click', e => {
      if (Date.now() < suppressTouchClickUntil) { e.preventDefault(); e.stopImmediatePropagation(); }
    }, true);
    window.addEventListener('blur', cancelTouchDrag);
    window.addEventListener('resize', cancelTouchDrag);

    document.getElementById("runBtn").addEventListener("click", () => attemptStarted ? resetLevel() : execute());
    new MutationObserver(() => {
      if (feedbackMessage && status.textContent !== feedbackMessage) clearProgramFeedback();
    }).observe(status, {childList:true, characterData:true, subtree:true});
    document.getElementById("levelTransition").addEventListener("cancel", event => event.preventDefault());
    document.getElementById("stepBtn").addEventListener("click", () => execute(true));
    document.getElementById("undoBtn").addEventListener("click", undo);
    document.getElementById("clearBtn").addEventListener("click", clearAll);
    const clearDialog = document.getElementById('clearConfirmDialog');
    document.getElementById('cancelClearBtn').addEventListener('click', () => clearDialog.close('no'));
    document.getElementById('confirmClearBtn').addEventListener('click', () => clearDialog.close('yes'));
    clearDialog.addEventListener('close', () => {
      if (clearDialog.returnValue === 'yes' && !running && Number(clearDialog.dataset.level) === lvl && Number(clearDialog.dataset.version) === executionVersion) {
        performClearAll();
        status.textContent = '🗑 Workspace u pastrua.';
      }
    });
    document.getElementById("nextLevelBtn").addEventListener("click", nextLevel);
    document.getElementById("saveScoreBtn").addEventListener("click", saveScore);
    document.getElementById("downloadScoresBtn").addEventListener("click", downloadScores);
    document.getElementById("closeFinishBtn").addEventListener("click", requestNewStudent);
    document.getElementById("newStudentBtn").addEventListener("click", requestNewStudent);
    const discardDialog = document.getElementById('discardScoreDialog');
    document.getElementById('keepScoreBtn').addEventListener('click', () => { discardDialog.close(); playerName.focus(); });
    document.getElementById('discardScoreBtn').addEventListener('click', () => { discardDialog.close(); newStudent(); });
    playerName.addEventListener("keydown", event => {
      if (event.key === "Enter") saveScore();
    });
    playerName.addEventListener('input',()=>saveScore({automatic:true}));
    playerName.addEventListener('blur',flushAutomaticScoreFile);
    for (const eventName of ['pagehide','beforeunload']) {
      window.addEventListener(eventName,()=>{
        saveScore({automatic:true});
        flushAutomaticScoreFile();
      });
    }
    document.getElementById("soundBtn").addEventListener("click", toggleSound);
    repeatCount.addEventListener("click", e => e.stopPropagation());

    initializeBlockClipboard();
    init();
