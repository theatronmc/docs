---
title: Acquista dal negozio Theatron
description: Imposta l'indirizzo del negozio, collega un workspace, poi acquista, installa e aggiorna oggetti e pacchetti. Spiega rimborsi, recessi e scollegamento.
verifiedAgainst: 62db053
sidebar:
  order: 6
sourceHash: daedec7453e6
---

Uno Studio self-hosted può acquistare oggetti e pacchetti dal negozio Theatron e installarli in un workspace. Questa pagina è per gli amministratori che lo configurano.

**Proposto.** Il negozio non è ancora rilasciato. Questa pagina segue la revisione 62db053 di Core, più recente di quella usata dalle altre guide di self-hosting. Il comportamento può ancora cambiare.

## Attiva o disattiva il negozio

L'engine legge l'indirizzo del negozio da `COMMUNITY_STORE_URL` all'avvio.

- Una release Community lo include impostato su `https://engine.theatronmc.com`, quindi il negozio è attivo per impostazione predefinita.
- Il valore deve essere un'origine senza percorso. In produzione deve usare HTTPS.
- Un valore vuoto (`COMMUNITY_STORE_URL=`) disattiva il negozio. Studio mostra allora **Questo engine non ha un negozio** e tutto il resto funziona come prima.
- Lo script `bun run dev` lascia l'indirizzo non impostato. Se vuoi il negozio in un checkout locale, impostalo nell'ambiente dell'engine prima di avviarlo.

L'engine interroga il negozio solo quando qualcuno apre la pagina **Negozio**. Ogni richiesta ha otto secondi e non viene ripetuta. Per sfogliare non servono né un account né un collegamento.

## Collega un workspace

Per acquistare serve un collegamento tra il workspace e un workspace pagante su Theatron. Solo gli amministratori del workspace possono collegare. I membri vedono i prezzi, e la pagina dice loro che un amministratore può collegare.

1. Apri **Negozio** in Studio e seleziona **Collega a Theatron**.
2. Studio apre nel browser la pagina di approvazione di Theatron. Accedi al tuo account Theatron.
3. Controlla che la pagina mostri come titolo l'indirizzo del tuo engine. Approva solo se hai appena selezionato **Collega** su quell'indirizzo.
4. Scegli il workspace che paga. Il selettore compare solo se puoi acquistare per più di un workspace.
5. Approva. Theatron riporta il browser al tuo engine e Studio mostra **Collegato a** seguito dal nome del workspace.

Durante l'attesa Studio mostra **In attesa di approvazione su Theatron** con **Continua su Theatron**, **Controlla di nuovo** e **Annulla**. Una richiesta scade dopo 10 minuti, e Studio dice allora di collegare di nuovo.

Se hai dovuto accedere durante il ritorno, l'approvazione può andare persa. Studio dice allora che il codice non è arrivato alla pagina e propone **Ricomincia**.

Theatron rifiuta un indirizzo che usa HTTP semplice, a meno che non sia un indirizzo di loopback. La credenziale che Theatron rilascia è limitata a un workspace e agli acquisti. Studio non la riceve mai e l'engine la conserva cifrata nel proprio database. Theatron non chiama mai il tuo engine.

## Acquista

Apri un prodotto nel **Negozio** e seleziona **Acquista**. Lo vedono solo gli amministratori di un workspace collegato. Tutti gli altri vedono perché non possono, per esempio **Collega questo workspace a Theatron per acquistare.** o **Solo gli amministratori possono acquistare per questo workspace.**

- Lo scaffale elenca solo oggetti e pacchetti. Un pacchetto compare solo quando contiene soltanto oggetti.
- I prezzi sono in euro e sono prezzi una tantum.
- Paghi sulla pagina di Theatron, su `app.theatronmc.com`. Studio non chiede mai alcun dato di pagamento.
- Accedi con un account che può acquistare per il workspace, spunta la casella della rinuncia al recesso, poi paga come per un acquisto su Theatron Cloud.

Studio mostra l'esito quando il browser torna: **In attesa che Theatron confermi il pagamento**, **Acquisto completato**, **Il pagamento non è andato a buon fine** o **Questo checkout è scaduto**. Un acquisto vale solo dopo che il provider di pagamento di Theatron conferma il pagamento.

### Recesso dopo un acquisto

Gli acquirenti nell'UE hanno 14 giorni dal pagamento per recedere. Per un acquisto self-hosted quel diritto termina quando il tuo engine scarica per la prima volta il contenuto, ed è per questo che il checkout chiede di spuntare la rinuncia. Studio installa un acquisto pagato quando ci torni, quindi il diritto di solito termina in quel momento.

## Installa

Un amministratore installa ciò che il workspace ha acquistato. Seleziona **Installa** sul prodotto. L'engine scarica da Theatron un manifest firmato, lo verifica insieme a ogni file con le chiavi che Theatron pubblica, e installa l'oggetto solo se tutto passa. Un pacchetto installa gli oggetti che conteneva quando è stato acquistato.

