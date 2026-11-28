// ===================== LA RELAZIONE: GLI 11 PUNTI (sul modello allegato) =====================
// Struttura, titoli, numeri e formule sono sempre quelli del modello; le frasi cambiano da alunno ad alunno (V = variante stabile).
function b64bytes(b){const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u}
async function buildReport(){
  TH=makeTheme();const D=compute(),L=makeLayout(),up=s=>String(s||'').toUpperCase().trim(),g=GLICOLE[D.gtype];
  const mineP=id=>{const t=String((S.mine||{})[id]||'').replace(/[*_]/g,'').replace(/\s+/g,' ').trim();if(t)doc.p('**'+V('mh'+id,['Il mio ragionamento.','Osservazioni personali.','Con parole mie.','Come ho ragionato.'])+'** '+t)};
  const photo=(k,cap,w)=>{const p=(typeof PHOTOS!=='undefined')&&PHOTOS[k];if(p&&p.url)doc.raw(b64bytes(p.url.split(',')[1]),p.w,p.h,w,cap)};
  const TITLE='PROGETTO IMPIANTO A PANNELLI SOLARI PER UN SERVIZIO COMBINATO';
  const ed=S.edificio==='palazzina'?'palazzina':'villetta unifamiliare',esp=(S.dir||'Sud').toLowerCase(),R=rngFrom(hashStr(seedStr()+'#rep'));
  const doc=new Doc('Progetto impianto a pannelli solari per un servizio combinato',L);
  // ---------- copertina ----------
  doc.raw(b64bytes(LOGO_B64),LOGO_W,LOGO_H,16);
  doc.p(TITLE,{style:'TitoloCop'});
  doc.fig(figImpianto(D,{mini:true}),'',{width:L.coverFig,nocap:true});
  doc.p('',{style:'Spazio'});
  [`ALUNNO: ${up(S.cognome)} ${up(S.nome)}`,`CLASSE: ${up(S.classe)}`,`DOCENTE DI RIFERIMENTO: ${up(S.docente)}`].forEach(t=>doc.p(t,{style:'Copertina'}));
  doc.pb();
  // ---------- traccia ----------
  doc.p(TITLE,{style:'TitoloSez'});
  doc.p(V('t1',[`In una ${ed} di ${f0(D.A)} m² sita nella provincia di ${D.loc} si vuole realizzare un impianto a pannelli solari per adempiere al servizio combinato idrosanitario e riscaldamento a pannelli radianti.`,
    `Si vuole realizzare un impianto a pannelli solari in una ${ed} di ${f0(D.A)} m², situata nella provincia di ${D.loc}, per il servizio combinato di acqua calda sanitaria e riscaldamento a pannelli radianti.`,
    `Oggetto del progetto è una ${ed} di ${f0(D.A)} m² nella provincia di ${D.loc}, nella quale si deve installare un impianto solare termico per il servizio combinato idrosanitario e di riscaldamento a pannelli radianti.`]));
  doc.p(V('t2',[`Si effettui il dimensionamento dell’impianto solare e la sua disposizione sul tetto della casa esposto a ${esp}. Il tetto è a falda inclinata di ${D.tilt}°.`,
    `Si richiede il dimensionamento dell’impianto e la disposizione dei pannelli sul tetto, esposto a ${esp} e a falda inclinata di ${D.tilt}°.`,
    `Occorre dimensionare l’impianto solare e disporre i pannelli sul tetto della casa, a falda inclinata di ${D.tilt}° ed esposto a ${esp}.`]));
  // ---------- 1 ----------
  doc.h1('1. CALCOLO DEL NUMERO DI PANNELLI DELL’IMPIANTO COMBINATO');
  doc.p(V('p1a',[`La prima cosa da effettuare è la scelta del pannello solare impiegato nell’impianto. La scelta è quella del pannello **${D.P.n}**, le cui caratteristiche sono riportate sulla scheda tecnica allegata al progetto.`,
    `Per prima cosa si sceglie il pannello solare da impiegare: si adotta il modello **${D.P.n}**, i cui dati sono riportati nella scheda tecnica allegata.`,
    `Il punto di partenza è la scelta del collettore. Si utilizza il pannello **${D.P.n}**: superficie, contenuto di liquido e perdite di carico si ricavano dalla sua scheda tecnica.`,
    `Il pannello scelto per l’impianto è il **${D.P.n}**, un collettore piano vetrato; tutte le sue caratteristiche sono indicate nella scheda tecnica allegata al progetto.`])+' '+
    V('p1b',[`Considerando l’impianto di ${D.size==='small'?'piccole':'medio-grandi'} dimensioni, dalla letteratura tecnica si ricava che nell’**Italia ${D.zona}** sono sufficienti **${f2(D.coef)} m²** di pannello ricettivo per ogni **10 m²** di superficie abitata.`,
    `Trattandosi di un impianto di ${D.size==='small'?'piccole':'medio-grandi'} dimensioni nell’**Italia ${D.zona}**, la tabella dei coefficienti indica **${f2(D.coef)} m²** di pannello per ogni **10 m²** di superficie abitata.`,
    `Per la zona **Italia ${D.zona}** e un impianto di ${D.size==='small'?'piccole':'medio-grandi'} dimensioni, la letteratura tecnica suggerisce **${f2(D.coef)} m²** di superficie captante ogni **10 m²** di abitazione.`]));
  doc.fig(figCoef(D),V('c1',['Edifici ad uso abitativo: superfici nette dei pannelli piani','Tabella dei coefficienti per impianti combinati','Superficie di pannello ogni 10 m² di superficie abitata']),{width:11});
  doc.p(V('p1c',[`**Calcolo:** la superficie abitata è di **${f0(D.A)} m²**, quindi:`,`**Calcolo:** essendo la superficie abitata pari a **${f0(D.A)} m²**, si ottiene:`,`**Calcolo:** con **${f0(D.A)} m²** di superficie abitata risulta:`]));
  doc.cp(`${f2(D.coef)} × ${f0(D.A)} / 10 = ${f2(D.Sreq)} m²`);
  doc.p(V('p1d',[`Dalla scheda tecnica la superficie netta ricettiva del pannello scelto è di **${f2(D.Aref)} m²**, quindi il numero di pannelli sarà:`,`Ogni pannello ha una superficie netta ricettiva di **${f2(D.Aref)} m²** (scheda tecnica): il numero di pannelli è quindi:`,`Dividendo per la superficie ricettiva di un pannello, pari a **${f2(D.Aref)} m²**, si trova il numero di collettori:`]));
  doc.cp(`${f2(D.Sreq)} m² / ${f2(D.Aref)} m² = ${f2(D.Nraw)}, arrotondato a ${D.N} pannelli solari ${D.P.n}`);
  doc.p(V('p1e',[`Il risultato si arrotonda per eccesso: la superficie installata è ${D.N} × ${f2(D.Aref)} = **${f2(D.Snet)} m²**. I pannelli sono disposti sulla falda esposta a ${esp}, con la stessa inclinazione di ${D.tilt}°.`,
    `Arrotondando per eccesso si installano ${D.N} pannelli, per una superficie complessiva di **${f2(D.Snet)} m²**, montati sulla falda esposta a ${esp} e inclinati di ${D.tilt}° come il tetto.`,
    `Poiché i pannelli sono interi, si arrotonda per eccesso a ${D.N}: la superficie captante totale è di **${f2(D.Snet)} m²**. I collettori seguono l’inclinazione della falda (${D.tilt}°), esposta a ${esp}.`]));
  doc.fig(sceneHouse(D,{cut:false,dims:true}),V('c2',['Disposizione dei pannelli sul tetto','I pannelli sulla falda esposta a '+esp,'Vista della casa con i collettori solari']),{width:14});
  // ---------- 2 ----------
  mineP('numero');
  doc.h1('2. DIAMETRO DEI TUBI, MATERIALE DEI TUBI E ISOLAMENTO TERMICO PREVISTO');
  doc.h2(`${L.bullet} Materiale e diametro dei tubi`);
  doc.p(V('p2a',[`Come materiale del tubo scegliamo l’**acciaio non zincato**, perché oltre i **60 °C** avvengono fenomeni di **dezincatura**. Il dimensionamento delle tubazioni viene effettuato con il **metodo delle perdite di carico lineari costanti**.`,
    `Le tubazioni sono in **acciaio non zincato**: l’acciaio zincato non è adatto perché sopra i **60 °C** lo zinco si stacca (**dezincatura**). Per il dimensionamento si usa il **metodo delle perdite di carico lineari costanti**.`,
    `Si sceglie l’**acciaio non zincato**, dato che a temperature superiori a **60 °C** il rivestimento di zinco si deteriora (**dezincatura**). I diametri si ricavano con il **metodo delle perdite di carico lineari costanti**.`]));
  doc.p(V('p2b',[`La portata di un pannello è **Gp = 40 × ${f2(D.Aref)} = ${f0(D.Gp)} l/h** (40 l/h per ogni m² di pannello); con ${D.N} pannelli in stringa nel tubo passano **G = ${f0(D.Gp)} × ${D.N} = ${f0(D.G)} l/h**.`,
    `Assumendo 40 l/h per ogni m² di superficie captante, ogni pannello richiede **Gp = 40 × ${f2(D.Aref)} = ${f0(D.Gp)} l/h**; nel tubo principale scorre la portata di tutta la stringa, **G = ${f0(D.Gp)} × ${D.N} = ${f0(D.G)} l/h**.`,
    `La portata specifica è di 40 l/h per m²: per un pannello si ha **Gp = 40 × ${f2(D.Aref)} = ${f0(D.Gp)} l/h** e per l’intera stringa di ${D.N} pannelli **G = ${f0(D.G)} l/h**.`])+' '+
    V('p2c',[`Imponiamo una perdita di carico lineare di **12 mm c.a./m**. Per i tubi in acciaio in cui scorre acqua a **50 °C**, con tale perdita di carico, nella riga 12 della Tab. 7A il primo tubo che porta almeno ${f0(D.G)} l/h ha diametro esterno di **${f1(D.pipeP.de)} mm** e diametro interno di **${f1(D.pipeP.di)} mm**.`,
    `Fissata una perdita di carico lineare di **12 mm c.a./m**, si entra nella Tab. 7A (tubi in acciaio, acqua a **50 °C**) e lungo la riga 12 si cerca il primo tubo capace di portare ${f0(D.G)} l/h: risulta il tubo con De **${f1(D.pipeP.de)} mm** e Di **${f1(D.pipeP.di)} mm**.`,
    `Con una perdita di carico imposta di **12 mm c.a./m**, nella Tab. 7A per acqua a **50 °C** il tubo più piccolo che garantisce almeno ${f0(D.G)} l/h ha diametro esterno **${f1(D.pipeP.de)} mm** e diametro interno **${f1(D.pipeP.di)} mm**.`]));
  doc.fig(figTab7A(D),V('c3',['Tab. 7A – Tubi in acciaio, acqua a 50 °C: perdite di carico continue','Tab. 7A con la scelta del tubo evidenziata','Perdite di carico continue nei tubi in acciaio (Tab. 7A)']),{width:16});
  doc.h2(`${L.bullet} L’isolamento del tubo`);
  doc.p(V('p2d',[`L’isolante e gli spessori vengono calcolati secondo la **Legge 10**. Il materiale isolante scelto è **${D.im.n.toLowerCase()}**, che ha una conduttività termica utile pari a **λ = ${f3(D.lam)} W/mK**.`,
    `Lo spessore dell’isolante si determina secondo la **Legge 10**. Si sceglie **${D.im.n.toLowerCase()}**, con conduttività termica utile **λ = ${f3(D.lam)} W/mK**.`,
    `Per l’isolamento si fa riferimento alla **Legge 10**; come materiale si adotta **${D.im.n.toLowerCase()}**, la cui conduttività termica è **λ = ${f3(D.lam)} W/mK**.`])+' '+
    V('p2e',[`Dato che il diametro esterno del tubo è pari a ${f1(D.pipeP.de)} mm, dalla tabella della Legge 10 (riga λ = ${f3(INS_L[D.lamRow])}, colonna ${INS_C[D.insCol]} mm) è previsto uno spessore dell’isolante di **${D.insTab} mm**${D.insComm!==D.insTab?`, arrotondato a **${D.insComm} mm**`:''}.`,
    `Entrando in tabella con λ = ${f3(INS_L[D.lamRow])} e con il diametro esterno di ${f1(D.pipeP.de)} mm (colonna ${INS_C[D.insCol]} mm) si legge uno spessore minimo di **${D.insTab} mm**${D.insComm!==D.insTab?`, che si porta a **${D.insComm} mm**`:''}.`,
    `Per un tubo con De ${f1(D.pipeP.de)} mm la tabella della Legge 10, alla riga λ = ${f3(INS_L[D.lamRow])}, prescrive uno spessore di **${D.insTab} mm**${D.insComm!==D.insTab?` (adottati **${D.insComm} mm**)`:''}.`]));
  doc.fig(figDPR(D),V('c4',['Isolamento delle reti di distribuzione del calore (Legge 10, DPR 412/93)','Spessori minimi dell’isolante secondo la Legge 10','Tabella della Legge 10 con lo spessore scelto']),{width:15});
  doc.p(V('p2f',[`Pertanto, dalla **Tab. 9**, per un metro di tubo isolato si ricava una superficie esterna di **${f3(D.Sext)} m²**.`,`Dalla **Tab. 9** si legge infine che un metro di tubo isolato ha una superficie esterna di **${f3(D.Sext)} m²**.`,`La **Tab. 9** fornisce la superficie esterna di un metro di tubo isolato: **${f3(D.Sext)} m²**.`]));
  doc.fig(figTab9(D),V('c5',['Tab. 9 – Superficie esterna riferita a un metro di tubo isolato','Superficie esterna del tubo isolato (Tab. 9)','Tab. 9 con il valore letto']),{width:14});
  doc.p('DISEGNO TRIDIMENSIONALE LINEA IMPIANTO SOLARE PRIMARIO COMBINATO',{style:'TitoloSez'});
  doc.fig(figTube3D(D),V('c6',['Tubo del circuito primario con la guaina isolante e sezione quotata','Linea del circuito primario: tubo, isolante e sezione','Il tubo isolato in vista tridimensionale e in sezione']),{width:16});
  photo('line','Disegno a mano della linea del circuito primario',13);
  // ---------- 3 ----------
  mineP('tubi');mineP('isola');
  doc.h1('3. ADDITIVI DEL FLUIDO VETTORE');
  doc.p(V('p3a',[`Come additivo del fluido vettore utilizziamo il **${g.n}** che, mescolato con acqua, consente di ottenere soluzioni che rimangono allo stato liquido anche a temperature molto basse. Il suo utilizzo, dovuto a un aumento della densità e della viscosità della soluzione rispetto all’acqua, determina una maggiorazione della perdita di pressione nel circuito.`,
    `Al fluido vettore si aggiunge **${g.n}**: la miscela con l’acqua resta liquida anche con temperature molto basse. Essendo più densa e viscosa dell’acqua, però, fa aumentare le perdite di pressione nel circuito.`,
    `Per evitare il congelamento si usa una miscela di acqua e **${g.n}**. L’antigelo protegge i pannelli d’inverno, ma aumenta densità e viscosità del fluido e quindi le perdite di carico del circuito.`]));
  doc.p(V('p3b',[`Con una concentrazione volumetrica di ${g.n} del **${D.gpct}%** siamo protetti per una temperatura pari a **${sg(D.Tg)} °C**, valore adeguato: la temperatura esterna di progetto è ${sg(D.Tp)} °C e il circuito va protetto almeno fino a ${sg(D.Tp)} − 10 = ${sg(D.Tprot)} °C. Tale valore nei tubi di acciaio determina un fattore di maggiorazione delle perdite di pressione di **${f2(D.fg)}**.`,
    `Con una temperatura esterna di progetto di ${sg(D.Tp)} °C il circuito va protetto fino a ${sg(D.Tprot)} °C: basta una concentrazione in volume del **${D.gpct}%**, che protegge fino a **${sg(D.Tg)} °C**; nei tubi d’acciaio questa miscela comporta un fattore di maggiorazione delle perdite di **${f2(D.fg)}**.`,
    `Si sceglie una concentrazione del **${D.gpct}%** in volume: la miscela non gela fino a **${sg(D.Tg)} °C**, temperatura sufficiente rispetto ai ${sg(D.Tprot)} °C richiesti (temperatura di progetto ${sg(D.Tp)} °C meno 10 °C di margine). Il corrispondente fattore di maggiorazione delle perdite di pressione è **${f2(D.fg)}**.`]));
  doc.fig(figGlycol(D),V('c7',[`Temperatura di congelamento del ${g.n} e concentrazione scelta`,`Curva di congelamento della miscela con ${g.n}`,`Concentrazione del ${g.n} e temperatura di protezione`]),{width:12.5});
  // ---------- 4 ----------
  mineP('gelo');
  doc.h1('4. DIMENSIONAMENTO DELLA POMPA DI CIRCOLAZIONE');
  doc.p(V('p4a',['La scelta della pompa di circolazione viene effettuata determinando la portata volumetrica e la prevalenza manometrica.','Per scegliere la pompa di circolazione servono due grandezze: la portata volumetrica e la prevalenza manometrica.','La pompa di circolazione si sceglie conoscendo la portata da far circolare e la prevalenza manometrica, cioè la somma delle perdite del circuito.']));
  doc.p(V('p4b',[`Dalla scheda tecnica del pannello scelto si ricava una perdita di carico **Hp = ${f0(D.P.Hp)} mm c.a.** con una portata **Gp = ${f0(D.P.Gp)} l/h**. Dal calcolo del numero di pannelli (${D.N} pannelli) deduciamo il seguente schema di stringa:`,
    `La scheda tecnica del pannello indica una perdita di carico **Hp = ${f0(D.P.Hp)} mm c.a.** alla portata **Gp = ${f0(D.P.Gp)} l/h**. I ${D.N} pannelli sono collegati secondo lo schema di stringa seguente:`,
    `Dalla scheda tecnica: perdita di carico **Hp = ${f0(D.P.Hp)} mm c.a.** con portata **Gp = ${f0(D.P.Gp)} l/h**. Con ${D.N} pannelli si ottiene questo schema di stringa:`]));
  doc.fig(figString(D),V('c8',['Schema di stringa dei pannelli','Collegamento in serie dei pannelli','Stringa dei collettori con portate e perdite']),{width:15});
  doc.p(V('p4c',['**Calcolo portata totale della pompa di circolazione:**','**Portata totale della pompa:**','**Calcolo della portata totale:**']));doc.cp(`G = ${f0(D.Gp)} l/h × ${D.N} pannelli = ${f0(D.G)} l/h`);
  doc.p(V('p4d',['**Calcolo perdita di pressione della stringa** – perdita di un solo pannello attraversato dalla portata totale:','**Perdita di pressione della stringa** – un pannello attraversato da tutta la portata perde:','**Perdita della stringa** – per un singolo pannello, con la portata totale, si ha:']));
  doc.cp(`H = (G / Gp)² × Hp = (${f0(D.G)} / ${f0(D.P.Gp)})² × ${f0(D.P.Hp)} = ${f0(D.Hp1)} mm c.a.`);
  doc.p(V('p4e',['Perdita della stringa:',`Per i ${D.N} pannelli in serie:`,'Sommando le perdite di tutti i pannelli:']));doc.cp(`${f0(D.Hp1)} mm c.a. × ${D.N} = ${f0(D.Hfield)} mm c.a.`);
  doc.p(V('p4f',[`**Calcolo perdita di pressione circuito solare:** ipotizzando una lunghezza dei tubi che collegano la stringa con il serbatoio di accumulo posto in centrale pari a ${D.Lone} m × 2 (andata e ritorno) = ${D.Ltot} m, la perdita di pressione continua sarà:`,
    `**Perdita di pressione nei tubi:** si ipotizza che tra la stringa e il serbatoio in centrale termica ci siano ${D.Lone} m di tubo, cioè ${D.Ltot} m tra andata e ritorno; la perdita continua vale:`,
    `**Perdite continue del circuito solare:** con ${D.Lone} m di tubo dalla stringa alla centrale, ${D.Ltot} m considerando andata e ritorno, si ha:`]));
  doc.cp(`12 mm c.a./m × ${D.Ltot} m = ${f0(D.Hcont)} mm c.a.`);
  doc.p(V('p4g',[`**Prevalenza totale:** si sommano le perdite, si moltiplicano per il fattore del glicole (${f2(D.fg)}) e si aggiunge la perdita dello scambiatore, assunta pari a 500 mm c.a.:`,
    `**Prevalenza totale:** alla somma delle perdite, maggiorata del fattore del glicole (${f2(D.fg)}), si aggiungono i 500 mm c.a. dello scambiatore:`,
    `**Prevalenza della pompa:** perdite della stringa e dei tubi, moltiplicate per ${f2(D.fg)} (glicole), più 500 mm c.a. per lo scambiatore:`]));
  doc.cp(`H = (${f0(D.Hfield)} + ${f0(D.Hcont)}) × ${f2(D.fg)} + 500 = ${f0(D.Htot)} mm c.a. = ${f2(D.Htot/1000)} m c.a.`);
  doc.p(V('p4h',[`Si sceglie quindi un circolatore per impianti solari con portata di **${f0(D.G)} l/h (${f3(D.G/1000)} m³/h)** e prevalenza di almeno **${f2(D.Htot/1000)} m c.a.**`,
    `Il circolatore dovrà quindi garantire **${f3(D.G/1000)} m³/h** (${f0(D.G)} l/h) con una prevalenza di almeno **${f2(D.Htot/1000)} m c.a.**`,
    `Dal catalogo si sceglie una pompa per impianti solari capace di **${f0(D.G)} l/h** con almeno **${f2(D.Htot/1000)} m c.a.** di prevalenza.`]));
  // ---------- 5 ----------
  mineP('pompa');
  doc.h1('5. DIMENSIONAMENTO DELLO SCAMBIATORE DI CALORE');
  doc.p(V('p5a',['La potenza specifica di progetto è la potenza captabile e trasferibile al fluido vettore da 1 m² di pannello con insolazione massima. Per pannelli piani con copertura trasparente, come i pannelli scelti, possiamo assumere il valore q = 400 kcal/h per m²; pertanto la potenza termica dello scambiatore a piastre sarà:',
    'Per potenza specifica di progetto si intende il calore che 1 m² di pannello può captare e cedere al fluido con il sole massimo. Per i collettori piani vetrati si assume q = 400 kcal/h per m², quindi la potenza dello scambiatore a piastre risulta:',
    'Lo scambiatore deve trasferire tutto il calore raccolto dai pannelli nelle condizioni migliori. Per pannelli piani con copertura trasparente la potenza specifica vale q = 400 kcal/h per m²; la potenza termica è quindi:']));
  doc.cp(`Q = q × S = 400 kcal/(h·m²) × ${f2(D.Aref)} × ${D.N} pannelli = ${f0(D.Q)} kcal/h = ${f2(D.QkW)} kW`);
  doc.p(V('p5b',['Si ipotizzano le seguenti temperature del circuito solare e del circuito del serbatoio di accumulo:','Per i due circuiti si assumono le temperature riportate nella tabella:','Le temperature di progetto dei due circuiti sono le seguenti:']));
  doc.table([['Circuito','Temperatura di entrata','Temperatura di uscita'],['Circuito solare','50 °C','40 °C'],['Circuito serbatoio','35 °C','45 °C']],{widths:[2,1.4,1.4],w:0.8});
  doc.fig(figHX(D),V('c9',['Scambiatore di calore a piastre: circuito solare e circuito serbatoio','I due circuiti nello scambiatore a piastre','Scambiatore a piastre in controcorrente']),{width:13});
  // ---------- 6 ----------
  mineP('scamb');
  doc.h1('6. DIMENSIONAMENTO DEL VASO DI ESPANSIONE ASSUMENDO CON CRITERIO I PARAMETRI DI PROGETTAZIONE');
  doc.p(V('p6a',['Il volume commerciale del vaso di espansione si determina con la seguente formula:','Per il vaso di espansione si usa la formula:','Il volume nominale del vaso di espansione si calcola con la relazione:']));doc.cp('Vn = Vu × (Pf + 1) / (Pf − Pi)');
  doc.bul(['**Vn** è il valore commerciale in litri del vaso di espansione;','**Pi** è la pressione di riempimento dell’impianto in bar: pressione statica + 0,5 bar;','**Pf** è la pressione finale in bar: pressione di apertura della valvola di sicurezza − 0,5 bar.']);
  doc.p(V('p6b',['**Calcolo del volume utile del vaso di espansione:**','**Volume utile del vaso:**','**Calcolo del volume utile:**']));doc.cp('Vu = (Vc × e + VP) × k');doc.p(V('p6c',['con Vc contenuto di fluido nel circuito solare, e = 0,07 e k = 1,1.','dove Vc è il contenuto di fluido del circuito solare, e = 0,07 il coefficiente di dilatazione e k = 1,1 il coefficiente di sicurezza.','in cui Vc è il liquido contenuto nel circuito solare, e = 0,07 e k = 1,1.']));
  doc.p('**a) Contenuto di liquido nei pannelli solari**');doc.p(V('p6d',[`Un pannello del tipo scelto contiene ${f1(D.P.vol)} l di liquido. Essendo l’impianto costituito da ${D.N} pannelli, il contenuto totale è:`,`Ogni pannello contiene ${f1(D.P.vol)} l; con ${D.N} pannelli si ha:`,`Dalla scheda tecnica ogni collettore contiene ${f1(D.P.vol)} l di fluido, quindi per ${D.N} pannelli:`]));doc.cp(`VP = ${f1(D.P.vol)} × ${D.N} = ${f1(D.VP)} l`);
  doc.p('**b) Contenuto di liquido nei tubi**');doc.p(V('p6e',[`Il tubo scelto ha un diametro interno di ${fmt(D.pipeP.di/1000,4)} m (${f1(D.pipeP.di)} mm). Considerando ${D.Ltot} m di tubo tra andata e ritorno, il contenuto di liquido sarà:`,`Con diametro interno ${f1(D.pipeP.di)} mm (${fmt(D.pipeP.di/1000,4)} m) e ${D.Ltot} m di tubo tra andata e ritorno:`,`Il tubo ha Di = ${fmt(D.pipeP.di/1000,4)} m; per ${D.Ltot} m di circuito primario il liquido contenuto è:`]));
  doc.cp(`π × Di² / 4 × L = 3,14 × ${fmt(D.pipeP.di/1000,4)}² / 4 × ${D.Ltot} = ${fmt(D.Vt/1000,4)} m³ = ${f1(D.Vt)} l`);
  doc.p('**c) Contenuto di liquido nello scambiatore**');doc.p(V('p6f',[`Dalla scheda tecnica dello scambiatore, considerata la sua potenza, si assume un contenuto di liquido di ${f0(D.Vsc)} l (valori tra 24 e 30 l).`,`Per uno scambiatore di questa potenza la scheda tecnica indica 24 ÷ 30 l: si assumono ${f0(D.Vsc)} l.`,`Lo scambiatore contiene, secondo la sua scheda, tra 24 e 30 l di liquido; si considerano ${f0(D.Vsc)} l.`]));
  doc.p(V('p6g',['Il contenuto totale di liquido nel circuito solare primario è:','Sommando i tre contributi si ottiene il contenuto del circuito primario:','Il liquido complessivo del circuito solare vale:']));doc.cp(`Vc = ${f1(D.VP)} + ${f1(D.Vt)} + ${f0(D.Vsc)} = ${f1(D.Vc)} l`);
  doc.cp(`Vu = (${f1(D.Vc)} × 0,07 + ${f1(D.VP)}) × 1,1 = ${f2(D.Vu)} l`);
  doc.p(V('p6h',[`La pressione statica è data dall’altezza del liquido sopra il vaso: circa ${f1(D.Hst)} m, cioè ${f1(D.Hst)} / 10,2 = ${f2(D.Pst)} bar.`,`Tra il vaso e il punto più alto dell’impianto ci sono circa ${f1(D.Hst)} m di dislivello: la pressione statica è ${f1(D.Hst)} / 10,2 = ${f2(D.Pst)} bar.`,`Con un’altezza di circa ${f1(D.Hst)} m sopra il vaso, la pressione statica vale ${f2(D.Pst)} bar (10,2 m c.a. = 1 bar).`]));
  doc.cp(`Pf = ${f0(D.Pvs)} bar − 0,5 bar = ${f1(D.Pf)} bar`);doc.cp(`Pi = ${f2(D.Pst)} bar + 0,5 bar ≈ ${f1(D.Pi)} bar`);doc.cp(`Vn = ${f2(D.Vu)} × (${f1(D.Pf)} + 1) / (${f1(D.Pf)} − ${f1(D.Pi)}) = ${f2(D.Vn)} l`);
  doc.p(V('p6i',[`Il valore calcolato porta alla scelta del vaso di espansione commerciale da **${D.vaso} l**.`,`Si sceglie quindi il vaso di espansione commerciale da **${D.vaso} l**, il primo uguale o superiore al valore calcolato.`,`Tra le taglie in commercio si adotta il vaso da **${D.vaso} l**.`]));
  // ---------- 7 ----------
  doc.h1('7. DIMENSIONAMENTO DELLA VALVOLA DI SICUREZZA');
  doc.p(V('p7a',[`Utilizziamo una valvola di sicurezza con un valore di apertura pari a **${f0(D.Pvs)} bar**; deve essere previsto l’eventuale scarico della miscela antigelo in un contenitore di raccolta, ad esempio una tanica del fluido antigelo: è vietato lo scarico nella rete fognaria.`,
    `La valvola di sicurezza è tarata a **${f0(D.Pvs)} bar**. Lo scarico della miscela antigelo deve finire in un contenitore di raccolta, come una tanica, perché il glicole non può essere scaricato in fognatura.`,
    `Si installa una valvola di sicurezza con pressione di apertura di **${f0(D.Pvs)} bar**, collegata a una tanica di raccolta del fluido antigelo: lo scarico nella rete fognaria è vietato.`]));
  doc.fig(figValve(D),V('c10',['Valvola di sicurezza con tanica di raccolta della miscela antigelo','Valvola di sicurezza e scarico in tanica','Scarico della valvola di sicurezza nella tanica di raccolta']),{width:10.5});
  // ---------- 8 ----------
  mineP('vaso');
  doc.h1('8. DIMENSIONAMENTO DEL SERBATOIO DI ACCUMULO');
  doc.p(V('p8a',['Il volume del serbatoio di accumulo si determina con la seguente formula:','Per il serbatoio di accumulo si usa la regola:','Il volume dell’accumulo si ricava dalla formula:']));doc.cp('V = (50 ÷ 60) × S');doc.p(V('p8b',['dove V è il volume in litri e S è la superficie netta dei pannelli in m².','con V in litri e S superficie netta dei pannelli in m².','in cui S è la superficie netta dei collettori (m²) e V risulta in litri.']));
  doc.cp(`V = ${D.kV} l/m² × ${f2(D.Snet)} m² = ${f0(D.Vcalc)} l`);
  doc.p(V('p8c',[`Si sceglie un ${D.tankName.toLowerCase()} commerciale da **${D.Vtank} l** (${fmt(D.Vtank/1000,2)} m³).`,`Si adotta un ${D.tankName.toLowerCase()} da **${D.Vtank} l**, la prima taglia commerciale sufficiente.`,`Dal catalogo si sceglie un ${D.tankName.toLowerCase()} da **${D.Vtank} l** (${fmt(D.Vtank/1000,2)} m³).`]));
  doc.fig(figTank3(D),D.tankName,{width:9.5});
  // ---------- 9 ----------
  mineP('serb');
  doc.h1('9. SCHEMA DELLA CENTRALE TERMICA DELL’IMPIANTO SOLARE E RELATIVA REGOLAZIONE');
  doc.fig(figCentraleSol(D,{on:true}),V('c11',['Centrale termica dell’impianto solare a circolazione forzata','Schema della centrale termica del circuito solare','Circuito solare a circolazione forzata e suoi componenti']),{width:15});
  photo('cent','Schema della centrale disegnato a mano',13);
  doc.p(V('p9a',['La regolazione del circuito solare viene effettuata mediante l’impiego di un **termoregolatore differenziale**. Tale strumento è costituito da un regolatore che consente di impostare la differenza di temperatura ΔT voluta e da **due sonde** che rilevano la temperatura dei pannelli e del serbatoio di accumulo.',
    'Il circuito solare è comandato da un **termoregolatore differenziale**: sul regolatore si imposta la differenza di temperatura ΔT desiderata, mentre **due sonde** misurano la temperatura dei pannelli e quella del serbatoio.',
    'Per la regolazione si usa un **termoregolatore differenziale**, formato da un regolatore in cui si imposta il ΔT e da **due sonde**, una sui pannelli e una nel serbatoio di accumulo.']));
  doc.p(V('p9b',[`Se tra i pannelli e il serbatoio le sonde registrano una differenza di temperatura superiore al ΔT di taratura del regolatore, scelto pari a **${D.dton} °C** (valori usuali tra 5 e 8 °C), viene attivata la pompa del circuito solare; in caso contrario resta disattivata.`,
    `Quando la temperatura dei pannelli supera quella del serbatoio di più di **${D.dton} °C** (taratura scelta tra 5 e 8 °C) la pompa del circuito solare si accende; altrimenti rimane spenta.`,
    `Il ΔT di taratura è fissato a **${D.dton} °C** (campo usuale 5 ÷ 8 °C): se la differenza misurata dalle sonde è maggiore, la pompa parte; se è minore, resta ferma.`]));
  // ---------- 10 ----------
  mineP('schemi');
  doc.h1('10. SCHEMA DELLA CENTRALE TERMICA DELL’IMPIANTO COMBINATO E LA SUA REGOLAZIONE');
  doc.fig(figCentraleComb(D,{T1:Math.round(50+R()*10),T2:Math.round(27+R()*6)}),V('c12',['Centrale termica dell’impianto combinato','Schema della centrale termica combinata','Impianto combinato: accumuli, scambiatore e caldaia']),{width:15.5});
  doc.num([
    V('n1',['**L’acqua fredda** dall’acquedotto va nell’accumulatore 1 e può andare nella valvola deviatrice dell’idrosanitario.','**L’acqua fredda** proveniente dall’acquedotto entra nell’accumulatore 1 e può raggiungere la valvola deviatrice dell’idrosanitario.','**Dall’acquedotto** l’acqua fredda arriva nell’accumulatore 1; da qui può essere inviata alla valvola deviatrice dell’idrosanitario.']),
    V('n2',['**Nell’accumulatore 1** l’acqua fredda si riscalda a spese del circuito primario del solare.','**Nell’accumulatore 1** l’acqua si scalda grazie al calore del circuito primario solare.','**L’accumulatore 1** riscalda l’acqua con il calore ceduto dal serpentino del circuito solare.']),
    V('n3',['**Consideriamo il ritorno** del riscaldamento a pannelli radianti: la sonda T2 ne misura la temperatura. Il ritorno, essendo freddo, deve prendere calore, direttamente dalla caldaia o dall’accumulatore 1 se questo è caldo per energia solare: se T1 > T2 la valvola deviatrice immette il ritorno nel circuito di recupero dell’energia solare termica. La pompa avvia l’acqua calda dell’accumulatore verso lo scambiatore di calore a piastre, che cede calore al ritorno del pannello radiante.',
      '**Il ritorno** dei pannelli radianti è freddo e la sonda T2 ne misura la temperatura. Il calore può arrivare dalla caldaia oppure dall’accumulatore 1, se il sole lo ha scaldato: quando T1 > T2 la valvola deviatrice manda il ritorno nel circuito di recupero solare, e la pompa porta l’acqua calda dell’accumulatore allo scambiatore a piastre, che riscalda il ritorno.',
      '**Sul ritorno** del riscaldamento a pavimento la sonda T2 rileva la temperatura. Se l’accumulatore 1 è più caldo (T1 > T2), la valvola deviatrice invia il ritorno al circuito di recupero dell’energia solare: la pompa spinge l’acqua calda dell’accumulatore nello scambiatore a piastre, che cede calore al ritorno. Altrimenti il calore viene fornito dalla caldaia.']),
    V('n4',['**Il ritorno del pannello radiante va in caldaia**: qui può prendere calore oppure solo transitare, se la sua temperatura è già quella richiesta. Poi ritorna nel riscaldamento a pannelli radianti.','**Il ritorno passa poi in caldaia**, dove riceve altro calore oppure la attraversa soltanto se è già alla temperatura voluta, e torna ai pannelli radianti.','**Dalla caldaia** il ritorno esce scaldato quanto serve (se è già abbastanza caldo la attraversa e basta) e torna nel circuito a pavimento.']),
    V('n5',['**Nello stesso tempo** l’acqua calda che esce dalla caldaia, spinta dalla pompa del 2° accumulatore azionata dal suo termostato, va a riscaldare l’acqua del servizio idrosanitario, alimentato attraverso la valvola miscelatrice.','**Contemporaneamente** la caldaia, tramite la pompa del 2° accumulatore comandata dal termostato, scalda l’acqua sanitaria, che arriva alle utenze attraverso la valvola miscelatrice.','**In parallelo** l’acqua calda della caldaia, spinta dalla pompa dell’accumulatore 2 quando il termostato lo richiede, scalda l’acqua sanitaria distribuita tramite la valvola miscelatrice.'])]);
  // ---------- 11 ----------
  doc.h1('11. IL SURRISCALDAMENTO NEGLI IMPIANTI SOLARI TERMICI COMBINATI');
  doc.p(V('p11a',['Il surriscaldamento è un fenomeno che si verifica quando l’impianto solare termico riceve più energia solare di quella necessaria per soddisfare il fabbisogno di acqua calda sanitaria (ACS) e di riscaldamento.','Si ha surriscaldamento quando i pannelli ricevono più energia solare di quella richiesta per l’acqua calda sanitaria (ACS) e per il riscaldamento.','Il surriscaldamento si presenta quando il sole fornisce all’impianto più calore di quanto ne serva per l’ACS e per il riscaldamento.']));
  doc.p(V('p11b',['Questo fenomeno può causare un aumento eccessivo della temperatura dell’acqua nei pannelli solari e nei serbatoi di accumulo, con conseguenti aumenti di pressione e possibili problemi ai componenti dell’impianto.','In questi casi la temperatura nei pannelli e negli accumuli sale troppo, la pressione aumenta e i componenti dell’impianto possono danneggiarsi.','Ne derivano temperature troppo alte nei collettori e negli accumuli, aumenti di pressione e sollecitazioni pericolose per i componenti.']));
  doc.fig(figImpianto(D),V('c13',['Impianto solare termico per servizio combinato con gestione del surriscaldamento','L’impianto combinato completo e la protezione dal surriscaldamento','Schema generale dell’impianto solare termico combinato']),{width:14.5});
  doc.p(V('p11c',['**Le principali cause del surriscaldamento sono:**','**Cause del surriscaldamento:**','**Il surriscaldamento è dovuto soprattutto a:**']));
  doc.bul([V('b1',['eccessiva esposizione dei pannelli solari al sole;','forte irraggiamento sui pannelli;','troppo sole sui collettori;']),V('b2',['scarso utilizzo dell’acqua calda sanitaria;','poco consumo di acqua calda sanitaria;','basso prelievo di ACS;']),V('b3',['accumulo già completamente riscaldato;','serbatoio di accumulo già alla massima temperatura;','accumulo già carico di calore;']),V('b4',['mancanza di circolazione del fluido termovettore.','fluido termovettore fermo (pompa spenta o guasta).','assenza di circolazione nel circuito primario.'])]);
  doc.p(V('p11d',['**I sistemi di protezione dal surriscaldamento sono:**','**Sistemi di protezione:**','**Contro il surriscaldamento si usano:**']));
  doc.bul([`**valvola di sicurezza** (${f0(D.Pvs)} bar): ${V('s1',['interviene quando la pressione supera il limite consentito;','scarica quando la pressione supera la taratura;','si apre se la pressione sale oltre il limite;'])}`,`**vaso di espansione** (${D.vaso} l): ${V('s2',['assorbe le variazioni di volume del fluido dovute all’aumento della temperatura;','accoglie la dilatazione del fluido caldo;','compensa l’aumento di volume del liquido quando si scalda;'])}`,`**centralina di controllo**: ${V('s3',['monitora le temperature e gestisce il funzionamento delle pompe;','controlla le temperature e comanda le pompe;','legge le sonde e accende o spegne le pompe;'])}`,`**sistema di raffreddamento**: ${V('s4',['permette di ridurre la temperatura dell’accumulo quando necessario.','abbassa la temperatura dell’accumulo quando serve.','dissipa il calore in eccesso dell’accumulo.'])}`]);
  doc.p(V('p11e',['La gestione del surriscaldamento è fondamentale per garantire il corretto funzionamento, la sicurezza e la durata dell’impianto solare termico combinato. Grazie ai sistemi di protezione è possibile sfruttare l’energia solare riducendo i rischi di temperature e pressioni eccessive.','Gestire correttamente il surriscaldamento significa avere un impianto sicuro, efficiente e duraturo: con queste protezioni l’energia del sole si sfrutta senza rischi di temperature e pressioni troppo alte.','Con i sistemi di protezione descritti l’impianto combinato sfrutta al massimo l’energia solare restando sicuro anche nelle giornate estive più calde, a vantaggio della sua durata.']));
  return doc;
}
