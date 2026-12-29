# Changelog

Every release of Apprua, newest first. Each section is also the text of the release on GitHub.
The version numbers follow [semantic versioning](https://semver.org): only a new major version (2.0) can change how things work; minor and patch versions (1.1, 1.0.1) keep it.

## [1.1.3]

**English**

A fix for apps that are paused and turned back on. If you come from 1.1.1 or earlier, read the notes of 1.1.2 too: it is a security release.

- A paused app always comes back with the last version that worked. Before, when the newest publication had failed, pausing the app and turning it back on built that newest code again, and the app stayed off until a good version was published. The same after bringing back a copy, and when the failed publication had changed the kind of app (a site that becomes an app with a Dockerfile).

**Italiano**

Una correzione per le app messe in pausa e riaccese. Se arrivi dalla 1.1.1 o da una versione precedente, leggi anche le note della 1.1.2: è una versione di sicurezza.

- Un'app in pausa si riaccende sempre con l'ultima versione che funzionava. Prima, se l'ultima pubblicazione era fallita, mettere in pausa l'app e riaccenderla ricostruiva quel codice, e l'app restava spenta finché non si pubblicava una versione buona. Lo stesso dopo il ripristino di una copia, e quando la pubblicazione fallita aveva cambiato il tipo di app (un sito che diventa un'app con un Dockerfile).

## [1.1.2]

**English**

A security release: the engine and the libraries. Updating is recommended for every installation: run the installer again, as for any update (it keeps apps and data).

- The engine moves from Coolify 4.7.6 to **Coolify 4.7.13**, which updates the programs inside it: nginx 1.31.9 to 1.31.11 (the nginx advisories of December 2026), PHP 8.4.28 to 8.4.29 and Node.js 24.22.3 to 24.24.0. Apprua keeps Coolify's own automatic updates off, so the installer of this version is what brings them.
- **Sites with only HTML pages published before 15 December 2026:** publish them again once: ask the AI app to do it. They get the newest web server, nginx 1.31.11, which fixes a problem in how requests are read (CVE-2026-137663) that is not limited to HTTP/2 or TLS.
- The library that opens the archives of the apps (`tar`) moves from 7.5.22 to 8.2.3, which closes a long list of known problems. Apprua already refused links and paths outside the folder in what people publish; now the connector also leaves out links when it downloads the code of an app.
- The other libraries are at their newest compatible version, with no known problem reported by `npm audit`.
- **The connector now needs Node.js 22 or newer** (it was 20, which no longer gets security updates). With an older one it stops and says so. If your AI app starts the connector with `npx`, check with `node --version`.
- The installer no longer stops without a message in a Linux of Windows (WSL) where no old network rule has to be removed.

**Italiano**

Una versione di sicurezza: il motore e le librerie. Si consiglia di aggiornare ogni installazione: rilancia l'installer, come per ogni aggiornamento (app e dati restano).

- Il motore passa da Coolify 4.7.6 a **Coolify 4.7.13**, che aggiorna i programmi al suo interno: nginx da 1.31.9 a 1.31.11 (gli avvisi di nginx di dicembre 2026), PHP da 8.4.28 a 8.4.29 e Node.js da 24.22.3 a 24.24.0. Apprua tiene spenti gli aggiornamenti automatici di Coolify, quindi è l'installer di questa versione a portarli.
- **Siti con sole pagine HTML pubblicati prima del 15 dicembre 2026:** pubblicali di nuovo una volta: basta chiederlo all'app AI. Ricevono il server web più recente, nginx 1.31.11, che corregge un problema nella lettura delle richieste (CVE-2026-137663) non limitato a HTTP/2 o TLS.
- La libreria che apre gli archivi delle app (`tar`) passa dalla 7.5.22 alla 8.2.3, che chiude un lungo elenco di problemi noti. Apprua rifiutava già i collegamenti e i percorsi fuori dalla cartella in ciò che si pubblica; ora anche il connettore lascia fuori i collegamenti quando scarica il codice di un'app.
- Le altre librerie sono alla versione compatibile più recente, senza problemi noti segnalati da `npm audit`.
- **Il connettore ora richiede Node.js 22 o più recente** (prima 20, che non riceve più aggiornamenti di sicurezza). Con una versione più vecchia si ferma e lo dice. Se la tua app AI avvia il connettore con `npx`, controlla con `node --version`.
- L'installer non si ferma più senza messaggio in un Linux di Windows (WSL) dove non c'è nessuna vecchia regola di rete da togliere.

## [1.1.1]

**English**

A security release for the engine. Updating is recommended for every installation: run the installer again, as for any update (it keeps apps and data).

- The engine moves from Coolify 4.6.0 to **Coolify 4.7.6**, which updates the programs inside it: nginx 1.31.8 to 1.31.9 (the nginx advisories of 18 November 2026), PHP 8.4.27 to 8.4.28 and Node.js 24.22.1 to 24.22.3. Apprua keeps Coolify's own automatic updates off, so the installer of this version is what brings them. In Apprua the panel of Coolify answers only on the machine itself and speaks plain HTTP/1.1, without HTTP/2.
- A static site (only HTML pages) is built again at every publication, so it always gets the newest web server image (`nginx:alpine`). Before, publishing the same files again kept the old image. **Sites with only HTML pages published before 18 November 2026:** publish them again once: ask the AI app to do it. They sit behind the proxy, which talks to them in plain HTTP/1.1, so the HTTP/2 and TLS issues of nginx did not reach them from the network.

**Italiano**

Una versione di sicurezza per il motore. Si consiglia di aggiornare ogni installazione: rilancia l'installer, come per ogni aggiornamento (app e dati restano).

