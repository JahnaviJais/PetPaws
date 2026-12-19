import { defineType, defineField } from 'sanity'

export const product = defineType({
  name: 'product',
  title: 'Products',
  type: 'document',

  fields: [
    defineField({
      name: 'id',
      title: 'Product ID',
      type: 'string',
      description: 'Example: dry-dog-food',
      validation: (Rule) => Rule.required().unique(),
    }),

    defineField({
      name: 'name',
      title: 'Product Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'description',
      title: 'Product Description',
      type: 'text',
      rows: 3,
    }),

    defineField({
      name: 'image',
      title: 'Product Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'petType',
      title: 'Pet Type',
      type: 'string',
    }),

    defineField({
      name: 'category',
      title: 'Product Category',
      type: 'reference',
      to: [{ type: 'productCategory' }],
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'featured',
      title: 'Show in Popular Products',
      type: 'boolean',
      initialValue: false,
    }),

    defineField({
      name: 'displayOrder',
      title: 'Display Order',
      type: 'number',
      initialValue: 0,
    }),
  ],
})