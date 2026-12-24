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

export function getProduct2Path(product: Product): string | null {
  const folder = CATEGORY_FOLDER_MAP[product.categorySlug];
  if (!folder) return null;
  const relPath = `/images/produk/${folder}/${product.slug}/Product2.webp`;
  const absPath = path.join(process.cwd(), 'public', relPath);
  return fs.existsSync(absPath) ? relPath : null;
}

export function getShowcaseImage(product: Product): string {
  return getProduct2Path(product) || product.image;
}
