import fs from 'node:fs';
import path from 'node:path';
import type { Product } from '../data/products';

const CATEGORY_FOLDER_MAP: Record<string, string> = {
  'bunga-papan-wedding-malang': 'bunga-papan/wedding',
  'bunga-papan-duka-cita-malang': 'bunga-papan/duka-cita',
  'bunga-papan-congratulations-malang': 'bunga-papan/congratulations',
  'standing-flower-malang': 'standing-flower',
  'bunga-meja-malang': 'bunga-meja',
  'tanbulampot-malang': 'tanbulampot',
};

const PREFER_PRODUCT1_SLUGS = new Set([
  'bunga-papan-wedding-malang-006',
  'bunga-papan-congratulations-malang-003',
  'bunga-papan-duka-cita-malang-009',
  'bunga-papan-duka-cita-malang-010',
]);

function getExistingVariantPath(product: Product, filename: 'Product1.webp' | 'Product2.webp'): string | null {
  const folder = CATEGORY_FOLDER_MAP[product.categorySlug];
  if (!folder) return null;
  const relPath = `/images/produk/${folder}/${product.slug}/${filename}`;
  const absPath = path.join(process.cwd(), 'public', relPath);
  return fs.existsSync(absPath) ? relPath : null;
}

export function getProduct2Path(product: Product): string | null {
  return getExistingVariantPath(product, 'Product2.webp');
}

export function getShowcaseImage(product: Product): string {
  if (PREFER_PRODUCT1_SLUGS.has(product.slug)) {
    const product1 = getExistingVariantPath(product, 'Product1.webp');
    if (product1) return product1;
  }
  return getProduct2Path(product) || product.image;
}
