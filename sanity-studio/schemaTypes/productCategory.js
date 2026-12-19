import { defineType, defineField } from 'sanity'

export const productCategory = defineType({
  name: 'productCategory',
  title: 'Product Categories',
  type: 'document',

  fields: [
    defineField({
      name: 'id',
      title: 'Category ID',
      type: 'string',
      description: 'Example: food-treats',
      validation: (Rule) => Rule.required().unique(),
    }),

    defineField({
      name: 'number',
      title: 'Category Number',
      type: 'string',
    }),

    defineField({
      name: 'name',
      title: 'Category Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'displayOrder',
      title: 'Display Order',
      type: 'number',
      initialValue: 0,
    }),
  ],
})