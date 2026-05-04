import React from 'react';
import { Layout } from '@/components/layout/Layout';
import { useGetTopProducts } from '@workspace/api-client-react';
import { FoodCard } from '@/components/shared/FoodCard';
import { Skeleton } from '@/components/ui/skeleton';
import { motion } from 'framer-motion';

export default function TopFoods() {
  const { data: topProducts, isLoading } = useGetTopProducts();

  return (
    <Layout>
      <div className="bg-foreground text-background py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <span className="text-accent tracking-widest uppercase text-sm font-bold mb-2 block">Curated Selection</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Top Rated Dishes</h1>
          <p className="text-white/80 max-w-2xl mx-auto">
            Our most loved creations, highly rated by our community of food lovers. If it's your first time, you can't go wrong with these.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {isLoading ? (
            Array(8).fill(0).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="w-full aspect-square rounded-xl" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))
          ) : topProducts && topProducts.length > 0 ? (
            topProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="h-full"
              >
                {/* Add a ranking badge to top 3 */}
                <div className="relative h-full">
                  {i < 3 && (
                    <div className="absolute -top-3 -left-3 w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-serif font-bold text-lg z-20 shadow-lg border-2 border-background">
                      #{i + 1}
                    </div>
                  )}
                  <FoodCard product={product} />
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full text-center py-20 text-muted-foreground">
              No top products available at the moment.
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}