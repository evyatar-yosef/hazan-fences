export const project = {
  name: 'project',
  title: 'Projects',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Project Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Project Category',
      type: 'string',
      options: {
        list: [
          { title: 'בנייה', value: 'בנייה' },
          { title: 'תשתיות', value: 'תשתיות' },
          { title: 'אירועים', value: 'אירועים' },
          { title: 'חקלאות', value: 'חקלאות' },
          { title: 'תעשייה', value: 'תעשייה' },
        ],
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'client',
      title: 'Client Name',
      type: 'string',
    },
    {
      name: 'duration',
      title: 'Project Duration',
      type: 'string',
    },
    {
      name: 'scope',
      title: 'Project Scope',
      type: 'string',
      description: 'לדוגמה: 2,400 מ׳ גידור היקפי',
    },
    {
      name: 'image',
      title: 'Project Image',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    },
  ],
}
