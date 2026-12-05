// src/lib/stagionale.ts
// Versioni stagionali del sito. Natale: dal 1° dicembre al 6 gennaio (Epifania), ora di Roma.
// Si attiva e si spegne da solo, non serve toccare il codice ogni anno.

function oggiRoma(d: Date): { mese: number; giorno: number } {
  const parti = new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', month: 'numeric', day: 'numeric' })
    .formatToParts(d)
  const mese = Number(parti.find((p) => p.type === 'month')?.value)
  const giorno = Number(parti.find((p) => p.type === 'day')?.value)
  return { mese, giorno }
}

export function isNatale(d: Date = new Date()): boolean {
  const { mese, giorno } = oggiRoma(d)
  return mese === 12 || (mese === 1 && giorno <= 6)
}