- Il motore passa da Coolify 4.6.0 a **Coolify 4.7.6**, che aggiorna i programmi al suo interno: nginx da 1.31.8 a 1.31.9 (gli avvisi di nginx del 18 novembre 2026), PHP da 8.4.27 a 8.4.28 e Node.js da 24.22.1 a 24.22.3. Apprua tiene spenti gli aggiornamenti automatici di Coolify, quindi è l'installer di questa versione a portarli. In Apprua il pannello di Coolify risponde solo sulla macchina stessa e parla HTTP/1.1 semplice, senza HTTP/2.
- Un sito statico (solo pagine HTML) viene costruito di nuovo a ogni pubblicazione, così prende sempre l'immagine più recente del server web (`nginx:alpine`). Prima, pubblicare di nuovo gli stessi file teneva l'immagine vecchia. **Siti con sole pagine HTML pubblicati prima del 18 novembre 2026:** pubblicali di nuovo una volta: basta chiederlo all'app AI. Stanno dietro al proxy, che parla con loro in HTTP/1.1 semplice, quindi i problemi di nginx con HTTP/2 e TLS non li raggiungevano dalla rete.

## [1.1.0]

**English**

Apps can now know who is using them, and the rest of the security review of 10 November is done. Updating is recommended for every installation: run the installer again, as for any update (it keeps apps and data).

New

