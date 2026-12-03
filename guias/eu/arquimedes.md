# Irakaslearen gida: Arkimedesen printzipioaren simulazioa

## Laburpena

Arkimedesen printzipioaren simulazioak bloke bat (edo Arkimedes bera) beirazko ontzi batera erortzen uzten du, eta une bakoitzean haren pisua, bultzada eta indar garbia kalkulatzen ditu. Ontziaren ondoan indarrak eskalan marrazten ditu, baita blokeak desplazatzen duen likidoa ere. Euskadin DBHko 4. mailako Fisika eta Kimikan erabiltzen da batez ere, curriculumak han kokatzen baititu fluidoetako indarrak, eta DBHko 1. eta 2. mailetako Natura Zientzietan indarrak eta haien erresultantea lantzeko.

| Datua | Xehetasuna |
| --- | --- |
| Esteka | [jrgrijota.github.io/simulacion-arquimedes](https://jrgrijota.github.io/simulacion-arquimedes/) |
| Mailak | DBHko 4. maila, Fisika eta Kimika (erabilera nagusia); DBHko 1. eta 2. mailak, Natura Zientziak; noizbehinkako erabilera Batxilergoko 1. mailan |
| Irakasgaia | Fisika eta Kimika (DBHko 4. eta Batxilergoa), Natura Zientziak (DBHko 1.-2.) |
| Gutxi gorabeherako iraupena | 15-20 minutu azalpenerako, simulazioa proiektatuta |
| Materiala | Proiektorea edo arbel digitala; nabigatzailean dabil, baita mugikorrean eta tabletan ere, ezer instalatu gabe |
| Aurretiko ezagutzak | Dentsitatea (ρ = m / V), pisua (P = m · g), indarra norabidea eta noranzkoa dituen magnitude gisa |
| Irisgarritasuna | Lau gai «⚙» menuan (SimulaCiencia, Iluna, Argia eta Kontraste handia), pantaila osoa, teklatua (S berriro botatzeko, F indarrentzat, gora eta behera geziak blokeari eusteko) eta pantaila-irakurgailuek irakurtzen dituzten mezuak |

## Nola dabil simulazioa

Pantaila hiru zatiko eszena bat da: ezkerrean, beirazko ontzia blokearekin eta, azpian, aginteak; erdian, indarrak eskalan dituen papera; eskuinean, kalkuluak dituen egoera-panela. Azpian dentsitate-erregela duen zerrenda bat dago. Goiburuan, karrilak «Balio libreak» (hasierako modua) eta «Material errealak» artean aukeratzen du. Haren ondoan daude «Bota berriro», «Indarrak» etengailua, «?» botoia, «★ Erronkak» eta «⚙».

| Modua | Zer kontrolatzen du irakasleak | Zer erakusten du |
| --- | --- | --- |
| Balio libreak | «Blokearen masa» (10–200 kg, hasieran 50 kg), «Blokearen bolumena» (50–150 L, hasieran 100 L) eta «Likido-dentsitatea» (0,50–13,60 kg/L, 0,01eko pausoetan, hasieran 1,00 kg/L) | Likidora erortzen den kubo trinko bat. Haren dentsitatea m / V zatiketatik ateratzen da, eta 0,07tik 4,00 kg/L-ra doa. Hasierako balioekin blokeak flotatzen du |
| Material errealak | Bloke-errenkada: «Kortxoa» (0,24 kg/L), «Egurra» (0,60), «Izotza» (0,917), «Plastikoa» (0,95), «Aluminioa» (2,70), «Burdina» (7,87), «Beruna» (11,34), «Urrea» (19,30) eta «Arkimedes» (0,98). «Deposituko likidoa»: «Gasolina» (0,740), «Etanola» (0,789), «Olioa» (0,920), «Ur geza» (1,000), «Itsasoko ura» (1,025), «Glizerina» (1,261) eta «Merkurioa» (13,534 kg/L) | Gauza bera, material eta likido bakoitzaren itxurarekin. Blokeek 100 L dituzte beti, eta masa m = ρ · V formulatik ateratzen da. Egurrarekin eta ur gezarekin hasten da. Materiala aldatzean blokea berriro botatzen da; likidoa aldatzean, dagoen tokitik mugitzen da |
| «Arkimedes» (Material errealak moduan) | «↑ Uretatik atera» edo «↓ Uretara sartu», eta «↺ Ertzeraino bete» | 70 L eta 0,98 kg/L-ko (68,6 kg) figura bat, ertzeraino beteta dagoen ontzi batera saltatzen dena. Gainezka egiten duen ura uraren azpian geratzen den bere gorputzaren bolumena da. Hemen «Bota berriro» botoia botoi hauek ordezkatzen dute |
| «Indarrak» etengailua (bi moduetan) | Irekitzean aktibatuta; F teklarekin ere | Aktibatuta: papera, geziak eta newtonak. Desaktibatuta: ontzia handitzen da, papera eta newtonak desagertzen dira, eta panelak dentsitateez eta desplazatutako litroez hitz egiten du. DBHko 1. eta 2. mailetarako eta kalkulurik gabe hasteko pentsatuta dago |

Bost elementuk eusten diote azalpenari:

- **Egoera-panela.** Errotulu batek zer gertatzen den esaten du («EROR», «MURGILTZEN», «AZALERATZEN», «FLOTATZEN DU», «HONDORATZEN DA», «HONDOAN», «EZ FLOTATU EZ HONDORATU», «EUSTEN DIOZU»; Arkimedesekin, «KANPOAN» eta «URETARA!» ere), murgildutako ehunekoaren ondoan eta hizkera xumeko azalpen batekin. Azpian, «Pisua», «Bultzada» (bere kalkuluarekin, adibidez E = Vsub · ρlik · g = 50,0 · 1,000 · 9,8), «Normala (hondoa)» edo «Eskua» daudenean, eta «Indar garbia» bere iruzkinarekin («P − E = 0 → geldi»). Blokea geldi geratzen denean, zigilu bat agertzen da ontzian: «FLOTATZEN DU!», «HONDORATZEN DA!» edo «EZ FLOTATU EZ HONDORATU!».
- **Papera.** «Indarrak» fitxarekin, eskalan ikusten dira pisuaren (gorria), bultzadaren (urdina) eta normalaren (more-kolorea) geziak «blokearen gainean» eta, ondoan, «desplazatutako likidoa»: likido-bloke bat bere litroekin eta bere pisuarekin («50 L likidok 490 N pisatzen dute»). Azpian, «Bultzada = desplazatutako likidoaren pisua» eta indar garbia. «Nondik dator bultzada?» fitxarekin, likidoak blokearen aurpegietan egiten dituen indarrak ikusten dira: «goian», «behean» eta «alboak: elkar ezeztatzen dira».
- **Dentsitate-erregela.** 0tik 20 kg/L-ra doan eskala, 2tik aurrera estutua («eskala estutua» errotulua), zortzi materialekin, blokearen dentsitatea burbuila batean eta likidoarena marka batean. Likidoaren ezkerrean geratzen dena flotatzen da (berdea), eta eskuinean geratzen dena hondoratzen da (laranja).
- **Likidoaren maila.** Ontziak 12 · 6,5 · 11 dm neurtzen ditu. «blokearekin» lerro jarraitu batek eta «bloke gabe» lerro etenak erakusten dute blokea sartzean maila zenbat igotzen den: desplazatutako bolumena da, oinarrian banatuta.
- **Eskua.** Blokea saguarekin, hatzarekin edo teklatuko geziekin har daiteke (fokua blokean dela; zuriuneak askatzen du). Eusten zaion bitartean, panelak «EUSTEN DIOZU» dio eta behar den indarrarekin «Eskua (gorantz)» edo «Eskua (beherantz)» gehitzen du. «?» botoiak «Zer dio Arkimedesen printzipioak?» irekitzen du, hiru formulekin (bultzada, pisua eta «Geldi flotatzen du») eta bost ideia gakorekin.

Erorketa mantso doa, ikus dadin. «Bota berriro» botoiarekin (edo S teklarekin) blokea berriro erortzen da goitik.

### Erronkak eta albuma

«★ Erronkak» botoiak bost erronka irekitzen ditu: bloke bat flotarazi, erdia baino gehiago likidotik kanpo duela; ez flotatzen ez hondoratzen ez den bloke bat lortu; burdinazko bloke bat flotarazi; izotza hondoratzen den likido bat aurkitu; eta hondoratzen den bloke bat murgildu, bultzada sakonerarekin aldatzen den ikusteko. Azpian «Albuma: zerbaitek flotatzen du…» albuma dago, zazpi zigilurekin, likido bakoitzeko bat, likido horretan bloke bat geldi flotatzen ikustean irabazten direnak. Zigilu sekretu bat ere badago, «Eureka!», ikasleek «Arkimedes» blokea probatzean aurkitzen dutena (ez baduzu azaleratu nahi, ez aipatu). Lortutakoa nabigatzaile horretan bakarrik gordetzen da, cookierik gabe, eta «↺ Ezabatu lortutakoa» botoiak hustu egiten du.

### Arkimedes eta gainezka egitea

«Material errealak» moduan eta «Arkimedes» aukeratuta, ontzia ertzeraino beteta hasten da eta figura uretara saltatzen da. Gorputzaren % 98 murgilduta flotatzen du (E = P = 672 N), eta 69–70 L ur geza inguru ateratzen dira gainezka, uraren azpian dagoen bere gorputzaren bolumena (68,6 L). «↑ Uretatik atera» botoiarekin, panelak zenbat litro falta diren ontzia betetzeko esaten du; «↺ Ertzeraino bete» botoiak berriro betetzen du. Itsasoko uretan 69 L inguru ateratzen dira gainezka eta % 96 murgiltzen da. Gasolinan, berak baino dentsitate txikiagokoa denez, hondoratu egiten da eta bere 70 L osoak ateratzen dira gainezka.

## Maila bakoitzean nola erabili

DBHko 4. mailan, simulazioak Arkimedesen printzipioa aurkezteko eta bultzada kalkulatzeko balio du; DBHko 1. eta 2. mailetan, Natura Zientzietan, bultzada beste indar bat bezala eta aurkako indarren erresultantea lantzeko. Aipatutako oinarrizko jakintzak Euskadiko curriculumekoak dira (77/2023 Dekretua, EHAA, 2023ko ekainaren 9a), testu ofizialaren euskarazko bertsioan. Izartxoak (*) ezinbesteko jakintza dela adierazten du, dekretuan bezala.

Euskadin indarrak eta Newtonen legeak Natura Zientzietan (DBHko 1.-2.) aurkezten dira, eta 4. mailan itzultzen dira. 3. mailako Fisika eta Kimikak fenomeno grabitatorio, elektriko eta magnetikoak baino ez ditu lantzen D multzoan, eta horregatik bultzada indar gisa lantzeko sekuentzia 1. eta 2. mailetan dago. Kontuan izan DBHko 4. mailako Fisika eta Kimika aukerakoa dela. Ez da egokia Batxilergoko 2. mailarako.

### DBHko 4. maila (Fisika eta Kimika): Arkimedesen printzipioa eta flotazioa

*15-16 urte · 10th grade AEBn · Year 11 Erresuma Batuan*

**Oinarrizko jakintzak.** D multzoa: «Indarrak eta presioa fluidoetan: indarrek eta presioak likidoetan eta gasetan dituzten efektuak. Efektu horiek deskribatzen dituzten oinarrizko printzipioak.*», «Eguneroko inguruneko indar nagusiak: pisua, normala, marruskadura, tentsioa edo bultzada, eta haien erabilera hainbat agertokitan fenomeno fisikoak azaltzeko.*» eta «Indarren izaera bektoriala: oinarrizko aljebra bektorialaren erabilera indarrekin eragiketak grafikoki eta zenbakitan egiteko […].*». A multzoa: «Ikaskuntza zientifikoko hainbat ingurune eta baliabide, hala nola laborategia edo ingurune birtualak: materialak, substantziak eta tresna teknologikoak.*».

Curriculumak ez ditu Arkimedesen eta Pascalen printzipioak izenez aipatzen; fluidoetako indarrak deskribatzen dituzten «oinarrizko printzipioak» dira.

**Helburuak.** Arkimedesen printzipioa enuntziatzea. Bultzada E = ρlikidoa · g · Vmurgildua formularekin kalkulatzea. Gorputz batek flotatuko duen aurreikustea, haren dentsitatea likidoarenarekin alderatuz. Flotatzen duenean zein zati geratzen den murgilduta azaltzea. Bultzada nondik datorren ulertzea.

**Azalpen-sekuentzia (15-20 min).**

1. Balio libreak, hasierako balioekin: 50 kg, 100 L eta 1,00 kg/L. Galdetu zergatik gelditzen den blokea erdiko altueran. Irakurri «% 50 murgilduta» eta desplazatutako 50 L likidoak. 50 L ur horiek 50 kg dituzte eta 490 N pisatzen dute, bultzadaren adina. Enuntziatu printzipioa «?» botoiarekin.
2. Begiratu papera: «Pisua» eta «Bultzada» 490 N dira, geziak berdinak dira eta indar garbia «P − E = 0 → geldi» da. Flotatzea indarren oreka da, ez pisurik eza.
3. Eskatu aurreikuspen bat eta igo «Blokearen masa» 80 kg-ra. Blokea 80 L desplazatu arte jaisten da, eta E = P = 784 N. Erregelan, blokearen burbuila (0,80) likidoaren azpian geratzen da (1,000): Vsub / V = ρblokea / ρlik = 0,80 / 1,00 = % 80.
4. Igo masa 150 kg-ra (ρ = 1,50 kg/L). Blokea hondoratu egiten da. Bolumen osoa barruan dagoela, bultzadak bere maximoa hartzen du: 100 · 1,00 · 9,8 = 980 N, P = 1470 N baino txikiagoa. Hondora iristean «Normala (hondoa)» agertzen da: N = 1470 − 980 = 490 N. Errotulua «HONDOAN» bihurtzen da, eta indar garbia «P − E − N = 0 → geldi hondoan» da.
5. Ireki «Nondik dator bultzada?» fitxa. Blokea hondoan dagoela, likidoak behera bultzatzen du goiko aurpegian 346 N inguruz, eta gora beheko aurpegian 1326 N inguruz. Aldea bultzada da: 1326 − 346 = 980 N. Alboak elkar ezeztatzen dira. Sakonago, bi indarrak berdin hazten dira eta aldea ez da aldatzen.
6. Masa ukitu gabe, eraman «Likido-dentsitatea» 2,00 kg/L-ra. Blokea igo egiten da eta 75 L desplazatuta flotatzen du: 75 · 2,00 · 9,8 = 1470 N. Bultzada likidoaren mende dago, ez blokearen mende.
7. Igaro «Material errealak» modura. Burdina ur gezan hondoratzen da, eta merkurioan flotatzen du, 58 L inguru desplazatuta (7,87 / 13,534). Amaitu izotzarekin: 92 L murgilduta ur gezan eta 89 L itsasoko uretan (panelak litroak unitateetara biribiltzen ditu 10 L-tik aurrera). Lotu icebergekin eta itsasontzien flotazio-lerroarekin.

### DBHko 1. eta 2. mailak (Natura Zientziak): bultzada indar gisa eta erresultantea

*12-14 urte · 7th-8th grade AEBn · Year 8-9 Erresuma Batuan*

**Oinarrizko jakintzak.** C multzoa, «Interakzioa» atala: «Indarrak aldaketarako eragile gisa: gorputz baten mugimendu edo atseden-egoeran nahiz diharduten sistemetan deformazioak sortuz indarrek dituzten efektuen erlazioa.*» eta «Newtonen legeen aplikazioa: indarren ekintzaren aurrean sistema materialek nola jokatzen duten ulertzea ahalbidetzen duten eguneroko egoeren edo laborategiko egoeren behaketa […].*». A multzoa: «Oinarrizko hizkuntza zientifikoa, unitateen sistemen maneiu egokia barne.*».

Ikastetxe bakoitzak erabakitzen du zein mailatan lantzen den interakzioaren zatia. Adin honetan, komeni da kalkulua erraz mantentzea (P = m · g eta bi indarren kenketak), eta Arkimedesen printzipioa ideia kualitatibo gisa uztea: likidoak gorantz bultzatzen du.

**Helburuak.** Bultzada likidoak egiten duen indar gisa ezagutzea. Norabide bereko eta aurkako noranzkoko bi indar batzea. Erresultante nulua atsedenarekin eta erresultante ez-nulua abiadura-aldaketarekin lotzea. Dentsitatea kg/L-tan eta kg/m³-tan adieraztea.

**Azalpen-sekuentzia (15-20 min).**

1. Balio libreak, hasierako balioekin eta «Indarrak» aktibatuta. Aurkeztu bi indarrak: pisua beherantz eta bultzada gorantz. Blokea geldi dagoela, «Pisua» eta «Bultzada» 490 N dira, eta indar garbia 0 N da.
2. Kalkulatu pisua arbelean: P = m · g = 50 · 9,8 = 490 N. Egiaztatu panelean («P = m · g = 50,0 · 9,8»).
3. Igo masa 150 kg-ra. Jaisten ari den bitartean, panelak «HONDORATZEN DA» dio eta indar garbia «P − E: beherantz → gehiago murgiltzen da» da. Blokea estalita dagoela, Fn = 1470 − 980 = 490 N beherantz. Erresultantea dago, eta horregatik aldatzen da abiadura.
4. Blokea hondoan geldi dagoela, seinalatu hirugarren indarra: hondoak gorantz bultzatzen du «Normala (hondoa)» N = 490 N-rekin, eta erresultantea berriro 0 da (P − E − N = 0). Hartu blokea saguarekin edo hatzarekin eta igo apur bat uretatik atera gabe: panelak «Eskua (gorantz)» 490 N erakusten du, falta dena, E = 980 N eta P = 1470 N direlako.
5. Jaitsi masa 30 kg-ra. Blokea askatzean, panelak «E − P: gorantz → igo egiten da» dio, eta gorako indar garbia 980 − 294 = 686 N-ra arte. Igotzen den bitartean, errotuluak «AZALERATZEN» dio: murgildutako bolumena txikitzen da eta bultzada jaisten da pisuaren berdina izan arte.
6. Blokea flotatzen geratzen da, 30 L desplazatuta eta E = P = 294 N-rekin. Erresultante nulua berriro: Newtonen lehen legea.
7. «Indarrak» desaktibatuta, panelak «Blokearen dentsitatea» erakusten du (0,30 kg/L). Unitate-aldaketa: 30 kg / 100 L = 0,30 kg/L = 300 kg/m³. Gogorarazi 1 kg/L = 1 g/cm³ = 1000 kg/m³ dela. Dentsitatea aurkezteko, hobe da dentsitatearen simulazioa.

### DBHko 3. maila (Fisika eta Kimika): jakintza espezifikorik gabe

*14-15 urte · 9th grade AEBn · Year 10 Erresuma Batuan*

3. mailako curriculumak ez ditu indarrak edo fluidoak lantzen. Simulazioa errepaso gisa bakarrik erabil daiteke, dentsitatea edo pisua gogorarazteko.

### Batxilergoko 1. maila: noizbehinkako errepasoa

*16-17 urte · 11th grade AEBn · Year 12 Erresuma Batuan*

F multzoan agertzen dira «Partikula baten eta solido zurrun baten portaera estatiko edo dinamikoaren aurreikuspena, osaera bektorialetatik abiatuta eta indar pare baten eraginpean» eta «Partikula baten gainean aplikatutako mekanika bektorialaren eta bere atseden- edo mugimendu-egoeraren arteko erlazioa». Simulazioak flotatzen ari den gorputz baten translazio-oreka errepasatzeko balio du, baita pisua eta normala lantzeko ere. 150 kg-rekin eta 100 L-rekin, blokea hondoan geratzen da, eta panelak «Normala (hondoa)» ematen du: N = P − E = 1470 − 980 = 490 N. Ikasleei eska dakieke «Indarrak» desaktibatuta kalkula dezatela, eta gero aktibatzean egiazta dezatela.

## Zuzentzen laguntzen dituen ideia okerrak

Simulazioak batez ere flotatzea objektuaren pisuaren edo tamainaren mende dagoelako ideia du jomugan. Errenkada bakoitzak ohiko aurretiazko ideia bat eta simulazioarekin nola desegin adierazten du.

| Ikasleen ideia | Ideia zuzena | Nola erakutsi |
| --- | --- | --- |
| «Asko pisatzen duena hondoratzen da, eta arina dena flotatzen du» | Flotatzea gorputzaren dentsitatearen mende dago, likidoarenarekin alderatuta | Balio libreak, 140 kg eta 150 L: P = 1372 N, ρ = 0,93 kg/L eta flotatzen du. Gero 60 kg eta 50 L: P = 588 N, ρ = 1,20 kg/L eta hondoratzen da |
| «Objektu handiek flotatzen dute, eta txikiak hondoratzen dira» | Tamaina berarekin, batzuek flotatzen dute eta beste batzuek ez | Material errealak ur gezan: bloke guztiek 100 L dituzte. Egurrak flotatzen du eta aluminioa hondoratzen da |
| «Objektu bat hondoratzen bada, urak ez du bultzatzen» | Murgildutako gorputz orok jasotzen du bultzada, flotatu ala ez | Material errealak, burdina ur gezan: blokea hondoratzen da, «Bultzada» 980 N eta «Pisua» 7713 N direla |
| «Zenbat eta sakonago, orduan eta bultzada handiagoa» | Bultzada bolumen murgilduaren mende dago, ez sakoneraren mende | Balio libreak, 150 kg eta 100 L: blokea erabat murgilduta jaisten den bitartean, «Bultzada» 980 N-n mantentzen da. Blokeari altuera desberdinetan eutsita ere bai |
| «Gorputz astunago batek bultzada handiagoa jasotzen du» | Bolumen murgildu berarekin eta likido berean, bultzada bera da | Material errealak ur gezan: aluminioak, berunak eta urreak 980 N jasotzen dute hirurek |
| «Flotatzen badu, bultzada pisua baino handiagoa da» | Atsedenean flotatzen duen gorputz batean, E = P | Hasierako balioak: «Pisua» eta «Bultzada» 490 N dira, eta indar garbia «P − E = 0 → geldi» da |
| «Objektu batek berez flotatzen du edo hondoratzen da, likidoa edozein dela ere» | Likidoaren dentsitatearen mende dago | Material errealak: plastikoak ur gezan flotatzen du (0,95 < 1,000) eta olioan hondoratzen da (0,95 > 0,920). Burdinak merkurioan flotatzen du |
| «Izotzak beti flotatzen du» | Uretan flotatzen du ura baino dentsitate txikiagokoa delako, ez izotza delako | Material errealak: izotza (0,917) gasolinan (0,740) eta etanolean (0,789) hondoratzen da |

## Ezagutzea komeni diren sinplifikazioak

Simulazioak pisuaren eta bultzadaren arteko alderaketa lehenesten du, eta horretarako mugimendua, depositua eta indar batzuk sinplifikatzen ditu. Komeni da lizentzia horiek ezagutzea, nahi gabe ideia okerrak ez indartzeko.

1. **Normala hondoan bakarrik agertzen da.** Hondoa da euskarri-gainazal bakarra (eta mahaia, Arkimedes uretatik ateratzen denean): ez dago bultzatzen duen alboko hormarik edo estalkirik. Blokea hondoan dagoela, normala N = P − E da, eta indar garbia 0.
2. **«EZ FLOTATU EZ HONDORATU» dentsitate berdinak behar ditu.** Blokearena eta likidoarena bat datozenean bakarrik agertzen da (0,001 kg/L-ko tolerantziarekin). Muga-kasu bat da: blokea dagoen tokian geldi geratzen da. Edozein alde nabarmenek igo edo jaitsiarazten du.
3. **Maila benetan igotzen da, 3D-n.** Likidoaren maila desplazatutako bolumena deposituaren oinarrian (12 · 6,5 dm) banatuta igotzen da. Blokeak kubo trinkoak dira eta haien aldea bolumenaren erro kubikoarekin hazten da: 100 L-rekin 4,6 dm inguru neurtzen dute.
4. **Presioak azalpen bat dira, ez neurketa bat.** «Nondik dator bultzada?» atalean goiko eta beheko indarrak aurpegi bakoitzaren sakoneratik kalkulatzen dira, eta bultzada haien aldetik ateratzen da. Panelean, bultzada zuzenean kalkulatzen da E = ρlikidoa · g · Vsub formulaz. Bi bideek balio bera ematen dute. Alboak simetriagatik ezeztatzen dira eta ez dira kalkulatzen.
5. **Unitate praktikoak, ez SI.** Dentsitateak kg/L-tan doaz eta bolumenak L-tan; horrela, L · kg/L · 9,8 eragiketak newtonak ematen ditu zuzenean. g = 9,8 N/kg erabiltzen da. Litroak unitateetara biribiltzen dira 10 L-tik aurrera (91,7 L 92 L irakurtzen da) eta bost digituko zifrek zuriune bat dute (11 113 N). Unitate-aldaketak lantzean komeni da kg/m³ eta m³ erabiltzea.
6. **Tarte mugatuak.** Graduatzaileekin, blokearen dentsitatea 0,07tik 4,00 kg/L-ra bakarrik doa, eta likidoarena 0,01eko pausoetan: ezin da 1,025 jarri, 1,02 edo 1,03 baizik. Dentsitate handiagoetarako, Material errealak erabili behar da; han bolumena beti 100 L da, eta masa 1930 kg-ra irits daiteke urrearekin.
7. **Mugimendu kualitatiboa bakarrik.** Erorketa mantso doa eta likidoak blokea asmatutako marruskadura batekin balaztatzen du. Blokeak apur bat oszilatzen du eta modu orientagarrian gelditzen da. Ez da balio denborak edo azelerazioak neurtzeko. Gelditu arte, «Bultzada» eta «Indar garbia» balioak aldatzen dira: komeni da zigilua itxaroten.
8. **Bloke ideala.** Blokea beti kubo bat da, ez da biratzen ezta iraultzen ere. Ez da itsasontzien egonkortasuna edo kaskoaren forma lantzen. Blokea hondoratzean igotzen diren uhinak eta burbuilak apaingarri hutsak dira.
9. **Arkimedes jostailuzko gorputz bat da.** 70 L eta 0,98 kg/L-ko flotazio-kaxa gisa marrazten da. Gainezka ateratzen dena (69–70 L inguru) uraren azpian geratzen den bolumena (68,6 L) baino zertxobait gehiago da, gorputzak oszilatu egiten baitu sartzean. Beste likidoetan edozein blokek bezala jokatzen du.
10. **Dentsitate finkoak.** Material eta likido bakoitzak balio bakarra du, tenperaturaren eraginik gabe.

## Ikasleen jarduera-fitxa

[Jarduera-fitxak](https://simulaciencia.es/eu/fitxak/arquimedes/) iragarri, behatu eta azaldu eskema jarraitzen du. Jarduera bakoitzak simulazioa prestatuta irekitzen duen esteka du; beraz, informatika-gelan, tabletekin edo etxeko lan gisa erabil daiteke. Word eta LibreOffice formatuetan deskargatzen da, egokitu ahal izateko.

| Maila | Jarduerak | Gutxi gorabeherako iraupena |
| --- | --- | --- |
| DBHko 4. maila | Hasi aurretik, 1.etik 6.era bitarteko jarduerak, Aplikatu ikasitakoa, Berrikusi zure ideiak eta Autoebaluazioa | 50-55 minutuko saio bat, edo bi ariketak klasean egiten badira |
| DBHko 1. edo 2. maila (Natura Zientziak) | 1., 2. eta 3. jarduerak, pisuan, bultzadan, normalean, eskuan eta erresultantean oinarrituta | Saio bat |
| Batxilergoko 1. maila | 2. jarduera eta Gehiago jakiteko, translazio-orekaren errepaso gisa | 20-25 minutu |

«Hasi aurretik» taulak ideia okerren taulako bost aurretiazko ideia biltzen ditu. Hobe da hasieran ez zuzentzea: ikasleak «Berrikusi zure ideiak» atalean itzultzen dira hara. Blokea geldi dagoenean, balioak soluzioetakoen berdinak dira; oraindik mugitzen bada, newton batzuk aldatzen dira.

### Soluzioak

| Atala | Soluzioa |
| --- | --- |
| Hasi aurretik | Denak gezurrak. a) Dentsitatearen mende dago, ez pisuaren mende (2. eta 5. jarduerak). b) Murgildutako gorputz orok jasotzen du bultzada (3. eta 5. jarduerak). c) Bultzada bolumen murgilduaren mende dago, ez sakoneraren mende (3. jarduera). d) Atsedenean flotatzen badu, E = P (1. jarduera). e) Likidoaren mende dago (4. eta 6. jarduerak) |
| 1. jarduera | P = 490 N, E = 490 N, 50 L desplazatuta, «FLOTATZEN DU». Geldi dago indar garbia nulua delako. 50 L urek 50 kg dituzte eta 490 N pisatzen dute, bultzadaren adina. Arkimedesen printzipioa: fluido batean murgildutako gorputz orok gorako bultzada bertikala jasotzen du, desplazatzen duen fluidoaren pisuaren berdina |
| 2. jarduera | 50 kg: 0,50 kg/L, 50 L, 490 N, flotatzen du. 80 kg: 0,80 kg/L, 80 L, 784 N, flotatzen du. 100 kg: 1,00 kg/L, 100 L, 980 N, «EZ FLOTATU EZ HONDORATU». 150 kg: 1,50 kg/L, 100 L, 980 N, hondoratzen da («HONDOAN»). Zati murgildua ρblokea / ρlikidoa da. 150 kg-rekin blokea osorik dago barruan eta bultzada maximoa 980 N da; hondoan «Normala (hondoa)» agertzen da, N = 1470 − 980 = 490 N |
| 3. jarduera | Bultzada estalita jaisten den bitartean: 980 N. Hondoan: 980 N. Goiko aurpegia: 346 N inguru beherantz. Beheko aurpegia: 1326 N inguru gorantz. 1326 − 346 = 980 N. Blokeari eutsita eta estalita, edozein altueratan: «Bultzada» 980 N eta «Eskua (gorantz)» 490 N (1470 − 980). Bultzada bolumen murgilduaren eta likidoaren mende dago, ez sakoneraren mende: jaistean, presio-indar biak berdin hazten dira eta haien aldea ez da aldatzen |
| 4. jarduera | 1,00 kg/L: hondoratzen da, 100 L, 980 N. 1,50 kg/L: «EZ FLOTATU EZ HONDORATU», 100 L, 1470 N. 2,00 kg/L: flotatzen du, 75 L, 1470 N. 3,00 kg/L: flotatzen du, 50 L, 1470 N. Zenbat eta dentsoagoa izan likidoa, orduan eta gehiago pisatzen du desplazatutako litro bakoitzak, eta bolumen txikiagoa nahikoa da pisua berdintzeko |
| 5. jarduera | Kortxoa 0,24 kg/L, P = E = 235 N, flotatzen du. Egurra 0,60, P = E = 588 N, flotatzen du. Aluminioa 2,70, P = 2646 N, E = 980 N, hondoratzen da. Beruna 11,34, P = 11 113 N, E = 980 N. Urrea 19,30, P = 18 914 N, E = 980 N. Urak baino dentsitate txikiagokoak flotatzen dute. Hiru metalek 100 L ur berdinak desplazatzen dituzte, beraz bultzada bera jasotzen dute |
| 6. jarduera | Izotza: flotatzen du 92 L-rekin ur gezan eta 89 L-rekin itsasoko uretan (itsasoan gehiago ateratzen da kanpora), eta gasolinan hondoratzen da. Plastikoa: ur gezan flotatzen du 95 L-rekin, eta olioan hondoratzen da. Burdina: ur gezan hondoratzen da eta merkurioan flotatzen du 58 L inguruz. Flotatzea gorputzaren dentsitatearen mende dago, likidoarenarekin alderatuta |
| Aplikatu ikasitakoa | 1) E = 40 L · 1,00 kg/L · 9,8 N/kg = 392 N. 2) V<sub>murg</sub> = 10 · 0,24 / 1,00 = 2,4 L; % 76 ateratzen da kanpora. 3) P = 29,4 N; E = 1,2 · 1,00 · 9,8 = 11,76 N; hondoratzen da; P − E = 17,64 N. 4) V = 2 000 000 kg / 1,025 kg/L ≈ 1 951 000 L ≈ 1951 m³ |
| Gehiago jakiteko | 1) N = P − E = 1470 − 980 = 490 N. 2) 1,03 kg/L-rekin hondoratzen da m > 120 L · 1,03 kg/L = 123,6 kg bada, hau da, 124 kg-tik aurrera (1,025 kg/L-rekin, 123 kg-tik aurrera) |
