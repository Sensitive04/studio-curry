import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'curry',
  title: 'Curry Item',
  type: 'document', // This makes it a root level item in the studio
  fields: [
    defineField({
      name: 'curryName',
      title: 'Curry Name',
      type: 'string',
      validation: (Rule) => Rule.required(), // Professional touch: make sure the name is mandatory
    }),
    defineField({
      name: 'price',
      title: 'Price (in Kyats)',
      type: 'number',
    }),
    defineField({
      name: 'photo',
      title: 'Curry Photo',
      type: 'image',
    }),
    defineField({
      name: 'isAvailableToday',
      title: 'Is Available Today?',
      type: 'boolean',
      initialValue: false, // Good practice: by default, it's 'No' until confirmed.
    }),
  ],
})