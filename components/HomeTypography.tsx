'use client'

import Link from 'next/link'
import {
  Fragment,
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'

interface Props {
  externalLinks: {
    whatTheThing: string
    instagram: string
  }
}

type LinkAccent = 'work' | 'play' | 'make' | 'social'

type WordDef =
  | { text: string; kind: 'plain' }
  | { text: string; kind: 'internal'; href: string; accent: LinkAccent }
  | { text: string; kind: 'external'; href: string; accent: LinkAccent }
  | { kind: 'social-phrase'; href: string }

type LayoutPack = {
  rows: number
  phrasesPerFullRow: number
  lastRowPhrases: number
}

function buildPhrase(externalLinks: Props['externalLinks']): WordDef[] {
  return [
    { text: 'all', kind: 'plain' },
    { text: 'work', kind: 'internal', href: '/work', accent: 'work' },
    { text: 'and', kind: 'plain' },
    { text: 'all', kind: 'plain' },
    { text: 'play', kind: 'internal', href: '/play', accent: 'play' },
    { text: 'make', kind: 'external', href: externalLinks.whatTheThing, accent: 'make' },
    { text: 'anna', kind: 'plain' },
    { kind: 'social-phrase', href: externalLinks.instagram },
  ]
}

function accentClass(accent: LinkAccent) {
  return `phrase-word--accent-${accent}`
}

function Word({ def }: { def: WordDef }) {
  const baseClass = 'phrase-word'

  if (def.kind === 'plain') {
    return <span className={baseClass}>{def.text}</span>
  }

  if (def.kind === 'social-phrase') {
    return (
      <a
        href={def.href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClass} phrase-word--link ${accentClass('social')}`}
      >
        no dull
      </a>
    )
  }

  if (def.kind === 'internal') {
    return (
      <Link href={def.href} className={`${baseClass} phrase-word--link ${accentClass(def.accent)}`}>
        {def.text}
      </Link>
    )
  }

  return (
    <a
      href={def.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseClass} phrase-word--link ${accentClass(def.accent)}`}
    >
      {def.text}
    </a>
  )
}

function InlineWords({ words, segmentKey }: { words: WordDef[]; segmentKey: string }) {
  return (
    <>
      {words.map((word, wi) => (
        <Fragment key={`${segmentKey}-${wi}`}>
          {wi > 0 ? ' ' : null}
          <Word def={word} />
        </Fragment>
      ))}
    </>
  )
}

const LINE_HEIGHT_RATIO = 1.03
const MIN_FONT_PX = 11
const MAX_FONT_PX = 220
const BINARY_STEPS = 22

function rowWidths(
  phraseW: number,
  spaceW: number,
  phrasesPerFullRow: number,
  lastRowPhrases: number,
  innerW: number,
) {
  const row = (n: number) =>
    n <= 0 ? 0 : n * phraseW + Math.max(0, n - 1) * spaceW

  const fullW = row(phrasesPerFullRow)
  const lastW = row(lastRowPhrases)

  return {
    fullW,
    lastW,
    fullOk: fullW <= innerW + 0.5,
    lastOk: lastW <= innerW + 0.5,
  }
}

function computePack(
  innerW: number,
  innerH: number,
  phraseW: number,
  spaceW: number,
  lineH: number,
  footerH: number,
  edgeInset: number,
): LayoutPack {
  if (!Number.isFinite(innerW) || !Number.isFinite(innerH) || innerW <= 0 || innerH <= 0) {
    return { rows: 1, phrasesPerFullRow: 1, lastRowPhrases: 1 }
  }

  const phraseBandH = Math.max(0, innerH - footerH - edgeInset)
  let rows = Math.max(1, Math.floor(phraseBandH / lineH))
  const unit = phraseW + spaceW
  let ppr = Math.max(1, Math.floor((innerW + spaceW) / unit))

  while (ppr > 1) {
    const check = rowWidths(phraseW, spaceW, ppr, 1, innerW)
    if (check.fullOk) break
    ppr -= 1
  }

  let lastP = Math.max(0, Math.floor((innerW + spaceW) / unit))
  while (lastP > 0) {
    const check = rowWidths(phraseW, spaceW, ppr, lastP, innerW)
    if (check.lastOk) break
    lastP -= 1
  }

  while (lastP === 0 && rows > 1) {
    rows -= 1
    lastP = Math.max(0, Math.floor((innerW + spaceW) / unit))
    while (lastP > 0) {
      const check = rowWidths(phraseW, spaceW, ppr, lastP, innerW)
      if (check.lastOk) break
      lastP -= 1
    }
  }

  /* Avoid an empty phrase wall when one phrase still fits the width */
  let lastRowPhrases = lastP
  if (lastRowPhrases === 0) {
    const onePhrase = rowWidths(phraseW, spaceW, ppr, 1, innerW)
    if (onePhrase.lastOk) lastRowPhrases = 1
  }

  return {
    rows,
    phrasesPerFullRow: ppr,
    lastRowPhrases,
  }
}

function layoutFitsViewport(
  innerW: number,
  innerH: number,
  phraseW: number,
  spaceW: number,
  lineH: number,
  footerH: number,
  edgeInset: number,
) {
  if (phraseW > innerW + 0.5) return false

  const pack = computePack(innerW, innerH, phraseW, spaceW, lineH, footerH, edgeInset)
  const { rows, phrasesPerFullRow, lastRowPhrases } = pack

  const minStackH = rows * lineH + edgeInset + footerH
  if (minStackH > innerH + 1) return false

  const rw = rowWidths(phraseW, spaceW, phrasesPerFullRow, lastRowPhrases, innerW)
  const fullRowsOk = rows <= 1 ? true : rw.fullOk

  return fullRowsOk && rw.lastOk
}

function FooterBarLinks() {
  return (
    <>
      <Link
        href="/about"
        className="phrase-word phrase-wall__footer-link phrase-wall__footer-link--work"
      >
        about
      </Link>
      <Link
        href="/impressum"
        className="phrase-word phrase-wall__footer-link phrase-wall__footer-link--play"
      >
        imprint
      </Link>
      <Link
        href="/datenschutz"
        className="phrase-word phrase-wall__footer-link phrase-wall__footer-link--make"
      >
        privacy
      </Link>
      <Link
        href="/contact"
        className="phrase-word phrase-wall__footer-link phrase-wall__footer-link--contact"
      >
        contact
      </Link>
    </>
  )
}

export default function HomeTypography({ externalLinks }: Props) {
  const mainRef = useRef<HTMLMainElement>(null)
  const phraseMeasureRef = useRef<HTMLSpanElement>(null)
  const spaceMeasureRef = useRef<HTMLSpanElement>(null)
  const footerMeasureRef = useRef<HTMLElement>(null)

  const [fontSizePx, setFontSizePx] = useState(28)
  const [pack, setPack] = useState<LayoutPack>({
    rows: 4,
    phrasesPerFullRow: 3,
    lastRowPhrases: 2,
  })

  const phrase = buildPhrase(externalLinks)

  const runLayout = useCallback(() => {
    const main = mainRef.current
    const phraseEl = phraseMeasureRef.current
    const spaceEl = spaceMeasureRef.current
    const footerEl = footerMeasureRef.current
    if (!main || !phraseEl || !spaceEl || !footerEl) return

    const cs = window.getComputedStyle(main)
    const padX = parseFloat(cs.paddingLeft || '0') + parseFloat(cs.paddingRight || '0')
    const padY = parseFloat(cs.paddingTop || '0') + parseFloat(cs.paddingBottom || '0')
    const innerW = main.clientWidth - padX
    const innerH = main.clientHeight - padY
    const edgeInset = parseFloat(cs.paddingTop || '0') || parseFloat(cs.paddingLeft || '0') || 12

    const measureAt = (px: number) => {
      const s = `${px}px`
      phraseEl.style.fontSize = s
      spaceEl.style.fontSize = s
      const phraseW = phraseEl.offsetWidth
      const spaceW = spaceEl.offsetWidth
      const lineH = px * LINE_HEIGHT_RATIO
      const footerH = footerEl.offsetHeight
      return { phraseW, spaceW, lineH, footerH }
    }

    let lo = MIN_FONT_PX
    let hi = MAX_FONT_PX
    let best = MIN_FONT_PX

    for (let i = 0; i < BINARY_STEPS; i++) {
      const mid = (lo + hi) / 2
      const m = measureAt(mid)
      const fits = layoutFitsViewport(
        innerW,
        innerH,
        m.phraseW,
        m.spaceW,
        m.lineH,
        m.footerH,
        edgeInset,
      )
      if (fits) {
        best = mid
        lo = mid
      } else {
        hi = mid
      }
    }

    let workingBest = best
    let tuned = measureAt(workingBest)
    let nextPack = computePack(
      innerW,
      innerH,
      tuned.phraseW,
      tuned.spaceW,
      tuned.lineH,
      tuned.footerH,
      edgeInset,
    )

    /* Binary search maximizes font size, which often collapses to a single phrase row.
       Step down until multiple rows fit when the viewport is tall enough. */
    while (nextPack.rows === 1 && workingBest > MIN_FONT_PX) {
      const tryPx = workingBest - 1
      const m = measureAt(tryPx)
      if (
        !layoutFitsViewport(
          innerW,
          innerH,
          m.phraseW,
          m.spaceW,
          m.lineH,
          m.footerH,
          edgeInset,
        )
      ) {
        break
      }
      workingBest = tryPx
      tuned = m
      nextPack = computePack(
        innerW,
        innerH,
        m.phraseW,
        m.spaceW,
        m.lineH,
        m.footerH,
        edgeInset,
      )
    }

    setFontSizePx(workingBest)
    setPack(nextPack)
  }, [externalLinks])

  useLayoutEffect(() => {
    let cancelled = false

    const tick = () => {
      if (!cancelled) runLayout()
    }

    const fontsReady =
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready.then(tick)
        : Promise.resolve()

    void fontsReady.then(tick)

    const main = mainRef.current
    if (!main) return

    const ro = new ResizeObserver(() => {
      window.requestAnimationFrame(tick)
    })
    ro.observe(main)
    window.addEventListener('resize', tick)

    return () => {
      cancelled = true
      ro.disconnect()
      window.removeEventListener('resize', tick)
    }
  }, [runLayout])

  let phraseIndex = 0
  const phraseRows: ReactNode[] = []
  for (let r = 0; r < pack.rows; r++) {
    const count = r < pack.rows - 1 ? pack.phrasesPerFullRow : pack.lastRowPhrases
    if (count <= 0) continue

    const chunks: ReactNode[] = []
    for (let c = 0; c < count; c++) {
      const idx = phraseIndex++
      chunks.push(
        <Fragment key={`${r}-${c}`}>
          {c > 0 ? ' ' : null}
          <span className="phrase-wall__chunk">
            <InlineWords words={phrase} segmentKey={`p${idx}`} />
          </span>
        </Fragment>,
      )
    }

    phraseRows.push(
      <div key={`row-${r}`} className="phrase-wall__row">
        {chunks}
      </div>,
    )
  }

  return (
    <main className="phrase-wall" ref={mainRef}>
      <div className="phrase-wall__measure" aria-hidden>
        <span className="phrase-wall__chunk phrase-wall__measure-phrase" ref={phraseMeasureRef}>
          <InlineWords words={phrase} segmentKey="measure-phrase" />
        </span>
        <span className="phrase-wall__measure-space" ref={spaceMeasureRef}>
          {' '}
        </span>
        <nav className="phrase-wall__footer-bar phrase-wall__footer-bar--measure" ref={footerMeasureRef}>
          <FooterBarLinks />
        </nav>
      </div>

      <div className="phrase-wall__stack">
        <div
          className="phrase-wall__phrases"
          style={{
            fontSize: `${fontSizePx}px`,
            lineHeight: LINE_HEIGHT_RATIO,
          }}
        >
          {phraseRows}
        </div>

        <nav className="phrase-wall__footer-bar" aria-label="Site links">
          <FooterBarLinks />
        </nav>
      </div>
    </main>
  )
}
