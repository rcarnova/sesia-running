// src/lib/risultati.ts
// Legge il tab "Risultati" del foglio della classifica: tre colonne
// (Iniziative, Risultati principali, Solidarietà), una voce per riga.
// Le righe ancora "da compilare" (XX/XX, YYYY, ZZZZ...) non vengono mostrate.
import * as XLSX from 'xlsx'

export const GID_RISULTATI = '224521539'

export type Voce = { data?: string; testo: string; dettaglio?: string }

export type Risultati = {
  iniziative: Voce[]
  risultati: Voce[]
  solidarieta: Voce[]
  titoli: { iniziative: string; risultati: string; solidarieta: string }
  colonne: { iniziative: boolean; risultati: boolean; solidarieta: boolean } // quali colonne esistono nel foglio
  disponibile: boolean
}

const VUOTO: Risultati = {
  iniziative: [], risultati: [], solidarieta: [],
  titoli: { iniziative: 'Iniziative', risultati: 'Risultati principali', solidarieta: 'Solidarietà' },
  colonne: { iniziative: true, risultati: true, solidarieta: false },
  disponibile: false,
}

// Segnaposto non ancora compilati. Nel testo ("YYYYYY", "ZZZZZ", "WWW") la riga è un modello e non si mostra.
// Nella data ("XX.09.27") si mostra quello che si sa: "settembre 2027", oppure "data da definire".
const SEGNAPOSTO_TESTO = /Y{3,}|Z{3,}|\bW{3,}\b/
const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre']

function dataLeggibile(d: string): string {
  if (!/X/i.test(d)) return d
  const [, mese, anno] = d.split(/[./]/)
  const m = Number(mese)
  const a = anno && /^\d+$/.test(anno) ? (anno.length === 2 ? `20${anno}` : anno) : ''
  if (m >= 1 && m <= 12) return `${MESI[m - 1]}${a ? ' ' + a : ''}`
  return 'data da definire'
}

function pulisci(s: unknown): string {
  return String(s ?? '').replace(/\s+/g, ' ').trim()
}

// "07/12/26: Cross di Trino: 3° gruppo più numeroso" -> data, testo, dettaglio
// "Dynamo 12 Ore - 12.09.27" -> testo, data
function analizza(riga: string): Voce {
  const DATA = '((?:\\d{1,2}|XX)[./](?:\\d{1,2}|XX)(?:[./]\\d{2,4})?)'
  const conDuePunti = riga.match(new RegExp(`^${DATA}\\s*:\\s*([^:]+?)(?:\\s*:\\s*(.+))?$`, 'i'))
  if (conDuePunti) return { data: dataLeggibile(conDuePunti[1]), testo: conDuePunti[2], dettaglio: conDuePunti[3] }
  const conTrattino = riga.match(new RegExp(`^(.+?)\\s+-\\s+${DATA}$`, 'i'))
  if (conTrattino) return { testo: conTrattino[1], data: dataLeggibile(conTrattino[2]) }
  return { testo: riga }
}

function titoloLeggibile(intestazione: string, ripiego: string): string {
  // "RISULTATI PRINCIPALI 2026/2027" -> "Risultati principali"
  const senzaAnno = intestazione.replace(/\d{4}\s*\/\s*\d{4}/, '').trim()
  if (!senzaAnno) return ripiego
  // apostrofo usato al posto dell'accento: "SOLIDARIETA'" -> "solidarietà"
  const minuscolo = senzaAnno.toLowerCase().replace(/a'(?=\s|$)/g, 'à').replace(/e'(?=\s|$)/g, 'è').replace(/o'(?=\s|$)/g, 'ò').replace(/u'(?=\s|$)/g, 'ù').replace(/i'(?=\s|$)/g, 'ì')
  return minuscolo.charAt(0).toUpperCase() + minuscolo.slice(1)
}

export async function fetchRisultati(): Promise<Risultati> {
  const fileId = process.env.GOOGLE_DRIVE_FILE_ID
  if (!fileId) return VUOTO

  try {
    const url = `https://docs.google.com/spreadsheets/d/${fileId}/export?format=csv&gid=${GID_RISULTATI}`
    const res = await fetch(url, { next: { revalidate: 3600 } })
    if (!res.ok) throw new Error(`Drive responded ${res.status}`)

    const wb = XLSX.read(await res.text(), { type: 'string', raw: false })
    const righe = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, defval: '' }) as unknown[][]
    if (righe.length === 0) return VUOTO

    const intest = righe[0].map(pulisci)
    const col = (parola: string) => intest.findIndex((h) => h.toLowerCase().includes(parola))
    const cI = col('iniziativ'), cR = col('risultat'), cS = col('solidariet')

    const voci = (c: number): Voce[] =>
      c < 0 ? [] : righe.slice(1)
        .map((r) => pulisci(r[c]))
        .filter((t) => t && !SEGNAPOSTO_TESTO.test(t))
        .map(analizza)

    return {
      iniziative: voci(cI),
      risultati: voci(cR),
      solidarieta: voci(cS),
      titoli: {
        iniziative: cI >= 0 ? titoloLeggibile(intest[cI], VUOTO.titoli.iniziative) : VUOTO.titoli.iniziative,
        risultati: cR >= 0 ? titoloLeggibile(intest[cR], VUOTO.titoli.risultati) : VUOTO.titoli.risultati,
        solidarieta: cS >= 0 ? titoloLeggibile(intest[cS], VUOTO.titoli.solidarieta) : VUOTO.titoli.solidarieta,
      },
      colonne: { iniziative: cI >= 0, risultati: cR >= 0, solidarieta: cS >= 0 },
      disponibile: true,
    }
  } catch (err) {
    console.error('Risultati non disponibili:', err)
    return VUOTO
  }
}
