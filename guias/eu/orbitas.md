# Irakaslearen gida: orbiten eta grabitazioaren simulazioa

## Laburpena

Simulazioak mekanika orbitaleko lau agertoki biltzen ditu: Newtonen kanoi-bala, Eguzki-sistema, Keplerren legeak eta izar bitarrak. Euskadin Batxilergoko 2. mailako Fisikan erabiltzen da batez ere, eta Batxilergoko 1. mailan eta DBHko 3. eta 4. mailetan ere badu aplikaziorik.

| Datua | Xehetasuna |
| --- | --- |
| Esteka | [jrgrijota.github.io/simulacion-orbitas](https://jrgrijota.github.io/simulacion-orbitas/) |
| Mailak | Batxilergoko 2. maila, Fisika (erabilera nagusia); Batxilergoko 1. maila; DBHko 4. eta 3. mailak |
| Irakasgaia | Fisika eta Kimika; Fisika (Batxilergoko 2.) |
| Gutxi gorabeherako iraupena | 15-20 minutu azalpenerako, simulazioa proiektatuta |
| Materiala | Proiektorea edo arbel digitala; nabigatzailean dabil, baita mugikorrean eta tabletan ere, ezer instalatu gabe. Pantaila estuetan oihala goian geratzen da eta kontrolak behean; azaltzeko, hobe da pantaila handi bat |
| Aurretiko ezagutzak | Abiadura eta indarra; pisua Lurraren erakarpen gisa. Batxilergoan, bektoreak eta energia mekanikoa |
| Irisgarritasuna | Lau gai «Doikuntzak» atalean (SimulaCiencia, Iluna, Argia eta Kontraste handia), pantaila osoa, teklatua (Zuriuneak jarraitu edo pausatu egiten du, «,» eta «.» teklek urratsez urrats aurreratzen dute, Sartu-k jaurti egiten du, R-k berrabiarazi eta Esc-k itxi) eta pantaila-irakurgailuek irakurtzen dituzten mezuak |

## Nola dabil simulazioa

Pantaila eszena bat da, hiru zatirekin: ezkerrean, zerua eta azpian kontrolak; goian eskuinean, zer gertatzen den esaten duen panel bat; haren azpian, bi grafiko. Goiburuan, moduen karrilak «Newtonen bala» (hasierako modua), «Eguzki-sistema», «Keplerren legeak» edo «Izar bitarrak» aukeratzen du. Goiburuaren azpiko errenkada batek moduaren adibideak, ideia laburbiltzen duen esaldi bat eta «Ikasgelarako esteka» eta «Berrabiarazi» botoiak eskaintzen ditu. Zeruaren azpian erreprodukzio-kontrolak daude (⏮, «Pausa» edo «Jarraitu», ⏭) eta «Erritmoa», denbora azkartu edo moteltzen duena.

| Modua | Irakasleak zer kontrolatzen duen | Zer erakusten duen |
| --- | --- | --- |
| Newtonen bala | «Adibidea»: «Erori» (4,00 km/s), «Zirkularra» (6,89), «Eliptikoa» (7,60, hasierakoa) eta «Ihes» (10,20). «Jaurtiketa-lastertasuna» graduatzailea, 0,6tik 11,5 km/s-ra, «zirkularra» eta «ihesa» markekin. «Jaurti», «Arrastoa eta markak» etengailua eta «Erritmoa» ¼, ½, 1, 2 eta 4 | Bala horizontalean irteten da 2017 km-ko altuerako mendi batetik; Lurra, mendia eta orbita eskalan daude. Arrastoa uzten du, 10 minuturo marka batekin. Panelak lastertasuna, altuera, grabitatea hemen, periodoa, itzuliak eta energia/kg ematen ditu |
| Eguzki-sistema | «Planeta» botoiak (Merkuriotik Neptunora; Martetik hasten da) edo klik zeruko planetan. «Zooma» − eta + botoiekin (1:1, 2:1, 4:1 eta 8:1) eta «Erritmoa» 1, 3 (hasierakoa), 8 eta 20 | Zortzi planetak, benetako distantziekin eta periodoekin, eskala trinkotuan marrazturiko orbita zirkularretan. Aukeratutako planetaren panelak a, T, T²/a³, batez besteko lastertasuna, itzuliak eta Lurraren lastertasuna ematen ditu, alderatzeko |
| Keplerren legeak | «Legea»: «1. · elipsea», «2. · azalerak» (hasierakoa) eta «3. · periodoa». «Ardatzerdi handia a», 0,35etik 1,30 UA-ra (1,00n hasten da), eta «Eszentrikotasuna e», 0tik 0,90era (0,60n hasten da). «Adibidea» menua («Lurra bezala», «Merkurio bezala», «Oso luzea», «Kometa bat bezala»), «Lurraren orbita» etengailua eta «Erritmoa» ¼, ½, 1, 3 eta 8 | Orbita eliptikoan dabilen planeta bat, Eguzkia foku batean duela, zentroa eta foku hutsa. Legearen arabera: bi fokuetarainoko r₁ eta r₂ distantziak, azalera berdineko hamabi kolore-eremu, edo T–a grafikoa, Lurra alboan biraka dagoela |
| Izar bitarrak | «Adibidea»: «Bikiak», «Bikoitza» (hasierakoa) eta «Oso desberdinak». «Laranjaren masa» eta «Urdinaren masa», 0,5etik 5,0 M☉-ra (2,0 eta 1,0n hasten dira), eta «Distantzia», 0,8tik 3,0 UA-ra (1,6n hasten da). «Indarrak eta abiadurak» etengailua eta «Erritmoa» ½, 1, 3 eta 8 | Bi izar orbita zirkularrean masa-zentroaren inguruan, indarraren (arrosa, biengan berdina) eta abiaduraren (berdea) geziekin. Panelak r₁, r₂, r₁ / r₂, v₁, v₂ eta periodoa ematen ditu |

Bost elementuk eusten diote azalpenari:

- **Panela.** Etiketa batek zer gertatzen den esaten du eta esaldi batek azaltzen du. Newtonen moduan: «JAURTITZEKO PRESTA», «LURRERA ERORTZEN DA», «LURRERA», «ORBITA ZIRKULARRA», «ORBITA ELIPTIKOA», «IHES EGITEN DU» eta «BIRA BAT!». Kepler moduan: «IA ZIRKULUA», «PERIHELIOA», «AFELIOA», «HURBILTZEN ARI DA» eta «URRUNTZEN ARI DA». Bitarretan: «BATERA IRAULTZEN DIRA» eta «BIKIAK». Eguzki-sisteman, planetaren izena. Azpian sei datu daude, unitateekin.
- **Grafikoak.** Bi daude modu bakoitzeko. Newtonen moduan: «Altuera h» eta «Energia kg-ko» (zinetikoa, potentziala eta guztira). Kepler moduan, legearen arabera: «Eguzkirainoko distantzia r» eta «Distantzien batura r₁ + r₂» (1.); «Lastertasuna v» eta «… bakoitzean ekortutako azalera» (2.); T a-ren aurka, T² = a³ kurbarekin, eta «T² / a³» (3.). Eguzki-sisteman: T a-ren aurka eta «planeta bakoitzaren T² / a³». Bitarretan: «Energia» eta «Izar bakoitzaren gaineko indarra». «⤢» botoiak grafiko bat handitzen du eszenaren gainean, eta Esc teklak edo «✕» botoiak lekura itzultzen du.
- **Unea.** Grafikoetako lerro bertikalak eszenaren unea markatzen du. Arrastatu daiteke, eta «Unea» atalaren − eta + botoiek edo ⏮ eta ⏭ botoiek («,» eta «.» teklak) urratsez urrats aurreratzen dute: 1 min Newtonen moduan, astebete Kepler moduan, 3 egun bitarretan eta hilabete bat Eguzki-sisteman. «Erritmoa» ¼-rekin mugimendu motela ikusten da.
- **Zigiluak eta erronkak.** Une nagusietan zigilu bat agertzen da («ORBITAN!», «LURRERA!», «IHES EGITEN DU!», «AZALERA BERDINAK!», «ERDI URTE!», «BIKIAK!», «BIRA BAT!»); «Doikuntzak» atalean kendu daitezke. «★ Erronkak» botoiak aukerako zortzi erronka irekitzen ditu: bira bat ematea, orbita zirkularra, Lurraren beste aldean erortzea (kanoitik 150° baino gehiagora), ihes egitea, 2. legearen 12 sektoreak osatzea e ≥ 0,5ekin, 0,50 urteko orbita aurkitzea, Neptunok bira bat ematen ikustea eta bi izar bikia lortzea. Lortutakoa nabigatzaile horretan bakarrik gordetzen da. Esteka batek utzitakoak ez du balio ikasleak kontrolen bat ukitu arte.
- **«Ikasgelarako esteka».** Simulazioa dagoen bezala irekitzen duen helbide bat kopiatzen du (modua, lastertasuna, legea, a, e, planeta, masak, erritmoa eta baita unea ere). Ikasgela birtualean itsasteko balio du.

«?» botoiak («Zer ikusten da?») modu bakoitzaren ideia, geziak (v berdea, P · F arrosa) eta maiz nahasten diren ideiak laburbiltzen ditu, eta «Doikuntzak» atalak ikuspegiko hiru kontrol-laukia (geziak, etiketak eta zigiluak) eta lau gai ditu.

### Erreferentziako balioak

Fisika zehatz kalkulatzen da; beraz, balio hauek ez dute aldatzen exekuzio batetik bestera. Bala 2017 km-ko altueran irteten da (r = 8388 km).

| Jaurtiketa-lastertasuna | Zer gertatzen den | Datuak |
| --- | --- | --- |
| 3,45 km/s | «LURRERA» | Kanoitik 2957 km-ra erortzen da, 16 min geroago |
| 4,00 km/s («Erori») | «LURRERA» | 3662 km-ra, 17 min geroago |
| 5,75 km/s | «LURRERA» | 8226 km-ra, 26 min geroago |
| 6,38tik 6,40 km/s-ra | «LURRERA» | Ia beste aldean erortzen da (150° baino gehiago); 6,40rekin, 18 636 km-ra, 50 min geroago |
| 6,41 km/s | «ORBITA ELIPTIKOA» | Lurra ia ukitzen du: perigeoa 17 km-ko altueran. Talka saihesteko lastertasun minimoa da |
| 6,83tik 6,96 km/s-ra | «ORBITA ZIRKULARRA» | 0,02 baino eszentrikotasun txikiagoa. 6,89 km/s-rekin («Zirkularra»): altuera 2000 eta 2017 km artean, periodoa 127 min, energia/kg −23,8 MJ/kg |
| 7,60 km/s («Eliptikoa») | «ORBITA ELIPTIKOA» | Apogeoa 6625 km-ko altueran, periodoa 183 min, −18,6 MJ/kg |
| 8,05 km/s | «ORBITA ELIPTIKOA» | Apogeoa 11 605 km-ra, han lastertasuna 3,76 km/s, periodoa 251 min, −15,1 MJ/kg |
| 9,66 km/s | «ORBITA ELIPTIKOA» | Apogeoa 447 378 km-ra, periodoa 12,8 egun inguru, −0,9 MJ/kg |
| 9,75 km/s | «IHES EGITEN DU», oso gutxirekin | Ihes-lastertasuna: energia/kg ≈ 0 («ihesa» marka) |
| 9,78 km/s, 10,20 km/s («Ihes») eta 10,35 km/s | «IHES EGITEN DU» | Energia/kg: +0,3, +4,5 eta +6,0 MJ/kg. Animazioa 54 000 km-ko altuera inguruan amaitzen da |

Kepler moduan, a = 1,00 UA (T = 1,00 urte) denean, Lurraren lastertasuna 29,8 km/s da:

| Eszentrikotasuna | Perihelioa | Afelioa | Lastertasuna perihelioan | Lastertasuna afelioan |
| --- | --- | --- | --- | --- |
| 0,02 | 0,98 UA | 1,02 UA | 30,4 km/s | 29,2 km/s |
| 0,50 | 0,50 UA | 1,50 UA | 51,6 km/s | 17,2 km/s |
| 0,60 | 0,40 UA | 1,60 UA | 59,6 km/s | 14,9 km/s |
| 0,90 | 0,10 UA | 1,90 UA | 129,8 km/s | 6,8 km/s |

Izar bitarretan (distantzia UA-tan, masak M☉-tan):

| Laranja eta urdina | Distantzia | r₁ eta r₂ | v₁ eta v₂ | Periodoa |
| --- | --- | --- | --- | --- |
| 2,0 eta 1,0 («Bikoitza») | 1,6 | 0,53 eta 1,07 UA | 13,6 eta 27,2 km/s | 1,17 urte |
| 1,5 eta 1,5 («Bikiak») | 1,6 | 0,80 eta 0,80 UA | 20,4 eta 20,4 km/s | 1,17 urte |
| 3,0 eta 3,0 | 1,6 | 0,80 eta 0,80 UA | 28,8 eta 28,8 km/s | 0,83 urte |
| 5,0 eta 0,5 («Oso desberdinak») | 2,4 | 0,22 eta 2,18 UA | 4,1 eta 41,0 km/s | 1,59 urte |

## Maila bakoitzean nola erabili

DBHko 3. mailan, simulazioak grabitazioa naturaren indarretako bat bezala aurkezten du. DBHko 4. mailan, grabitazio unibertsalaren legea, pisua eta energia mekanikoa lantzen ditu. Batxilergoko 1. mailan, mugimendu zirkularrerako, jaurtiketa horizontalerako eta energia potentzialerako balio du. Batxilergoko 2. mailako Fisikan, eremu grabitatorioa, orbitak eta Keplerren legeak hartzen ditu. Aipatutako oinarrizko jakintzak Euskadiko curriculumekoak dira (77/2023 Dekretua DBHrako eta 76/2023 Dekretua Batxilergorako, EHAA, 2023ko ekainaren 9a), testu ofizialaren euskarazko bertsioan. Izartxoak (*) ezinbesteko jakintza dela adierazten du, dekretuan bezala.

DBHko 1. eta 2. mailetako Natura Zientziek Newtonen legeak lantzen dituzte, baina ez grabitazioa; horregatik, sarrera DBHko 3. mailan doa. Kontuan izan DBHko 4. mailako Fisika eta Kimika aukerakoa dela.

### DBHko 3. maila (Fisika eta Kimika): grabitaziorako sarrera

*14-15 urte · 9th grade AEBn · Year 10 Erresuma Batuan*

**Oinarrizko jakintzak.** D multzoa: «Fenomeno grabitatorioak, elektrikoak eta magnetikoak: naturaren indarrekiko lotura agerian uzten duten esperimentu errazak.*».

**Ebaluazio-irizpideak.** 1.1 (eguneroko fenomeno fisiko-kimiko garrantzitsuenak identifikatzea, ulertzea eta azaltzea) eta 2.1 (fenomenoak identifikatzean eta deskribatzean zientziaren berezko metodologiak erabiltzea).

Curriculumak ez du grabitazio unibertsalaren legea izenez aipatzen DBHko 3. mailan; 4. mailan agertzen da.

**Helburuak.** Objektuak erorarazten dituen grabitatea Ilargia eta planetak orbitan mantentzen dituen bera dela ulertzea. Jaurtiketa-lastertasuna ibilbidearekin erlazionatzea. Erakarpen grabitatorioa elkarrekikoa dela onartzea.

**Azalpen-sekuentzia (15-20 min).**

1. «Newtonen bala» modua. Sakatu «Erori» adibidea (4,00 km/s) eta «Jaurti». Bala kanoitik 3660 km inguruan erortzen da eta panelak «LURRERA» dio. Galdetu zergatik erortzen den.
2. Igo «Jaurtiketa-lastertasuna» 5,75 km/s-ra eta jaurti. Bala askoz urrunago erortzen da (8226 km-ra). Galdetu zer gertatuko litzatekeen are azkarragoa balitz.
3. Sakatu «Zirkularra» (6,89 km/s) eta jaurti. Balak buelta ematen du lurra ukitu gabe: «ORBITA ZIRKULARRA», eta lehen bira ixten duenean «ORBITAN!» zigilua agertzen da. Azaldu erortzen jarraitzen duela, baina Lurra erritmo berean kurbatzen dela.
4. Sakatu «?» eta irakurri Newtonen ideia. Panelean, «grabitatea hemen» 5,7 m/s²-koa da (lurrekoaren % 58): grabitatea ez da desagertu. Ondorioztatu sagar bat erorarazten duen indarra satelite bat orbitan mantentzen duen bera dela.
5. «Eguzki-sistema» modua, hasierako «Erritmoa»rekin (3). Lurrak 2 s baino gutxiagoan ematen du buelta eta Neptunok 3 minutu baino gehiago behar ditu; «Erritmoa» 20rekin, minutu erdi. Zenbat eta urrunago Eguzkitik, orduan eta motelagoa da orbita.
6. Amaitu «Izar bitarrak» moduarekin: bi izarrak mugitzen dira eta indarraren gezi arrosak berdinak dira. Erakarpen grabitatorioa elkarrekikoa da, ez soilik «handiak txikiaren gainean» egiten duena.


### DBHko 4. maila (Fisika eta Kimika): grabitazio unibertsala, pisua eta energia mekanikoa

*15-16 urte · 10th grade AEBn · Year 11 Erresuma Batuan*

**Oinarrizko jakintzak.** D multzoa: «Grabitazio unibertsalaren legea: unibertsoa osatzen duten gorputzen arteko erakarpena. Pisua, kontzeptu fisiko gisa.*», «Eguneroko inguruneko indar nagusiak: pisua, normala, marruskadura, tentsioa edo bultzada […].*» eta «Gorputz baten mugimendua deskribatzen duten magnitude, ekuazio eta grafiko nagusien aurreikuspena eta egiaztapena […].*». C multzoa: «Energia: energiaren formei eta aplikazioei buruzko hipotesien formulazioa eta egiaztaketa, energiaren propietateetatik eta kontserbazio-printzipiotik abiatuta, eguneroko egoeretan energia mekanikoarekin lotutako problemak esperimentatzeko eta ebazteko oinarri gisa.*».

**Ebaluazio-irizpideak.** 1.1 (eguneroko fenomeno fisiko-kimikoak ulertzea eta zorrotz azaltzea), 1.2 (problemak lege egokiekin ebaztea, emaitzak zuzen eta zehatz adieraziz) eta 2.2 (modu esperimentalean edo deduktiboan egiazta daitezkeen erantzunak aurreikustea).

Curriculumak ez du mugimendu zirkular uniformea izenez aipatzen; «gorputz baten mugimendua deskribatzen duten magnitude nagusiak» lantzean sartzen da.

**Helburuak.** Pisua satelite baten ibilbidea kurbatzen duen indarra dela identifikatzea. Orbita zirkular bat mugimendu zirkular uniforme gisa deskribatzea. Energia mekanikoaren bidez azaltzea zergatik azkartzen den satelitea Lurrera hurbiltzean.

**Azalpen-sekuentzia (15-20 min).**

1. «Newtonen bala» modua. Sakatu «Zirkularra» eta «Jaurti». Panelak «ORBITA ZIRKULARRA» dio, lastertasun ia konstantearekin (6,89tik 6,90 km/s-ra) eta 127 min-ko periodoarekin. Mugimendu zirkular uniformea da: abiaduraren norabidea aldatzen da, ez haren balioa.
2. Galdetu zer indarrek eragiten duten balaren gainean. Bere pisuak bakarrik (gezi arrosa). 2017 km-ko altueran g = 9,8 · (6371 / 8388)² ≈ 5,7 m/s² da, «grabitatea hemen»-ek erakusten duen bezala. Ez dago grabitate faltagatiko «pisugabetasunik».
3. Jarri 8,05 km/s graduatzailearekin eta jaurti: «ORBITA ELIPTIKOA». Lastertasuna 3,76 km/s-ra jaisten da apogeoan (11 605 km-ko altuera) eta berriz 8,05 km/s-ra igotzen da perigeoan.
4. Begiratu «Energia kg-ko» grafikoari eta panelaren «energia/kg» datuari, bira osoan −15,1 MJ/kg-n finko. Igotzean energia zinetikoa potentzial bihurtzen da, eta jaistean alderantziz; batura ez da aldatzen.
5. Sakatu «Ihes» (10,20 km/s). Energia/kg positiboa ateratzen da (+4,5 MJ/kg), panela «IHES EGITEN DU» egoerara pasatzen da eta «IHES EGITEN DU!» zigilua agertzen da. Balak ez du itzultzen.


### Batxilergoko 1. maila: mugimendu zirkularra, jaurtiketa horizontala eta energia potentziala

*16-17 urte · 11th grade AEBn · Year 12 Erresuma Batuan*

**Oinarrizko jakintzak.** E multzoa: «Mugimendu zuzen eta zirkularrean eragiten duten aldagaiak: magnitudeak eta erabilitako unitateak. […]» eta «Mugimendu konposatu baten ibilbidearen eta hori deskribatzeko magnitudeen arteko lotura.*». F multzoa: «Partikula baten gainean aplikatutako mekanika bektorialaren eta bere atseden- edo mugimendu-egoeraren arteko erlazioa […]». G multzoa: «Sistema sinple baten energia potentziala eta energia zinetikoa: sistema kontserbatzaile eta ez-kontserbatzaileetan energia mekanikoa kontserbatzeko eta mundu errealean objektuen mugimendua eragiten duten kausak aztertzeko aplikazioa.».

**Ebaluazio-irizpideak.** 1.1 (eguneroko gertakari fisiko-kimikoen analisian lege eta teoria zientifikoak aplikatzea), 1.2 (eguneroko egoeretatik abiatutako problemak ebaztea, soluzioak argudiatuz) eta 2.3 (hipotesiak baliozkotzean lege eta teoria ezagunak integratzea, aldagaien arteko lotura kualitatibo eta kuantitatiboak aplikatuz).

Batxilergoko 1. mailako curriculumak ez ditu izenez aipatzen indar zentripetua eta −GMm/r energia potentzial grabitatorioa; sekuentziak 2. mailako eremu grabitatoriorako urrats gisa aurkezten ditu.

**Helburuak.** Lastertasun orbitala kalkulatzea, pisua indar zentripetuarekin berdinduz. Jaurtiketa horizontala orbita baten muga-kasu gisa ikustea. Ep = −GMm/r erabiltzea mgh-k balio ez duenean. Ihes-lastertasuna sartzea.

**Azalpen-sekuentzia (15-20 min).**

1. «Newtonen bala» modua 0,6 km/s-rekin, graduatzailearen minimoa. Bala horizontalean irteten da eta ia bertikalean erortzen da, kanoitik 440 km inguruan: jaurtiketa horizontala da. Azaldu ez dela parabola zehatza, 2017 km-tik erortzen delako eta «grabitatea hemen» 5,7tik 9,8 m/s²-ra pasatzen delako: g uniformearekin bai izango litzateke.
2. Idatzi orbita zirkularraren baldintza: GMm/r² = mv²/r, beraz v = √(GM/r). GM = 3,986·10⁵ km³/s² eta r = 8388 km-rekin 6,89 km/s ateratzen da, «Zirkularra» adibidearen balioa.
3. Sakatu «Zirkularra», jaurti eta irakurri periodoa. T = 2πr/v-rekin 7646 s ≈ 127 min ateratzen da, panelak ematen duena.
4. Jarri 8,05 km/s. Energia/kg −15,1 MJ/kg-n mantentzen da, altuera 2017tik 11 605 km-ra aldatzen den bitartean. Azaldu altuera-aldaketa horiekin mgh ez dela baliagarria eta Ep = −GMm/r erabili behar dela.
5. Eraman graduatzailea «ihesa» markara (9,75 km/s). Erakutsi ihes-lastertasuna lastertasun zirkularra halako √2 dela eta energia/kg positiboarekin (adibidez, «Ihes»ekin, 10,20 km/s) balak ihes egiten duela.


### Batxilergoko 2. maila (Fisika): eremu grabitatorioa eta Keplerren legeak

*17-18 urte · 12th grade AEBn · Year 13 Erresuma Batuan*

**Oinarrizko jakintzak.** B multzoa, «Eremu grabitatorioa»: «Eremu grabitatorio bateko objektu baten momentu angeluarra: kalkulua, indar zentralekiko erlazioa eta haren kontserbazioaren aplikazioa mugimenduaren azterketan.», «Eremu grabitatorio baten mende dagoen objektu baten energia mekanikoa: berak duen mugimendu mota deduzitzea, posizio, abiadura eta ibilbide mota desberdinen arteko desplazamenduetan dauden energia-balantzeen edo lanaren kalkulua.» eta «Mugimendu planetarioan egiaztatzen diren legeak eta sateliteen eta zeruko gorputzen mugimendura estrapolazioa.».

**Ebaluazio-irizpideak.** 1.2 (problemak modu esperimentalean eta analitikoan ebaztea, fisikaren printzipioak, legeak eta teoriak erabiliz) eta 2.1 (sistema naturalen eboluzioa aztertzea eta ulertzea, fisikaren ereduak, legeak eta teoriak erabiliz).

**Helburuak.** Ibilbideak energia mekanikoaren zeinuaren arabera sailkatzea. Keplerren bigarren legea momentu angeluarraren kontserbazioarekin erlazionatzea. Hirugarren legea eta masa zentralarekiko mendekotasuna egiaztatzea. Bi gorputzeko sistema bat masa-zentroaren inguruan deskribatzea.

**Azalpen-sekuentzia (15-20 min).**

1. «Newtonen bala» «Zirkularra»rekin. Panelak energia/kg = −23,8 MJ/kg ematen du, −GM/2r = −23,8 km²/s²-ren berdina (1 MJ/kg = 1 km²/s²). Jarri 8,05 km/s: −15,1 MJ/kg eta a = −GM/2ε ≈ 13 200 km, perigeoan (8388 km) eta apogeoan (17 976 km) zentroarekiko distantzien batez bestekoa.
2. Bilatu ihes-atalasea. 9,66 km/s-rekin, energia/kg = −0,9 MJ/kg: «ORBITA ELIPTIKOA» izaten jarraitzen du, apogeoa 447 378 km-ko altueran duela. 9,78 km/s-rekin, +0,3 MJ/kg eta balak ihes egiten du. Muga 9,75 km/s da.
3. «Keplerren legeak» modua, «1. · elipsea». Mugitu «Eszentrikotasuna e» 0tik 0,90era. Eguzkia foku batean geratzen da eta beste fokua hutsik dago. Panelak r₁ + r₂ = 2a ematen du beti. Perihelioa a(1 − e) eta afelioa a(1 + e).
4. «2. · azalerak» e = 0,90rekin. Planeta perihelioan 129,8 km/s-ra pasatzen da eta afelioan 6,8 km/s-ra: 19 aldiz azkarrago, r · v kontserbatzen delako eta (1 + e) / (1 − e) = 19 delako. Hamabi kolore-eremuek azalera bera dute (0,11 UA² hilabete bakoitzean); horia markaturik dauden biek, bat Eguzkitik hurbil eta bestea urrun, hala erakusten dute.
5. «3. · periodoa» eta mugitu «Ardatzerdi handia a» 0,35etik 1,30 UA-ra. T 0,21etik 1,48 urtera pasatzen da, baina T²/a³ 1,00 urte²/UA³-n geratzen da (SI-n 4π²/GM da). Aldatu e: periodoak ez du aldatzen. a = 0,63 UA-rekin «ERDI URTE!» zigilua agertzen da.
6. «Izar bitarrak» hasierako balioekin. Izarrek 0,53 eta 1,07 UA-ko erradioetan egiten dute bira, masen alderantzizko erlazioan, periodo berarekin (1,17 urte). Indarrak berdinak dira (9,2·10²⁷ N). «Energia» grafikoan, energia zinetikoa potentzialaren erdia da, zeinua aldatuta: Ez = −E = −Ep/2.

## Zuzentzen laguntzen dituen ideia okerrak

Simulazioak batez ere orbitan grabitaterik ez dagoela dioen ideiari, biraka jarraitzeko motor bat behar dela dioenari eta lastertasun konstantean doazen orbita oso luzeen irudiari egiten die aurre. Errenkada bakoitzak ohiko aurretiazko ideia bat eta simulazioarekin nola desegin adierazten du.

| Ikasleen ideia | Ideia zuzena | Nola erakutsi |
| --- | --- | --- |
| «Orbitan ez dago grabitaterik» | Satelitea etengabeko erorketa askean dago; 2017 km-ko altueran g 5,7 m/s² ingurukoa da oraindik | «Zirkularra»: «grabitatea hemen»-ek 5,7 m/s² (% 58) markatzen du eta gezi arrosak Lurrera seinalatzen du beti. Bala denbora osoan erortzen da, baina ez da inoiz lurrera iristen |
| «Orbitan jarraitzeko aurrerako indar bat behar da» | Grabitateak bakarrik eragiten du, zentrorantz zuzenduta; abiadura tangentea inertziaz mantentzen da | «Zirkularra»: gezi berdea tangentea da, arrosak zentrora seinalatzen du eta ez dago motorrik. Panelak dio, airerik gabe, ezerk ez duela balazta |
| «Azkarrago jaurtitzen bada, urrunago erortzen da, baina beti erortzen da azkenean» | Atalase batetik gora (6,41 km/s) balak ez du lurra ukitzen, eta energia positiboarekin ihes egiten du | «Erori» (4,00 km/s, 3662 km-ra), «Zirkularra» (6,89 km/s, orbita) eta «Ihes» (10,20 km/s) |
| «Planeten orbitak elipse oso luzeak dira» | Ia guztiak ia zirkularrak dira; Lurrarenak e ≈ 0,017 du | «Keplerren legeak» «Lurra bezala» adibidearekin (e = 0,017): elipsea ia zirkulu bat da eta r 0,98 eta 1,02 UA artean baino ez da aldatzen |
| «Eguzkia orbitaren erdian dago» | Eguzkiak fokuetako bat betetzen du; elipsearen zentroa eta beste fokua hutsik daude | «1. · elipsea» e = 0,50ekin: Eguzkia foku batean dago eta «zentroa» eta «foku hutsa» etiketek beste bi puntuak markatzen dituzte |
| «Planeta bat beti lastertasun berean doa» | Azkarrago doa Eguzkitik hurbil eta motelago urrun | «2. · azalerak» e = 0,90ekin: 129,8 km/s perihelioan eta 6,8 km/s afelioan |
| «Planeta urrunek bide luzeagoa dutelako baino ez dute denbora gehiago behar» | Motelago ere doaz | «Eguzki-sistema»: Merkurioren batez besteko lastertasuna 47,8 km/s da eta Neptunorena, 5,4 km/s |
| «Izar bikote batean, handia geldi dago eta txikiak bira egiten du» | Biek egiten dute bira masa-zentroaren inguruan | «Bikoitza» (2,0 eta 1,0 M☉): 0,53 eta 1,07 UA-ko erradioak. «Oso desberdinak»ekin (5,0 eta 0,5 M☉) handia ia ez da mugitzen, Eguzkia bezala |
| «Izar handiak txikia gehiago erakartzen du alderantziz baino» | Bi indarrak berdinak eta aurkakoak dira; txikiak gehiago azeleratzen du, masa txikiagoa duelako | «Indarrak eta abiadurak»: bi gezi arrosek neurri bera dute, eta «Izar bakoitzaren gaineko indarra» grafikoak bi barra berdin ditu |

## Ezagutzea komeni diren sinplifikazioak

Simulazioak lehentasuna ematen dio funtsezko ideiak ikusteari, eta horretarako eskalak eta mugimenduak sinplifikatzen ditu. Komeni da lizentzia horiek ezagutzea, nahi gabe ideia okerrak ez indartzeko.

1. **2017 km-ko mendi bat.** Kanoia irudizko mendi batean dago, Lurraren zentrotik 8388 km-ra jartzen duena. Lurra, mendia eta orbita eskalan daude, baina bala askoz handiagoa da eta mendia benetako edozein baino askoz altuagoa. Ez dago airerik, marruskadurarik ez Lurraren errotaziorik. Komeni da esatea: lur mailan dagoen benetako kanoi batek 7,9 km/s inguru beharko lituzke.
2. **Kalkulu zehatza, urratsik gabe.** Posizioa orbitaren ekuazioekin kalkulatzen da, ez urratsez urrats. Horregatik ⏮ eta ⏭, unea eta grafikoak edozein unetan balio dute, eta datuak berdinak dira errepikapen bakoitzean (6,89 km/s-ko orbitaren altuera 2000 eta 2017 km artean aldatzen da zirkulu perfektua ez delako, ez kalkulu-errore bat dela eta).
3. **«Zirkularra» tarte batekin.** Panelak «ORBITA ZIRKULARRA» deitzen dio 0,02 baino eszentrikotasun txikiagoa duen orbita orori, hau da, 6,83 eta 6,96 km/s arteko lastertasunekoari, nahiz eta orbita horiek apur bat eliptikoak izan. 6,41 km/s-ren azpitik balak lurra jotzen du eta 9,75 km/s-tik aurrera ihes egiten du; simulazioak ihes-hegaldia 54 000 km-ko altuera inguruan amaitzen du.
4. **Denbora azkartua.** «Erritmoa» 1ean, segundo erreal bakoitza 20 min da Newtonen moduan, hilabete bat Kepler moduan, 1,2 hilabete bitarretan eta 0,25 urte Eguzki-sisteman. 127 min-ko orbita zirkularrak 6 s inguru irauten du pantailan.
5. **Eguzki-sistema trinkotua.** Orbitak zirkularrak eta uniformeak dira, eta haien erradioak benetako distantziaren erro karratuarekiko proportzionalki marrazten dira (marrazkian Neptuno ez dago Lurra baino 30 aldiz urrunago); eszenako abisu batek gogorarazten du («eskala konprimitua: ematen duena baino urrunago»). Planeten eta Eguzkiaren tamainak ez daude eskalan. Datuak benetakoak dira: batez besteko lastertasuna 2πa/T da eta T²/a³ 1,00 ateratzen da zortzi planetetan; beraz, hirugarren legea panelaren zenbakiekin egiaztatzen da, ez pantailan neurtuz.
6. **Kepler, Eguzki finkoarekin.** Eguzkia ez da mugitzen, masa infinitua balu bezala, eta ez dago beste planeten perturbaziorik. Benetako unitateak erabiltzen dira (UA eta urteak); beraz, T²/a³ 1,00 urte²/UA³ da. a-ren (0,35etik 1,30 UA-ra) eta e-ren (0,90ra arte) tartea Merkurioren, Lurraren edo kometa baten orbitak bezalakoak biltzeko adinakoa da; alderatzeko marrazten den Lurraren orbita zirkulu bat da (benetan e = 0,017). Eguzkia eta planeta eskalan baino askoz handiagoak dira. 2. legearen kolore-eremuak hamabi dira beti, periodoaren hamabirenetik bat bakoitzeko (hilabete bat T = 1 urte denean); bakoitzak πab/12 azalera du.
7. **Izar bitarrak, zirkularrak bakarrik.** Graduatzaile-aldaketa bakoitzak orbita zirkular bat berrabiarazten du; ez dago bitar eszentrikorik. Unitateak benetakoak dira (masak M☉-tan, distantziak UA-tan, denborak urtetan, lastertasunak km/s-tan, energiak J-tan eta indarrak N-tan) eta periodoa Keplerren hirugarren legetik ateratzen da bi gorputzentzat, T² = d³/(m₁ + m₂). Izarren tamaina masarekin handitzen da, baina eskalarik gabe. Eszena berreskalatu egiten da, bi izarrak beti ikusteko.
8. **Bala puntu bat da.** Ez du tamainarik ez formarik, ez masa-aldaketarik. «Grabitatea hemen» GM/r² da (GM = 3,986·10⁵ km³/s²-rekin) eta 9,81 m/s²-rekin alderatzen da. «Energia/kg» masa-unitateko energia osoa da, v²/2 − GM/r, MJ/kg-tan (km²/s²-ren baliokidea).

## Ikasleen jarduera-fitxa

[Jarduera-fitxak](https://simulaciencia.es/eu/fitxak/orbitas/) iragarri, behatu eta azaldu eskema jarraitzen du. Jarduera bakoitzak simulazioa prestatuta irekitzen duen esteka du; beraz, informatika-gelan, tabletekin edo etxeko lan gisa erabil daiteke. Word eta LibreOffice formatuetan deskargatzen da, egokitu ahal izateko.

| Maila | Jarduerak | Gutxi gorabeherako iraupena |
| --- | --- | --- |
| DBHko 3. maila | Hasi aurretik, 1., 2., 4. eta 6. jarduerak, Aplikatu ikasitakoa ataleko 1. eta 4. problemak eta Autoebaluazioa | 50-55 minutuko saio bat |
| DBHko 4. maila | Fitxa osoa, Gehiago jakiteko izan ezik | Saio bat, edo bi problemak klasean egiten badira |
| Batxilergoko 1. maila | 2. eta 3. jarduerak, 3. problema eta Gehiago jakiteko ataleko 1. eta 2. atalak | Saio bat |
| Batxilergoko 2. maila (Fisika) | 3., 5. eta 6. jarduerak eta Gehiago jakiteko osoa | Saio bat |

«Hasi aurretik» taulak grabitazioari buruzko sei aurretiazko ideia biltzen ditu. Hobe da hasieran ez zuzentzea: ikasleak «Berrikusi zure ideiak» atalean itzultzen dira hara. Ikasle bakoitzak irakurtzen dituen datuak «Pausa» zein unetan sakatzen duen mendekoak dira (adibidez, orbita zirkularraren altuera 2000 eta 2017 km artean dago); beraz, soluzioek simulazioan ateratzen diren balioak edo tarteak ematen dituzte.

### Soluzioak

| Atala | Soluzioa |
| --- | --- |
| Hasi aurretik | Denak gezurrak. a) Grabitatea badago: Estazioa etengabe erortzen da Lurrerantz, astronautak bezala (2. jarduera). b) Grabitateak bakarrik eragiten du; abiadura inertziaz mantentzen da (2. jarduera). c) Lastertasun jakin batetik gora balak orbitatu egiten du, eta azkarrago, ihes egiten du (1. eta 3. jarduerak). d) Eguzkia elipsearen foku batean dago (5. jarduera). e) Azkarrago doa Eguzkitik hurbil (5. jarduera). f) Biek egiten dute bira masa-zentroaren inguruan (6. jarduera) |
| 1. jarduera | 3,45 km/s: «LURRERA», kanoitik 2957 km-ra erortzen da. 5,75 km/s: «LURRERA», 8226 km-ra. 6,89 km/s: ez da lurrera iristen, «ORBITA ZIRKULARRA». Erortzen da Lurrak erakartzen duelako (bere pisua). Orbitan Lurrerantz erortzen jarraitzen du, baina hain azkar egiten du aurrera, ezen lurra erritmo berean kurbatzen baita eta ez baitu inoiz harrapatzen |
| 2. jarduera | Lastertasuna 6,89 eta 6,90 km/s artean, altuera 2000 eta 2017 km artean, grabitatea hemen 5,7 m/s² (lurrekoaren % 58), periodoa 127 min; itzuliak 0tik 1era pasatzen dira zirkulua ixten denean. Mugimendu zirkular uniformea da: abiaduraren norabidea aldatzen da, ez haren balioa. Pisuak bakarrik eragiten du, Lurraren zentrorantz zuzenduta; ez dago aurrerako indarrik |
| 3. jarduera | 8,05 km/s: «ORBITA ELIPTIKOA»; 8,05 km/s perigeoan (2017 km-ko altuera) eta 3,76 km/s apogeoan (11 605 km); energia/kg = −15,1 MJ/kg beti. 10,35 km/s: «IHES EGITEN DU»; energia/kg = +6,0 MJ/kg. Azkarrago doa Lurretik hurbil: urruntzean energia zinetikoa potentzial bihurtzen da, eta hurbiltzean alderantziz, energia osoa konstante dela. Energia positiboarekin, balak nahikoa energia du mugarik gabe urruntzeko |
| 4. jarduera | Merkurio: 0,39 UA, 0,24 urte, 1,00, 47,8 km/s. Lurra: 1,00 UA, 1,00 urte, 1,00, 29,8 km/s. Marte: 1,52 UA, 1,88 urte, 1,00, 24,1 km/s. Jupiter: 5,20 UA, 11,86 urte, 1,00, 13,1 km/s. Neptuno: 30,07 UA, 164,80 urte, 1,00, 5,4 km/s. Zenbat eta urrunago egon planeta, orduan eta denbora gehiago behar du buelta emateko: bide luzeagoa egiten du eta, gainera, motelago doa. T²/a³ = 1,00 urte²/UA³ Eguzki-sistemako planeta guztietan: Keplerren hirugarren legea |
| 5. jarduera | e = 0,00: zirkunferentzia, Eguzkia erdian. e = 0,50: elipsea; Eguzkia foku batean dago, beste fokua («foku hutsa») hutsik dago eta r₁ + r₂ = 2,00 UA. e = 0,90: elipse oso luzea (perihelioa 0,10 UA, afelioa 1,90 UA). 2. legean planeta 129,8 km/s-ra doa perihelioan eta 6,8 km/s-ra afelioan; kolore-eremuek azalera bera dute (0,11 UA² hilabete bakoitzean): estuak eta luzeak Eguzkitik urrun, zabalak eta laburrak hurbil. e = 0,02rekin orbita ia zirkunferentzia bat da (r 0,98 eta 1,02 UA artean): oso luzatuta marraztean ideia faltsua ematen da |
| 6. jarduera | 2,0 eta 1,0: urdinak (masa txikiagoa) egiten du orbita handiena, laranjarenaren halako bi (r₁ = 0,53 UA, r₂ = 1,07 UA); masa-zentroa laranjatik hurbilago dago. 3,0 eta 3,0: orbita berdinak (0,80 UA bakoitza), masa-zentroa erdiko puntuan. 5,0 eta 0,5: urdinak egiten du ia orbita osoa (r₂ = 1,45 UA); laranja ia ez da mugitzen (r₁ = 0,15 UA) eta masa-zentroa ia haren gainean dago. Indar grabitatorioak ekintza eta erreakzio bikote bat dira: bi izarrek indar berarekin erakartzen dute elkar (gezi arrosek neurri bera dute). Eguzkiak hainbeste masa du, ezen Eguzki-Lurra sistemaren masa-zentroa Eguzkiaren barruan baitago |
| Aplikatu ikasitakoa | 1) P = m · g: 70 kg · 9,8 m/s² = 686 N gainazalean; 70 kg · 8,7 m/s² ≈ 609 N Estazioan. Pisua badu; flotatzen du bera eta Estazioa batera erortzen direlako. 2) a³ = T² = 64, a = 4 UA. 3) v = 2πr / T = 2π · 8388 km / (127 · 60 s) ≈ 6,92 km/s, panelaren 6,89 km/s-tik oso hurbil (aldea periodoa biribiltzetik dator). 4) Ilargia etengabe erortzen da Lurrerantz, baina bere abiadura tangenteak ez dio inoiz iristen uzten: orbitan dago |
| Gehiago jakiteko | 1) v = √(GM/r) = √(3,986·10⁵ / 8388) ≈ 6,89 km/s, «Zirkularra»ren balioa. 2) √2 · 6,89 ≈ 9,75 km/s, «ihesa» marka. 9,66 km/s-rekin, energia/kg ≈ −0,9 MJ/kg (orbita eliptiko oso luzea); 9,78 km/s-rekin, ≈ +0,3 MJ/kg (ihes egiten du). 3) T 0,25 urtetik (a = 0,40 UA) 1,48 urtera (a = 1,30 UA) pasatzen da eta T²/a³ 1,00 urte²/UA³-n mantentzen da. Periodoa ez dago eszentrikotasunaren mendean, ardatzerdi handiaren mendean baino ez |
