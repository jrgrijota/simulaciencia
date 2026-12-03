# Irakaslearen gida: dentsitatearen simulazioa

## Laburpena

Dentsitatearen simulazioak masa, bolumena eta dentsitatea (ρ = m / V) erlazionatzen ditu, benetako bederatzi materialekin eta pertsonalizatu batekin. Balantza batek lagin kubiko baten masa neurtzen du, lagina ur-ontzi batera botatzen da flotatzen duen ala hondoratzen den ikusteko, eta dentsitate-erregela batek material bakoitza kokatzen du. Dena eskala makroskopikoan gertatzen da: bolumenak litrotan daude eta masak kilogramotan, dentsitatea 1 L-ko kubo baten masa gisa irakurtzen da eta masak beso-balantza batekin alderatzen dira. Euskadin DBHko 1. eta 2. mailetako Natura Zientziak irakasgaian erabiltzen da batez ere, eta DBHko 3. eta 4. mailetako Fisika eta Kimikan ere badu lekua.

| Datua | Xehetasuna |
| --- | --- |
| Esteka | [jrgrijota.github.io/simulacion-densidad](https://jrgrijota.github.io/simulacion-densidad/) |
| Mailak | DBHko 1. eta 2. mailak, Natura Zientziak (erabilera nagusia); DBHko 3. eta 4. mailak, Fisika eta Kimika; noizbehinkako errepasoa Batxilergoko 1. mailan |
| Irakasgaia | Natura Zientziak (DBHko 1.-2.), Fisika eta Kimika (DBHko 3.-4. eta Batxilergoa) |
| Gutxi gorabeherako iraupena | 15-20 minutu azalpenerako, simulazioa proiektatuta |
| Materiala | Proiektorea edo arbel digitala; nabigatzailean dabil, baita mugikorrean eta tabletan ere, ezer instalatu gabe |
| Aurretiko ezagutzak | Masaren eta bolumenaren kontzeptua, kg eta L unitateak, zatiketa erraza |
| Irisgarritasuna | Lau gai engranajearen botoian, «Doikuntzak» (SimulaCiencia, Iluna, Argia eta Kontraste handia; Iluna gaiarekin hasten da), eta pantaila osoa. Graduatzaileak teklatuarekin mugitzen dira (geziak, Re Pág / Av Pág, Inicio eta Fin teklak), errenkada bakoitzeko aukerak geziekin eta S teklak lagina botatzen du. Panelaren mezuak pantaila-irakurgailuek irakurtzen dituzte |
| Aurreko bertsioa | Bertsio klasikoak eskuragarri jarraitzen du «Bertsio berritua · ireki aurrekoa» oharretik, 2027ko martxoaren 1era arte; jarduera-fitxek eszena berria erabiltzen dute |

## Nola dabil simulazioa

Pantaila hiru zatiko eszena bat da: ezkerrean, balantza laginarekin eta, azpian, kontrolak; erdian, beirazko ur-ontzi bat, lagin bera erortzen den lekua; eskuinean, zer gertatzen den eta tresnek zer neurtzen duten azaltzen duen panela. Azpian dentsitate-erregela bat dago, 0 eta 12 kg/L artekoa, uraren (1 kg/L) lerro urdinarekin: ezkerrean, «flotatzen dute»; eskuinean, «hondoratzen dira». Goiburuan, bi botoik aukeratzen dute modua: «Objektu bat», hasierakoa, eta «Alderatu».

**Unitateak.** Bolumena litrotan (L) ematen da, masa kilogramotan (kg) eta dentsitatea kg/L-tan. 1 kg/L = 1 g/cm³ denez, dentsitateek g/cm³-tan dituzten zenbaki berak dituzte (ura 1,00; burdina 7,87), eta erreferentzia erraza da: litro bat urak kilogramo bateko masa du.

| Modua | Zer kontrolatzen du irakasleak | Zer erakusten du |
| --- | --- | --- |
| Objektu bat, benetako materiala | «Materiala» errenkada: «Kortxoa», «Egurra» (hasierakoa), «Izotza», «PET plastikoa», «Aluminioa», «Burdina», «Kobrea» eta «Beruna». «Bolumena», 0,1 L-tik 10 L-ra (hasieran 1 L), edo «Masa», ρ · 0,1 kg-tik ρ · 10 kg-ra (egurrarentzat, 0,06 kg-tik 6,0 kg-ra). Bi graduatzaileak lotuta daude | Laborategiko balantza, laginarekin, haren masarekin eta kuboaren aldearekin. Masa aldatu egiten da bolumenarekin, eta dentsitatea ez. Panelak zatiketa zenbakiekin ematen du, materialaren 1 L-ren masa 1 L uraren ondoan, eta flotatzen duen ala hondoratzen den |
| Objektu bat, «Pertsonalizatua» | «Bolumena» (0,1–20 L, hasieran 1 L) eta «Masa» (0,1–20 kg, hasieran 1,5 kg), bakoitza bere aldetik | Zatiketa horretatik ateratzen den dentsitatea (hasieran 1,50 kg/L, hondoratzen da) eta uretan duen flotagarritasuna |
| Alderatu, «Bolumen bera» | «Bakoitzaren bolumena» (0,1–10 L, hasieran 1 L) eta, A eta B zabalgarrietan, bederatzi materialetako bat, «Ura» barne (hasieran: A «Kortxoa», B «Beruna») | Bi bloke berdin beso-balantza baten plateretan; balantza masa handiena duenera makurtzen da. Panelak esaten du zeinek duen masa gehiago eta zenbat aldiz gehiago |
| Alderatu, «Masa bera» (hasierakoa) | «Bakoitzaren masa» (0,1–10 kg, hasieran 1 kg) eta A eta B zabalgarri berak | Tamaina desberdineko bi bloke eta balantza orekan. Panelak esaten du zeinek hartzen duen leku gehiago eta zenbat aldiz gehiago |

Sei elementuk eusten diote azalpenari:

- **Formula zenbakiekin.** «Objektu bat» moduan, panelak zatiketa idazten du uneko balioekin; adibidez, ρ = m / V = 1,20 kg / 2 L = 0,60 kg/L egurrarentzat. Kalkulua ozenki egiaztatzeko balio du.
- **1 L-ko kuboa.** Dentsitatearen ondoan, panelak materialaren litro bateko kubo bat marrazten du, bere masarekin (7,87 kg burdinarentzat) eta, ondoan, litro bateko ur-kubo bat (1,00 kg). Hori da dentsitatea «litro bakoitzak zenbat kilogramo dituen» gisa irakurrita.
- **Masaren eta bolumenaren graduatzaile lotuak.** Benetako material batekin «Bolumena» edo «Masa» mugi daiteke: bat mugitzean bestea aldatzen da, eta dentsitatea finko geratzen da.
- **Ur-ontzia.** «Bota uretara» (edo S tekla) sakatuta lagina erortzen da, uraren bultzadarekin eta marruskadurarekin. Flotatu egiten du, urperatutako zatia bere dentsitatearen berdina izanik (egurra, erdia baino zertxobait gehiago), edo hondoraino hondoratzen da. Geldirik geratzen denean zigilu handi bat agertzen da, «FLOTATZEN DU!», «HONDORATZEN DA!» edo «EZ FLOTATU EZ HONDORATU!», bere dentsitatearekin. «laginik gabe» eta «laginarekin» marrek uraren maila adierazten dute, lehen eta orain. Erorketaren ondoren, botoiak «Bota berriro» jartzen du: lehen sakatzeak lagina gora igotzen du eta hurrengoak botatzen du. Materiala aldatzen bada, lagina gora itzultzen da; graduatzaile bat bakarrik mugitzen bada, lagin bera uretan geratzen da, eta zigilua aldatzen da emaitza aldatzen bada («ORAIN FLOTATZEN DU!»).
- **Beso-balantza.** «Alderatu» moduan blokeak plateretan daude. Bolumen berarekin, balantza material dentsoenera makurtzen da («B ALDERA MAKURTZEN DA!»); masa berarekin, orekan geratzen da («OREKAN!»), blokeak oso tamaina desberdinekoak izan arren. Ura da erreferentzia: tara egindakotzat hartzen den ontzi gardena batean dago, eta ez da ur-ontzian sartzen.
- **Dentsitate-erregela.** Material bakoitza kubotxo bat da erregelaren gainean, eta lagin aktiboak bere dentsitatea duen adierazle bat darama («Alderatu» moduan, bat A-rentzat eta bestea B-rentzat). Begirada batean erakusten du zer dagoen uraren lerroaren ezkerrean eta zergatik flotatzen duen.

Eskuineko panelak, lehenik, egoeraren etiketa bat erakusten du («FLOTATZEN DU», «HONDORATZEN DA», «EZ FLOTATU EZ HONDORATU», «ERREFERENTZIA», «MASA BERA» edo «BOLUMEN BERA») eta esaldi bat edo bitan azaltzen du. «Alderatu» moduan «Tresnek neurtzen dutena» gehitzen du: A eta B-ren masa, bolumena eta dentsitatea.

«?» botoiak «Zer da dentsitatea?» irekitzen du, formula, flotazioaren ideia, masa, dentsitatea propietate intentsibo gisa, balantzak zer alderatzen duen eta baliokidetasun hauek laburtzen dituena: 1 L = 1 dm³ = 1000 cm³ eta 1 kg/L = 1 g/cm³ = 1000 kg/m³. «★ Erronkak» botoiak hautazko bost erronka eta album bat irekitzen ditu, «Albuma: flotatu ala hondoratu?», material bakoitzeko zigilu batekin; zigilu bakoitza materiala ontzira bota eta geldirik geratu arte itxarotean irabazten da, eta uraren zigilua «Alderatu» moduan plater batean jartzean. Lortutakoa nabigatzaile horretan bakarrik gordetzen da, eta «↺ Ezabatu lortutakoa» botoiak husten du.

## Maila bakoitzean nola erabili

Euskadin DBHko lehen bi mailetan ez dago Fisika eta Kimika irakasgai gisa: Biologia, Geologia, Fisika eta Kimika batera lantzen dira Natura Zientziak irakasgaian. Hor erabiltzen da simulazioa dentsitatea aurkezteko. DBHko 3. mailan, Fisika eta Kimikan, magnitude eratorri gisa eta unitate-aldaketekin lantzen da; 4. mailan, fluidoetako indarrak aztertzeko oinarri gisa. Aipatutako oinarrizko jakintzak Euskadiko curriculumekoak dira (77/2023 Dekretua, EHAA, 2023ko ekainaren 9a), testu ofizialaren euskarazko bertsioan. Izartxoak (*) ezinbesteko jakintza dela adierazten du, dekretuan bezala.

### DBHko 1. eta 2. mailak (Natura Zientziak): dentsitatea aurkeztea

*12-14 urte · 7th-8th grade AEBn · Year 8-9 Erresuma Batuan*

**Oinarrizko jakintzak.** A multzoa: «Oinarrizko hizkuntza zientifikoa, unitateen sistemen maneiu egokia barne.*». B multzoa, «Materia eta aldaketa» atala: «Sistema materialekin lotutako esperimentuak: beren propietateen, osaeraren eta sailkapenaren ezagupena eta deskribapena.*», «Eguneroko bizitzarako material interesgarriak: erabilerak, propietateak eta jasangarritasuna» eta «Teoria zinetiko-molekularra: materiari buruzko oharretan aplikazioa, haren propietateak [...] azalduz.*».

Ikastetxe bakoitzak erabakitzen du zein mailatan lantzen den materiaren zatia. Hemengo sekuentzia 2. mailarako pentsatuta dago, zatiketa hamartarrekin erraz ari direnean.

**Helburuak.** Masa, bolumena eta dentsitatea bereiztea. Dentsitatea zeharkako neurketa gisa kalkulatzea. Dentsitatea materialari dagokiola eta ez objektuaren tamainari ohartzea. Material batek uretan flotatuko duen aurreikustea.

**Azalpen-sekuentzia (15-20 min).**

1. Sakatu «Alderatu» eta «Bolumen bera», A «Egurra» eta B «Burdina» hautatuta. Begiratu aurretik, galdetu balantza zein aldetara makurtuko den bi blokeak berdinak badira. Erakutsi bakoitzaren 1 L-ren masak: 0,60 kg eta 7,87 kg.
2. Itzuli «Objektu bat» modura, lehenik burdinarekin eta gero egurrarekin, eta seinalatu paneleko 1 L-ko kuboak: 7,87 kg eta 0,60 kg, biak uraren 1,00 kg-ren aldean. Definitu dentsitatea «litro bakoitzean zenbat masa dagoen» gisa.
3. «Objektu bat» moduan aluminioarekin, mugitu «Bolumena» 0,1 L-tik 10 L-ra: masa igo egiten da (1 L, 2,70 kg; 2 L, 5,40 kg…), eta dentsitateak 2,70 kg/L-n jarraitzen du. Errepikatu «Masa» mugituz. Ondorioztatu dentsitatea ez dagoela laginaren tamainaren mende.
4. Irakurri paneleko formula zenbakiekin eta idatzi arbelean: ρ = m / V, kg/L-tan.
5. Ikusi kortxoa, egurra, izotza eta PET plastikoa: irakurri paneleko etiketa, sakatu «Bota uretara» eta alderatu beheko erregelarekin eta uraren lerroarekin. Amaitu izotzarekin (0,92 kg/L), ur likidoan flotatzen baitu, bloke ia osoa urperatuta duela.
6. «Alderatu», «Masa bera», kortxoa eta beruna («Alderatu» sakatzean hori agertzen da): balantza orekan geratzen da, bloke bat askoz handiagoa izan arren. Galdetu zergatik hartzen duten hain leku desberdina, eta bota biak ur-ontzira.

### DBHko 3. maila (Fisika eta Kimika): dentsitatea magnitude eratorri gisa

*14-15 urte · 9th grade AEBn · Year 10 Erresuma Batuan*

**Oinarrizko jakintzak.** A multzoa: «Hizkuntza zientifikoa: Nazioarteko Sistemaren unitateak eta hauen sinboloak. Oinarrizko tresna matematikoak hainbat zientzia- eta ikas-egoeratan.*» eta «Informazio zientifikoa interpretatzeko eta ekoizteko estrategiak, hainbat formatu eta bitarteko erabiliz [...].*». B multzoa: «Konposatu kimiko nagusiak: euren eraketa, propietate fisikoak eta kimikoak, euren aplikazioen balorazioa. Masa atomikoa eta masa molekularra.*».

Euskadiko 3. mailako curriculumak ez ditu bihurketa-faktoreak, idazkera zientifikoa edo zifra esanguratsuak izenez aipatzen; hizkuntza zientifikoaren eta tresna matematikoen jakintzan sartzen dira. Teoria zinetiko-molekularra Natura Zientzietan landu da.

**Helburuak.** Dentsitatea bi oinarrizko magnituderen zatidura gisa lantzea. kg/L g/cm³-ra eta kg/m³-ra bihurketa-faktoreekin aldatzea. Material beraren masaren eta bolumenaren arteko erlazio lineala interpretatzea.

**Azalpen-sekuentzia (15-20 min).**

1. Objektu bat, aluminioarekin. Idatzi arbelean 1, 2, 4 eta 8 L-ren masa (2,7; 5,4; 10,8 eta 21,6 kg), eta erakutsi bolumena bikoiztean masa ere bikoizten dela. Marraztu m-V grafikoa: jatorritik igarotzen den zuzen bat, eta haren malda dentsitatea da.
2. Errepikatu bi puntu kortxoarekin eta berunarekin grafiko berean: material bakoitzak bere zuzena du, eta maldatsuena dentsoenarena da.
3. Bihurtu 2,70 kg/L kg/m³-ra (1 m³ = 1000 L) eta g/cm³-ra bihurketa-faktoreekin, eta egiaztatu «Zer da dentsitatea?» paneleko («?») baliokidetasunarekin.
4. «Pertsonalizatua»: jarri «Masa» 5 kg-tan eta «Bolumena» 2 L-tan, eta lortu 2,50 kg/L. Eztabaidatu zenbat zifra esanguratsu ematea den zentzuzkoa.
5. «Alderatu», «Masa bera», kortxoa eta beruna: balantza orekan dago. Azaldu zergatik den kortxozko blokea hainbeste handiagoa: V = m / ρ. Panelak dio: 63 aldiz gehiago.

### DBHko 4. maila (Fisika eta Kimika): dentsitatea eta flotazioa

*15-16 urte · 10th grade AEBn · Year 11 Erresuma Batuan*

**Oinarrizko jakintzak.** D multzoa: «Eguneroko inguruneko indar nagusiak: pisua, normala, marruskadura, tentsioa edo bultzada, eta haien erabilera hainbat agertokitan fenomeno fisikoak azaltzeko.*» eta «Indarrak eta presioa fluidoetan: indarrek eta presioak likidoetan eta gasetan dituzten efektuak. Efektu horiek deskribatzen dituzten oinarrizko printzipioak.*». B multzoa: «Materia kantitatearen kuantifikazioa: izaera desberdineko sistema materialen mol kopuruaren kalkulua [...].*».

Curriculumak ez du Arkimedesen printzipioa izenez aipatzen; fluidoetako indarrak deskribatzen dituzten «oinarrizko printzipioetako» bat da.

**Helburuak.** Flotazio-baldintza objektuaren eta fluidoaren dentsitateen arteko alderaketarekin lotzea. Dentsitatea partikulen masaren eta elkarrengandik zein hurbil dauden azaltzea, simulazioak erakusten duenetik haratago.

**Azalpen-sekuentzia (15-20 min).**

1. Errepasatu ρ = m / V 3 minututan, «Objektu bat» moduarekin.
2. «Pertsonalizatua» moduan, doitu «Masa» eta «Bolumena» ρ = 1,00 kg/L lortu arte (adibidez, 15 kg eta 15 L), erakutsi «EZ FLOTATU EZ HONDORATU» eta bota lagina: geldirik geratzen da uraren barruan. Planteatu bultzada: urperatutako objektu batek bere bolumen bereko ura desplazatzen du, eta flotatu edo hondoratu egiten da ur horrek baino gehiago edo gutxiago pisatzen duen arabera.
3. «Alderatu», «Bolumen bera», A «Izotza» eta B «Ura»: balantza pixka bat baino ez da makurtzen urerantz (0,92 kg eta 1,00 kg, bakoitzaren 1 L-rekin). Azaldu zergatik flotatzen duen izotzak eta zergatik ikusten den icebergaren zati txiki bat bakarrik (0,92 / 1,00).
4. Ohartarazi ur-ontziak ura bakarrik duela. Planteatu ozenki zer gertatuko litzaiokeen burdinari merkurioan (13,6 kg/L) edo izotzari alkoholean (0,79 kg/L), non hondoratzen den, eta lotu [Arkimedesen simulazioarekin](https://jrgrijota.github.io/simulacion-arquimedes/), likidoa aldatzeko aukera ematen baitu.
5. Simulaziorik gabe, eztabaidatu beruna eta aluminioa alderatuz dentsitatea atomo bakoitzaren masaren mende dagoela, eta ez bakarrik zenbat dauden: berunak 3,3 · 10²² atomo/cm³ inguru ditu, aluminioak baino gutxiago (6,0 · 10²²), eta dentsoagoa da atomo bakoitzak askoz masa handiagoa duelako.

### Batxilergoko 1. maila: noizbehinkako errepasoa

*16-17 urte · 11th grade AEBn · Year 12 Erresuma Batuan*

Ez dago dentsitateari buruzko jakintza espezifikorik. Simulazioak errepaso gisa balio dezake C multzoko «Sistema fisiko-kimikoetan materia-kantitateen kalkulua, adibidez, gas idealak edo disoluzioak eta horien propietateak» lantzean, edo B multzoko «Atomoen eta ioien egonkortasunari buruzko teoriak: elementuen arteko loturen sorrera aurreikustea, horiek irudikatzea eta sustantzia kimikoen propietateak ondorioztatzea» lantzean: burdinaren, kobrearen eta berunaren masa molarrarekin eta dentsitatearekin, simulazioak erakusten duen 1 L-ko kuboan zenbat atomo dauden kalkulatzen da.

## Zuzentzen laguntzen dituen ideia okerrak

Simulazioak batez ere dentsitatearen, masaren eta tamainaren arteko nahasmena du jomugan. Errenkada bakoitzak ohiko aurretiazko ideia bat eta simulazioarekin nola desegin adierazten du.

| Ikasleen ideia | Ideia zuzena | Nola erakutsi |
| --- | --- | --- |
| «Asko pisatzen duena hondoratzen da, eta arina dena flotatzen du» | Flotatzea dentsitatearen mende dago, ez masaren mende | «Pertsonalizatua», 15 kg eta 20 L: ρ = 0,75 kg/L eta flotatzen du. Gero 1 kg eta 0,5 L: ρ = 2,00 kg/L eta hondoratzen da. Bota bakoitza ur-ontzira |
| «Zati handiago bat dentsoagoa da» | Dentsitatea intentsiboa da: ez da aldatzen objektua zatitzean | «Objektu bat», burdinarekin: mugitu «Bolumena» 0,1 L-tik 10 L-ra eta ikusi ρ-k 7,87 kg/L-n jarraitzen duela. «Probatu burdina hiru tamainatan: aldatzen al da bere dentsitatea?» erronkak hori eskatzen du |
| «Metal zati txiki bat flotatzen du, gutxi pisatzen duelako» | Tamainak ez du erabakitzen: burdina hondoratu egiten da 0,1 L-rekin eta 10 L-rekin | «Objektu bat», burdinarekin eta 0,1 L-rekin (0,79 kg): bota ur-ontzira, hondoratu egiten da |
| «Dentsitatea eta masa gauza bera dira», «dentsoa astuna da» | Masa materia-kantitate osoa da; dentsitatea, bolumen-unitate bakoitzeko materia | «Alderatu», «Masa bera», kortxoa eta beruna: masa bera eta bolumen oso desberdinak |
| «Objektu handiek gehiago pisatzen dute» | Bolumen berean, masa materialaren mende dago | «Alderatu», «Bolumen bera», egurra eta burdina |
| «Izotzak flotatzen du barruan airea duelako» | Izotza ur likidoa baino dentsitate txikiagokoa da | «Alderatu», «Bolumen bera», izotza eta ura: balantza urerantz makurtzen da, izotzak masa txikiagoa duelako |
| «Balantza orekan badago, bi objektuak berdinak dira» | Balantzak masak alderatzen ditu, ez bolumenak edo materialak | «Alderatu», «Masa bera», kortxoa eta beruna: orekan, oso tamaina desberdineko blokeekin |
| «Flotatzen duten materialek ez dute masarik» edo «kortxoak ez du pisatzen» | Materiaz egindako objektu orok du masa | «Objektu bat», kortxoarekin eta 10 L-rekin: 1,80 kg |

## Ezagutzea komeni diren sinplifikazioak

Simulazioak «dentsitate handiagoa, masa gehiago litro bakoitzean» ideia lehenesten du, eta horretarako marrazkia eta neurketa sinplifikatzen ditu. Komeni da lizentzia horiek ezagutzea, nahi gabe ideia okerrak ez indartzeko.

1. **Eskala makroskopikoa bakarrik.** Ez dago partikularik. Irudi berean kortxoaren egitura, molekulak eta atomoak nahasteak, edo partikulak materialaren kolorez margotzeak, ideia okerrak sustatzen ditu. Dentsitatea partikula-ereduarekin azaltzeko, hobe da bereizita egitea, adibidez [egoera-aldaketen simulazioarekin](https://jrgrijota.github.io/simulacion-cambios-estado/).
2. **Kubo trinkoak eta ur-ontzi txiki bat.** Kuboaren aldea bolumenaren erro kubikoarekin hazten da (1 L 10 cm-ko aldeko kubo bat da), beraz bolumena proportzionala ikusten da. Lagin oso handiak txikitu egiten dira ur-ontzian eta beso-balantzan marrazterakoan, denak aldi berean; horrela A eta B-ren arteko proportzioa errespetatzen da, baina tamaina ez da benetakoa. Ur-ontzia errealitatean baino txikiagoa da: uraren maila benetan baino gehiago igotzen da.
3. **Balantza idealizatua.** Beso-balantzan, makurdura masen arteko alde erlatiboarekin hazten da muga bat arte, eta beti ikusten da nora makurtzen den, aldea txikia izan arren (izotza eta ura, % 8). Masak zehazki berdinak badira bakarrik geratzen da horizontal. Uraren ontzia tara egindakotzat hartzen da, eta ez da airearen bultzada kontuan hartzen. «Objektu bat» moduko balantzaren «ON» eta «TARA» botoiak apaingarriak dira.
4. **Masa eta bolumena lotuta.** Benetako material batekin, bi graduatzaileak batera aurreratzen dira, 0,1 L-ko urratsetan: masarenak ρ · 0,1 kg igotzen du urrats bakoitzean. «Pertsonalizatua» moduan bereizita doaz.
5. **Erorketa bertikala da, biraketarik gabe.** Kuboa zuzen erortzen da, bultzadarekin eta marruskadurarekin, biratu edo irauli gabe. Flotatzen duen kubo batek bere dentsitatearen berdina den zati urperatua izaten du (0,60 kg/L: % 60), eta etiketak hitzez deskribatzen du («blokearen erdia baino zertxobait gehiago»). Ur-ontziko ura sartzean sortzen diren uhin batzuekin bakarrik astintzen da.
6. **Dentsitate finkoak.** Material bakoitzak balio bakarra du, tenperaturaren eta presioaren eraginik gabe. Egurra (0,60 kg/L) eta plastikoa (PET, 1,38 kg/L) asko aldatzen dira motaren arabera, eta ura zehazki 1,00 kg/L da.
7. **Urarekin bakarrik alderatzen da.** Ur-ontziak eta erregelak ur geza erabiltzen dute beti, eta «oreka» deritzo 1,00 kg/L-ko dentsitateari («Pertsonalizatua» moduan, 0,995 eta 1,005 kg/L artekoari). Ez dira kontuan hartzen objektu hutsak, altzairuzko itsasontzi bat adibidez, non multzoaren batez besteko dentsitatea den garrantzitsua. «Objektu bat» moduan ezin da ura aukeratu; «Alderatu» moduan bakarrik dago.

## Ikasleen jarduera-fitxa

[Jarduera-fitxak](https://simulaciencia.es/eu/fitxak/densidad/) iragarri, behatu eta azaldu eskema jarraitzen du. Jarduera bakoitzak simulazioa prestatuta irekitzen duen esteka du (eszena berria, ez klasikoa); beraz, informatika-gelan, tabletekin edo etxeko lan gisa erabil daiteke. Word eta LibreOffice formatuetan deskargatzen da, egokitu ahal izateko.

| Maila | Jarduerak | Gutxi gorabeherako iraupena |
| --- | --- | --- |
| DBHko 1. edo 2. maila (Natura Zientziak) | Hasi aurretik, 1.etik 6.era bitarteko jarduerak, Aplikatu ikasitakoa, Berrikusi zure ideiak eta Autoebaluazioa | 50-55 minutuko saio bat, edo bi ariketak klasean egiten badira |
| DBHko 3. maila | Hasi aurretik, 2., 4. eta 6. jarduerak, Aplikatu ikasitakoa eta Gehiago jakiteko | Saio bat |
| DBHko 4. maila | 3., 5. eta 6. jarduerak, fluidoetako indarren aurreko errepaso gisa | 20-25 minutu |

«Hasi aurretik» taulak ideia okerren taulako bost aurretiazko ideia biltzen ditu. Hobe da hasieran ez zuzentzea: ikasleak «Berrikusi zure ideiak» atalean itzultzen dira hara, eta iragarpenaren eta behatutakoaren arteko kontrasteak aldatzen du ideia.

### Soluzioak

| Atala | Soluzioa |
| --- | --- |
| Hasi aurretik | Denak gezurrak. a) Tamaina berean, masa materialaren mende dago (1. jarduera). b) Flotatzea dentsitatearen mende dago, ez masaren mende (6. jarduera). c) Dentsitatea ez dago tamainaren mende (2. jarduera). d) Kortxoak 63 aldiz leku gehiago hartzen du (4. jarduera). e) Izotza ur likidoa baino dentsitate txikiagokoa da (5. jarduera) |
| 1. jarduera | Egurra 0,6 kg; burdina 7,87 kg; aluminioa 2,7 kg; kortxoa 0,18 kg. Balantza burdinarantz makurtzen da. Bolumen berarekin, material bakoitzak masa desberdina du: materialaren mende dago |
| 2. jarduera | 2,7; 5,4; 10,8 eta 21,6 kg. m / V = 2,7 kg/L beti. Bolumena bikoiztean masa bikoizten da, eta dentsitatea ez da aldatzen. «Material baten dentsitatea litro bakoitzean (bolumen-unitate bakoitzean) dagoen masa da. Ez dago objektuaren tamainaren mende» |
| 3. jarduera | Kortxoak (0,18), egurrak (0,60) eta izotzak (0,92) flotatzen dute; PETa (1,38), aluminioa (2,70) eta burdina (7,87) hondoratzen dira. Ura baino dentsitate txikiagokoek flotatzen dute; muga 1 kg/L da, uraren dentsitatea |
| 4. jarduera | Balantza orekan geratzen da masak alderatzen dituelako, eta biak 1 kg-koak dira. Kortxoa 5,56 L; beruna 0,0882 L (simulazioak 0,09 L-ra biribiltzen du). 5,56 / 0,0882 ≈ 63 aldiz (baita 11,34 / 0,18 = 63 ere). Beruna askoz dentsoagoa da: masa bera bolumen txikiagoan sartzen da |
| 5. jarduera | Izotza 0,92 kg eta 0,92 kg/L; ura 1 kg eta 1,00 kg/L. Izotzak flotatzen du ur likidoa baino dentsitate txikiagokoa delako, ez airea duelako: simulazioko blokea izotz trinkoa da |
| 6. jarduera | ρ = 15 kg / 10 L = 1,5 kg/L: hondoratu egiten da. 15 L-rekin «EZ FLOTATU EZ HONDORATU» dio (1,00 kg/L); 15,1 L-tik aurrera «FLOTATZEN DU» dio (0,993 kg/L; simulazioak 0,99 idazten du). Gezurra da: dentsitateak erabakitzen du. Adibideak: enbor handi bat, iceberg bat, itsasontzi bat (kasu honetan, kaskoaren eta barruan duen airearen batez besteko dentsitatea da garrantzitsua) |
| Aplikatu ikasitakoa | 1) ρ = 1,84 kg / 2 L = 0,92 kg/L; uraren gainean geratzen da. 2) ρ = 8,1 kg / 3 L = 2,7 kg/L: aluminioa. 3) m = ρ · V = 8,96 kg/L · 5 L = 44,8 kg. 4) V = m / ρ = 3 kg / 0,60 kg/L = 5 L |
| Gehiago jakiteko | 1) Jatorritik igarotzen diren hiru zuzen; maldatsuena berunarena da, malda dentsitatea delako. 2) 2,70 kg/L · (1000 g / 1 kg) · (1 L / 1000 cm³) = 2,70 g/cm³; 2,70 kg/L · (1000 L / 1 m³) = 2700 kg/m³ |
