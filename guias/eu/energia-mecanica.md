# Irakaslearen gida: energia mekanikoaren simulazioa

## Laburpena

Energia mekanikoaren simulazioak bagoneta bat mendi errusiar batean edo pendulu bat askatzen du, eta une bakoitzean energia zinetikoa, potentziala, mekanikoa eta xahututako beroa erakusten ditu, marruskadurarekin edo gabe. Euskadin DBHko 4. mailako Fisika eta Kimikan eta Batxilergoko 1. mailan erabiltzen da batez ere; DBHko 1. eta 2. mailetako Natura Zientzietan energiaren eraldaketak lantzeko balio du, eta noizbehinka Batxilergoko 2. mailako Fisikan.

| Datua | Xehetasuna |
| --- | --- |
| Esteka | [jrgrijota.github.io/simulacion-energia-mecanica](https://jrgrijota.github.io/simulacion-energia-mecanica/) |
| Mailak | DBHko 4. maila eta Batxilergoko 1. maila (erabilera nagusia); DBHko 1. eta 2. mailak, Natura Zientziak; noizbehinkako erabilera Batxilergoko 2. mailako Fisikan |
| Irakasgaia | Fisika eta Kimika; Natura Zientziak (DBHko 1.-2.); Fisika (Batxilergoko 2.) |
| Gutxi gorabeherako iraupena | 15-20 minutu azalpenerako, simulazioa proiektatuta |
| Materiala | Proiektorea edo arbel digitala; nabigatzailean dabil, baita mugikorrean eta tabletan ere, ezer instalatu gabe. Pantaila estuetan kontrolak goian geratzen dira eta oihala behean; azaltzeko, hobe da pantaila handi bat |
| Aurretiko ezagutzak | Abiadura, masa eta pisua (P = m · g). Marruskadurarako, marruskadura-indarra eta indar baten lana |
| Irisgarritasuna | Gai iluna, argia, kontraste handikoa eta markarena (engranajearen botoia). Pausa (zuriune-barra), urratsez urrats aurrera eta ×2, ×1, ×½ eta ×¼ erritmoa (mugimendu motela). Teklatuarekin erabil daiteke eta aldaketa garrantzitsuak ozen irakurtzen dira pantaila-irakurgailu batekin |

## Nola dabil simulazioa

Eszenak bi modu ditu, «Mendi errusiarra» eta «Pendulua», goiburuan aukeratzen direnak, «Bidea» (mendi errusiarrean bakarrik) eta «Lekua» menuen ondoan. Ezkerrean eszena dago, kronometro eta abiadura-neurgailu digitalekin; eskuinean, energia-panela: hiru barra (Zinetikoa berdez, Potentziala urdinez eta Termikoa laranjaz), azpian idatzitako kontua duen «Guztira» barra bat eta ⤢-rekin handitzen diren bi grafiko: «Energia denboraren aurrean» eta «Energia posizioaren aurrean». Etiketa batek (JAISTEN, IGOTZEN, GEHIENEZKO ABIADURA, EZ DU LORTZEN!…) eta esaldi batek une bakoitza azaltzen dute. Eszenan eta grafikoetan energiak Ec, Ep eta Em izenez markatzen dira. Goiburuan, gainera, pausa, urratsez urrats aurrera, erritmoa (×2, ×1, ×½ eta ×¼), berrabiarazi, «Klaserako esteka» (eszena dagoen bezala kopiatzen du), «?» (nola irakurri eszena), «Erronkak» eta doikuntzak daude.

| Modua | Irakasleak zer kontrolatzen duen | Zer erakusten duen |
| --- | --- | --- |
| Mendi errusiarra | «Bidea»: «Klasikoa», «Muino altua» (27 m) eta «U formako haranea». «Irteera-altuera» (5–30 m, 0,5eko pausoetan), «Hasierako abiadura» (0–15 m/s; handiagoarekin bidearen amaieratik aterako balitz, mugatu egiten da eta ohar batek azaltzen du) eta «Bagonetaren masa» (100–1000 kg). Hasierako balioak: klasikoa, 25,0 m, 0,0 m/s eta 500 kg. Etengailuak: «Marruskadura» μ 0,01etik 0,20ra (0,05ean hasten da), «Abiaduraren bektorea» (osagai horizontalarekin eta bertikalarekin) eta «Lasterketa (1000 kg)». Bagoneta bidearen edozein puntura arrastatu daiteke | Mendi errusiar bat parke batean, ilunabarrean, altueren zinta metriko batekin eta 60 m-ko bide batekin. Klasikoak 32 m-tik 0 m-ko haran batera jaisten da eta 18 m eta 12 m-ko muinoak eta 4 m eta 1 m-ko haranak ditu; muinoduna 0 m-ko bi haranen artean 27 m-ra igotzen da; U formako haranea parabola bat da. «Lasterketa» aktibatuta, 1000 kg-ko bigarren bagoneta bat (100 kg-koa, zurea 550 baino astunagoa bada) bide gemelo batetik jaisten da. Bagoneta errailari lotuta doa eta ez da inoiz askatzen. Zigiluak: BERDINKETA!, EZ DU LORTZEN! eta ALTUERA BERA! |
| Pendulua | «Hariaren luzera» (0,5–5,0 m), «Hasierako angelua» (5–90°) eta «Bolaren masa» (0,1–5,0 kg). Hasierako balioak: 2,0 m, 45° eta 1,0 kg. «Airearen erresistentzia» b 0,01etik 0,50 kg/s-ra (0,10ean hasten da), «Abiaduraren bektorea» eta «Iltzea». Bola arrastatu daiteke beste angelu batetik askatzeko | Laborategiko pendulu bat, transferidorearekin, erregelarekin, kronometro eta abiadura-neurgailu digitalekin. Iltzearekin, hariaren erdian jarrita (angelua 60°-ra mugatzen da), haria harrapatu egiten da eta bolak arku txikiagoa deskribatzen du; marka batek iltzerik gabe noraino iritsiko litzatekeen adierazten du |
| «Lekua» (bi moduetan) | Lurra (g = 9,8), Ilargia (1,62), Marte (3,71) eta Jupiter (24,79 m/s²) | Atzealdea ere aldatzen da: parkea, Ilargia, Marte eta Jupiter. Jupiterrek ez du lurzorurik: mendi errusiarra (edo laborategia) hodeien arteko plataforma batean dago |

Bost elementuk eusten diote azalpenari:

- **Energia-barrak.** Zinetikoa (Ec, berdea), Potentziala (Ep, urdina) eta Termikoa (laranja), bakoitzaren balioa ondoan duela. «Guztira» barrak Ep, Ec eta, marruskadurarekin, zati laranja pilatzen ditu, eta beti neurri bera du. Azpian, idatzitako kontua: «Em = Ec + Ep = …» edo, marruskadurarekin, «Em … + termikoa … = guztira».
- **«Irits dezakeen altuera».** Lerro etenak adierazten du gorputzak zein altuerara iritsiko litzatekeen bere energia mekaniko guztia potentziala balitz. Marruskadurarik gabe irteera-altuerarekin bat dator eta ez da mugitzen; marruskadurarekin apurka-apurka jaisten da, eta beste lerro argal batek, «irtetean», hasierako altuera gogorarazten du.
- **h = 0 lerroa.** Energia potentzialaren erreferentzia-maila da. Arrastatu egiten da (edo ↑ ↓-rekin mugitu): Ep eta Em balioak aldatzen dira, baina ez zenbat aldatzen diren. Lerroaren azpian, Ep negatiboa da.
- **Grafikoak.** «Energia denboraren aurrean» eta «Energia posizioaren aurrean» koloreak berberak dira, Em lerro lodiarekin. Marruskadurarik gabe, Ec eta Ep gurutzatu egiten dira eta ispilu bezala igo eta jaisten dira, eta Em lerro horizontal bat da. Marruskadurarekin energia termikoaren kurba agertzen da eta Em jaitsi egiten da. ⤢-rekin handituta, gelaren hondotik irakur daitezke.
- **Abiaduraren bektorea.** «Abiaduraren bektorea» etengailuak ibilbidearekiko ukitzailea den gezi bat marrazten du, v-ren balioarekin eta vx eta vy osagaiekin.

Zazpi «Erronkak» (★) galdera irekiak proposatzen dituzte (bi masen arteko lasterketa, marruskadurarekin «ez du lortzen», h = 0 lerroa mugitzea, iltzea…) eta ikasleek zeintzuk lortu dituzten egiazta dezakete; beren nabigatzailean bakarrik gordetzen dira.

## Maila bakoitzean nola erabili

DBHko 4. mailan, simulazioak energia zinetikoa, potentziala eta energia mekanikoaren kontserbazioa aurkezteko eta marruskaduraren lana sartzeko balio du. Batxilergoko 1. mailan, sistema kontserbatzaileak eta ez-kontserbatzaileak, lanaren eta energiaren teorema eta energiaren degradazioa lantzen ditu. DBHko 1. eta 2. mailetan, Natura Zientzietan, energiaren eraldaketak modu kualitatiboan deskribatzeko balio du. Batxilergoko 2. mailako Fisikan noizbehinka erabiltzen da, penduluaren energia osziladore gisa aztertzeko. Aipatutako oinarrizko jakintzak Euskadiko curriculumekoak dira (77/2023 Dekretua DBHrako eta 76/2023 Dekretua Batxilergorako, EHAA, 2023ko ekainaren 9a), testu ofizialaren euskarazko bertsioan. Izartxoak (*) ezinbesteko jakintza dela adierazten du, dekretuan bezala.

Kontuan izan DBHko 4. mailako Fisika eta Kimika aukerakoa dela.

### DBHko 4. maila (Fisika eta Kimika): energia zinetikoa, potentziala eta haien kontserbazioa

*15-16 urte · 10th grade AEBn · Year 11 Erresuma Batuan*

**Oinarrizko jakintzak.** C multzoa: «Energia: energiaren formei eta aplikazioei buruzko hipotesien formulazioa eta egiaztaketa, energiaren propietateetatik eta kontserbazio-printzipiotik abiatuta, eguneroko egoeretan energia mekanikoarekin lotutako problemak esperimentatzeko eta ebazteko oinarri gisa.*» eta «Energia-transferentziak: lana eta beroa, indarrekin edo tenperatura-diferentziarekin lotutako sistemen arteko energia-transferentziarako modu gisa. […]*». D multzoa: «Eguneroko inguruneko indar nagusiak: pisua, normala, marruskadura, tentsioa edo bultzada, eta haien erabilera hainbat agertokitan fenomeno fisikoak azaltzeko.*». A multzoa: «Ikaskuntza zientifikoko hainbat ingurune eta baliabide, hala nola laborategia edo ingurune birtualak […].*».

Curriculumak ez ditu energia zinetikoa eta potentziala bereizita izenez aipatzen; «energia mekanikoarekin lotutako problemetan» sartzen dira.

**Helburuak.** Energia zinetikoa eta potentzial grabitatorioa kalkulatzea. Marruskadurarik gabe energia mekanikoa kontserbatu egiten dela azaltzea, Ec eta Ep aldatu arren. Altuera-aldeetatik abiadurak kalkulatzea. Marruskadurak energia mekanikoa bero bihurtzen duela ohartzea.

**Azalpen-sekuentzia (15-20 min).**

1. Mendi errusiarra hasierako balioekin: sakatu ↺ eta ⏸ (edo zuriune-barra). 500 kg-ko bagoneta 25,0 m-tan dago. Arbelean kalkulatu Ep = m · g · h = 500 × 9,8 × 25 = 122 500 J eta egiaztatu «Guztira» barrak 122,5 kJ markatzen duela. Atsedenetik ateratzen denez, Ec = 0 eta energia guztia potentziala da.
2. Eskatu lehen haranean (h = 0) abiaduraren aurreikuspena eta sakatu ▶. Dena zinetiko bihurtuta, ½ · m · v² = 122 500 J eta v = √(2 · 9,8 · 25) = 22,1 m/s. ×¼-rekin erraza da haranean pausatzea (etiketak GEHIENEZKO ABIADURA dio) eta abiadura-neurgailuan irakurtzea.
3. Pausatu 18 m-ko muinoaren gailurrean. Ep = 500 × 9,8 × 18 = 88 200 J, beraz Ec = 122 500 − 88 200 = 34 300 J eta v = 11,7 m/s. Zinetikoa eta Potentziala barrak aldatzen dira, baina Guztira 122,5 kJ-n jarraitzen du.
4. Utzi simulazioa martxan. Bagoneta eskuineko muturreko aldapan igotzen da eta 25,0 m-ra bertara itzultzen da, «irits dezakeen altuera» lerrora. Grafikoan, Em lerro zuzen bat da eta Ec eta Ep gurutzatu egiten dira.
5. Aktibatu «Lasterketa»: beste bagonetak, 1000 kg-koak, energia bikoitza du (245,0 kJ), baina biak batera iristen dira haranera (BERDINKETA!, 22,1 m/s): masa deuseztatu egiten da ½ · m · v² = m · g · h berdintzan.
6. Desaktibatu «Lasterketa» eta aktibatu «Marruskadura» μ = 0,05ekin. Bidaia bakoitzean bagoneta beherago geratzen da (22,4 m, 20,0 m, 17,5 m…), «irits dezakeen altuera» lerroa jaitsi egiten da eta barra laranja (termikoa) handitzen da. Amaitu balantzearekin: Em,hasierakoa = Em,amaierakoa + |Wmarr|, «Guztira» aldatzen ez den bitartean. Energia ez da desagertzen: bero bihurtzen da.

### Batxilergoko 1. maila: sistema kontserbatzaileak eta ez-kontserbatzaileak

*16-17 urte · 11th grade AEBn · Year 12 Erresuma Batuan*

**Oinarrizko jakintzak.** G multzoa: «Sistema sinple baten energia potentziala eta energia zinetikoa: sistema kontserbatzaile eta ez-kontserbatzaileetan energia mekanikoa kontserbatzeko eta mundu errealean objektuen mugimendua eragiten duten kausak aztertzeko aplikazioa» eta «Lan- eta potentzia-kontzeptuak: eguneroko ingurunearen sistema mekanikoen edo elektrikoen energia-kontsumoari eta errendimenduari buruzko hipotesiak egitea». E multzoa: «Objektu batek, kanpoko indarrarekin edo gabe, izan ditzakeen mugimendu ezberdinen denboraren araberako aldagai zinematikoak […]».

Curriculumak ez ditu lanaren eta energiaren teorema, marruskadura indar ez-kontserbatzaile gisa edo termodinamikaren bigarren printzipioa izenez aipatzen; G multzoko «sistema ez-kontserbatzaileak» lantzeko ohiko bidea dira.

**Helburuak.** Energia mekanikoaren kontserbazio-printzipioa aplikatzea, indar ez-kontserbatzaileekin eta gabe. Marruskaduraren lana kalkulatzea. Gorputz batek oztopo bat gaindituko duen aurreikustea, haren energiatik abiatuta. Energiaren degradazioa energia-denbora grafiko batean interpretatzea.

**Azalpen-sekuentzia (15-20 min).**

1. «Muino altua» profila, irteera 25,0 m-tan eta marruskadurarik gabe. Galdetu bagonetak muinoa gaindituko duen. Ez: «irits dezakeen altuera» lerro gailurraren azpitik geratzen da, eta bagonetak buelta ematen du 25,0 m-tan, goraino iritsi aurretik.
2. Kalkulatu gainditzeko gutxieneko hasierako abiadura: ½ · v₀² ≥ g · (27 − 25); beraz, v₀ ≥ 6,26 m/s. Egiaztatu: 6,0 m/s-rekin bagonetak buelta ematen du 26,8 m-tan; 6,5 m/s-rekin gainditu egiten du eta beste aldean 27,2 m-ra iristen da. Masak ez du eraginik.
3. Itzuli «Klasikoa» bidera, irteera 25,0 m-tan, eta aktibatu marruskadura μ = 0,05ekin. Pausatu lehen haranera iristean: barra termikoak ≈ 2,37 kJ markatzen ditu. N = m · g · cos θ izanik, marruskadura-lana μ · m · g · cos θ · Δs = μ · m · g · Δx da, Δx ibilbide horizontala delarik. Irteeratik (x ≈ 4,3 m) haranera (x = 14 m): 0,05 × 500 × 9,8 × 9,7 ≈ 2370 J.
4. Erabili grafikoa: Em azkarrago jaisten da bagoneta azkarrago doan tokian, segundo bakoitzean bide gehiago egiten baitu, eta kurba termikoa Em jaisten den adina igotzen da. Irakurri «Em … + termikoa … = guztira» kontuan energia une bakoitzean nola banatzen den. Lotu lan-energiaren teoremarekin: Wmarr = ΔEm.
5. Utzi bagoneta gelditzen (2 min pasatxo ×1 abiaduran, erdia ×2 abiaduran). 1 m-ko haranean amaitzen da, Ep = 4,9 kJ-rekin: energiaren % 4 bakarrik da mekanikoa oraindik, eta % 96 bero bihurtu da. Energia osoa kontserbatzen den arren, beroa ezin da berriro energia mekaniko bihurtu osorik: energiaren degradazioa da.
6. Igaro penduluaren modura, marruskadurarekin, b = 0,10 kg/s. Anplitudea eta Em gero eta gutxiago jaisten dira oszilazio bakoitzean: 5 s-ren buruan % 62 geratzen da, eta 10 s-ren buruan % 37. Igo masa 2,0 kg-ra: orain % 79 eta % 61 geratzen dira. Airearen erresistentziarekin, galera erlatiboa b/m-ren mende dago; trenbidearen marruskadurarekin, aldiz, ez dago masaren mende.
7. Pendulua marruskadurarik gabe eta «Iltzea»rekin (haria bere luzeraren erdian harrapatzen da). Galdetu noraino igoko den bola beste aldean: marka batek iltzerik gabe non iritsiko litzatekeen adierazten du. Altuera berera igotzen da, arkua txikiagoa bada ere: altuera energiak finkatzen du, ez bideak.

### DBHko 1. eta 2. mailak (Natura Zientziak): energiaren eraldaketak

*12-14 urte · 7th-8th grade AEBn · Year 8-9 Erresuma Batuan*

**Oinarrizko jakintzak.** C multzoa, «Energia» atala: «Energia: energiari, propietateei eta aldaketa-prozesu guztien kausa gisa deskribatuko duten adierazpenei buruzko galderen eta hipotesien formulazioa.*» eta «Energiaren etxeko erabilerarekin eta erabilera industrialarekin zerikusia duten hipotesien diseinu eta egiaztapen esperimentala, energiaren forma guztiak eta horien arteko eraldaketak aintzat hartuta.*». A multzoa: «Prozesuen, emaitzen edo ideien komunikazioa formatu analogiko edo digitaletan (aurkezpena, grafikoa, bideoa, posterra, txostena…)».

DBHko 3. mailako Fisika eta Kimikak energiari buruzko jakintza orokor bera du berriro (izartxorik gabe); sekuentzia hori han ere erabil daiteke, energia elektrikoa landu aurretik.

**Helburuak.** Mugimenduaren energia eta altuerari zor zaion energia ezagutzea. Bata bestean nola eraldatzen den deskribatzea. Energia ez dela galtzen ulertzea, baizik eta beste forma batzuetan eraldatzen dela, ez hain erabilgarrietan.

**Azalpen-sekuentzia (15-20 min).**

1. Pendulua hasierako balioekin. Formulez hitz egin gabe, seinalatu barrak: goian energia guztia urdina da (potentziala) eta behean berdea (zinetikoa). «Guztira» barrak, batuketak, ez du aldatzen.
2. Pausatu puntu baxuenean eta muturretako batean. Irakurri panelean energia Zinetikoa eta Potentziala artean nola banatzen den (etiketak GEHIENEZKO ABIADURA edo ATZERA EGITEN DU dio).
3. Mendi errusiarra, hasierako balioekin. Galdetu non doan azkarren bagoneta: haranetan, altuera txikiena den lekuan. Egiaztatu «Abiadura-bektorea» botoiarekin.
4. Aktibatu marruskadura. Bagoneta ez da irteera-altuerara itzultzen eta barra laranja (termikoa) handitzen da: energiaren zati bat bero bihurtu da gurpiletan eta bidean. Energia eraldatu egiten da, ez da suntsitzen.
5. Aukeratu «Ilargia» 25,0 m-ko irteerarekin. Guztira 20,3 kJ-ra jaisten da eta bagoneta askoz poliki doa (9,0 m/s haranean). Lotu pisuarekin.
6. Eskatu ikasleei trenbideko lau puntutan altuera, abiadura, Ec eta Ep dituen taula bat kopiatzeko (puntu bakoitzean pausatuz), eta Ec + Ep beti berdina ateratzen dela egiaztatzeko.

### Batxilergoko 2. maila (Fisika): noizbehinkako erabilera

*17-18 urte · 12th grade AEBn · Year 13 Erresuma Batuan*

D multzoan agertzen da «Oszilazio-higidura: gorputz oszilatzaile baten aldagai zinematikoak eta energia-kontserbazioa sistema horietan». Angelu txikiekin (5-10°), pendulua ia osziladore harmoniko bat da. Grafikoan, Ec eta Ep penduluaren periodoaren erdiarekin oszilatzen dute, eta beti berdin batzen dute. Airearen erresistentziarekin osziladore moteldu bat ikusten da: energia esponentzialki jaisten da, Em ∝ e^(−b·t/m). Simulazioak g · h erabiltzen du eta ez −GMm/r; beraz, ez du balio eskala handiko eremu grabitatorioko energiarako; horretarako, hobe da orbiten simulazioa.

## Zuzentzen laguntzen dituen ideia okerrak

Simulazioak batez ere energia «gastatu» edo desagertu egiten delako ideia du jomugan, baita gorputz astunagoak arrapala batean behera azkarrago erortzen direlako ideia ere. Errenkada bakoitzak ohiko aurretiazko ideia bat eta simulazioarekin nola desegin adierazten du.

| Ikasleen ideia | Ideia zuzena | Nola erakutsi |
| --- | --- | --- |
| «Energia gastatu egiten da eta desagertu» | Energia eraldatu egiten da: marruskadurarekin mekanikoa bero bihurtzen da, eta Em + termikoa beti hasierako energia da | Mendi errusiarra marruskadurarekin: barra laranja Em jaisten den adina handitzen da eta «Guztira» barra ez da aldatzen |
| «Bagoneta astunago bat azkarrago jaisten da» | Marruskadurarik gabe, abiadura mailaren araberakoa baino ez da: v = √(2 · g · Δh) | «Lasterketa» 500 kg eta 1000 kg-rekin: batera iristen dira, 22,1 m/s-rekin haranean (BERDINKETA!) |
| «Haranean abiadura handiagoa duenez, irten zen lekua baino gorago igo daiteke» | Marruskadurarik eta hasierako abiadurarik gabe, ez du inoiz irteera-altuera gainditzen | «Muino altua» profila, irteera 25,0 m-tan: buelta ematen du 25,0 m-tan |
| «Punturik garaienean ez dago energiarik» | Goian energia potentziala da; zinetikoa bakarrik da nulua | Pendulua pausan mutur batean: Ec = 0 eta Ep = Em = 5,74 J |
| «Energia potentziala gorputzaren propietate absolutua da» | Aukeratutako erreferentzia-mailaren araberakoa da; garrantzitsuak diferentziak dira | Arrastatu h = 0 lerroa: Ep eta Em aldatzen dira (Ep negatiboa atera daiteke), baina ez zenbat aldatzen diren, ezta abiadura ere |
| «Marruskadurarik ez badago, pendulua gelditu egingo da berdin» | Indar ez-kontserbakorrik gabe betiko oszilatzen du anplitude berarekin | Pendulua marruskadurarik gabe ×2-n minutu batez: «irits dezakeen altuera» lerroa eta anplitudea ez dira aldatzen |
| «Marruskadurak poliki doanean bakarrik jarduten du» | Marruskadura-lana ibilbidearen araberakoa da; mugimendu osoan jarduten du | Mendi errusiarra μ = 0,05ekin: grafikoko kurba termikoa ibilbide osoan igotzen da |

## Ezagutzea komeni diren sinplifikazioak

Simulazioak energia-balantzea ikustea lehenesten du, eta horretarako trenbidea, marruskadura eta pendulua sinplifikatzen ditu. Komeni da lizentzia horiek ezagutzea, nahi gabe ideia okerrak ez indartzeko.

1. **Bagoneta errailaren gaineko puntu bat da.** Eskalan baino handiago marrazten da, fisikan biraka ari diren gurpilik gabe, eta bidean lotuta doa, benetako mendi errusiarretan bezala: ez da inoiz askatzen, gailur batetik oso azkar joan arren. Ez dago begiztarik.
2. **Normala, alde zentripetorik gabe.** Marruskadurak N = m · g · cos θ erabiltzen du, eskolako problemetan bezala. Benetako kurbetan normala handiagoa da haranetan eta txikiagoa gailurretan; hemen ez da kontuan hartzen. Horregatik, marruskaduraren lana zehazki μ · m · g bider ibilbide horizontala da.
3. **μ koefiziente bakarra.** Koefiziente bera erabiltzen da marruskadura estatikorako eta dinamikorako. Bagoneta gelditu egiten da haren abiadura zero denean malda tan θ ≤ μ betetzen duen puntu batean, haran baten hondoan ez egon arren.
4. **Marruskadura desberdinak modu bakoitzean.** Mendi errusiarrean indarra konstantea da, μ · N. Penduluan, airearen erresistentzia bat da, abiadurarekiko proportzionala, b · v, eta ez dago marruskadurarik eskegitze-puntuan. Horregatik, penduluan galera erlatiboa b/m-ren mende dago, eta mendi errusiarrean ez dago masaren mende.
5. **Beroak ez du ezer berotzen.** Barra termikoak xahututako energia baino ez du kontatzen. Ez da kalkulatzen zer tenperaturatara iristen diren bidea, gurpilak edo airea, eta ez da energiarik galtzen soinuagatik edo bibrazioengatik.
6. **Pendulu ideala.** Haria ezin da luzatu eta ez du masarik, eta bola puntuala da. Hasierako angelua 5etik 90°-ra doa (60° iltzearekin): hari batek ez ditu angelu handiagoak jasaten. Oszilazio txikien periodoa T ≈ 2π√(L/g) da; 45°-tan benetako periodoa 2,84 s-ren ordez 2,95 s ingurukoa da.
7. **Penduluaren eskala L-rekin aldatzen da.** Marraztutako haria luzerarekin hazten da, baina hura baino gutxiago, pantailan sar dadin. Pendulu bereko altuerak eskalan daude; bi luzera desberdinetakoak ezin dira pantailan alderatu.
8. **Aukeratzeko erreferentzia-maila.** Energia potentziala lehenespenez bidearen edo ibilbidearen puntu baxuenetik neurtzen da, baina h = 0 lerroa arrastatu daiteke. Ep eta Em balioak aldatzen ditu, ez energia-diferentziak; horregatik abiadura ez da aldatzen.
9. **Balantzez kalkulatutako energia.** Programak abiadura Ec = Em − Ep formulatik kalkulatzen du, eta horrela barrek beti zehazki guztira batzen dute. Muturretan ez dago topetik: hasierako abiadura hain handia bada non bagoneta bidearen amaieratik aterako litzatekeen, mugatu egiten da eta ohar batek azaltzen du. Iltzearekin angelua 60°-ra mugatzen da.

## Ikasleen jarduera-fitxa

[Jarduera-fitxak](https://simulaciencia.es/eu/fitxak/energia-mecanica/) iragarri, behatu eta azaldu eskema jarraitzen du. Jarduera bakoitzak simulazioa prestatuta irekitzen duen esteka du; beraz, informatika-gelan, tabletekin edo etxeko lan gisa erabil daiteke. Word eta LibreOffice formatuetan deskargatzen da, egokitu ahal izateko.

| Maila | Jarduerak | Gutxi gorabeherako iraupena |
| --- | --- | --- |
| DBHko 1. edo 2. maila (Natura Zientziak) | Hasi aurretik, 1. jarduera (energia-zutabeak gabe), 4., 5. eta 6. jarduerak, Berrikusi zure ideiak eta Autoebaluazioa | 50-55 minutuko saio bat |
| DBHko 4. maila | Fitxa osoa, Gehiago jakiteko izan ezik | Bi saio, edo bat ariketak etxeko lan gisa egiten badira |
| Batxilergoko 1. maila | 3. eta 5. jarduerak, Gehiago jakiteko eta Aplikatu ikasitakoa ataleko 4. problema | Saio bat |

«Hasi aurretik» taulak energiari buruzko bost aurretiazko ideia biltzen ditu. Hobe da hasieran ez zuzentzea: ikasleak «Berrikusi zure ideiak» atalean itzultzen dira hara. Puntu jakin batean pausatzea zaila da: ×¼ abiadurarekin errazagoa da, eta soluzioek hamarren batzuetako aldea onartzen dute.

### Soluzioak

| Atala | Soluzioa |
| --- | --- |
| Hasi aurretik | Denak gezurrak. a) Marruskadurarik gabe, abiadura desnibelaren mende bakarrik dago (2. jarduera). b) Marruskadurarik eta hasierako abiadurarik gabe, ez du inoiz irteera-altuera gainditzen (3. jarduera). c) Goian energia potentziala da; zinetikoa bakarrik da nulua (4. jarduera). d) Marruskadurarik gabe, beti oszilatzen du anplitude berarekin (4. jarduera). e) Bero bihurtzen da; Ec + Ep + Q beti da hasierako energia (5. jarduera) |
| 1. jarduera | Irteera: 25 m, 0 m/s, Ec = 0, Ep = 122,5 kJ. Lehen harana: 0 m, 22,1 m/s, Ec = 122,5 kJ, Ep = 0. 18 m-ko muinoa: 11,7 m/s, Ec = 34,3 kJ, Ep = 88,2 kJ. 4 m-ko harana: 20,3 m/s, Ec = 102,9 kJ, Ep = 19,6 kJ. Em = 122,5 kJ beti. Jaistean, Ep Ec bihurtzen da, eta igotzean alderantziz. Marruskadurarik gabe, energia mekanikoa kontserbatu egiten da |
| 2. jarduera | 100 kg: 24,5 kJ eta 22,1 m/s. 1000 kg: 245,0 kJ eta 22,1 m/s. Masa bi energietan agertzen da: m · g · h = ½ · m · v²; beraz, sinplifikatu egiten da eta v = √(2 · g · h) |
| 3. jarduera | 0 m/s: ez du gainditzen, buelta ematen du 25,0 m-tan. 6,0 m/s: ez du gainditzen, 26,8 m-ra iristen da. 6,5 m/s: gainditu egiten du, 27,2 m-ra iristen da (gailurraren gainetik). Hasierako abiadurarik gabe, haren energia 25 m-ra igotzeko bakarrik iristen da. Hasierako abiadurak energia zinetikoa gehitzen du: Em = m · g · h + ½ · m · v₀² |
| 4. jarduera | Muturra: h ≈ 0,59 m, v = 0, Ec = 0, Ep = Em ≈ 5,74 J. Puntu baxuena: h = 0, v ≈ 3,39 m/s, Ec = Em ≈ 5,74 J, Ep = 0. Minutu baten buruan, anplitudea eta «irits dezakeen altuera» lerro ez dira aldatu. Punturik garaienean energia potentziala dago; zinetikoa bakarrik da nulua. Grafikoan, Ec eta Ep ispiluan igo eta jaisten dira, eta Em lerro zuzen horizontala da Iltzearekin, bola beste aldean altuera berera igotzen da (≈ 0,59 m): altuera energiak markatzen du, ez bideak. |
| 5. jarduera | Aldiro beherago itzultzen da: 22,4 m, 20,0 m eta 17,5 m inguru. Em 110 kJ, 98 kJ eta 86 kJ inguru jaisten da, eta energia termikoa 13 kJ, 25 kJ eta 37 kJ ingurura igotzen da. Energia mekanikoa ez da desagertzen: marruskadurak bero bihurtzen du gurpiletan eta bidean. Em + termikoa beti 122,5 kJ batzen dute, «Guztira»ren balioa: energiaren kontserbazioa. Beroa ingurunean banatzen da eta ezin da osorik energia mekaniko bihurtu berriro: energia degradatu egiten da |
| 6. jarduera | Lurra: 122,5 kJ eta 22,1 m/s. Ilargia: 20,3 kJ eta 9,0 m/s. Marte: 46,4 kJ eta 13,6 m/s. Jupiter: 309,9 kJ eta 35,2 m/s. Ep = m · g · h g-ren mende dago: grabitate txikiagoarekin, pisua txikiagoa da eta mugimendu bihurtzeko energia gutxiago dago |
| Aplikatu ikasitakoa | 1) Ep = 400 · 9,8 · 20 = 78 400 J. 2) v = √(2 · 9,8 · 20) ≈ 19,8 m/s haranean; 15 m-ko muinoan, v = √(2 · 9,8 · 5) ≈ 9,9 m/s. 3) v = √(2 · 9,8 · 0,30) ≈ 2,4 m/s. 4) Wmarr = −15 kJ; 15 kJ horiek bero bihurtu dira |
| Gehiago jakiteko | 1) ½ · v₀² ≥ g · (27 − 25), v₀ ≥ √(2 · 9,8 · 2) ≈ 6,26 m/s, 6,0 eta 6,5 artean. 2) Wmarr = 0,05 · 500 · 9,8 · 9,7 ≈ 2,4 kJ, haraneko energia termikoa ≈ 2,37 kJ-ren berdina. 3) 10 s-ren buruan % 37 geratzen da 1 kg-rekin eta % 61 2 kg-rekin. Airearen erresistentzia, b · v, ez dago masaren mende, baina energia bai: galera erlatiboa b/m-ren mende dago 4) h = 0 5 m-tan: irteeran Ep = 98 kJ = Em; lehen haranean Ep = −24,5 kJ eta Ec = 122,5 kJ, eta Em 98 kJ-n jarraitzen du. Abiadura (22,1 m/s) ez da aldatzen: energia-diferentziak baino ez dira garrantzitsuak |