L'oggetto installato compare tra gli [oggetti](/it/creating-worlds/items/) del workspace. Continua a funzionare offline e quando il workspace è scollegato. Installare due volte non cambia nulla.

I membri vedono **Installato** e **Già tuo** ma non possono installare: **Un amministratore installa ciò che questo workspace acquista.**

Quando un'installazione fallisce, Studio mostra **Installazione non riuscita** e non installa nulla. Il motivo comincia con "Non è stato installato nulla:", per esempio che il download non ha superato la verifica, che il contenuto non funziona con questa versione di Studio o che il download non è stato completato. Seleziona **Riprova**.

## Aggiorna

Quando Theatron pubblica una versione più recente di un oggetto installato, Studio mostra **Aggiornamento disponibile**. Nulla si aggiorna da solo. Un amministratore seleziona **Aggiorna alla versione** seguito dal numero di versione, un prodotto alla volta.

- La nuova versione passa le stesse verifiche di un'installazione.
- Un aggiornamento fallito mantiene la versione installata. Studio mostra **Aggiornamento non riuscito** e dice quale versione resta installata.
- Un aggiornamento viene scritto per intero o per niente.
- Un aggiornamento mantiene il nome che il tuo workspace ha dato all'oggetto e le modifiche ai campi modificabili, compresa una modifica salvata mentre l'aggiornamento è in corso.
- Se qualcuno continua a modificare l'oggetto durante l'aggiornamento, l'aggiornamento viene rifiutato perché modificato nel frattempo: **Non è stato installato nulla: qualcuno ha modificato questo oggetto durante l’aggiornamento. Riprova.** Riprova quando la modifica è finita.

## Spazio di archiviazione dopo gli aggiornamenti

Un aggiornamento può eliminare file che la versione precedente usava, come texture e modelli. Quei file restano nell'archiviazione del workspace. Nulla li elimina.

## Rimborsi e recessi

Studio viene a sapere di un rimborso la prossima volta che controlla nel negozio gli acquisti di questo workspace.

- Un oggetto rimborsato resta installato e continua a funzionare, anche offline. Non riceve aggiornamenti e non si può installare di nuovo.
- Studio mostra **Rimborsato** e lascia disponibile **Acquista**. Acquistare di nuovo l'oggetto toglie il rimborso e riporta gli aggiornamenti.
- Una copia archiviata di un oggetto rimborsato si può ripristinare, perché le copie installate restano tra gli oggetti del workspace.

Un recesso non è un rimborso finché Theatron non lo conclude. Mentre un recesso è in corso, Studio mostra **Recesso in corso** e nessun **Acquista**. L'acquisto resta valido, quindi l'oggetto resta posseduto. Non viene installato né aggiornato nulla finché Theatron non conclude la richiesta, e una copia installata continua a funzionare.

## Già posseduto

Un workspace non può acquistare un prodotto che possiede già. Studio mostra **Questo workspace possiede già questo prodotto.** e anche Theatron rifiuta un secondo acquisto. Possedere alcuni oggetti di un pacchetto non impedisce di acquistare il pacchetto. Possedere il pacchetto stesso sì.

## Scollega e ricollega

Seleziona **Scollega** e conferma per smettere di acquistare da Theatron. Theatron revoca la credenziale e l'engine la elimina, mentre ciò che hai installato resta.

Se Theatron non è raggiungibile, l'engine si scollega comunque in locale. Studio dice allora: **Scollegato qui, ma Theatron non era raggiungibile. Revoca il collegamento anche su Theatron.** Il collegamento resta valido su Theatron finché un proprietario del workspace non lo revoca lì.

Mentre il workspace non è collegato, Studio dice che gli oggetti installati restano e continuano a funzionare, e di collegare per aggiornare o reinstallare. Se Theatron non accetta più il collegamento, Studio dice di scollegare e collegare di nuovo.

Se colleghi l'engine a un altro workspace Theatron, ciò che è installato resta. Il nuovo workspace non possiede nulla di quegli oggetti, quindi non ricevono aggiornamenti. L'engine non viene a sapere dei rimborsi del vecchio workspace.

## Quando il negozio non è raggiungibile

Studio dice **Impossibile raggiungere Theatron.** Il resto di Studio continua a funzionare, e gli oggetti installati pure. Installazioni e aggiornamenti aspettano che il negozio risponda di nuovo. Se il negozio risponde in un modo che questa versione di Studio non riesce a leggere, aggiorna Studio.

## Ruota la chiave JWT

L'engine cifra la credenziale del negozio con una chiave derivata dalla sua chiave privata JWT. Se sostituisci quella chiave privata, l'engine non riesce più a leggere il collegamento salvato, e quindi si scollega. Seleziona **Scollega**, poi collega di nuovo come amministratore.

## Prossimi passi

- [Servizi locali](/it/self-hosting/configuration/) elenca le porte e il comando che avvia ogni servizio.
- [Oggetti personalizzati](/it/creating-worlds/items/) mostra come modificare un oggetto una volta installato.
