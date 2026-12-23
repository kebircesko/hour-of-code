HOUR OF CODE — SHKOLLA DIGJITALE PRIZREN (28 Shtator 2026)
WINDOWS OFFLINE
- Instaluesi: dist/Hour-Of-Code-Setup-6.1.9-x64.exe.
- Udhëzimet: INSTALIMI-WINDOWS.txt.
- Paketim i ri: npm install, pastaj npm run dist:win.

LINUX (ZORIN / UBUNTU / DEBIAN)
- Instaluesi: dist/Hour-Of-Code-6.1.9-x64.deb.
- Instalimi: sudo apt install ./dist/Hour-Of-Code-6.1.9-x64.deb
- Udhëzimet: INSTALIMI-LINUX.txt.
- Paketim i ri: npm install, pastaj npm run dist:linux.

FIX:
- Versioni 6.1.9: animacionet e lojës punojnë edhe kur janë të fikura në Windows/Linux; harta, detyrat me AI dhe zërat janë më të qartë.
- Blloqet turn kanë dropdown left/right në Workspace.
- Harta: e verdhë = mblidh, e gjelbër = caku, X e kuqe = pengesë; çdo hartë ka skenën e vet të zbehtë.
- Detyrat 7, 12, 13, 14: së pari mblidhen sendet, pastaj hapet caku; laboratori AI ka një udhëzim për çdo hap.
- Përplasja, ecja dhe marrja e sendeve kanë animacion dhe zë sipas karakterit, pengesës dhe sendit.
- Detyra 12: pas hartës, nxënësi i ndan 6 shembuj sipas llojit (pamje, zë, shkrim); detyra kryhet pas kësaj loje.
- Versioni 6.1.8: Undo kthen veprimin e fundit, rezultati pa emër kërkon konfirmim, Repeat kopjohet me Ctrl+C/Ctrl+V dhe CSV hapet me kolona në Excel.
- Detyra 11: udhëzimi thotë qartë që kur roboti merr një mesazh duhet të shtojë 100 pikë.
- Repeat shfaq menjëherë numrin e zgjedhur (si parazgjedhje 4). Pamja gjatë tërheqjes ruan të njëjtin numër dhe nuk dyfishon identifikuesit e fushave.
- Tërheqja me maus dhe prekje përdor të njëjtën pamje me blloqe me ngjyra; pamja native e shfletuesit është çaktivizuar.
- Publikimi në Netlify: ngarko dosjen dist/Hour-Of-Code-Web-6.1.9/. CSS dhe logjika kryesore përdorin URL me version për të shmangur cache-in e vjetër.
- Versioni 6.1.7: teksti i ndërfaqes nuk selektohet gjatë tërheqjes së blloqeve, në web, Windows dhe Linux. Fushat e emrit dhe numrit të përsëritjeve mbeten të editueshme.
- Emri dhe mbiemri nisin ruajtjen e skedarit automatikisht: desktop Documents/Hour Of Code/Rezultatet.csv dhe Rezultatet.json; web shkarkon CSV pas një sekonde pa shkrim ose kur del nga fusha.
- Detyra 4: 2 guacka; detyra 5: 3 çelësa të njëjtë; detyra 6: 3 mekanizma të njëjtë. Mblidhen në çfarëdo radhe, pa cak tjetër apo trajnim AI.
- Copy/Paste me klikim të djathtë ose Ctrl+C/Ctrl+V kopjon bllokun e zgjedhur; Repeat dhe eventet kopjohen bashkë me komandat e tyre.
- Repeat ka lidhësin sipër/poshtë dhe lidhësin për komandat brenda; Repeat brenda Repeat mbetet i ndaluar.
- Emri shkruhet në fund: rezultati ruhet automatikisht sapo shkruhet emri dhe përditësohet pa dublim kur korrigjohet.
- Detyra e re 11 PERSONALIZO ROBOTIN: set character, set speed, set background dhe set map te when run; mblidh 3 mesazhe për 300 pikë.
- Eventet mbeten grupe të ndara gjatë tërheqjes dhe nuk mbivendosen kur lëshohen pranë njëri-tjetrit.
- Shiriti i sipërm është më i ulët, me më shumë hapësirë për hartën dhe editorin.
- RUN kthehet në RESET gjatë provës dhe pas gabimit; RESET ndal ekzekutimin, ruan blloqet dhe rikthen RUN.
- Gabimet shfaqen me njoftim të verdhë mbi editorin; pengesat theksojnë edhe bllokun përkatës.
- Emri në Desktop/Start dhe në aplikacion është Hour Of Code; ikona e programit është logoja e shkollës.
- Introduction është më kompakt; dropdown-i ndan rreshtat me titullin, që të mbetet më shumë vend për blloqet.
- Introduction për të 14 detyrat mund të lexohet në Shqip, English, Türkçe ose Bosanski.
- Gjuha ndryshon vetëm titullin, konceptin dhe tekstin e detyrës; ruhet lokalisht dhe punon offline.
- Kalimi mes detyrave shfaq një animacion të shkurtër me numrin dhe emrin e detyrës.
- Përfundimi dhe ruajtja e rezultatit kërkojnë të 14 detyrat dhe trajnimin AI.
- Pas një detyre, vazhdohet te detyra tjetër e papërfunduar; kalimi direkt nuk jep përfundim.
- Numrat 1–14 lart hapin direkt detyrat, pa kërkuar plotësimin e të mëparshmeve.
- Kalimi hap detyrën nga fillimi dhe ndal ekzekutimin aktual.
- Vetëm detyrat e përfunduara shënohen jeshile.
- Repeat nuk mund të hyjë më brenda Repeat-it.
- Çdo Repeat i ri vendoset si bllok i veçantë në Workspace (root).
- Pasi vendos Repeat, ai bëhet aktiv për Përpara/Majtas/Djathtas.
- Click dhe Drag & Drop vazhdojnë të funksionojnë.

