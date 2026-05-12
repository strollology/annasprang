import { getSettings } from '@/sanity/lib/client'
import PortableBody from '@/components/PortableBody'
import BackLink from '@/components/BackLink'

export const metadata = {
  title: 'Datenschutz — Anna Sprang',
}

export default async function DatenschutzPage() {
  const settings = await getSettings().catch(() => null)

  return (
    <div style={{ backgroundColor: 'var(--color-paper)', minHeight: '100svh' }}>
      <header
        style={{
          padding: 'clamp(1.5rem, 3vw, 2.5rem) clamp(1.5rem, 4vw, 3rem)',
        }}
      >
        <BackLink />
      </header>

      <div
        style={{
          padding: 'clamp(2rem, 5vw, 5rem) clamp(1.5rem, 4vw, 3rem) clamp(6rem, 10vw, 10rem)',
          borderTop: '1px solid var(--color-faint)',
          maxWidth: '60ch',
        }}
        className="animate-fade-up"
      >
        <h1
          style={{
            fontFamily: 'var(--font-syne)',
            fontWeight: 700,
            fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
            letterSpacing: '-0.03em',
            lineHeight: 1,
            color: 'var(--color-ink)',
            marginBottom: 'clamp(2rem, 4vw, 3rem)',
          }}
        >
          Datenschutz
        </h1>

        {settings?.datenschutz ? (
          <div className="prose-anna">
            <PortableBody value={settings.datenschutz} />
          </div>
        ) : (
          <p
            style={{
              fontFamily: 'var(--font-ibm-mono)',
              fontWeight: 300,
              fontSize: '0.85rem',
              color: 'var(--color-muted)',
              lineHeight: 1.7,
            }}
          >
            Datenschutzerklärung gemäß DSGVO.
            <br /><br />
            Bitte im CMS unter Settings → Datenschutz befüllen.
          </p>
        )}
      </div>
    </div>
  )
}
