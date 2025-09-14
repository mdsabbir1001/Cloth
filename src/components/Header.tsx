import React, { useState } from 'react';
import { Search, ShoppingBag, Menu, X, User } from 'lucide-react';
import { categories } from '../data/products';

interface HeaderProps {
  onCategorySelect: (category: string) => void;
  onCartToggle: () => void;
  cartItems: number;
  onSearch: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  onCategorySelect, 
  onCartToggle, 
  cartItems,
  onSearch 
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Header */}
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer mr-8 lg:mr-12" onClick={() => onCategorySelect('all')}>
            <h1 className="text-2xl font-bold text-gray-900">
              <span className="text-red-600">Style</span>Haven
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 ml-4">
            <button
              onClick={() => onCategorySelect('all')}
              className="text-gray-700 hover:text-red-600 font-medium transition-colors duration-200"
            >
              All Products
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => onCategorySelect(category.slug)}
                className="text-gray-700 hover:text-red-600 font-medium transition-colors duration-200 capitalize"
              >
                {category.name}
              </button>
            ))}
          </nav>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden lg:flex items-center max-w-md mx-8 flex-1">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
          </form>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-700 hover:text-red-600 transition-colors duration-200">
              <User className="h-6 w-6" />
            </button>
            
            <button
              onClick={onCartToggle}
              className="relative p-2 text-gray-700 hover:text-red-600 transition-colors duration-200"
            >
              <ShoppingBag className="h-6 w-6" />
              {cartItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                  {cartItems}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-red-600 transition-colors duration-200"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <form onSubmit={handleSearch} className="lg:hidden mb-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                  <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                </div>
              </form>
              
              <button
                onClick={() => {
                  onCategorySelect('all');
                  setIsMenuOpen(false);
                }}
                className="text-left text-gray-700 hover:text-red-600 font-medium py-2 transition-colors duration-200"
              >
                All Products
              </button>
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => {
                    onCategorySelect(category.slug);
                    setIsMenuOpen(false);
                  }}
                  className="text-left text-gray-700 hover:text-red-600 font-medium py-2 transition-colors duration-200 capitalize"
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};