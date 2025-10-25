import { NextRequest, NextResponse } from 'next/server';
import { products } from '@/lib/data';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const search = searchParams.get('search');

  let filteredProducts = [...products];

  // Filter by category
  if (category && category !== 'All') {
    filteredProducts = filteredProducts.filter(
      product => product.category === category
    );
  }

  // Search by name or description
  if (search) {
    const searchLower = search.toLowerCase();
    filteredProducts = filteredProducts.filter(
      product =>
        product.name.toLowerCase().includes(searchLower) ||
        product.description.toLowerCase().includes(searchLower)
    );
  }

  return NextResponse.json({ products: filteredProducts });
}
