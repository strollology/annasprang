import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
  token: process.env.SANITY_API_TOKEN,
})

const builder = imageUrlBuilder(client)

export function urlFor(source: Parameters<typeof builder.image>[0]) {
  return builder.image(source)
}

// ─── Queries ───────────────────────────────────────────────────────────────

export async function getSettings() {
  return client.fetch(`*[_type == "settings"][0]{
    metaDescription,
    externalLinks,
    impressum,
    datenschutz
  }`)
}

export async function getAllWork() {
  return client.fetch(`*[_type == "work"] | order(order asc, year desc){
    _id,
    title,
    slug,
    year,
    client,
    description,
    "coverImage": images[0]{..., "lqip": asset->metadata.lqip},
    tags,
    featured
  }`)
}

export async function getWorkBySlug(slug: string) {
  return client.fetch(
    `*[_type == "work" && slug.current == $slug][0]{
      _id,
      title,
      slug,
      year,
      client,
      description,
      images[]{..., "lqip": asset->metadata.lqip},
      body[]{
        ...,
        _type == "image" => {
          ...,
          "lqip": asset->metadata.lqip
        }
      },
      tags
    }`,
    { slug }
  )
}

export async function getAllPlay() {
  return client.fetch(`*[_type == "play"] | order(date desc){
    _id,
    title,
    slug,
    date,
    type,
    excerpt,
    "coverImage": images[0]{..., "lqip": asset->metadata.lqip}
  }`)
}

export async function getPlayBySlug(slug: string) {
  return client.fetch(
    `*[_type == "play" && slug.current == $slug][0]{
      _id,
      title,
      slug,
      date,
      type,
      excerpt,
      images[]{..., "lqip": asset->metadata.lqip},
      body[]{
        ...,
        _type == "image" => {
          ...,
          "lqip": asset->metadata.lqip
        }
      }
    }`,
    { slug }
  )
}
