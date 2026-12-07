// src/app/privacy/page.tsx
// Informativa privacy: tesserati (art. 13 GDPR) e sito internet.
// Testo da far verificare a UISP prima di considerarlo definitivo.
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import headerStyles from '../page.module.css'
import base from '../societa/societa.module.css'
import styles from './privacy.module.css'

export const metadata: Metadata = {
  title: 'Privacy | Sesia Running Vercelli',
  description: 'Come A.S.D. Sesia Running Vercelli tratta i dati dei tesserati e dei visitatori del sito.',
}

const AGGIORNATA = '7 dicembre 2026'

export default function PrivacyPage() {
  return (
    <div className={headerStyles.wrapper}>
      <header className={headerStyles.header}>
        <div className={headerStyles.headerLogo}>
          <Image src="/logo.png" alt="Sesia Running Vercelli" width={52} height={52} className={headerStyles.logoImg} />
          <div>
            <div className={headerStyles.headerTitle}>Sesia Running Vercelli</div>
            <div className={headerStyles.headerSub}>Informativa privacy</div>
          </div>
        </div>
        <nav className={headerStyles.nav}>
          <Link href="/"          className={headerStyles.navLink}>Home</Link>
          <Link href="/classifica" className={headerStyles.navLink}>Classifica</Link>
          <Link href="/stagione"  className={headerStyles.navLink}>Stagione</Link>
          <Link href="/gare"      className={headerStyles.navLink}>Gare</Link>
          <Link href="/circuito"  className={headerStyles.navLink}>Circuito</Link>
          <Link href="/regole"    className={headerStyles.navLink}>Regole</Link>
          <Link href="/societa"   className={headerStyles.navLink}>Società</Link>
          <Link href="/statuto"   className={headerStyles.navLink}>Statuto</Link>
          <Link href="/gallery"   className={headerStyles.navLink}>Galleria</Link>
        </nav>
      </header>

      <div className={base.hero}>
        <span className={base.heroBadge}>AGGIORNATA IL {AGGIORNATA.toUpperCase()}</span>
        <h1 className={base.heroTitle}>Privacy</h1>
        <p className={base.heroSub}>
          <a href="#tesserati">Dati dei tesserati</a> · <a href="#sito">Il sito</a> · <a href="#diritti">I tuoi diritti</a>
        </p>
      </div>

      <div className={`${base.content} ${styles.testo}`}>
        <section className={base.section}>
          <h2 className={base.sectionTitle}>Chi tratta i dati</h2>
          <p>
            Il titolare del trattamento è <strong>A.S.D. Sesia Running Vercelli</strong>, Corso Avogadro di Quaregna 49/C,
            Vercelli, C.F. 94028730029, nella persona del Presidente pro tempore.
            Per qualsiasi domanda sulla privacy scrivi a{' '}
            <a href="mailto:asdsesiarunning@libero.it">asdsesiarunning@libero.it</a>.
          </p>
        </section>

        <section id="tesserati" className={base.section}>
          <h2 className={base.sectionTitle}>Dati dei tesserati</h2>

          <h3>Quali dati raccogliamo</h3>
          <ul>
            <li>Dati per il tesseramento: nome, cognome, luogo e data di nascita, codice fiscale, residenza, indirizzo e-mail e taglia della t-shirt.</li>
            <li>Copia del certificato medico di idoneità sportiva, se l&apos;atleta la consegna come chiesto dal regolamento societario.</li>
            <li>Dati sulla partecipazione alla vita del club: gare, ritrovi e allenamenti collettivi, usati per la classifica societaria.</li>
            <li>Foto e immagini delle gare e degli allenamenti condivise nella chat della società.</li>
          </ul>

          <h3>Perché li usiamo</h3>
          <ul>
            <li><strong>Tesseramento e gestione dell&apos;associazione</strong>: iscrizione a UISP, assicurazione, quote, comunicazioni ai soci. La base è il rapporto associativo previsto dallo statuto e gli obblighi di legge collegati.</li>
            <li><strong>Idoneità sportiva</strong>: verificare che chi partecipa all&apos;attività agonistica abbia un certificato valido. Il certificato di idoneità riporta solo il giudizio di idoneità, senza diagnosi, ma lo trattiamo comunque con la massima riservatezza.</li>
            <li><strong>Classifica societaria</strong>: nome e cognome, punti, gare e ritrovi sono pubblicati nella pagina Classifica del sito, perché la classifica è una delle iniziative del club previste dal regolamento. Chi non vuole comparire per nome può chiederlo via e-mail.</li>
            <li><strong>Foto</strong>: le immagini possono essere pubblicate sul sito e sui canali social della società, come previsto dal regolamento. Basta una richiesta via e-mail per non comparire, o per far rimuovere una foto già pubblicata.</li>
          </ul>

          <h3>Chi può vederli</h3>
          <p>
            Solo le persone della società che ne hanno bisogno per gestire il tesseramento e le attività.
            I dati per il tesseramento vengono comunicati a <strong>UISP</strong>, l&apos;ente a cui siamo affiliati.
            I dati della classifica sono gestiti in un foglio Google e pubblicati tramite il servizio che ospita il sito (Vercel).
            Non vendiamo né cediamo i dati a nessuno per fini commerciali.
          </p>

          <h3>Per quanto tempo</h3>
          <ul>
            <li>Dati di tesseramento: per la durata dell&apos;iscrizione e, dopo, per il tempo richiesto dagli obblighi di legge e associativi.</li>
            <li>Copia del certificato medico: fino alla sua scadenza, poi viene cancellata.</li>
            <li>Classifica: per la stagione in corso; le classifiche delle stagioni concluse restano come storico del club.</li>
            <li>Foto: finché restano pubblicate, salvo richiesta di rimozione.</li>
          </ul>
        </section>

        <section id="sito" className={base.section}>
          <h2 className={base.sectionTitle}>Il sito</h2>
          <ul>
            <li><strong>Nessun cookie di profilazione e nessuna statistica</strong>: il sito non traccia i visitatori e non usa pubblicità.</li>
            <li>Il sito è ospitato da <strong>Vercel Inc.</strong>, che per sicurezza e funzionamento registra dati tecnici delle visite, come l&apos;indirizzo IP, nei propri log.</li>
            <li>Nel periodo natalizio il browser memorizza per la sola sessione un&apos;informazione tecnica, per non ripetere l&apos;animazione della home. Non identifica nessuno e sparisce alla chiusura del browser.</li>
            <li>I link a Facebook, Instagram, Erreà e agli altri siti esterni portano a servizi con una propria informativa privacy.</li>
          </ul>
        </section>

        <section id="diritti" className={base.section}>
          <h2 className={base.sectionTitle}>I tuoi diritti</h2>
          <p>
            Puoi chiedere in qualsiasi momento di vedere i tuoi dati, correggerli, cancellarli, limitarne l&apos;uso
            o opporti a un trattamento, scrivendo a{' '}
            <a href="mailto:asdsesiarunning@libero.it">asdsesiarunning@libero.it</a> (articoli 15-22 del Regolamento UE 2016/679).
            Se ritieni che i tuoi dati siano trattati in modo non corretto, puoi presentare reclamo al{' '}
            <a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer">Garante per la protezione dei dati personali</a>.
          </p>
        </section>
      </div>
    </div>
  )
}
