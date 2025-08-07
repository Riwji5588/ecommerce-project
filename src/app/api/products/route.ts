// app/api/products/route.ts
import { NextRequest, NextResponse } from 'next/server';

// Mock products data
const mockProducts = [
  {
    id: 1,
    name: 'iPhone 15 Pro',
    description: 'Latest Apple smartphone with advanced Pro features',
    price: 1199.99,
    stockQuantity: 30,
    categoryId: 1,
    imageUrl: '/api/placeholder/300/200',
    isActive: true,
    createdAt: '2024-08-01'
  },
  {
    id: 2,
    name: 'MacBook Air M3',
    description: 'Powerful and lightweight laptop with M3 chip',
    price: 1299.99,
    stockQuantity: 25,
    categoryId: 1,
    imageUrl: '/api/placeholder/300/200',
    isActive: true,
    createdAt: '2024-08-01'
  },
  {
    id: 3,
    name: 'Premium Cotton T-Shirt',
    description: 'Comfortable 100% organic cotton t-shirt',
    price: 29.99,
    stockQuantity: 100,
    categoryId: 2,
    imageUrl: '/api/placeholder/300/200',
    isActive: true,
    createdAt: '2024-08-01'
  }
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '12');
    
    let filteredProducts = mockProducts;
    
    // Filter by category
    if (category) {
      filteredProducts = filteredProducts.filter(
        product => product.categoryId === parseInt(category)
      );
    }
    
    // Filter by search term
    if (search) {
      filteredProducts = filteredProducts.filter(
        product => 
          product.name.toLowerCase().includes(search.toLowerCase()) ||
          product.description.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);
    
    return NextResponse.json({
      success: true,
      data: paginatedProducts,
      pagination: {
        page,
        limit,
        total: filteredProducts.length,
        pages: Math.ceil(filteredProducts.length / limit)
      }
    });
    
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Server error'
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const productData = await request.json();
    
    // TODO: Implement product creation
    // - Validate data
    // - Save to database
    // - Handle image uploads
    
    return NextResponse.json({
      success: true,
      data: {
        id: Date.now(),
        ...productData,
        createdAt: new Date().toISOString()
      }
    });
    
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Server error'
    }, { status: 500 });
  }
}
