// Bundled translations: only the Introduction panel changes language.
const introductionCopy = {
  sq: {
    mission: 'MISIONI', task: 'Detyra jote:',
    concepts: {
      0: 'Algoritmi është një varg hapash për të zgjidhur një detyrë. Kodi ia tregon këta hapa robotit: blloqet lidhen me radhë dhe ekzekutohen kur shtyp RUN.',
      5: 'Repeat do të thotë përsëritje. Komandat brenda këtij blloku ekzekutohen aq herë sa zgjedh ti. Kështu shkruajmë më pak blloqe për hapa që përsëriten.',
      6: 'AI (inteligjenca artificiale) mëson nga shembujt. Të dhënat janë shembujt, etiketat tregojnë çfarë përfaqësojnë dhe modeli mëson lidhjen mes tyre.',
      7: 'Eventi është një ngjarje që e nis një pjesë të kodit, si shtypja e një tasti ose prekja e një objekti. Çdo bllok i gjelbër nis komandat e lidhura poshtë tij.',
      10: 'AI mëson nga të dhëna të ndryshme, si fotografi, zë dhe shkrim. Një grup shembujsh për trajnim quhet dataset.',
      11: 'Një robot autonom përdor sensorë për të marrë të dhëna nga mjedisi. AI i përdor këto të dhëna për të marrë vendime.',
      12: 'Gjatë trajnimit, AI mëson nga shembujt e etiketuar. Gjatë testimit, provon ta njohë vetë një shembull të ri.'
    }
  },
  en: {
    mission: 'MISSION', task: 'Your task:',
    levels: [
      ['ROBOTICS BASE', 'The explorer robot is looking for the energy battery. Move straight ahead!'],
      ['DELIVERY DRONE', 'The drone must pick up the package of electronic components.'],
      ['SPACE ROVER', 'Send the rover to the satellite station.'],
      ['UNDERWATER ROBOT', 'The underwater robot is looking for the communication sensor.'],
      ['DIGITAL SECURITY', 'The security robot must reach the encryption key.'],
      ['AUTOMATION', 'The automation robot is looking for the mechanism. Use Repeat!'],
      ['AI LABORATORY', 'TRAIN AI — the laboratory robot collects the data, labels and model before reaching the station.'],
      ['CONTROL THE ROBOT WITH EVENTS', 'Connect each arrow event to its matching movement, then guide the robot to the 4 batteries.'],
      ['WHEN THE ROBOT TOUCHES A BATTERY', 'The arrows are ready. Program the “when get battery” event: play a sound and add 100 points for each battery. Collect all 3 batteries to reach 300 points.'],
      ['EVENTS THAT ADD AND SUBTRACT POINTS', 'Program 3 events: a battery adds 100 points, a virus subtracts 100 points and a bonus chip adds 100 points. Collect both batteries and reach at least 200 points. Watch out for viruses!'],
      ['SENSOR ROBOT', 'TEACH AI — the sensor robot collects examples of images, sound and writing.'],
      ['AUTONOMOUS DELIVERY', 'AUTONOMOUS DELIVERY — activate the robot’s AI sensors before reaching the destination.'],
      ['TRAIN YOUR ROBOT', 'TRAIN YOUR ROBOT — collect the animal cards and labels for the AI laboratory!']
    ],
    concepts: {
      0: 'An algorithm is a sequence of steps for solving a task. Code tells the robot these steps: connect the blocks in order and press RUN to execute them.',
      5: 'Repeat means repetition. The commands inside this block run as many times as you choose. This lets us use fewer blocks for repeated steps.',
      6: 'AI (artificial intelligence) learns from examples. Data consists of examples, labels tell us what they represent, and the model learns the connection between them.',
      7: 'An event starts a piece of code, such as when a key is pressed or an object is touched. Each green block starts the commands connected below it.',
      10: 'AI learns from different types of data, such as images, sound and writing. A collection of training examples is called a dataset.',
      11: 'An autonomous robot uses sensors to gather information from its surroundings. AI uses this information to make decisions.',
      12: 'During training, AI learns from labelled examples. During testing, it tries to recognise a new example on its own.'
    }
  },
  tr: {
    mission: 'GÖREV', task: 'Yapman gereken:',
    levels: [
      ['ROBOTİK ÜSSÜ', 'Keşif robotu enerji pilini arıyor. Düz ilerle!'],
      ['TESLİMAT DRONU', 'Dron, elektronik parçaların bulunduğu paketi almalı.'],
      ['UZAY ARACI', 'Uzay aracını uydu istasyonuna gönder.'],
      ['SU ALTI ROBOTU', 'Su altı robotu iletişim sensörünü arıyor.'],
      ['DİJİTAL GÜVENLİK', 'Güvenlik robotu şifreleme anahtarına ulaşmalı.'],
      ['OTOMASYON', 'Otomasyon robotu mekanizmayı arıyor. Repeat bloğunu kullan!'],
      ['YAPAY ZEKÂ LABORATUVARI', 'YAPAY ZEKÂYI EĞİT — laboratuvar robotu istasyona ulaşmadan önce verileri, etiketleri ve modeli toplar.'],
      ['ROBOTU OLAYLARLA YÖNET', 'Her ok tuşu olayını ilgili hareketle eşleştir, ardından robotu 4 pile yönlendir.'],
      ['ROBOT PİLE DOKUNDUĞUNDA', 'Ok tuşları hazır. “when get battery” olayını programla: her pil için bir ses çal ve 100 puan ekle. 300 puana ulaşmak için 3 pilin hepsini topla.'],
      ['PUAN EKLEYEN VE ÇIKARAN OLAYLAR', '3 olay programla: pil 100 puan ekler, virüs 100 puan çıkarır ve bonus çip 100 puan ekler. Her iki pili de topla ve en az 200 puana ulaş. Virüslere dikkat et!'],
      ['SENSÖR ROBOTU', 'YAPAY ZEKÂYA ÖĞRET — sensör robotu görüntü, ses ve yazı örnekleri toplar.'],
      ['OTONOM TESLİMAT', 'OTONOM TESLİMAT — hedefe ulaşmadan önce robotun yapay zekâ sensörlerini etkinleştir.'],
      ['ROBOTUNU EĞİT', 'ROBOTUNU EĞİT — yapay zekâ laboratuvarı için hayvan kartlarını ve etiketleri topla!']
    ],
    concepts: {
      0: 'Algoritma, bir görevi çözmek için izlenen adımlar dizisidir. Kod, robota bu adımları anlatır: blokları sırayla bağla ve çalıştırmak için RUN düğmesine bas.',
      5: 'Repeat, tekrar anlamına gelir. Bu bloğun içindeki komutlar, seçtiğin sayıda çalışır. Böylece tekrarlanan adımlar için daha az blok kullanırız.',
      6: 'AI (yapay zekâ) örneklerden öğrenir. Veriler örneklerden oluşur, etiketler bu örneklerin neyi temsil ettiğini gösterir ve model aralarındaki ilişkiyi öğrenir.',
      7: 'Olay, bir tuşa basılması veya bir nesneye dokunulması gibi, bir kod parçasını başlatan durumdur. Her yeşil blok, altına bağlanan komutları başlatır.',
      10: 'Yapay zekâ; görüntü, ses ve yazı gibi farklı veri türlerinden öğrenir. Eğitim örneklerinden oluşan bir gruba veri kümesi (dataset) denir.',
      11: 'Otonom robot, çevresinden bilgi toplamak için sensörler kullanır. Yapay zekâ bu bilgileri karar vermek için kullanır.',
      12: 'Eğitim sırasında yapay zekâ, etiketlenmiş örneklerden öğrenir. Test sırasında ise yeni bir örneği kendi başına tanımaya çalışır.'
    }
  },
  bs: {
    mission: 'MISIJA', task: 'Tvoj zadatak:',
    levels: [
      ['ROBOTIČKA BAZA', 'Robot istraživač traži energetsku bateriju. Kreći se pravo!'],
      ['DRON ZA DOSTAVU', 'Dron treba preuzeti paket s elektronskim komponentama.'],
      ['SVEMIRSKI ROVER', 'Pošalji rover do satelitske stanice.'],
      ['PODVODNI ROBOT', 'Podvodni robot traži komunikacijski senzor.'],
      ['DIGITALNA SIGURNOST', 'Sigurnosni robot treba stići do ključa za šifriranje.'],
      ['AUTOMATIZACIJA', 'Robot za automatizaciju traži mehanizam. Koristi blok Repeat!'],
      ['LABORATORIJA ZA AI', 'TRENIRAJ AI — laboratorijski robot prikuplja podatke, oznake i model prije dolaska do stanice.'],
      ['UPRAVLJAJ ROBOTOM POMOĆU DOGAĐAJA', 'Poveži svaki događaj tipke sa strelicom s odgovarajućim kretanjem, a zatim vodi robota do 4 baterije.'],
      ['KADA ROBOT DODIRNE BATERIJU', 'Strelice su spremne. Programiraj događaj “when get battery”: pusti zvuk i dodaj 100 bodova za svaku bateriju. Sakupi sve 3 baterije za 300 bodova.'],
      ['DOGAĐAJI KOJI DODAJU I ODUZIMAJU BODOVE', 'Programiraj 3 događaja: baterija dodaje 100 bodova, virus oduzima 100 bodova, a bonus čip dodaje 100 bodova. Sakupi obje baterije i ostvari najmanje 200 bodova. Pazi na viruse!'],
      ['ROBOT SA SENZORIMA', 'NAUČI AI — robot sa senzorima prikuplja primjere slika, zvuka i teksta.'],
      ['AUTONOMNA DOSTAVA', 'AUTONOMNA DOSTAVA — aktiviraj robotove AI senzore prije dolaska na odredište.'],
      ['TRENIRAJ SVOG ROBOTA', 'TRENIRAJ SVOG ROBOTA — sakupi kartice sa životinjama i oznake za AI laboratoriju!']
    ],
    concepts: {
      0: 'Algoritam je niz koraka za rješavanje zadatka. Kod robotu govori te korake: poveži blokove redom i pritisni RUN da ih izvršiš.',
      5: 'Repeat znači ponavljanje. Naredbe unutar ovog bloka izvršavaju se onoliko puta koliko odabereš. Tako koristimo manje blokova za korake koji se ponavljaju.',
      6: 'AI (vještačka inteligencija) uči iz primjera. Podaci su primjeri, oznake govore šta oni predstavljaju, a model uči vezu između njih.',
      7: 'Događaj pokreće dio koda, na primjer kada pritisneš tipku ili dodirneš predmet. Svaki zeleni blok pokreće naredbe povezane ispod njega.',
      10: 'AI uči iz različitih vrsta podataka, kao što su slike, zvuk i tekst. Grupa primjera za treniranje naziva se skup podataka (dataset).',
      11: 'Autonomni robot koristi senzore da prikupi podatke iz okoline. AI koristi te podatke za donošenje odluka.',
      12: 'Tokom treniranja, AI uči iz označenih primjera. Tokom testiranja pokušava samostalno prepoznati novi primjer.'
    }
  }
};

