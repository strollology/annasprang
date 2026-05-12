import Link from 'next/link'
import Image from 'next/image'
import { getAllWork } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/client'
import BackLink from '@/components/BackLink'

export const metadata = {
  title: 'Work — Anna Sprang',
}

export default async function WorkPage() {
  const projects = await getAllWork().catch(() => [])

  return (
    <div
      style={{
        backgroundColor: 'var(--color-paper)',
        minHeight: '100svh',
      }}
    >
      {/* Minimal top bar */}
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
          Work
        </span>
      </header>

      {/* Project list */}
      <div style={{ padding: '0 clamp(1.5rem, 4vw, 3rem) clamp(4rem, 8vw, 8rem)' }}>
        {projects.length === 0 ? (
          <div
            style={{
              fontFamily: 'var(--font-ibm-mono)',
              fontWeight: 300,
              fontSize: '0.85rem',
              color: 'var(--color-muted)',
              marginTop: '6rem',
            }}
          >
            No projects yet.
          </div>
        ) : (
          <div className="work-grid">
            {projects.map((project: any, i: number) => (
              <WorkItem key={project._id} project={project} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function WorkItem({ project, index }: { project: any; index: number }) {
  const img = project.coverImage
    ? urlFor(project.coverImage).width(1200).height(900).fit('crop').url()
    : null

  return (
    <Link
      href={`/work/${project.slug.current}`}
      style={{
        display: 'block',
        textDecoration: 'none',
        borderTop: '1px solid var(--color-faint)',
        padding: 'clamp(2rem, 4vw, 3rem) 0',
        paddingRight: index % 2 === 0 ? 'clamp(1.5rem, 4vw, 3rem)' : '0',
        paddingLeft: index % 2 === 1 ? 'clamp(1.5rem, 4vw, 3rem)' : '0',
        opacity: 0,
        animation: 'fadeUp 0.6s cubic-bezier(0.25, 1, 0.5, 1) forwards',
        animationDelay: `${index * 0.07}s`,
      }}
      className="group"
    >
      {/* Image */}
      {img && (
        <div
          style={{
            overflow: 'hidden',
            marginBottom: '1.25rem',
            aspectRatio: '4/3',
            backgroundColor: 'var(--color-faint)',
          }}
        >
          <Image
            src={img}
            alt={project.coverImage?.alt || project.title}
            width={1200}
            height={900}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.7s cubic-bezier(0.25, 1, 0.5, 1)',
              transform: 'scale(1)',
            }}
            className="group-hover:scale-105"
          />
        </div>
      )}

      {/* Meta */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.4rem' }}>
        <h2
          style={{
            fontFamily: 'var(--font-syne)',
            fontWeight: 700,
            fontSize: 'clamp(1rem, 2vw, 1.3rem)',
            letterSpacing: '-0.03em',
            color: 'var(--color-ink)',
            lineHeight: 1.1,
          }}
        >
          {project.title}
        </h2>
        <span
          style={{
            fontFamily: 'var(--font-ibm-mono)',
            fontWeight: 300,
            fontSize: '0.75rem',
            color: 'var(--color-muted)',
            marginLeft: '1rem',
            flexShrink: 0,
          }}
        >
          {project.year}
        </span>
      </div>

      {project.client && (
        <p
          style={{
            fontFamily: 'var(--font-ibm-mono)',
            fontWeight: 300,
            fontSize: '0.8rem',
            color: 'var(--color-muted)',
            marginBottom: '0.75rem',
          }}
        >
          {project.client}
        </p>
      )}

      {project.description && (
        <p
          style={{
            fontFamily: 'var(--font-ibm-mono)',
            fontWeight: 300,
            fontSize: '0.82rem',
            color: 'var(--color-ink)',
            lineHeight: 1.65,
            maxWidth: '40ch',
          }}
        >
          {project.description}
        </p>
      )}

      {project.tags && project.tags.length > 0 && (
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.75rem' }}>
          {project.tags.map((tag: string) => (
            <span
              key={tag}
              style={{
                fontFamily: 'var(--font-ibm-mono)',
                fontSize: '0.7rem',
                color: 'var(--color-muted)',
                border: '1px solid var(--color-faint)',
                padding: '0.15rem 0.5rem',
                letterSpacing: '0.04em',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </Link>
  )
}
