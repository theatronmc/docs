---
title: Acquista dal negozio Theatron
description: Imposta l'indirizzo del negozio, collega un workspace, poi acquista, installa e aggiorna oggetti e pacchetti. Spiega rimborsi, recessi e scollegamento.
verifiedAgainst: 9921c9ee1
sidebar:
  order: 6
sourceHash: d83f4786bb54
---

Uno Studio self-hosted può acquistare oggetti e pacchetti dal negozio Theatron e installarli in un workspace. Questa pagina è per gli amministratori che lo configurano.

**Proposto.** Il negozio non è ancora rilasciato. Questa pagina segue la revisione 9921c9ee1 di Core. Il comportamento può ancora cambiare.

## Attiva o disattiva il negozio

L'engine legge l'indirizzo del negozio da `COMMUNITY_STORE_URL` all'avvio.

- Nessuna immagine di release lo imposta. `bun run dev` usa per impostazione predefinita l'indirizzo del negozio Theatron, `https://engine.theatronmc.com`, quindi il negozio è attivo in un checkout locale.
- Per usare un altro negozio con `bun run dev`, definisci `COMMUNITY_STORE_URL` nella tua shell prima di eseguirlo.
- Un valore vuoto (`COMMUNITY_STORE_URL=`) disattiva il negozio, anche con `bun run dev`. Studio mostra allora **Questo engine non ha un negozio** e tutto il resto funziona come prima.
- Per qualsiasi altro deployment, imposta `COMMUNITY_STORE_URL` nell'ambiente dell'engine. Senza, il negozio è disattivato.
- Il valore deve essere un'origine senza percorso. In produzione deve usare HTTPS.

L'engine interroga il negozio solo quando qualcuno apre la pagina **Negozio**. Una richiesta per sfogliare ha otto secondi e il download di un file ne ha 60. Nulla viene ripetuto. Per sfogliare non servono né un account né un collegamento.

## Collega un workspace

Per acquistare serve un collegamento tra il workspace e un workspace pagante su Theatron. Solo gli amministratori del workspace possono collegare. I membri vedono i prezzi, e la pagina dice loro che un amministratore può collegare.

1. Apri **Negozio** in Studio e seleziona **Collega a Theatron**.
2. Studio apre nel browser la pagina di approvazione di Theatron. Accedi al tuo account Theatron.
3. Controlla che la pagina mostri l'indirizzo di Studio, quello che stai usando. Approva solo se hai appena selezionato **Collega a Theatron** su quell'indirizzo.
4. Scegli il workspace che paga. Il selettore compare solo se puoi acquistare per più di un workspace.
5. Approva. Theatron riporta il browser a Studio e Studio mostra **Collegato a** seguito dal nome del workspace.

Durante l'attesa Studio mostra **In attesa di approvazione** con **Continua su Theatron** e **Annulla richiesta**. Finché un amministratore ha la pagina **Negozio** aperta in una scheda visibile, Studio controlla l'approvazione da solo. Una richiesta scade dopo 10 minuti, e Studio dice allora di collegare di nuovo.

Se durante il ritorno devi accedere a Studio, l'approvazione non va persa: Studio conserva il codice di approvazione in quella scheda del browser. Va persa se concludi in una scheda diversa o chiudi la scheda. Studio dice allora che l'approvazione non è arrivata a questa scheda e propone **Annulla richiesta** e **Ricomincia**.

Theatron rifiuta di riportare il browser a un indirizzo di Studio che usa HTTP semplice, a meno che non sia un indirizzo di loopback. L'indirizzo di Studio è il valore di `COMMUNITY_PANEL_ORIGIN`. La credenziale che Theatron rilascia è limitata a un workspace e agli acquisti. Studio non la riceve mai e l'engine la conserva cifrata nel proprio database. Theatron non chiama mai il tuo engine.

## Acquista

