import fs from 'node:fs';
import path from 'node:path';
import type { Product } from '../data/products';

const CATEGORY_FOLDER_MAP: Record<string, string> = {
  'bunga-papan-wedding-malang': 'bunga-papan/wedding',
  'bunga-papan-duka-cita-malang': 'bunga-papan/duka-cita',
  'bunga-papan-congratulations-malang': 'bunga-papan/congratulations',
};

function getExistingVariantPath(product: Product, filename: 'Product1.webp' | 'Product2.webp'): string | null {
  const folder = CATEGORY_FOLDER_MAP[product.categorySlug];
  if (!folder) return null;
  const relPath = `/images/produk/${folder}/${product.slug}/${filename}`;
  const absPath = path.join(process.cwd(), 'public', relPath);
  return fs.existsSync(absPath) ? relPath : null;
}

export function getProduct1Path(product: Product): string | null {
  return getExistingVariantPath(product, 'Product1.webp');
}

export function getProduct2Path(product: Product): string | null {
  return getExistingVariantPath(product, 'Product2.webp');
}

export function getShowcaseImage(product: Product): string {
  return getProduct1Path(product) || getProduct2Path(product) || product.image;
}
