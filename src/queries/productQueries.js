import { sanityClient } from '../lib/sanity'

export async function getShopCategories() {
  return sanityClient.fetch(`
    *[_type == "productCategory"] | order(displayOrder asc) {
      _id,
      id,
      name,
      number,
      "items": *[
        _type == "product" &&
        references(^._id)
      ] | order(displayOrder asc) {
        _id,
        id,
        name,
        description,
        petType,
        image
      }
    }
  `)
}

export async function getFeaturedProducts() {
  return sanityClient.fetch(`
    *[_type == "product" && featured == true]
      | order(displayOrder asc) {
        _id,
        id,
        name,
        description,
        petType,
        image
      }
  `)
}