Apri un prodotto nel **Negozio** e seleziona **Acquista**. Lo vedono solo gli amministratori di un workspace collegato. Un amministratore di un workspace non collegato vede invece **Collega a Theatron**. I membri di un workspace collegato vedono **Solo gli amministratori possono acquistare.** I membri di un workspace non collegato vedono **Chiedi a un amministratore di collegare questo workspace.**

- Lo scaffale elenca solo oggetti e pacchetti. Un pacchetto compare solo quando contiene soltanto oggetti.
- I prezzi sono in euro e sono prezzi una tantum.
- Paghi sulla pagina di Theatron, su `app.theatronmc.com`. Studio non chiede mai alcun dato di pagamento.
- Accedi con un account che può acquistare per il workspace, spunta la casella della rinuncia al recesso, poi paga.

Studio mostra l'esito quando il browser torna: **Conferma del pagamento…**, **Acquisto completato**, **Pagamento non riuscito**, **Acquisto rimborsato**, **Checkout scaduto** o **Acquisto non trovato**. Quando l'acquisto è pagato ma non si è potuto installare, Studio mostra **Pagato, non installato** con **Riprova**. Un acquisto vale solo dopo che il provider di pagamento di Theatron conferma il pagamento.

### Recesso dopo un acquisto

Gli acquirenti nell'UE hanno 14 giorni dal pagamento per recedere. Per un acquisto self-hosted quel diritto termina quando il tuo engine scarica per la prima volta il contenuto, ed è per questo che il checkout chiede di spuntare la rinuncia. Quando un amministratore torna dal checkout, Studio installa subito l'acquisto, quindi il diritto di solito termina in quel momento.

## Installa

Un amministratore installa ciò che il workspace ha acquistato. Quando un amministratore torna dal checkout, Studio installa senza un clic ogni oggetto posseduto che non è ancora installato. Per installare più tardi, o dopo un errore, seleziona **Installa** sul prodotto. L'engine scarica da Theatron un manifest firmato, lo verifica insieme a ogni file con le chiavi che Theatron pubblica, e installa l'oggetto solo se tutto passa. Un pacchetto installa gli oggetti che conteneva quando è stato acquistato.

L'oggetto installato compare tra gli [oggetti](/it/creating-worlds/items/) del workspace. Continua a funzionare offline e quando il workspace è scollegato. Installare due volte non cambia nulla.

I membri non possono installare. Vedono **Già tuo** su un oggetto non ancora installato, con **Lo installa un amministratore.**, e **Installato** quando lo è.

Quando un'installazione fallisce, Studio mostra **Installazione non riuscita** e non installa nulla. Studio mostra il motivo in una riga, per esempio che il download non ha superato la verifica, che il contenuto richiede uno Studio più recente o che il download non è stato completato. Seleziona **Riprova**.

## Aggiorna

Quando Theatron pubblica una versione più recente di un oggetto installato, Studio mostra **Aggiornamento disponibile**. Nulla si aggiorna da solo. Un amministratore seleziona **Aggiorna alla versione** seguito dal numero di versione, un prodotto alla volta.

- La nuova versione passa le stesse verifiche di un'installazione.
- Un aggiornamento fallito mantiene la versione installata. Studio mostra **Aggiornamento non riuscito**. Gli amministratori vedono anche quale versione resta installata. I membri vedono **Un amministratore può aggiornarlo alla versione** seguito dal numero di versione.
- Un aggiornamento viene scritto per intero o per niente.
- Un aggiornamento mantiene il nome che il tuo workspace ha dato all'oggetto e le modifiche ai campi modificabili, compresa una modifica salvata mentre l'aggiornamento è in corso.
- Se qualcuno continua a modificare l'oggetto durante l'aggiornamento, Studio mostra **Qualcuno ha modificato questo oggetto durante l’aggiornamento. Riprova.**, seguito dalla versione che resta installata. Riprova quando la modifica è finita.

## Spazio di archiviazione dopo gli aggiornamenti

Un aggiornamento può eliminare file che la versione precedente usava, come texture e modelli. Quei file restano nell'archiviazione del workspace. Nulla li elimina.

## Rimborsi e recessi

