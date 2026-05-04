import React, { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { useListProducts, useListCategories } from '@workspace/api-client-react';
import { FoodCard } from '@/components/shared/FoodCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Search, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';

export default function Menu() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const initialCategory = searchParams.get('category') ? parseInt(searchParams.get('category')!) : undefined;
  
  const [activeCategory, setActiveCategory] = useState<number | undefined>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Simple debounce for search
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const { data: categories, isLoading: catLoading } = useListCategories();
  
  const { data: products, isLoading: productsLoading } = useListProducts({
    categoryId: activeCategory,
    search: debouncedSearch || undefined,
  });

  return (
    <Layout>
      {/* Header */}
      <div className="bg-foreground text-background py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/chinese-pattern.png')]"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Our Menu</h1>
          <p className="text-white/80 max-w-2xl mx-auto">
            Discover our carefully curated selection of authentic dimsum and Chinese fusion dishes, prepared fresh daily by our master chefs.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar / Filters */}
          <div className="w-full md:w-64 shrink-0 space-y-8">
            <div className="sticky top-24">
              <div className="relative mb-6">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input 
                  placeholder="Search dishes..." 
                  className="pl-9 bg-card border-border rounded-full"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="bg-card rounded-2xl border border-border p-4 shadow-sm">
                <div className="flex items-center gap-2 font-bold mb-4 pb-2 border-b border-border">
                  <Filter className="w-4 h-4 text-primary" />
                  <h3>Categories</h3>
                </div>
                
                <div className="space-y-1">
                  <button
                    onClick={() => setActiveCategory(undefined)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      activeCategory === undefined 
                        ? 'bg-primary text-primary-foreground font-medium' 
                        : 'hover:bg-muted text-foreground'
                    }`}
                  >
                    All Dishes
                  </button>
                  
                  {catLoading ? (
                    Array(5).fill(0).map((_, i) => (
                      <Skeleton key={i} className="h-9 w-full rounded-lg mb-1" />
                    ))
                  ) : (
                    categories?.map(cat => (
                      <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeCategory === cat.id 
                            ? 'bg-primary text-primary-foreground font-medium' 
                            : 'hover:bg-muted text-foreground'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span>{cat.icon}</span>
                          {cat.name}
                        </span>
                        <span className={`text-[10px] py-0.5 px-2 rounded-full ${
                          activeCategory === cat.id ? 'bg-white/20' : 'bg-muted-foreground/10 text-muted-foreground'
                        }`}>
                          {cat.productCount}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-2xl font-serif font-bold text-foreground">
                {activeCategory 
                  ? categories?.find(c => c.id === activeCategory)?.name 
                  : debouncedSearch 
                    ? `Search: "${debouncedSearch}"` 
                    : 'All Dishes'}
              </h2>
              <span className="text-muted-foreground text-sm">
                {products?.length || 0} items found
              </span>
            </div>

            {productsLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array(6).fill(0).map((_, i) => (
                  <div key={i} className="space-y-4">
                    <Skeleton className="w-full aspect-square rounded-xl" />
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                ))}
              </div>
            ) : products && products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                  {products.map((product, i) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.2, delay: i * 0.05 }}
                      className="h-full"
                    >
                      <FoodCard product={product} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <div className="text-center py-20 bg-muted/30 rounded-2xl border border-dashed border-border">
                <div className="text-6xl mb-4 opacity-50">🥢</div>
                <h3 className="text-xl font-bold text-foreground mb-2">No dishes found</h3>
                <p className="text-muted-foreground max-w-md mx-auto mb-6">
                  We couldn't find any dishes matching your current filters. Try selecting a different category or search term.
                </p>
                <Button 
                  onClick={() => {
                    setActiveCategory(undefined);
                    setSearchQuery('');
                  }}
                  variant="outline"
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>

        </div>
      </div>
    </Layout>
  );
}