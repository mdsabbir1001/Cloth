import React from 'react';
import { categories } from '../data/products';

interface CategoryFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  selectedCategory,
  onCategoryChange
}) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg mb-8">
      <h3 className="text-lg font-semibold mb-4">Shop by Category</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <button
          onClick={() => onCategoryChange('all')}
          className={`p-4 rounded-lg border-2 transition-all duration-200 ${
            selectedCategory === 'all'
              ? 'border-red-600 bg-red-50 text-red-600'
              : 'border-gray-200 hover:border-red-600 hover:bg-red-50'
          }`}
        >
          <div className="text-center">
            <div className="text-3xl mb-2">🛍️</div>
            <span className="font-medium">All</span>
          </div>
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.slug)}
            className={`p-4 rounded-lg border-2 transition-all duration-200 ${
              selectedCategory === category.slug
                ? 'border-red-600 bg-red-50 text-red-600'
                : 'border-gray-200 hover:border-red-600 hover:bg-red-50'
            }`}
          >
            <div className="text-center">
              <img
                src={category.image}
                alt={category.name}
                className="w-12 h-12 object-cover rounded-full mx-auto mb-2"
              />
              <span className="font-medium text-sm">{category.name}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};