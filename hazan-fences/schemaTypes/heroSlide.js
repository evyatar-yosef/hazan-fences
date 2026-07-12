export const heroSlide = {
  name: 'heroSlide',
  title: 'תמונות הירו (דף הבית)',
  type: 'document',
  fields: [
    {
      name: 'image',
      title: 'תמונה',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'captionNum',
      title: 'מספר פרויקט / כיתוב קטן',
      type: 'string',
      description: 'לדוגמה: PROJECT № 1,847',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'captionText',
      title: 'כיתוב ראשי',
      type: 'string',
      description: 'לדוגמה: מגדלי אקרו · תל אביב · 2,400 מ׳',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'order',
      title: 'סדר תצוגה',
      type: 'number',
      description: 'מספר סידורי לקביעת סדר השקפים (לדוגמה 1, 2, 3, 4)',
      validation: (Rule) => Rule.required(),
    },
  ],
}