Studio viene a sapere di un rimborso la prossima volta che controlla nel negozio gli acquisti di questo workspace.

- Un oggetto rimborsato resta installato e continua a funzionare, anche offline. Non riceve aggiornamenti e non si può installare di nuovo.
- Studio mostra **Rimborsato** e lascia disponibile **Acquista**, tranne con un recesso in corso o se Theatron ha rifiutato il collegamento. Acquistare di nuovo l'oggetto toglie il rimborso e riporta gli aggiornamenti.
- Una copia archiviata di un oggetto rimborsato si può ripristinare, perché le copie installate restano tra gli oggetti del workspace.

Un recesso non è un rimborso finché Theatron non lo conclude. Mentre un recesso è in corso, Studio mostra **Recesso in corso** e nessun **Acquista**. L'acquisto resta valido, quindi l'oggetto resta posseduto. Non viene installato né aggiornato nulla finché Theatron non conclude la richiesta, e una copia installata continua a funzionare.

## Già posseduto

Un workspace non può acquistare un prodotto che possiede già. Studio mostra **Questo workspace possiede già questo prodotto.** come notifica, e anche Theatron rifiuta un secondo acquisto. Possedere alcuni oggetti di un pacchetto non impedisce di acquistare il pacchetto. Possedere il pacchetto stesso sì.

## Scollega e ricollega

Seleziona **Scollega** e conferma per smettere di acquistare da Theatron. Theatron revoca la credenziale e l'engine la elimina, mentre ciò che hai installato resta.

Se Theatron non è raggiungibile, l'engine si scollega comunque in locale. Studio mostra allora una notifica: **Scollegato solo qui: Theatron non era raggiungibile. Ricollega per sostituire il vecchio collegamento.** Fino ad allora la credenziale resta valida su Theatron: collega di nuovo lo stesso workspace dallo stesso engine e dallo stesso indirizzo di Studio, e il nuovo collegamento sostituisce la credenziale precedente e la revoca.

Mentre il workspace non è collegato, Studio dice **Gli oggetti installati continuano a funzionare. Collega per aggiornarli.** Se Theatron rifiuta il collegamento, Studio dice **Theatron ha rifiutato questo collegamento. Scollega e collega di nuovo.**

Se colleghi l'engine a un altro workspace Theatron, ciò che è installato resta. Il nuovo workspace non possiede nulla di quegli oggetti, quindi non ricevono aggiornamenti. L'engine non viene a sapere dei rimborsi del vecchio workspace.

## Quando il negozio non è raggiungibile

Studio dice **Impossibile raggiungere Theatron.** Il resto di Studio continua a funzionare, e gli oggetti installati pure. Installazioni e aggiornamenti aspettano che il negozio risponda di nuovo. Se il negozio risponde in un modo che questa versione di Studio non riesce a leggere, aggiorna Studio.

## Ruota la chiave JWT

L'engine cifra la credenziale del negozio con una chiave derivata dalla sua chiave privata JWT. Se sostituisci quella chiave privata, l'engine non riesce più a leggere il collegamento salvato, ma Studio mostra ancora il workspace come collegato. Quando l'engine usa il collegamento, la libreria segnala il collegamento come rifiutato e Studio dice **Theatron ha rifiutato questo collegamento. Scollega e collega di nuovo.**

Seleziona **Scollega**, poi collega di nuovo come amministratore. L'engine non riesce a leggere la vecchia credenziale, quindi non può contattare Theatron per revocarla, e Studio mostra una notifica, **Scollegato solo qui: Theatron non era raggiungibile. Ricollega per sostituire il vecchio collegamento.** Collegare di nuovo lo stesso workspace dallo stesso engine e dallo stesso indirizzo di Studio sostituisce la vecchia credenziale e la revoca.

## Prossimi passi

- [Servizi locali](/it/self-hosting/configuration/) elenca le porte e il comando che avvia ogni servizio.
- [Oggetti personalizzati](/it/creating-worlds/items/) mostra come modificare un oggetto una volta installato.
