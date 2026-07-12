export const article = {
  name: 'article',
  title: 'Articles',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'id',
      title: 'Article ID (Slug)',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'בטיחות', value: 'בטיחות' },
          { title: 'מדריכים', value: 'מדריכים' },
          { title: 'תקנות', value: 'תקנות' },
          { title: 'חדשות', value: 'חדשות' },
        ],
      },
    },
    {
      name: 'date',
      title: 'Published Date',
      type: 'date',
      options: { dateFormat: 'DD.MM.YYYY' },
    },
    {
      name: 'readTime',
      title: 'Read Time',
      type: 'string',
    },
    {
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      rows: 3,
    },
    {
      name: 'content',
      title: 'Content',
      type: 'array',
      of: [{ type: 'block' }],
    },
    {
      name: 'image',
      title: 'Main Image',
      type: 'image',
      options: { hotspot: true },
    },
    {
      name: 'featured',
      title: 'Is Featured?',
      type: 'boolean',
      initialValue: false,
    },
  ],
}
