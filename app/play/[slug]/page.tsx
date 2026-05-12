import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getPlayBySlug, getAllPlay, urlFor } from '@/sanity/lib/client'
import PortableBody from '@/components/PortableBody'
import BackLink from '@/components/BackLink'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  const posts = await getAllPlay().catch(() => [])
  return posts.map((p: any) => ({ slug: p.slug.current }))
}

export async function generateMetadata({ params }: Props) {
  const post = await getPlayBySlug(params.slug).catch(() => null)
  if (!post) return {}
  return {
    title: `${post.title} — Anna Sprang`,
    description: post.excerpt,
  }
}

const TYPE_LABEL: Record<string, string> = {
  writing: 'Writing',
  experiment: 'Experiment',
  exhibition: 'Exhibition',
  note: 'Note',
}

export default async function PlayDetailPage({ params }: Props) {
  const post = await getPlayBySlug(params.slug).catch(() => null)
  if (!post) notFound()

  const dateStr = post.date
    ? new Date(post.date).toLocaleDateString('de-DE', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : ''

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
        <BackLink href="/play" />
        <div
          style={{
            display: 'flex',
            gap: '1.5rem',
            alignItems: 'baseline',
          }}
        >
          {post.type && (
            <span
              style={{
                fontFamily: 'var(--font-ibm-mono)',
                fontSize: '0.7rem',
                color: 'var(--color-muted)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              {TYPE_LABEL[post.type] || post.type}
            </span>
          )}
          {dateStr && (
            <span
              style={{
                fontFamily: 'var(--font-ibm-mono)',
                fontSize: '0.7rem',
                color: 'var(--color-faint)',
              }}
            >
              {dateStr}
            </span>
          )}
        </div>
      </header>

      {/* Title */}
      <div
        style={{
          padding: 'clamp(2.5rem, 5vw, 5rem) clamp(1.5rem, 4vw, 3rem) clamp(2rem, 4vw, 3rem)',
          borderTop: '1px solid var(--color-faint)',
        }}
        className="animate-fade-up"
      >
        <h1
          style={{
            fontFamily: 'var(--font-syne)',
            fontWeight: 700,
            fontSize: 'clamp(2rem, 5.5vw, 5.5rem)',
            letterSpacing: '-0.04em',
            lineHeight: 0.92,
            color: 'var(--color-ink)',
            maxWidth: '20ch',
          }}
        >
          {post.title}
        </h1>
      </div>

      {/* Images — more open, artistic layout for Play */}
      {post.images && post.images.length > 0 && (
        <div
          className="animate-fade-up animate-fade-up-delay-1"
        >
          {post.images.map((img: any, i: number) => {
            // Alternate between full-width and contained
            const isFullWidth = i === 0 || i % 3 === 0
            return (
              <div
                key={i}
                style={{
                  width: isFullWidth ? '100%' : 'clamp(300px, 60%, 800px)',
                  marginLeft: i % 2 === 1 && !isFullWidth ? 'auto' : '0',
                  marginBottom: '1px',
                  aspectRatio: isFullWidth ? '16/7' : '4/3',
                  overflow: 'hidden',
                  backgroundColor: 'var(--color-faint)',
                }}
              >
                <Image
                  src={urlFor(img).width(isFullWidth ? 2400 : 1200).height(isFullWidth ? 1050 : 900).fit('crop').url()}
                  alt={img.alt || post.title}
                  width={isFullWidth ? 2400 : 1200}
                  height={isFullWidth ? 1050 : 900}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  priority={i === 0}
                />
              </div>
            )
          })}
        </div>
      )}

      {/* Body */}
      {post.body && (
        <div
          style={{
            padding: 'clamp(3rem, 6vw, 6rem) clamp(1.5rem, 4vw, 3rem) clamp(6rem, 12vw, 12rem)',
            maxWidth: '64ch',
          }}
          className="animate-fade-up animate-fade-up-delay-2"
        >
          <div className="prose-anna">
            <PortableBody value={post.body} />
          </div>
        </div>
      )}
    </div>
  )
}
