import Link from 'next/link'
import Image from 'next/image'
import { getAllPlay, urlFor } from '@/sanity/lib/client'
import BackLink from '@/components/BackLink'

export const metadata = {
  title: 'Play — Anna Sprang',
}

const TYPE_LABEL: Record<string, string> = {
  writing: 'Writing',
  experiment: 'Experiment',
  exhibition: 'Exhibition',
  note: 'Note',
}

export default async function PlayPage() {
  const posts = await getAllPlay().catch(() => [])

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
        <BackLink />
        <span
          style={{
            fontFamily: 'var(--font-syne)',
            fontWeight: 700,
            fontSize: 'clamp(0.7rem, 1vw, 0.85rem)',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--color-muted)',
          }}
        >
          Play
        </span>
      </header>

      {/* Posts */}
      <div
        style={{
          padding: '0 clamp(1.5rem, 4vw, 3rem) clamp(6rem, 10vw, 10rem)',
          borderTop: '1px solid var(--color-faint)',
        }}
      >
        {posts.length === 0 ? (
          <div
            style={{
              fontFamily: 'var(--font-ibm-mono)',
              fontWeight: 300,
              fontSize: '0.85rem',
              color: 'var(--color-muted)',
              marginTop: '6rem',
            }}
          >
            Nothing yet.
          </div>
        ) : (
          posts.map((post: any, i: number) => (
            <PlayItem key={post._id} post={post} index={i} />
          ))
        )}
      </div>
    </div>
  )
}

function PlayItem({ post, index }: { post: any; index: number }) {
  const img = post.coverImage
    ? urlFor(post.coverImage).width(800).height(600).fit('crop').url()
    : null

  const dateStr = post.date
    ? new Date(post.date).toLocaleDateString('de-DE', { year: 'numeric', month: '2-digit', day: '2-digit' })
    : ''

  return (
    <Link
      href={`/play/${post.slug.current}`}
      style={{
        display: 'grid',
        gridTemplateColumns: img ? '1fr 1fr' : '1fr',
        gap: 'clamp(1.5rem, 3vw, 2.5rem)',
        alignItems: 'start',
        textDecoration: 'none',
        borderBottom: '1px solid var(--color-faint)',
        padding: 'clamp(2rem, 4vw, 3.5rem) 0',
        opacity: 0,
        animation: 'fadeUp 0.6s cubic-bezier(0.25, 1, 0.5, 1) forwards',
        animationDelay: `${index * 0.06}s`,
      }}
      className="group"
    >
      {/* Text side */}
      <div>
        <div
          style={{
            display: 'flex',
            gap: '1.5rem',
            alignItems: 'baseline',
            marginBottom: '0.75rem',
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

        <h2
          style={{
            fontFamily: 'var(--font-syne)',
            fontWeight: 700,
            fontSize: 'clamp(1.1rem, 2.5vw, 1.8rem)',
            letterSpacing: '-0.03em',
            lineHeight: 1.05,
            color: 'var(--color-ink)',
            marginBottom: '0.75rem',
            transition: 'opacity 0.2s',
          }}
        >
          {post.title}
        </h2>

        {post.excerpt && (
          <p
            style={{
              fontFamily: 'var(--font-ibm-mono)',
              fontWeight: 300,
              fontSize: '0.82rem',
              color: 'var(--color-muted)',
              lineHeight: 1.65,
              maxWidth: '44ch',
            }}
          >
            {post.excerpt}
          </p>
        )}
      </div>

      {/* Image side */}
      {img && (
        <div
          style={{
            overflow: 'hidden',
            aspectRatio: '4/3',
            backgroundColor: 'var(--color-faint)',
          }}
        >
          <Image
            src={img}
            alt={post.coverImage?.alt || post.title}
            width={800}
            height={600}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.7s cubic-bezier(0.25, 1, 0.5, 1)',
            }}
            className="group-hover:scale-105"
          />
        </div>
      )}
    </Link>
  )
}
