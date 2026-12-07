// src/app/stagione/page.tsx
// La stagione in corso: risultati principali, iniziative e solidarietà.
// I contenuti arrivano dal tab "Risultati" del foglio della classifica (aggiornamento ogni ora).
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import headerStyles from '../page.module.css'
import base from '../societa/societa.module.css'
import styles from './stagione.module.css'
import { fetchRisultati, type Voce } from '@/lib/risultati'
import { STAGIONE_BREVE } from '@/lib/stagione'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Stagione 26-27: risultati e iniziative | Sesia Running Vercelli',
  description: 'I risultati principali e le iniziative della stagione di Sesia Running Vercelli.',
}

function Elenco({ voci, vuoto, conData }: { voci: Voce[]; vuoto: string; conData?: boolean }) {
  if (voci.length === 0) return <p className={styles.vuoto}>{vuoto}</p>
  return (
    <div className={base.grid}>
      {voci.map((v, i) => (
        <div key={i} className={`${base.card} ${conData ? '' : base.cardPartner}`}>
          {v.data && <div className={base.cardRuolo}>{v.data}</div>}
          <div className={base.cardNome}>{v.testo}</div>
          {v.dettaglio && <div className={styles.dettaglio}>{v.dettaglio}</div>}
        </div>
      ))}
    </div>
  )
}

export default async function StagionePage() {
  const r = await fetchRisultati()

  return (
    <div className={headerStyles.wrapper}>
      <header className={headerStyles.header}>
        <div className={headerStyles.headerLogo}>
          <Image src="/logo.png" alt="Sesia Running Vercelli" width={52} height={52} className={headerStyles.logoImg} />
          <div>
            <div className={headerStyles.headerTitle}>Sesia Running Vercelli</div>
            <div className={headerStyles.headerSub}>Stagione {STAGIONE_BREVE}</div>
          </div>
        </div>
        <nav className={headerStyles.nav}>
          <Link href="/"          className={headerStyles.navLink}>Home</Link>
          <Link href="/classifica" className={headerStyles.navLink}>Classifica</Link>
          <Link href="/stagione"  className={`${headerStyles.navLink} ${headerStyles.navActive}`}>Stagione</Link>
          <Link href="/gare"      className={headerStyles.navLink}>Gare</Link>
          <Link href="/circuito"  className={headerStyles.navLink}>Circuito</Link>
          <Link href="/regole"    className={headerStyles.navLink}>Regole</Link>
          <Link href="/societa"   className={headerStyles.navLink}>Società</Link>
          <Link href="/statuto"   className={headerStyles.navLink}>Statuto</Link>
          <Link href="/gallery"   className={headerStyles.navLink}>Galleria</Link>
          <Link href="/admin"     className={headerStyles.navLink}>Admin</Link>
        </nav>
      </header>

      <div className={base.hero}>
        <span className={base.heroBadge}>STAGIONE {STAGIONE_BREVE}</span>
        <h1 className={base.heroTitle}>La nostra stagione</h1>
        <p className={base.heroSub}>
          <a href="#risultati">{r.titoli.risultati}</a>
          {r.colonne.iniziative && <> · <a href="#iniziative">{r.titoli.iniziative}</a></>}
          {r.colonne.solidarieta && <> · <a href="#solidarieta">{r.titoli.solidarieta}</a></>}
        </p>
      </div>

      <div className={base.content}>
        <section id="risultati" className={base.section}>
          <h2 className={base.sectionTitle}>{r.titoli.risultati}</h2>
          <Elenco
            voci={r.risultati}
            conData
            vuoto={r.disponibile
              ? 'I primi risultati della stagione arriveranno qui dopo le prossime gare.'
              : 'Risultati momentaneamente non disponibili, riprova tra poco.'}
          />
        </section>

        {r.colonne.iniziative && (
          <section id="iniziative" className={base.section}>
            <h2 className={base.sectionTitle}>{r.titoli.iniziative}</h2>
            <p className={base.intro}>Gli appuntamenti e i progetti della società in questa stagione.</p>
            <Elenco voci={r.iniziative} vuoto="Le iniziative della stagione saranno pubblicate a breve." />
          </section>
        )}

        {r.colonne.solidarieta && (
          <section id="solidarieta" className={base.section}>
            <h2 className={base.sectionTitle}>{r.titoli.solidarieta}</h2>
            <p className={base.intro}>Gli appuntamenti benefici a cui partecipiamo come squadra.</p>
            <Elenco voci={r.solidarieta} conData vuoto="Gli appuntamenti di solidarietà saranno pubblicati a breve." />
          </section>
        )}
      </div>
    </div>
  )
}
