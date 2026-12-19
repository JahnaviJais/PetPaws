import { createClient } from '@sanity/client'
import dotenv from 'dotenv'
import { parse } from '@babel/parser'
import fs from 'node:fs'
import path from 'node:path'
import { createReadStream } from 'node:fs'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const projectRoot = path.resolve(__dirname, '../..')
const dataFile = path.join(
  projectRoot,
  'src/data/productsData.js'
)

dotenv.config({
  path: path.resolve(__dirname, '../.env'),
})

const { SANITY_PROJECT_ID, SANITY_DATASET, SANITY_API_TOKEN } =
  process.env

if (!SANITY_PROJECT_ID || !SANITY_DATASET || !SANITY_API_TOKEN) {
  throw new Error('Missing Sanity environment variables in .env')
}

const client = createClient({
  projectId: SANITY_PROJECT_ID,
  dataset: SANITY_DATASET,
  token: SANITY_API_TOKEN,
  apiVersion: '2025-01-01',
  useCdn: false,
})

// Read the existing frontend data without importing image files.
const source = fs.readFileSync(dataFile, 'utf8')
const ast = parse(source, {
  sourceType: 'module',
  plugins: ['jsx'],
})

const imageImports = {}

for (const node of ast.program.body) {
  if (node.type !== 'ImportDeclaration') continue

  const defaultImport = node.specifiers.find(
    (specifier) => specifier.type === 'ImportDefaultSpecifier'
  )

  if (defaultImport) {
    imageImports[defaultImport.local.name] = path.resolve(
      path.dirname(dataFile),
      node.source.value
    )
  }
}

function evaluateNode(node) {
  if (!node) return undefined

  switch (node.type) {
    case 'StringLiteral':
    case 'NumericLiteral':
    case 'BooleanLiteral':
      return node.value

    case 'Identifier':
      if (Object.hasOwn(imageImports, node.name)) {
        return imageImports[node.name]
      }
      throw new Error(`Unsupported identifier: ${node.name}`)

    case 'ArrayExpression':
      return node.elements.map(evaluateNode)

    case 'ObjectExpression': {
      const result = {}

      for (const property of node.properties) {
        if (property.type !== 'ObjectProperty') continue

        const key =
          property.key.name ?? property.key.value

        result[key] = evaluateNode(property.value)
      }

      return result
    }

    default:
      throw new Error(`Unsupported data type: ${node.type}`)
  }
}

const declaration = ast.program.body.find(
  (node) =>
    node.type === 'ExportNamedDeclaration' &&
    node.declaration?.type === 'VariableDeclaration' &&
    node.declaration.declarations.some(
      (item) => item.id.name === 'productCategories'
    )
)

if (!declaration) {
  throw new Error('Could not find productCategories in productsData.js')
}

const categoriesNode = declaration.declaration.declarations.find(
  (item) => item.id.name === 'productCategories'
)

const productCategories = evaluateNode(categoriesNode.init)

const sanityCategories = await client.fetch(
  '*[_type == "productCategory"]{_id, id, name}'
)

const categoryMap = new Map(
  sanityCategories.map((category) => [category.id, category])
)

const imageCache = new Map()

async function uploadImage(imagePath) {
  const absolutePath = path.resolve(imagePath)

  if (imageCache.has(absolutePath)) {
    return imageCache.get(absolutePath)
  }

  if (!fs.existsSync(absolutePath)) {
    throw new Error(`Image not found: ${absolutePath}`)
  }

  const asset = await client.assets.upload(
    'image',
    createReadStream(absolutePath),
    {
      filename: path.basename(absolutePath),
    }
  )

  imageCache.set(absolutePath, asset._id)

  console.log(`Uploaded image: ${path.basename(absolutePath)}`)

  return asset._id
}

async function migrateProducts() {
  const totalProducts = productCategories.reduce(
    (total, category) => total + category.items.length,
    0
  )

  console.log(`Found ${productCategories.length} categories`)
  console.log(`Found ${totalProducts} products`)

  let migrated = 0

  for (const category of productCategories) {
    const sanityCategory = categoryMap.get(category.id)

    if (!sanityCategory) {
      throw new Error(
        `Sanity category not found: ${category.name} (${category.id})`
      )
    }

    for (let index = 0; index < category.items.length; index++) {
      const item = category.items[index]

      const assetId = await uploadImage(item.image)

      const productDocument = {
        _id: `product-${item.id}`,
        _type: 'product',

        id: item.id,
        name: item.name,
        description: item.description,
        petType: item.petType,

        image: {
          _type: 'image',
          asset: {
            _type: 'reference',
            _ref: assetId,
          },
        },

        category: {
          _type: 'reference',
          _ref: sanityCategory._id,
        },

        featured: false,
        displayOrder: index + 1,
      }

      await client.createOrReplace(productDocument)

      migrated++

      console.log(
        `[${migrated}/${totalProducts}] Migrated: ${item.name}`
      )
    }
  }

  console.log('\nProduct migration completed successfully!')
  console.log(`Total products migrated: ${migrated}`)
  console.log(`Unique images uploaded: ${imageCache.size}`)
}

migrateProducts().catch((error) => {
  console.error('\nMigration failed:', error)
  process.exitCode = 1
})