EVENTET — MISIONET 8–10
- Projekti tani ka 14 misione; misionet e mëparshme 8–10 janë 12–14.
- 8: Lidh eventet e shigjetave me lëvizjet absolute dhe mblidh 4 bateri.
- 9: Kur prek baterinë, luaj tingull dhe shto 100 pikë; synimi 300 pikë.
- 10: Bateria +100, virusi -100, çipi bonus +100; mblidh të dy bateritë dhe çipin për 300 pikë, pa prekur viruset.
- Eventet përdorin të njëjtin editor si detyra 1: tërheqje, lidhje dhe shkëputje zinxhirësh.
- Për të fshirë komandën ose eventin bashkë me komandat e tij, tërhiqe te shporta në BLLOQET.
- Blloqet e shkëputura qëndrojnë në Workspace; ekzekutohen vetëm komandat e lidhura poshtë një eventi.
- Eventet dhe komandat e fshira mund të merren përsëri nga BLLOQET.
- RUN aktivizon tastierën dhe butonat me shigjeta. RESET rinis provën dhe ruan blloqet.
- Blloqet e gjelbra të eventeve tërhiqen lirshëm në Workspace bashkë me komandat e tyre.
- Komandat e lidhura mund të tërhiqen dhe të rilidhen; Undo rikthen edhe pozicionin e eventit.
- Undo/Pastro qëndrojnë lart djathtas, si në misionet e tjera.
- Mbajtja e shigjetës shtypur vazhdon ecjen; lëshimi i saj e ndal robotin pas hapit aktual.
- Hyrjet e Algoritmit/Kodit, Repeat, Eventeve dhe AI shpjegojnë konceptin para detyrës.

- Të 14 misionet ruajnë karakteret origjinale nga characters-tech.png: ecje për karakteret me këmbë, fluturim për dronin, notim për robotin nënujor dhe rrotullim rrotash për mjetet.
- Animacioni ndalet në fund të hapit, gjatë kthesave dhe me RESET; RUN dhe STEP përdorin të njëjtën ecje si eventet.

- Çdo lëvizje përfundon në një fushë, me ecje dhe një ndalesë të shkurtër para hapit tjetër.
- Pastro kërkon konfirmimin Po/Jo; Jo ose Escape i ruan të gjitha blloqet.

TELEFON DHE PREKJE
- Horizontalisht, harta është majtas dhe blloqet/Workspace djathtas.
- Vertikalisht, harta është mbi editorin; BLLOQET dhe WORKSPACE qëndrojnë pranë njëri-tjetrit.
- Tërhiqe një bllok me gisht për ta shtuar, lidhur, shkëputur apo hedhur te shporta në BLLOQET. Prekja pa tërheqje nuk shton blloqe.
- Repeat, eventet, Undo dhe konfirmimi i Pastro përdorin të njëjtat funksione si me maus.
- Për eventet përdor shigjetat poshtë hartës. RUN në telefon vertikal e sjell hartën në pamje.
- Toolbox, Workspace dhe dritaret e gjata mund të lëvizen me scroll; pamja në kompjuter ruhet.