// Keep translated descriptions aligned when the new event mission is inserted.
const newMissionIntroduction = {
 sq:['PERSONALIZO ROBOTIN','Te when run lidh set character dhe set speed. Zgjidh një robot tjetër dhe shpejtësinë. Mund të ndryshosh edhe sfondin dhe hartën. Kur roboti merr një mesazh, shto 100 pikë. Mblidhi të 3 mesazhet duke e lëvizur robotin me shigjeta.','Eventi when run vendos karakterin, shpejtësinë, sfondin dhe hartën para lojës. Eventet e shigjetave drejtojnë robotin, ndërsa prekja e një mesazhi aktivizon komandat e tij.'],
 en:['CUSTOMISE YOUR ROBOT','Connect set character and set speed below when run. Choose a robot and speed; you can also change the background and map. Add 100 points in when get message. Collect all 3 messages for 300 points.','The when run event sets the character, speed, background and map before play. Arrow events control the robot, while touching a message runs its commands.'],
 tr:['ROBOTUNU ÖZELLEŞTİR','when run altına set character ve set speed bağla. Robotu ve hızını seç; arka planı ve haritayı da değiştirebilirsin. when get message olayında 100 puan ekle. 300 puan için 3 mesajı da topla.','when run olayı oyun başlamadan karakteri, hızı, arka planı ve haritayı ayarlar. Ok tuşu olayları robotu yönlendirir, bir mesaja dokunmak ise o mesajın komutlarını çalıştırır.'],
 bs:['PRILAGODI SVOG ROBOTA','Poveži set character i set speed ispod when run. Odaberi robota i brzinu; možeš promijeniti i pozadinu i mapu. U when get message dodaj 100 bodova. Sakupi sve 3 poruke za 300 bodova.','Događaj when run postavlja lik, brzinu, pozadinu i mapu prije igre. Događaji tipki sa strelicama upravljaju robotom, a dodir poruke pokreće njene naredbe.']
};
const collectionTaskTranslations = {
 en:['Collect all 2 communication sensors 📡.','Collect all 3 encryption keys 🔐.','Collect all 3 mechanisms ⚙️. Use Repeat!'],
 tr:['2 iletişim sensörünün tamamını topla 📡.','3 şifreleme anahtarının tamamını topla 🔐.','3 mekanizmanın tamamını topla ⚙️. Repeat kullan!'],
 bs:['Sakupi oba komunikacijska senzora 📡.','Sakupi sva 3 ključa za šifriranje 🔐.','Sakupi sva 3 mehanizma ⚙️. Koristi Repeat!']
};
for (const [language,copy] of Object.entries(introductionCopy)) {
 copy.concepts=Object.fromEntries(Object.entries(copy.concepts).map(([index,text])=>[Number(index)>=10?Number(index)+1:Number(index),text]));
 copy.concepts[10]=newMissionIntroduction[language][2];
 if (copy.levels) {
  collectionTaskTranslations[language].forEach((text,index)=>{copy.levels[index+3][1]=text;});
  copy.levels.splice(10,0,newMissionIntroduction[language].slice(0,2));
 }
}

let introductionLanguage = 'sq';
try {
  const saved = localStorage.getItem('cq-introduction-language');
  if (Object.hasOwn(introductionCopy, saved)) introductionLanguage = saved;
} catch { /* Language selection still works if local storage is unavailable. */ }

function renderIntroduction() {
  const copy = introductionCopy[introductionLanguage];
  const level = copy.levels?.[lvl] || [levels[lvl].name, levels[lvl].text];
  document.getElementById('introduction').lang = introductionLanguage;
  document.getElementById('introductionLanguage').value = introductionLanguage;
  document.getElementById('missionTitle').textContent = `${copy.mission} ${lvl + 1} — ${level[0]}`;
  const concept = document.getElementById('conceptText');
  concept.textContent = copy.concepts[lvl] || '';
  concept.hidden = !copy.concepts[lvl];
  document.getElementById('missionText').textContent = `${copy.task} ${level[1]}`;
}

document.getElementById('introductionLanguage').addEventListener('change', event => {
  if (!Object.hasOwn(introductionCopy, event.target.value)) return;
  introductionLanguage = event.target.value;
  try { localStorage.setItem('cq-introduction-language', introductionLanguage); } catch { /* Keep the selection in memory. */ }
  renderIntroduction();
});
