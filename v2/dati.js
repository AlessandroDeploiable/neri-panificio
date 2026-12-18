/* Neri · tutto quello che cambia sta qui.
   Dentro c'è solo quello che sappiamo per certo (foto, Instagram, Google).
   Prezzi, orari completi e tempi di preavviso si aggiungono quando Nadia li conferma:
   un campo vuoto non compare sul sito. */
window.NERI = {
  tel: '051 644 6666',
  telLink: 'tel:+390516446666',
  indirizzo: 'Via Saragozza 85/a',
  cap: '40135 Bologna',
  maps: 'https://maps.google.com/?q=Panificio+Pasticceria+Neri+Via+Saragozza+85a+Bologna',
  instagram: 'https://www.instagram.com/panificio_pasticceria_neri/',
  chiusura: 'Chiudiamo alle 21',

  /* il banco: categorie e voci. prezzo e nota sono facoltativi */
  banco: [
    { id: 'pane', nome: 'Pane', riga: 'Ogni mattina è lì, sugli scaffali dietro il banco. Entri e lo senti dal profumo.',
      foto: 'img/negozio.jpg', pos: 'center 62%', alt: 'Gli scaffali del pane dentro il negozio',
      voci: [{ n: 'Pane' }, { n: 'Grissini' }] },
    { id: 'colazione', nome: 'Colazione', riga: 'Un cannoncino alla crema, un cappuccino e un tavolino sotto il portico. La giornata può cominciare così.',
      foto: 'img/foto/cannoncini.jpg', pos: 'center 40%', alt: 'Cannoncini di sfoglia ripieni di crema',
      voci: [{ n: 'Cannoncini alla crema' }, { n: 'Bomboloni alla crema' }, { n: 'Caffè e cappuccino' }] },
    { id: 'pasticcini', nome: 'Pasticcini', riga: 'Ne prendi uno per assaggiare, poi torni per il vassoio.',
      foto: 'img/foto/mignon.jpg', pos: 'center 30%', alt: 'Mignon alla fragola, al pistacchio e al cioccolato',
      voci: [{ n: 'Mignon assortiti' }, { n: 'Coppette al pistacchio' }, { n: 'Tortine alla frutta candita' }] },
    { id: 'biscotti', nome: 'Biscotti', riga: 'Al cioccolato, alle mandorle, glassati. Uno tira l’altro, quindi prendi direttamente il sacchetto.',
      foto: 'img/foto/mezzelune.jpg', pos: 'center', alt: 'Biscotti di frolla intinti nel cioccolato fondente',
      voci: [{ n: 'Mezzelune al cioccolato' }, { n: 'Biscotti con le righe di cioccolato' }, { n: 'Biscotti alle mandorle', nota: 'in sacchetto' }, { n: 'Biscotti glassati' }] },
    { id: 'torte', nome: 'Torte', riga: 'Qualcuna è già al banco, pronta da portare via. Quella per la tua festa te la facciamo come la vuoi.',
      foto: 'img/foto/crostata.jpg', pos: 'center', alt: 'Crostata di frutta fresca con fragole, arance, kiwi e mirtilli',
      voci: [{ n: 'Crostata di frutta' }, { n: 'Torta al cioccolato' }, { n: 'Cioccolato e amarene' }, { n: 'Tenerina' }, { n: 'Red velvet ai frutti di bosco' }, { n: 'Torta con i fiori' }],
      link: { testo: 'Ordina una torta', href: 'ordina.html' } },
    { id: 'salato', nome: 'Salato', riga: 'Per quando il dolce non ti va. Guarda cosa c’è oggi al banco e scegli.',
      voci: [{ n: 'Rustici' }, { n: 'Pizzette' }, { n: 'Mozzarella in carrozza' }] }
  ],

  /* torte su ordinazione: i gusti (per la pagina torte e per ordina) */
  torte: [
    { id: 'frutta', nome: 'Crostata di frutta', foto: 'img/foto/crostata.jpg', ritaglio: 'img/torta-frutta.webp' },
    { id: 'amarene', nome: 'Cioccolato e amarene', foto: 'img/foto/torta-amarene.jpg', ritaglio: 'img/torta-amarene.webp' },
    { id: 'bosco', nome: 'Red velvet ai frutti di bosco', foto: 'img/foto/red-velvet.jpg', ritaglio: 'img/torta-bosco.webp' },
    { id: 'fiori', nome: 'Torta con i fiori', foto: 'img/torta-fiori.jpg' },
    { id: 'cioccolato', nome: 'Torta al cioccolato', foto: 'img/foto/torta-cioccolato.jpg' }
  ],

  /* lavori fatti (galleria della pagina torte) */
  lavori: [
    { f: 'img/foto/torta-30.jpg', t: 'Il numero, con fiori e frutta' },
    { f: 'img/foto/torta-pallone.jpg', t: 'Un pallone da basket' },
    { f: 'img/foto/torta-quindici.jpg', t: 'Quindici anni, con la scritta' },
    { f: 'img/foto/torta-30-musica.jpg', t: 'Trent’anni e le note' },
    { f: 'img/foto/halloween.jpg', t: 'Halloween' },
    { f: 'img/torta-fiori.jpg', t: 'Fiori veri sulla crema' },
    { f: 'img/cuori.jpg', t: 'Cuori di San Valentino' },
    { f: 'img/foto/red-velvet.jpg', t: 'Red velvet a strati' },
    { f: 'img/foto/torta-natale-ig.jpg', t: 'Natale' }
  ],

  /* le feste dell'anno. m = mesi (0 = gennaio) */
  feste: [
    { n: 'San Valentino', quando: 'Febbraio', m: [1], foto: 'img/cuori.jpg', dolci: ['Cuori con la crema'] },
    { n: 'Festa della donna', quando: '8 marzo', m: [2], foto: 'img/mimose.jpg', dolci: ['Torte mimosa', 'Mimosine'] },
    { n: 'Pasqua', quando: 'Marzo e aprile', m: [2, 3], foto: 'img/colombe.jpg', dolci: ['Colombe'] },
    { n: 'Halloween', quando: 'Ottobre', m: [9], foto: 'img/foto/halloween.jpg', dolci: ['Tortine con ragni, fantasmi e zucche'] },
    { n: 'Natale', quando: 'Dicembre', m: [11], foto: 'img/foto/torta-natale-ig.jpg', dolci: ['Torta al cioccolato con l’agrifoglio'] }
  ],

  /* recensioni vere da Google (testo copiato, non riscritto) */
  google: { voto: '4,1', quante: 106 },
  recensioni: [
    { t: 'Forno pasticceria fantastico!!! Dolci buonissimi e veramente gustosi, vastissima la possibilità di scelta fra torte, biscotti e pasticcini!', chi: 'Riccardo', dolce: 'torta-frutta.webp' },
    { t: 'Posto che per quello che offre dovrebbe avere minimo 5 stelle.', chi: 'Antoine', dolce: 'torta-bosco.webp' },
    { t: 'Pasta e cappuccino squisiti ad un prezzo anche fin troppo giusto.', chi: '', dolce: 'mezzelune.webp' },
    { t: 'Le ragazze che ci lavorano sono sempre super gentili.', chi: 'Isabella', dolce: 'pistacchio.webp' }
  ],

  /* domande frequenti: [gruppo, domanda, risposta] */
  faq: [
    ['Torte', 'Potete scrivere un nome o una dedica sulla torta?', 'Certo, basta dircelo quando ordini.'],
    ['Torte', 'Fate torte a tema o con i numeri?', 'Sì, ne abbiamo fatte con i numeri, a forma di pallone, con i fiori, per Halloween. Portaci un’idea o una foto e ti diciamo cosa si può fare.'],
    ['Torte', 'Come ordino una torta?', 'Chiamaci allo 051 644 6666 o passa al banco. Se vuoi puoi prepararti l’ordine qui sul sito, così al telefono hai già tutto scritto.'],
    ['Negozio', 'Si può fare colazione da voi?', 'Sì, al banco o ai tavolini fuori, sotto il portico. Dentro c’è anche una saletta.'],
    ['Negozio', 'Avete anche il salato?', 'Sì, abbiamo rustici, pizzette e mozzarella in carrozza.'],
    ['Negozio', 'Come so cosa c’è dentro un dolce?', 'Chiedi al banco, ti diciamo ingredienti e allergeni di ogni dolce.']
  ]
};
