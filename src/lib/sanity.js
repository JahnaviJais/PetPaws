import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

export const sanityClient = createClient({
  projectId: 'n2ycmuih',
  dataset: 'production',
  apiVersion: '2025-01-01',
  useCdn: import.meta.env.PROD,
})

const builder = imageUrlBuilder(sanityClient)

export function urlFor(source) {
  return builder.image(source)
}