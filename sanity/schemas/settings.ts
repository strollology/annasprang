import { defineField, defineType } from 'sanity'

export const settingsSchema = defineType({
  name: 'settings',
  title: 'Settings',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fields: [
    defineField({
      name: 'metaDescription',
      title: 'Meta Description',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'externalLinks',
      title: 'External Links',
      type: 'object',
      fields: [
        defineField({
          name: 'whatTheThing',
          title: '"What the Thing" URL (make →)',
          type: 'url',
        }),
        defineField({
          name: 'instagram',
          title: 'Instagram / Feed URL (no dull →)',
          type: 'url',
        }),
        defineField({
          name: 'email',
          title: 'Email',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'impressum',
      title: 'Impressum',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'datenschutz',
      title: 'Datenschutz',
      type: 'array',
      of: [{ type: 'block' }],
    }),
  ],
  preview: {
    select: {},
    prepare() {
      return { title: 'Site Settings' }
    },
  },
})
