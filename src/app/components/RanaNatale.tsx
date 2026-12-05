'use client'
// La rana del logo con il cappello di Babbo Natale attraversa la home con due salti e se ne va.
// Solo nel periodo natalizio e solo la prima volta che il visitatore apre il sito (per sessione del browser).
import { useEffect, useState } from 'react'
import { isNatale } from '@/lib/stagionale'
import styles from './RanaNatale.module.css'

const CHIAVE = 'sesia-rana-natale-vista'

export default function RanaNatale() {
  const [mostra, setMostra] = useState(false)

  useEffect(() => {
    if (!isNatale()) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    try {
      if (sessionStorage.getItem(CHIAVE)) return
      sessionStorage.setItem(CHIAVE, '1')
    } catch {
      // se il browser blocca lo storage la mostriamo comunque, una volta per caricamento
    }
    setMostra(true)
  }, [])

  if (!mostra) return null

  return (
    <div className={styles.palco} aria-hidden="true" onAnimationEnd={(e) => {
      if (e.target === e.currentTarget) setMostra(false)
    }}>
      <div className={styles.salto}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/natale/rana-babbo.png" alt="" className={styles.rana} />
      </div>
    </div>
  )
}