- **The app knows who is using it.** When the sign-in in front of the apps lets a request through, the app receives the email, the name and the role of the person (`X-Apprua-User`, `X-Apprua-User-Name`, `X-Apprua-Role`), so an app where several people change the same data can write "changed by", warn when two people change the same entry, or show who else is editing. The proxy removes these headers when a browser sends them. Every app also gets its own key (`APPRUA_APP_KEY`, set at every publication, and the header `X-Apprua-Key`): an app trusts the names only when the two match, so another app on the same machine cannot pass for someone else. The connector tells the AI to use them instead of building a login. An app published before 1.1 gets its key at its next publication. Details: [Who is using an app](docs/configuration.md#who-is-using-an-app). Asked by the first person who tried Apprua outside the project.

Security

- The limits on sign-in attempts and on "forgot your password?" can no longer be dodged from inside: only the engine's proxy may say which address a request came from. Before, an app or a build on the same machine could talk to Apprua directly with a new made-up address at every attempt.
- The check on publications knows more kinds of keys (Stripe, GitLab, npm, SendGrid, Hugging Face, temporary AWS keys, PGP private keys, `.ppk`, `.netrc`, `.pypirc`, `.git-credentials`). The connector stops files that are keys by their name (`*.pem`, `*.key`, `id_rsa`, `credentials.json` and the like) before anything leaves the PC.
- The Apprua container runs without system powers (`--cap-drop ALL`, `no-new-privileges`); the engine token, the setup code and the first password reach Docker in a file only root can read, no longer on the command line.
- The installer of a release takes the image of Apprua by its fingerprint; the server guides show how to check the downloaded archive with `SHA256SUMS.txt`. Coolify's install script is downloaded whole before it runs, with a notice that it comes from Coolify's site and its fingerprint on the screen.
- The portal sends `X-Content-Type-Options` and `Referrer-Policy`.

Windows

- A user folder with an apostrophe (for example `C:\Users\D'Angelo`) no longer breaks the installation.
- A `.wslconfig` that already has its own settings gets only the ones it misses; your settings stay, and removing Apprua takes away only its own lines.
- Opening Apprua to the local network and closing it again touches only the port forwardings Apprua added; the firewall rule accepts only the local subnet and the private address ranges; the address of the PC is taken from its network card before a VPN.
- Copies get a fingerprint file (`.sha256`) next to them, and bringing a copy back refuses one that was damaged or changed. The guide says that copies are not encrypted.
- A PC with too little memory is told at the first step, before anything is downloaded; a terminal opened as administrator with another account stops with an explanation instead of installing Apprua in that account.
- The setup code is shown again at the very end of the installer, where it is seen, until the first account is created. The first-run page also says how to read it again when the window was closed (on a server too).

Servers

- The installer warns when memory or disk are below what the guide asks for, and when "local network" is chosen on a machine with a public address.

Texts and releases

- `SECURITY.md` lists more known limits: what is downloaded and not checked during an installation, the Linux of Windows that runs as root and sees the files of the user, the image started by hand without a setup code.
- Every change is checked on GitHub with shellcheck on the installers and `npm audit`; the release workflow publishes the GitHub release before npm, keeps no git credentials and no cache of libraries.

**Italiano**

Le app ora possono sapere chi le usa, e il resto della revisione di sicurezza del 10 novembre è fatto. Si consiglia di aggiornare ogni installazione: rilancia l'installer, come per ogni aggiornamento (tiene app e dati).

Novità

- **L'app sa chi la usa.** Quando l'accesso davanti alle app lascia passare una richiesta, l'app riceve email, nome e ruolo della persona (`X-Apprua-User`, `X-Apprua-User-Name`, `X-Apprua-Role`): un'app dove più persone cambiano gli stessi dati può scrivere "modificato da", avvisare quando due persone cambiano la stessa voce, o mostrare chi altro sta modificando. Il proxy toglie questi dati quando li manda un browser. Ogni app ha anche una sua chiave (`APPRUA_APP_KEY`, messa a ogni pubblicazione, e l'intestazione `X-Apprua-Key`): l'app si fida dei nomi solo se le due corrispondono, così un'altra app sulla stessa macchina non può spacciarsi per qualcun altro. Il connettore dice all'AI di usarli invece di costruire un login. Un'app pubblicata prima della 1.1 riceve la sua chiave alla pubblicazione successiva. Dettagli: [Who is using an app](docs/configuration.md#who-is-using-an-app). Chiesto dalla prima persona che ha provato Apprua fuori dal progetto.

Sicurezza

- I limiti ai tentativi di accesso e a "password dimenticata" non si aggirano più dall'interno: solo il proxy del motore può dire da quale indirizzo arriva una richiesta. Prima un'app o una build sulla stessa macchina poteva parlare direttamente con Apprua con un indirizzo inventato diverso a ogni tentativo.
- Il controllo sulle pubblicazioni riconosce più tipi di chiavi (Stripe, GitLab, npm, SendGrid, Hugging Face, chiavi AWS temporanee, chiavi private PGP, `.ppk`, `.netrc`, `.pypirc`, `.git-credentials`). Il connettore ferma i file che sono chiavi già dal nome (`*.pem`, `*.key`, `id_rsa`, `credentials.json` e simili) prima che qualcosa lasci il PC.
- Il contenitore di Apprua gira senza privilegi di sistema (`--cap-drop ALL`, `no-new-privileges`); il token del motore, il codice di configurazione e la prima password arrivano a Docker in un file che solo root legge, non più sulla riga di comando.
- L'installer di una release scarica l'immagine di Apprua con la sua impronta; le guide per il server mostrano come controllare l'archivio scaricato con `SHA256SUMS.txt`. Lo script di installazione di Coolify viene scaricato intero prima di eseguirlo, con un avviso che viene dal sito di Coolify e la sua impronta sullo schermo.
- Il portale manda `X-Content-Type-Options` e `Referrer-Policy`.

Windows

- Una cartella utente con un apostrofo (per esempio `C:\Users\D'Angelo`) non rompe più l'installazione.
- Un `.wslconfig` che ha già le sue impostazioni riceve solo quelle che mancano; le tue restano, e togliere Apprua toglie solo le sue righe.
- Aprire Apprua alla rete locale e richiuderla tocca solo gli inoltri delle porte aggiunti da Apprua; la regola del firewall accetta solo la sottorete locale e gli indirizzi privati; l'indirizzo del PC viene preso dalla sua scheda di rete prima di una VPN.
- Le copie hanno accanto un file con l'impronta (`.sha256`), e il ripristino rifiuta una copia danneggiata o cambiata. La guida dice che le copie non sono cifrate.
- Un PC con poca memoria lo sa al primo passo, prima di scaricare qualcosa; un terminale aperto come amministratore con un altro account si ferma con una spiegazione invece di installare Apprua in quell'account.
- Il codice di configurazione viene ripetuto alla fine dell'installer, dove si vede, finché non si crea il primo account. La pagina della prima configurazione dice anche come rileggerlo se la finestra è stata chiusa (anche su un server).

Server

- L'installer avvisa quando memoria o disco sono sotto quanto chiede la guida, e quando "rete locale" è scelta su una macchina con un indirizzo pubblico.

Testi e rilasci

- `SECURITY.md` elenca più limiti noti: cosa viene scaricato senza controllo durante un'installazione, il Linux di Windows che gira come root e vede i file dell'utente, l'immagine avviata a mano senza codice di configurazione.
- Ogni modifica viene controllata su GitHub con shellcheck sugli installer e `npm audit`; il lavoro di rilascio pubblica la release su GitHub prima di npm, non lascia credenziali git e non usa la cache delle librerie.

## [1.0.1]

**English**

A security release. Updating is recommended for every installation, and needed where more than one person publishes.

- An archive with a `.git` folder or file inside it is refused, at any depth. Before, a person with a personal key could send an archive made by hand, with a git repository hidden in a subfolder: at the next publication of that app, git obeyed the settings of that repository and ran a command inside Apprua, with access to its data and to the engine. The connector never sends `.git`, so the apps published from an AI app are not affected. Found by an audit of the public code.
- A request with an address that cannot be read (for example `//`) no longer stops the server: it gets an answer. It could be sent only from the machine itself or during a build, not from the network. The same for a body that the internal git server refuses.
- The connector no longer trusts the name and the version written in `.apprua.json` when they do not look like real ones: a downloaded project could bring a file that sent "update this app" to another address of the portal.
- A password that was lost also ends the personal key: after the "forgot your password?" link, or a new password given by an administrator, the person creates a new key and puts it in the AI app. A password changed in "Your account" keeps the key.
- Texts: the README and the server guide say what the check on publications finds (keys in the common formats, private keys, `.env` files) and no longer promise that it finds passwords; the server guide says how to update without ending up in a folder inside the folder, and that the installer builds from the code when the download of the image fails; the configuration page says when the setup code is set.
- The connector on npm is published from GitHub, with provenance, and carries its name for the MCP registry.

**Italiano**

Una versione di sicurezza. Si consiglia di aggiornare ogni installazione; è necessario dove pubblica più di una persona.

- Un archivio con dentro una cartella o un file `.git` viene rifiutato, a qualsiasi profondità. Prima, una persona con una chiave personale poteva mandare un archivio costruito a mano, con un repository git nascosto in una sottocartella: alla pubblicazione successiva di quell'app, git seguiva le impostazioni di quel repository ed eseguiva un comando dentro Apprua, con accesso ai suoi dati e al motore. Il connettore non manda mai `.git`, quindi le app pubblicate da un'app AI non sono toccate. Trovato da una verifica del codice pubblico.
- Una richiesta con un indirizzo che non si può leggere (per esempio `//`) non ferma più il server: riceve una risposta. Si poteva mandare solo dalla macchina stessa o durante una build, non dalla rete. Lo stesso per un contenuto che il server git interno rifiuta.
- Il connettore non si fida più del nome e della versione scritti in `.apprua.json` quando non somigliano a quelli veri: un progetto scaricato poteva portare un file che mandava "aggiorna questa app" a un altro indirizzo del portale.
- Una password persa chiude anche la chiave personale: dopo il link "password dimenticata", o una nuova password data da un amministratore, la persona crea una nuova chiave e la mette nell'app AI. Una password cambiata in "Il tuo account" lascia la chiave com'è.
- Testi: il README e la guida per il server dicono che cosa trova il controllo sulle pubblicazioni (chiavi nei formati comuni, chiavi private, file `.env`) e non promettono più che trovi le password; la guida per il server dice come aggiornare senza finire in una cartella dentro la cartella, e che l'installer costruisce dal codice quando il download dell'immagine non riesce; la pagina della configurazione dice quando viene impostato il codice di configurazione.
- Il connettore su npm è pubblicato da GitHub, con provenienza, e porta il suo nome per il registro MCP.

## [1.0.0]

**English**

The first public release, after a full security review. Updating is recommended for every installation.

- New installations work again: since 1.0.0-rc.1, installing Apprua on a PC or a server where it had never been stopped with no message at "Connecting Apprua to Coolify" (updates were not affected).
- Windows: "Uninstall" in Settings > Apps keeps its window open when something goes wrong, so the message can be read, writes what it shows to `%TEMP%\apprua-uninstall.log`, and is no longer stopped by a notice of WSL. The installer stops with an explanation when it is started from inside an app that keeps the files it writes in a private copy (some apps from the Microsoft Store, for example an AI app that runs commands for you): there the icons, the start at sign-in and "Uninstall" would not work. It says to open it from a normal PowerShell window instead.
- A final review, of 1.0.0-rc.4, found more, now fixed: a Dockerfile could still bring labels for the proxy by hiding them in a continued line (a comment, a space or an empty line inside it, or a word split in two); the check now reads the lines the way Docker does. A server copy, also the nightly one, could stop with no message when the engine knew the volume of an app that Docker had never created (an app whose first build failed). The installer no longer suggests removing everything without a copy when it finds another first user in Coolify, starts a Coolify that is there but stopped instead of installing over it, and keeps working when the administrator of Apprua's own Coolify changed their email. On a minimal Debian server the installer adds iptables first, so the engine's panel is closed before the engine exists. A full copy is refused on a server whose Coolify also holds other projects. A paused app is no longer started by "restart" (it said paused while running). The "forgot your password?" email no longer goes in copy to the administrator, and very long emails are refused there too. After a restart the guard sees every app at once, no longer up to a minute later.
- Licenses: the connector carries the licenses of the libraries inside it (at the end of its file, and in `THIRD_PARTY_LICENSES.txt` in the npm package); the npm package has its README and license; the Claude Desktop extension and the downloads of the portal carry the license; `THIRD_PARTY_NOTICES.md` lists the open source work Apprua includes (libraries, fonts, icons). The release archives hold all the pages the README and the guides link to.
- Texts: three commands in the guides had lost their backslashes; publishing takes a few minutes, not a few seconds; the icon next to the clock is described as it is; SECURITY.md says how version 1.0.0 of the connector is published and what Apprua contacts outside the machine; the README says that apps published with Apprua do not fall under its license; TRADEMARKS.md tells the brand from the pictures that ship with the code; the contributor agreement is no longer marked as a draft.
- Privacy: a new page of the guide for whoever runs Apprua for other people says what Apprua keeps, where, for how long, who can see it and what leaves the machine. A new command removes an account when the person asks (`sudo bash install/remove-account.sh <email>`): the account goes and its email in the history is replaced by a random label. The request log of the portal is kept to at most 5 files of 10 MB.
- The contributor agreement follows the structure of the Apache individual agreement, gives the right to relicense contributions only to the maintainer (everyone else receives them under the AGPL), has a version number tied to the signatures, and can pass to a successor of the project. TRADEMARKS.md no longer adds limits to the AGPL on the pictures: its rules cover only the name and logo used as a brand.
- The sign-in in front of the apps no longer shares the portal's session with the apps. Before, on a local network or on the internet, an app could read the session of the people who opened it and act as them on the portal. Now the portal's cookie stays on the portal, and each app gets its own cookie, valid only for itself. Everyone signs in once more after the update.
- An app can no longer bring its own instructions for the proxy (labels in the Dockerfile, also from the image it starts from), which could take the portal's address.
- The engine's panel is closed on IPv6 too, and from before the engine is installed (an internet server was open to the first visitor for a few minutes).
- Apps run without raw network access, cannot reach the cloud metadata service, and the engine's builds cannot open the apps directly.
- AI apps install the connector from npm at the exact version of the server, no longer from the server. The connector refuses folders that are not a project (the home folder, a drive, folders of keys) and never sends the PC's keys and credentials.
- Sign-in: guessing passwords is limited, and many sign-ins at once no longer slow down the apps. The portal cannot be shown inside another page. A new password also ends any "forgot your password?" link.
- Server copies have a fingerprint checked before a restore, a restore takes back only Apprua's folders, and the nightly copy runs from a script only root can change. After every copy (also the nightly one) the lanes of the apps and the lock of the engine panel start again with Docker: before, they stayed off until the server restarted. Removing Apprua from a server where Coolify was there before leaves Coolify and its projects.
- On a local network without HTTPS the portal says that the key travels unencrypted.
- Libraries updated (nodemailer, zod); the GitHub actions of the releases are pinned to exact versions.
- A second review of these changes fixed: the lock of the engine panel always installed (also when iptables arrives with Docker, or IPv6 is off) and put back after a firewall reload; a stranger who registered first in Coolify is refused also when the installer is run again; a cookie planted by an app cannot lock people out of the other apps; very long emails refused at sign-in; removing Apprua from a server with its own Coolify cleans the proxy files; apps published before this version are not removed by the guard; the gate code only goes to the real scheme and port of the apps; when the connector of this version is not on npm, the portal serves it itself.
- An external review found more, now fixed: an archive over the limits stopped the whole server (now only that upload is refused); with "this machine only" on a Linux server the apps answered from the network without a sign-in (their ports are now closed to the network there); a connection an app opened in the moment before its lane existed stayed open (now it is cut); two publications of the same app at the same time could mix, and new apps published at the same time could go past the quota; archiving an app the engine could not stop marked it archived anyway (now it says so, and the sign-in closes archived apps in any case); a publication the engine did not take stayed "in progress" forever; publishing again after a restore could stop halfway (now it goes on from there at the next start, and Docker always starts again if a restore fails); copies on a server held the Docker volumes of every program on the machine (now only Apprua's); signing out left the apps opened with that session open for up to 12 hours (now signing out closes them, on every device); the connector followed a link or a junction to a folder of keys. SECURITY.md lists the known limits more fully.
- A second external review of those fixes found more, now fixed: archiving an app while it was being published let the end of that publication make it active again (archiving now waits, and an archived app never becomes active); with a Coolify shared with other projects the copies held the engine's database and the other projects (now only Apprua's part, and Docker keeps running); after a restore an app whose publication failed or ran out of time counted as done (now it is tried again at the next starts, up to three times); a code for one use handed out just before signing out still opened the app; an app already missing from the engine could not be archived.
- A third review, of 1.0.0-rc.1, found more, now fixed: a first publication whose setup failed halfway could leave the next attempt without the sign-in in front of the app (now the engine side is kept only when complete, and the labels with the sign-in are applied again before every publication); with a Coolify shared with other projects the guard also acted on their applications (now only on Apprua's); a start under way could make an app archived meanwhile active again (start, stop, archive and the restart after a change of settings now share one reservation, and a paused or archived app is no longer started by a change of its settings); a publication that ran out of time freed the app while the engine was still building it; the "forgot your password?" link was written in the request log (now hidden).
- A fourth review, of 1.0.0-rc.2, found more, now fixed: the reservation of a long publication could still end while the engine was building (on lost contact, after one more hour, or at a restart of Apprua); now a publication the engine has taken stays open in Apprua's database until the engine says how it ended, and is followed again at every start. Losing contact during a normal publication no longer marks it failed. The stop after an unconfirmed review date is recorded, and its email sent, only when the engine really stopped the app; otherwise it is tried again.
- A fifth review, of 1.0.0-rc.3, found one more case, now fixed: when the answer to the request to publish was lost (the engine may have started anyway), the publication was closed as failed and the app freed. Now Apprua keeps the time of the request and asks the engine whether a publication of that app started since then: if so it follows it, if the engine says no it closes it, and while the engine does not answer the app stays reserved (also across a restart).

**Italiano**

La prima versione pubblica, dopo una revisione di sicurezza completa. L'aggiornamento è consigliato per ogni installazione.

- Le installazioni nuove funzionano di nuovo: dalla 1.0.0-rc.1, installare Apprua su un PC o un server dove non c'era mai stato si fermava senza messaggi a "Collego Apprua a Coolify" (gli aggiornamenti non ne erano toccati).
- Windows: "Disinstalla" in Impostazioni > App lascia la finestra aperta quando qualcosa va storto, così il messaggio si può leggere, scrive quello che mostra in `%TEMP%\apprua-uninstall.log` e non si ferma più per un avviso di WSL. L'installer si ferma con una spiegazione quando viene avviato da dentro un'app che tiene in una copia privata i file che scrive (alcune app del Microsoft Store, per esempio un'app AI che esegue comandi per te): lì icone, avvio automatico e "Disinstalla" non funzionerebbero. Dice di aprirlo invece da una finestra di PowerShell normale.
- Una revisione finale, della 1.0.0-rc.4, ha trovato altro, ora corretto: un Dockerfile poteva ancora portare etichette per il proxy nascondendole in una riga spezzata (un commento, uno spazio o una riga vuota in mezzo, o una parola divisa in due); il controllo ora legge le righe come le legge Docker. Una copia sul server, anche quella notturna, poteva fermarsi senza messaggi quando il motore conosceva il volume di un'app mai creato da Docker (un'app con la prima costruzione fallita). L'installer non consiglia più di togliere tutto senza copia quando trova un altro primo utente in Coolify, avvia un Coolify presente ma fermo invece di installarci sopra, e continua a funzionare quando l'amministratore del Coolify di Apprua ha cambiato la sua email. Su un server Debian minimale l'installer aggiunge prima iptables, così il pannello del motore è chiuso prima che il motore esista. Una copia completa viene rifiutata su un server il cui Coolify ha anche altri progetti. Un'app in pausa non viene più accesa da "riavvia" (risultava in pausa mentre girava). L'email "password dimenticata" non va più in copia all'amministratore, e anche lì le email lunghissime vengono rifiutate. Dopo un riavvio il guardiano vede subito tutte le app, non più fino a un minuto dopo.
- Licenze: il connettore porta con sé le licenze delle librerie che contiene (in fondo al suo file, e in `THIRD_PARTY_LICENSES.txt` nel pacchetto npm); il pacchetto npm ha il suo README e la licenza; l'estensione per Claude Desktop e i download del portale hanno la licenza; `THIRD_PARTY_NOTICES.md` elenca il lavoro open source che Apprua include (librerie, font, icone). Gli archivi della release contengono tutte le pagine a cui rimandano il README e le guide.
- Testi: tre comandi nelle guide avevano perso le barre; pubblicare richiede qualche minuto, non qualche secondo; l'icona vicino all'orologio è descritta com'è; SECURITY.md dice come esce la versione 1.0.0 del connettore e cosa contatta Apprua fuori dalla macchina; il README dice che le app pubblicate con Apprua non ricadono sotto la sua licenza; TRADEMARKS.md distingue la marca dalle immagini che viaggiano con il codice; l'accordo per chi contribuisce non è più segnato come bozza.
- Privacy: una pagina nuova della guida, per chi gestisce Apprua per altre persone, dice cosa tiene Apprua, dove, per quanto tempo, chi può vederlo e cosa esce dalla macchina. Un comando nuovo toglie un account quando la persona lo chiede (`sudo bash install/remove-account.sh <email>`): l'account sparisce e la sua email nella cronologia viene sostituita da un'etichetta casuale. Il registro delle richieste del portale resta al massimo di 5 file da 10 MB.
- L'accordo per chi contribuisce segue la struttura di quello individuale di Apache, dà il diritto di rilicenziare i contributi solo al maintainer (tutti gli altri li ricevono con l'AGPL), ha un numero di versione legato alle firme e può passare a chi prenderà il progetto in futuro. TRADEMARKS.md non aggiunge più limiti all'AGPL sulle immagini: le sue regole riguardano solo nome e logo usati come marchio.
- Il login davanti alle app non condivide più la sessione del portale con le app. Prima, in rete locale o su internet, un'app poteva leggere la sessione di chi la apriva e agire al suo posto sul portale. Ora il cookie del portale resta sul portale e ogni app ha il suo cookie, valido solo per lei. Dopo l'aggiornamento si entra di nuovo una volta.
- Un'app non può più portare istruzioni proprie per il proxy (etichette nel Dockerfile, anche dall'immagine di partenza), che potevano prendersi l'indirizzo del portale.
- Il pannello del motore è chiuso anche su IPv6, e già prima di installare il motore (un server su internet restava aperto al primo visitatore per qualche minuto).
- Le app girano senza accesso diretto alla rete, non raggiungono il servizio dei metadati del cloud, e la costruzione delle app non può aprire direttamente le altre app.
- Le app AI installano il connettore da npm, alla versione esatta del server, non più dal server. Il connettore rifiuta le cartelle che non sono un progetto (la cartella utente, un disco, cartelle di chiavi) e non manda mai chiavi e credenziali del PC.
- Login: i tentativi di indovinare la password sono limitati, e tanti login insieme non rallentano più le app. Il portale non si può mostrare dentro un'altra pagina. Una nuova password chiude anche i link "password dimenticata".
- Le copie sul server hanno un'impronta controllata prima del ripristino, il ripristino riprende solo le cartelle di Apprua e la copia notturna parte da uno script che solo root può cambiare. Dopo ogni copia (anche quella notturna) le corsie delle app e il blocco del pannello del motore ripartono con Docker: prima restavano spenti fino al riavvio del server. Togliere Apprua da un server dove Coolify c'era già lascia Coolify e i suoi progetti.
- In rete locale senza HTTPS il portale avvisa che la chiave viaggia in chiaro.
- Librerie aggiornate (nodemailer, zod); le azioni di GitHub dei rilasci sono bloccate su versioni esatte.
- Una seconda revisione di queste modifiche ha corretto: il blocco del pannello del motore installato sempre (anche quando iptables arriva con Docker, o IPv6 è spento) e rimesso dopo un ricaricamento del firewall; chi si registra per primo in Coolify viene rifiutato anche rilanciando l'installer; un cookie piantato da un'app non chiude fuori le persone dalle altre app; email lunghissime rifiutate al login; togliere Apprua da un server con un suo Coolify pulisce i file del proxy; le app pubblicate prima di questa versione non vengono tolte dal guardiano; il codice del gate va solo allo schema e alla porta veri delle app; se il connettore di questa versione non è su npm, il portale lo serve da sé.
- Una revisione esterna ha trovato altro, ora corretto: un archivio oltre i limiti fermava tutto il server (ora viene rifiutato solo quel caricamento); con "solo questa macchina" su un server Linux le app rispondevano dalla rete senza login (ora lì le loro porte sono chiuse alla rete); un collegamento aperto da un'app nell'attimo prima della sua corsia restava aperto (ora viene chiuso); due pubblicazioni della stessa app insieme potevano mescolarsi, e app nuove pubblicate insieme potevano superare la quota; archiviare un'app che il motore non riusciva a fermare la segnava archiviata lo stesso (ora lo dice, e il login chiude comunque le app archiviate); una pubblicazione non presa dal motore restava "in corso" per sempre; la ripubblicazione dopo un ripristino poteva fermarsi a metà (ora riprende da lì al riavvio successivo, e Docker riparte sempre se un ripristino fallisce); le copie su un server prendevano i volumi Docker di tutti i programmi della macchina (ora solo quelli di Apprua); uscire lasciava aperte fino a 12 ore le app aperte con quella sessione (ora uscire le chiude, su ogni dispositivo); il connettore seguiva un collegamento o una junction verso una cartella di chiavi. SECURITY.md elenca i limiti noti in modo più completo.
- Una seconda revisione esterna di queste correzioni ha trovato altro, ora corretto: archiviare un'app mentre veniva pubblicata faceva tornare l'app attiva alla fine della pubblicazione (ora l'archiviazione aspetta, e un'app archiviata non torna mai attiva); con un Coolify condiviso con altri progetti le copie prendevano il database del motore e gli altri progetti (ora solo la parte di Apprua, e Docker resta acceso); dopo un ripristino un'app con la pubblicazione fallita o scaduta contava come fatta (ora viene ritentata ai riavvii successivi, fino a tre volte); un codice usa e getta emesso poco prima di uscire apriva ancora l'app; un'app già sparita dal motore non si poteva archiviare.
- Una terza revisione, della 1.0.0-rc.1, ha trovato altro, ora corretto: una prima pubblicazione con la preparazione fallita a metà poteva lasciare il tentativo successivo senza il login davanti all'app (ora la parte nel motore si tiene solo se completa, e le etichette con il login si rimettono prima di ogni pubblicazione); con un Coolify condiviso con altri progetti il guardiano agiva anche sulle loro applicazioni (ora solo su quelle di Apprua); un avvio in corso poteva far tornare attiva un'app archiviata nel frattempo (avvio, arresto, archiviazione e il riavvio dopo un cambio di impostazioni ora usano lo stesso blocco, e un'app in pausa o archiviata non viene più riaccesa da un cambio di impostazioni); una pubblicazione scaduta liberava l'app mentre il motore la stava ancora costruendo; il link "password dimenticata" finiva nel registro delle richieste (ora nascosto).
- Una quarta revisione, della 1.0.0-rc.2, ha trovato altro, ora corretto: il blocco di una pubblicazione lunga poteva ancora sparire mentre il motore lavorava (perdendo il contatto, dopo un'altra ora, o a un riavvio di Apprua); ora una pubblicazione presa dal motore resta aperta nel database di Apprua finché il motore non dice com'è finita, e viene seguita di nuovo a ogni avvio. Perdere il contatto durante una pubblicazione normale non la segna più fallita. L'arresto dopo una data di revisione non confermata si registra, e la sua email parte, solo se il motore ha davvero fermato l'app; altrimenti si ritenta.
- Una quinta revisione, della 1.0.0-rc.3, ha trovato un altro caso, ora corretto: quando la risposta alla richiesta di pubblicare andava persa (il motore poteva averla avviata lo stesso), la pubblicazione veniva chiusa come fallita e l'app liberata. Ora Apprua tiene l'ora della richiesta e chiede al motore se da allora è partita una pubblicazione di quell'app: se sì la segue, se il motore dice di no la chiude, e finché il motore non risponde l'app resta bloccata (anche dopo un riavvio).

## [0.3.1]

**English**

- Codex: the portal now gives a few lines to copy into the `config.toml` file of Codex, with the key already in them, instead of a command: the Codex app has no `codex` command (on Windows it is locked inside the app). The command stays, for Codex in the terminal. Tried with the Codex app on Windows: publishing from Codex works.
- Windows with Docker Desktop: the installation no longer stops at "Pulling images". Inside the Apprua Linux, `docker` was the command of Docker Desktop (Windows programs are visible in WSL), so the engine did not install its own Docker. Now the Apprua Linux does not see the programs of Windows.
- A publication right after the PC starts no longer says "failed" while the app is going online: the engine, while it starts, marks the publications in progress as failed with no log, then completes them; Apprua now waits.
- Windows installer: the start-at-sign-in task is also created when the account name is not the usual one (for example when installing over SSH); the installation ends without an error when there is no browser to open; the copy made before uninstalling shows the right file name (it had a Windows message in front); the messages of uninstalling and restoring are in Italian too.
- Windows without WSL: the installer no longer says "WSL installed, restart" when `wsl --install` did nothing (seen on Windows 11 25H2). It turns on the two Windows features itself, asks for the restart, and on the next run installs the WSL program from the official Microsoft package (signature checked) when Windows did not. Tried on a PC without WSL: two runs and one restart, then Apprua is ready.
- Server on the local network or on the internet: "Apprua is ready" is printed only once the portal answers at `apprua.<domain>` (the proxy shows it 30-40 seconds after Apprua starts; meanwhile the address said "No app here").
- Copies on the server: no more "socket ignored" message during the copy (those files are skipped on purpose).
- New: `install/uninstall.sh` removes Apprua from a Linux server (a copy first, then type `DELETE`): Apprua, the engine, all the apps and their data, the services and firewall rules of the installer. Docker and the copies stay. In the guide, "Remove Apprua from the server".
- Restoring a copy on a new server (or after uninstalling) now works: the engine could not open its restored database (the passwords of the new installation) and the apps were not published again (the engine's SSH key of the copy was not allowed on the server). Tried: remove, install again, restore, and everything is back.

**Italiano**

- Codex: il portale ora dà poche righe da copiare nel file `config.toml` di Codex, con la chiave già dentro, al posto di un comando: l'app Codex non ha il comando `codex` (su Windows è chiuso dentro l'app). Il comando resta, per Codex nel terminale. Provato con l'app Codex su Windows: la pubblicazione da Codex funziona.
- Windows con Docker Desktop: l'installazione non si ferma più a "Pulling images". Dentro il Linux di Apprua, `docker` era il comando di Docker Desktop (in WSL si vedono i programmi di Windows), quindi il motore non installava il suo Docker. Ora il Linux di Apprua non vede i programmi di Windows.
- Una pubblicazione appena acceso il PC non dice più "fallita" mentre l'app va online: il motore, mentre si avvia, segna come fallite senza log le pubblicazioni in corso e poi le completa; ora Apprua aspetta.
- Installer di Windows: l'attività di avvio all'accesso si crea anche quando il nome dell'account non è quello solito (per esempio installando via SSH); l'installazione finisce senza errore quando non c'è un browser da aprire; la copia fatta prima di disinstallare mostra il nome giusto del file (aveva davanti un messaggio di Windows); i messaggi di disinstallazione e ripristino sono anche in italiano.
- Windows senza WSL: l'installer non dice più "WSL installato, riavvia" quando `wsl --install` non ha fatto niente (visto su Windows 11 25H2). Accende da solo le due funzioni di Windows, chiede il riavvio e al giro dopo installa il programma WSL dal pacchetto ufficiale di Microsoft (firma controllata) se Windows non l'ha fatto. Provato su un PC senza WSL: due lanci e un riavvio, poi Apprua funziona.
- Server in rete locale o su internet: "Tutto pronto" compare solo quando il portale risponde a `apprua.<dominio>` (il proxy lo mostra 30-40 secondi dopo l'avvio di Apprua; nel frattempo l'indirizzo diceva "No app here").
- Copie sul server: niente più messaggio "socket ignored" durante la copia (quei file si saltano apposta).
- Nuovo: `install/uninstall.sh` toglie Apprua da un server Linux (prima una copia, poi si scrive `ELIMINA`): Apprua, il motore, tutte le app e i loro dati, i servizi e le regole del firewall dell'installazione. Docker e le copie restano. Nella guida, "Togliere Apprua dal server".
- Il ripristino di una copia su un server nuovo (o dopo una disinstallazione) ora funziona: il motore non riusciva ad aprire il suo database ripristinato (le password erano quelle della nuova installazione) e le app non venivano ripubblicate (la chiave SSH del motore della copia non era autorizzata sul server). Provato: togli, reinstalla, ripristina, e torna tutto.

## [0.3.0]

**English**

- The memory of each app: on the page of an app an administrator chooses its memory and the app restarts with it. The most one app can get now depends on the machine (about half of the memory for apps: 2 GB on 8 GB, 4 GB on 16 GB, 8 GB on 32 GB) instead of 2 GB everywhere; the page says how much the apps that are on can use together.
- An app that runs out of memory is noticed: the list shows "Ran out of memory", the page of the app explains it and offers more memory, the owner gets an email if Apprua can send them, and the AI sees it in `app_status`.
- Codex by OpenAI (with GPT) in the ways to connect: a command with your key already in it.
- The website, the guide and the README say more clearly who Apprua is for, how much simpler it is than the usual way, and what fits on it and what does not.

**Italiano**

- La memoria di ogni app: nella pagina di un'app un amministratore sceglie la sua memoria e l'app riparte con quella. Il massimo per un'app ora dipende dalla macchina (circa metà della memoria per le app: 2 GB con 8 GB, 4 GB con 16 GB, 8 GB con 32 GB) invece di 2 GB ovunque; la pagina dice quanta memoria possono usare insieme le app accese.
- Un'app che finisce la memoria non passa inosservata: l'elenco mostra "Ha finito la memoria", la pagina dell'app lo spiega e propone più memoria, il proprietario riceve un'email se Apprua può mandarle, e l'AI lo vede in `app_status`.
- Codex di OpenAI (con GPT) tra i modi per collegarsi: un comando con la chiave già dentro.
- Il sito, la guida e il README dicono più chiaramente per chi è Apprua, quanto è più semplice del solito modo e cosa ci sta e cosa no.

## [0.2.0]

**English**

- Your account: change your own password; every other device signed in with the old one has to sign in again.
- Forgot your password: a one-hour link by email when Apprua can send emails; otherwise an administrator gives a new password from Settings, or the administrator runs `install-apprua.ps1 -ResetPassword` (Windows) or `install/reset-password.sh` (Linux).
- After updating, everyone signs in once more (sessions are now tied to the password).
- Windows: Apprua appears in Settings > Apps, with Uninstall (the same safe removal, a copy first); the installer speaks Italian on an Italian Windows (and Linux), shows its steps ("Step 2 of 5") and ends with a "Good to know" box (where the apps live, what deletes them, copies, how to remove Apprua). The guide has the same section.
- Apps that stop working are noticed: every 2 minutes Apprua checks that the apps that are on really run; one that does not shows "Not answering" with a Restart button, and its owner gets an email if Apprua can send them.
- The engine stays on the version tested with this Apprua (Coolify 4.6.0) and no longer updates itself every night; it moves to a newer one together with a new release. Settings has a new "Updates" section: the version, what is new, how to update.
- Every app in its own lane: an app can no longer connect directly to the other apps (skipping their sign-in), to Apprua, to the engine and its database, or to the machine itself; it still answers visits, reaches the internet and the other apps through their address.
- The local network uses a name of your own network (`-Domain` on Windows, `APPRUA_DOMAIN` on Linux) and no longer `sslip.io`: Apprua does not depend on any outside service for names. Names and certificates are yours; Apprua helps: Settings > "Where the apps open" shows where the names must point, has a **Check** button (do the names lead here, also from this device; is the certificate right and when does it end) and gives the exact command to change things. Installs that used `sslip.io` are asked for a name when the installer runs again.
- HTTPS on the local network with your own certificate (`-Cert`/`-CertKey`, or `APPRUA_CERT`/`APPRUA_CERT_KEY`; also on the internet instead of Let's Encrypt): the installer checks it and the proxy uses it for the portal and every app. Settings warns 30 days before it ends. On Windows the local network now opens ports 80 and 443.

**Italiano**

- Il tuo account: cambi da te la password; ogni altro dispositivo entrato con quella vecchia deve rientrare.
- Password dimenticata: un link valido un'ora per email, se Apprua può mandare email; altrimenti un amministratore dà una nuova password da Impostazioni, oppure l'amministratore usa `install-apprua.ps1 -ResetPassword` (Windows) o `install/reset-password.sh` (Linux).
- Dopo l'aggiornamento tutti devono rientrare una volta (le sessioni ora sono legate alla password).
- Windows: Apprua compare in Impostazioni > App, con Disinstalla (la stessa rimozione sicura, prima una copia); l'installer parla italiano su un Windows italiano (e su Linux), mostra i passi ("Passo 2 di 5") e finisce con un riquadro "Da sapere" (dove vivono le app, cosa le cancella, copie, come togliere Apprua). La guida ha la stessa sezione.
- Le app che smettono di funzionare non passano inosservate: ogni 2 minuti Apprua controlla che le app accese funzionino davvero; una che non funziona mostra "Non risponde" con il pulsante Riavvia, e il proprietario riceve un'email se Apprua può mandarle.
- Il motore resta sulla versione provata con questo Apprua (Coolify 4.6.0) e non si aggiorna più da solo ogni notte; passa a una più nuova insieme a un nuovo rilascio. In Impostazioni c'è la nuova sezione "Aggiornamenti": la versione, le novità, come aggiornare.
- Ogni app nella sua corsia: un'app non può più collegarsi direttamente alle altre app (saltando il loro login), ad Apprua, al motore e al suo database, o alla macchina stessa; continua a rispondere alle visite, a uscire su internet e a raggiungere le altre app dal loro indirizzo.
- La rete locale usa un nome della tua rete (`-Domain` su Windows, `APPRUA_DOMAIN` su Linux) e non più `sslip.io`: Apprua non dipende da servizi esterni per i nomi. Nomi e certificati sono tuoi; Apprua aiuta: Impostazioni > "Da dove si aprono le app" mostra dove devono portare i nomi, ha il pulsante **Verifica** (i nomi portano qui, anche da questo dispositivo? il certificato va bene e quando scade?) e dà il comando esatto per cambiare. Le installazioni che usavano `sslip.io` chiedono un nome quando si rilancia l'installer.
- HTTPS in rete locale con il tuo certificato (`-Cert`/`-CertKey`, oppure `APPRUA_CERT`/`APPRUA_CERT_KEY`; anche su internet al posto di Let's Encrypt): l'installer lo controlla e il proxy lo usa per il portale e per tutte le app. Le Impostazioni avvisano 30 giorni prima della scadenza. Su Windows la rete locale ora apre le porte 80 e 443.

**Update / Aggiornare:** download the files of this release and run the installer again: apps and data stay. Scarica i file di questa versione e rilancia l'installer: app e dati restano. [Windows](https://github.com/apprua/apprua/blob/main/docs/guide/pc.md) · [Linux server](https://github.com/apprua/apprua/blob/main/docs/guide/server.md) · [Guida in italiano](https://github.com/apprua/apprua/blob/main/docs/guida/README.md)

## [0.1.0]

The first version of Apprua. / La prima versione di Apprua.

**English**

- Publish an app from your AI app with one sentence ("Publish this app on Apprua"): Claude Desktop, Claude Code, Cursor, VS Code and any app with MCP connectors.
- Every version kept, with "go back to this one" and "download the code"; secrets out of the code; who can open each app (only you, everyone with an account, anyone).
- Install on a Windows PC (WSL2, no Docker Desktop needed) or a Linux server; only this machine, the local network or the internet with HTTPS.
- For one person or a group: accounts, administrators, limits, periodic reviews.
- Backups and restore, a page of its own at app addresses where no app answers, the portal in English and Italian, light and dark.

**Italiano**

- Pubblichi un'app dalla tua app AI con una frase («Pubblica questa app su Apprua»): Claude Desktop, Claude Code, Cursor, VS Code e ogni app con i connettori MCP.
- Ogni versione resta, con «torna a questa» e «scarica il codice»; i segreti fuori dal codice; chi può aprire ogni app (solo tu, chi ha un account, tutti).
- Si installa su un PC Windows (WSL2, senza Docker Desktop) o su un server Linux; solo questa macchina, la rete locale o internet con HTTPS.
- Per una persona o per un gruppo: account, amministratori, limiti, revisioni periodiche.
- Copie e ripristino, una pagina tutta sua agli indirizzi dove nessuna app risponde, il portale in italiano e in inglese, chiaro e scuro.

**Install / Installare:** [Windows](https://github.com/apprua/apprua/blob/main/docs/guide/pc.md) · [Linux server](https://github.com/apprua/apprua/blob/main/docs/guide/server.md) · [Guida in italiano](https://github.com/apprua/apprua/blob/main/docs/guida/README.md)
