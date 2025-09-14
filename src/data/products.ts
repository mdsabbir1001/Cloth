import { Product, Category } from '../types';

export const categories: Category[] = [
  {
    id: '1',
    name: 'T-Shirts',
    slug: 'tshirts',
    image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg',
    description: 'Comfortable and stylish t-shirts for everyday wear'
  },
  {
    id: '2',
    name: 'Shirts',
    slug: 'shirts',
    image: 'https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg',
    description: 'Formal and casual shirts for all occasions'
  },
  {
    id: '3',
    name: 'Sarees',
    slug: 'sarees',
    image: 'https://images.pexels.com/photos/9594673/pexels-photo-9594673.jpeg',
    description: 'Elegant traditional sarees with modern touch'
  },
  {
    id: '4',
    name: 'Punjabi Pajamas',
    slug: 'punjabi-pajamas',
    image: 'https://images.pexels.com/photos/8839901/pexels-photo-8839901.jpeg',
    description: 'Authentic Punjabi wear for cultural celebrations'
  },
  {
    id: '5',
    name: 'Cosmetics',
    slug: 'cosmetics',
    image: 'https://images.pexels.com/photos/2113855/pexels-photo-2113855.jpeg',
    description: 'Premium beauty products for your daily routine'
  },
  {
    id: '6',
    name: 'Apparel',
    slug: 'apparel',
    image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
    description: 'Complete collection of fashion apparel'
  }
];

export const products: Product[] = [
  // T-Shirts
  {
    id: 't1',
    name: 'Classic Cotton T-Shirt',
    price: 29.99,
    originalPrice: 39.99,
    image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg',
    category: 'tshirts',
    description: 'Soft, breathable cotton t-shirt perfect for daily wear',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'White', 'Navy', 'Gray'],
    featured: true
  },
  {
    id: 't2',
    name: 'Vintage Graphic Tee',
    price: 34.99,
    image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg',
    category: 'tshirts',
    description: 'Trendy graphic design with vintage appeal',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'White', 'Burgundy']
  },

  // Shirts
  {
    id: 's1',
    name: 'Formal Business Shirt',
    price: 59.99,
    image: 'https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg',
    category: 'shirts',
    description: 'Professional shirt for business occasions',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Blue', 'Light Pink'],
    featured: true
  },
  {
    id: 's2',
    name: 'Casual Linen Shirt',
    price: 49.99,
    originalPrice: 65.99,
    image: 'https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg',
    category: 'shirts',
    description: 'Breathable linen shirt for casual outings',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Beige', 'Navy', 'Olive']
  },

  // Sarees
  {
    id: 'sa1',
    name: 'Silk Banarasi Saree',
    price: 199.99,
    image: 'https://images.pexels.com/photos/9594673/pexels-photo-9594673.jpeg',
    category: 'sarees',
    description: 'Luxurious silk saree with traditional Banarasi weaving',
    colors: ['Gold', 'Red', 'Purple', 'Green'],
    featured: true
  },
  {
    id: 'sa2',
    name: 'Designer Cotton Saree',
    price: 89.99,
    image: 'https://images.pexels.com/photos/9594673/pexels-photo-9594673.jpeg',
    category: 'sarees',
    description: 'Elegant cotton saree with modern prints',
    colors: ['Blue', 'Pink', 'Yellow', 'Orange']
  },

  // Punjabi Pajamas
  {
    id: 'pp1',
    name: 'Traditional Punjabi Set',
    price: 79.99,
    image: 'https://images.pexels.com/photos/8839901/pexels-photo-8839901.jpeg',
    category: 'punjabi-pajamas',
    description: 'Authentic Punjabi kurta and pajama set',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Cream', 'Maroon', 'Navy'],
    featured: true
  },
  {
    id: 'pp2',
    name: 'Festive Punjabi Outfit',
    price: 129.99,
    image: 'https://images.pexels.com/photos/8839901/pexels-photo-8839901.jpeg',
    category: 'punjabi-pajamas',
    description: 'Embroidered Punjabi set for special occasions',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Gold', 'Red', 'Royal Blue']
  },

  // Cosmetics
  {
    id: 'c1',
    name: 'Premium Foundation Set',
    price: 45.99,
    image: 'https://images.pexels.com/photos/2113855/pexels-photo-2113855.jpeg',
    category: 'cosmetics',
    description: 'Long-lasting foundation with natural coverage',
    colors: ['Fair', 'Medium', 'Deep'],
    featured: true
  },
  {
    id: 'c2',
    name: 'Lipstick Collection',
    price: 24.99,
    originalPrice: 34.99,
    image: 'https://images.pexels.com/photos/2113855/pexels-photo-2113855.jpeg',
    category: 'cosmetics',
    description: 'Vibrant lipstick collection with matte finish',
    colors: ['Red', 'Pink', 'Nude', 'Coral']
  },

  // Apparel
  {
    id: 'a1',
    name: 'Designer Jacket',
    price: 149.99,
    image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
    category: 'apparel',
    description: 'Stylish jacket for modern fashion',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Brown', 'Navy'],
    featured: true
  },
  {
    id: 'a2',
    name: 'Casual Dress',
    price: 69.99,
    originalPrice: 89.99,
    image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
    category: 'apparel',
    description: 'Comfortable dress for everyday elegance',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'Navy', 'Burgundy', 'Emerald']
  }
];