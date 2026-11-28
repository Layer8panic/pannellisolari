# Progetto Solare · I.I.S.S. Archimede

Web app che guida passo passo lo studente nel progetto di un impianto a pannelli solari per un servizio combinato (acqua calda sanitaria + riscaldamento a pannelli radianti) e alla fine genera la relazione Word con gli 11 punti richiesti.

## Pubblicazione
L'app è pubblicata con GitHub Pages su https://layer8panic.github.io/pannellisolari/

Funziona anche aprendo `index.html` in locale e resta disponibile senza connessione dopo la prima apertura.

## Struttura
- `index.html` pagina dell'app
- `css/app.css` stile (PC e telefono)
- `js/data.js` tabelle tecniche (Tab. 7A, Legge 10, Tab. 9, coefficienti, glicole, province)
- `js/calc.js` calcoli del progetto
- `js/steps.js` le fasi: verifiche rapide, scheda della fase, calcoli svolti dall'alunno (formula, dati con la fonte, conto), letture in tabella, domande di controllo, spiegazione personale
- `js/tables.js` tabelle da toccare
- `js/figs-*.js` disegni generati sui dati inseriti
- `js/report.js` testo della relazione (11 punti)
- `js/layouts.js` stili di impaginazione che cambiano tra un alunno e l'altro
- `js/docx.js` creazione del file Word
- `js/scheda.js` scheda di allenamento da rifare a mano, con esercizio nuovo e soluzioni
- `js/figs-draw.js` disegno guidato su foglio a quadretti
- `js/app.js` interfaccia e salvataggio dei progressi
- `assets/logo.png` logo dell'istituto

Classe e docente predefiniti: V MAT 2026/2027, LILLO TIROLO (si cambiano in `js/app.js`, oggetto `DEF`).

