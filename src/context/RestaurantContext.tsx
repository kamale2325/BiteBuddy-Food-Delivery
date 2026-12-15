import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { Restaurant, MenuItem } from '../types';
import { MOCK_RESTAURANTS } from '../data/mockData';

type SortOption = 'default' | 'rating' | 'deliveryTime' | 'priceAsc' | 'priceDesc';
type PriceRangeOption = 'all' | 'under300' | '300to600' | 'above600';

interface Filters {
  pureVeg: boolean;
  fastDelivery: boolean; // < 25 mins
  ratingAbove4: boolean; // >= 4.3
  hasOffers: boolean;
  priceRange: PriceRangeOption;
  selectedCuisines: string[];
}

interface RestaurantContextType {
  allRestaurants: Restaurant[];
  filteredRestaurants: Restaurant[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string | null;
  setSelectedCategory: (category: string | null) => void;
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;
  filters: Filters;
  setFilter: <K extends keyof Filters>(key: K, value: Filters[K]) => void;
  toggleCuisine: (cuisine: string) => void;
  resetFilters: () => void;
  searchDishes: (query: string) => { restaurant: Restaurant; item: MenuItem }[];
  allCuisines: string[];
}

const defaultFilters: Filters = {
  pureVeg: false,
  fastDelivery: false,
  ratingAbove4: false,
  hasOffers: false,
  priceRange: 'all',
  selectedCuisines: []
};

const RestaurantContext = createContext<RestaurantContextType | undefined>(undefined);

export const RestaurantProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [filters, setFilters] = useState<Filters>(defaultFilters);

  // Extract all unique cuisines from the restaurants
  const allCuisines = useMemo(() => {
    const cuisinesSet = new Set<string>();
    MOCK_RESTAURANTS.forEach(r => r.cuisines.forEach(c => cuisinesSet.add(c)));
    return Array.from(cuisinesSet);
  }, []);

  const setFilter = <K extends keyof Filters>(key: K, value: Filters[K]) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const toggleCuisine = (cuisine: string) => {
    setFilters(prev => {
      const exists = prev.selectedCuisines.includes(cuisine);
      const selectedCuisines = exists
        ? prev.selectedCuisines.filter(c => c !== cuisine)
        : [...prev.selectedCuisines, cuisine];
      return { ...prev, selectedCuisines };
    });
  };

  const resetFilters = () => {
    setFilters(defaultFilters);
    setSelectedCategory(null);
    setSortBy('default');
  };

  // Dedicated helper to search dishes and return pairings of { restaurant, dish }
  const searchDishes = (query: string) => {
    if (!query.trim()) return [];
    const lowerQuery = query.toLowerCase();
    const results: { restaurant: Restaurant; item: MenuItem }[] = [];

    MOCK_RESTAURANTS.forEach(restaurant => {
      restaurant.menu.forEach(item => {
        if (
          item.name.toLowerCase().includes(lowerQuery) ||
          item.category.toLowerCase().includes(lowerQuery) ||
          item.description.toLowerCase().includes(lowerQuery)
        ) {
          results.push({ restaurant, item });
        }
      });
    });

    return results;
  };

  // Compute filtered and sorted restaurants
  const filteredRestaurants = useMemo(() => {
    let result = [...MOCK_RESTAURANTS];

    // 1. Category Filter
    if (selectedCategory) {
      result = result.filter(r => 
        // Checks if restaurant serves this category
        r.menu.some(item => item.category.toLowerCase() === selectedCategory.toLowerCase()) ||
        r.cuisines.some(c => c.toLowerCase().includes(selectedCategory.toLowerCase()))
      );
    }

    // 2. Search Query (matches restaurant name, cuisines, or menu items)
    if (searchQuery.trim()) {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(r => {
        const matchesName = r.name.toLowerCase().includes(lowerQuery);
        const matchesCuisine = r.cuisines.some(c => c.toLowerCase().includes(lowerQuery));
        const matchesMenu = r.menu.some(item => 
          item.name.toLowerCase().includes(lowerQuery) || 
          item.category.toLowerCase().includes(lowerQuery)
        );
        return matchesName || matchesCuisine || matchesMenu;
      });
    }

    // 3. Filters
    if (filters.pureVeg) {
      result = result.filter(r => r.veg);
    }

    if (filters.fastDelivery) {
      result = result.filter(r => r.deliveryTime <= 22);
    }

    if (filters.ratingAbove4) {
      result = result.filter(r => r.rating >= 4.4);
    }

    if (filters.hasOffers) {
      result = result.filter(r => !!r.offerBadge);
    }

    // Price Range Filter
    if (filters.priceRange !== 'all') {
      result = result.filter(r => {
        if (filters.priceRange === 'under300') return r.priceForTwo < 300;
        if (filters.priceRange === '300to600') return r.priceForTwo >= 300 && r.priceForTwo <= 600;
        if (filters.priceRange === 'above600') return r.priceForTwo > 600;
        return true;
      });
    }

    // Selected Cuisines Filter
    if (filters.selectedCuisines.length > 0) {
      result = result.filter(r => 
        filters.selectedCuisines.every(cuisine => r.cuisines.includes(cuisine))
      );
    }

    // 4. Sorting
    switch (sortBy) {
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'deliveryTime':
        result.sort((a, b) => a.deliveryTime - b.deliveryTime);
        break;
      case 'priceAsc':
        result.sort((a, b) => a.priceForTwo - b.priceForTwo);
        break;
      case 'priceDesc':
        result.sort((a, b) => b.priceForTwo - a.priceForTwo);
        break;
      default:
        // Default sort (featured restaurants first, then by rating)
        result.sort((a, b) => {
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          return b.rating - a.rating;
        });
        break;
    }

    return result;
  }, [selectedCategory, searchQuery, filters, sortBy]);

  return (
    <RestaurantContext.Provider
      value={{
        allRestaurants: MOCK_RESTAURANTS,
        filteredRestaurants,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        sortBy,
        setSortBy,
        filters,
        setFilter,
        toggleCuisine,
        resetFilters,
        searchDishes,
        allCuisines
      }}
    >
      {children}
    </RestaurantContext.Provider>
  );
};

export const useRestaurants = () => {
  const context = useContext(RestaurantContext);
  if (!context) {
    throw new Error('useRestaurants must be used within a RestaurantProvider');
  }
  return context;
};
