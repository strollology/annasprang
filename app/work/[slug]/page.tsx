import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getWorkBySlug, getAllWork, urlFor } from '@/sanity/lib/client'
import PortableBody from '@/components/PortableBody'
import BackLink from '@/components/BackLink'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  const projects = await getAllWork().catch(() => [])
  return projects.map((p: any) => ({ slug: p.slug.current }))
}

export async function generateMetadata({ params }: Props) {
  const project = await getWorkBySlug(params.slug).catch(() => null)
  if (!project) return {}
  return {
    title: `${project.title} — Anna Sprang`,
    description: project.description,
  }
}

export default async function WorkDetailPage({ params }: Props) {
  const project = await getWorkBySlug(params.slug).catch(() => null)
  if (!project) notFound()

  return (
    <div style={{ backgroundColor: 'var(--color-paper)', minHeight: '100svh' }}>
      {/* Header */}
      <header
        style={{
          padding: 'clamp(1.5rem, 3vw, 2.5rem) clamp(1.5rem, 4vw, 3rem)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
        }}
      >
        <BackLink href="/work" />
        <span
          style={{
            fontFamily: 'var(--font-ibm-mono)',
            fontWeight: 300,
            fontSize: '0.75rem',
            color: 'var(--color-muted)',
          }}
        >
          {project.year}{project.client ? ` — ${project.client}` : ''}
        </span>
      </header>

      {/* Title */}
      <div
        style={{
          padding: 'clamp(2rem, 5vw, 5rem) clamp(1.5rem, 4vw, 3rem) clamp(1.5rem, 3vw, 2.5rem)',
          borderTop: '1px solid var(--color-faint)',
        }}
        className="animate-fade-up"
      >
        <h1
          style={{
            fontFamily: 'var(--font-syne)',
            fontWeight: 700,
            fontSize: 'clamp(2.2rem, 6vw, 6rem)',
            letterSpacing: '-0.04em',
            lineHeight: 0.9,
            color: 'var(--color-ink)',
            maxWidth: '16ch',
          }}
        >
          {project.title}
        </h1>

        {project.description && (
          <p
            style={{
              fontFamily: 'var(--font-ibm-mono)',
              fontWeight: 300,
              fontSize: 'clamp(0.82rem, 1.2vw, 0.95rem)',
              color: 'var(--color-muted)',
              lineHeight: 1.65,
              maxWidth: '52ch',
              marginTop: 'clamp(1.5rem, 3vw, 2.5rem)',
            }}
          >
            {project.description}
          </p>
        )}

        {project.tags && project.tags.length > 0 && (
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
            {project.tags.map((tag: string) => (
              <span
                key={tag}
                style={{
                  fontFamily: 'var(--font-ibm-mono)',
                  fontSize: '0.7rem',
                  color: 'var(--color-muted)',
                  border: '1px solid var(--color-faint)',
                  padding: '0.2rem 0.6rem',
                  letterSpacing: '0.04em',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Images */}
      {project.images && project.images.length > 0 && (
        <div style={{ padding: '0' }}>
          {/* First image full-width */}
          <div
            style={{
              width: '100%',
              aspectRatio: '16/9',
              overflow: 'hidden',
              backgroundColor: 'var(--color-faint)',
            }}
            className="animate-fade-up animate-fade-up-delay-1"
          >
            <Image
              src={urlFor(project.images[0]).width(2400).height(1350).fit('crop').url()}
              alt={project.images[0].alt || project.title}
              width={2400}
              height={1350}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              priority
            />
          </div>

          {/* Remaining images in grid */}
          {project.images.length > 1 && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(400px, 100%), 1fr))',
                gap: '1px',
                marginTop: '1px',
              }}
            >
              {project.images.slice(1).map((img: any, i: number) => (
                <div
                  key={i}
                  style={{
                    aspectRatio: '4/3',
                    overflow: 'hidden',
                    backgroundColor: 'var(--color-faint)',
                  }}
                >
                  <Image
                    src={urlFor(img).width(1200).height(900).fit('crop').url()}
                    alt={img.alt || `${project.title} ${i + 2}`}
                    width={1200}
                    height={900}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  {img.caption && (
                    <p
                      style={{
                        fontFamily: 'var(--font-ibm-mono)',
                        fontSize: '0.7rem',
                        color: 'var(--color-muted)',
                        padding: '0.5rem',
                      }}
                    >
                      {img.caption}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Body */}
      {project.body && (
        <div
          style={{
            padding: 'clamp(3rem, 6vw, 6rem) clamp(1.5rem, 4vw, 3rem) clamp(6rem, 10vw, 10rem)',
            maxWidth: '70ch',
          }}
          className="animate-fade-up animate-fade-up-delay-2"
        >
          <div className="prose-anna">
            <PortableBody value={project.body} />
          </div>
        </div>
      )}
    </div>
  )
}
