import { PortableText } from '@portabletext/react'
import Image from 'next/image'
import { urlFor } from '@/sanity/lib/client'

const components = {
  types: {
    image: ({ value }: any) => {
      if (!value?.asset) return null
      return (
        <figure style={{ margin: '2em 0' }}>
          <div
            style={{
              overflow: 'hidden',
              backgroundColor: 'var(--color-faint)',
            }}
          >
            <Image
              src={urlFor(value).width(1200).url()}
              alt={value.alt || ''}
              width={1200}
              height={800}
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
          {value.caption && (
            <figcaption
              style={{
                fontFamily: 'var(--font-ibm-mono)',
                fontSize: '0.72rem',
                color: 'var(--color-muted)',
                marginTop: '0.5rem',
                fontStyle: 'italic',
              }}
            >
              {value.caption}
            </figcaption>
          )}
        </figure>
      )
    },
  },
  marks: {
    link: ({ value, children }: any) => {
      const target = value?.blank ? '_blank' : '_self'
      return (
        <a
          href={value?.href}
          target={target}
          rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        >
          {children}
        </a>
      )
    },
  },
  block: {
    h2: ({ children }: any) => <h2>{children}</h2>,
    h3: ({ children }: any) => <h3>{children}</h3>,
    normal: ({ children }: any) => <p>{children}</p>,
    blockquote: ({ children }: any) => <blockquote>{children}</blockquote>,
  },
}

interface Props {
  value: any[]
}

export default function PortableBody({ value }: Props) {
  return <PortableText value={value} components={components} />
}
