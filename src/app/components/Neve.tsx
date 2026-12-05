'use client'
// Neve leggera su tutte le pagine nel periodo natalizio.
// Decide sul browser del visitatore, così funziona anche sulle pagine generate in anticipo.
import { useEffect, useState } from 'react'
import { isNatale } from '@/lib/stagionale'
import styles from './Neve.module.css'

const FIOCCHI = 36

export default function Neve() {
  const [attiva, setAttiva] = useState(false)
  useEffect(() => { setAttiva(isNatale()) }, [])
  if (!attiva) return null

  return (
    <div className={styles.neve} aria-hidden="true">
      {Array.from({ length: FIOCCHI }, (_, i) => {
        // valori pseudo-casuali ma stabili, senza Math.random a ogni render
        const x = (i * 37) % 100
        const size = 3 + ((i * 7) % 5)
        const durata = 9 + ((i * 13) % 11)
        const ritardo = -((i * 17) % 20)
        const deriva = ((i * 11) % 40) - 20
        return (
          <span
            key={i}
            className={styles.fiocco}
            style={{
              left: `${x}vw`,
              width: size,
              height: size,
              animationDuration: `${durata}s`,
              animationDelay: `${ritardo}s`,
              ['--deriva' as string]: `${deriva}px`,
            }}
          />
        )
      })}
    </div>
  )
}
