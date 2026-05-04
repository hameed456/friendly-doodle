import React from 'react';
import { motion } from 'framer-motion';
import { Product } from '@workspace/api-client-react';
import { useCart } from '@/hooks/use-cart';
import { getFallbackImage } from '@/lib/image-map';
import { Star, Plus } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';

interface FoodCardProps {
  product: Product;
}

export function FoodCard({ product }: FoodCardProps) {
  const { addToCart } = useCart();
  
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <Link href={`/menu/${product.id}`}>
      <motion.div 
        whileHover={{ y: -5 }}
        className="group relative bg-card rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer h-full flex flex-col"
      >
        <div className="relative aspect-square overflow-hidden bg-muted">
          <img 
            src={product.imageUrl || getFallbackImage(product.categoryId, product.id)} 
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute top-3 left-3 flex gap-2">
            {product.isVeg ? (
              <span className="bg-green-100 text-green-800 text-[10px] font-bold px-2 py-1 rounded border border-green-200 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-600"></span> VEG
              </span>
            ) : (
              <span className="bg-red-100 text-red-800 text-[10px] font-bold px-2 py-1 rounded border border-red-200 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span> NON-VEG
              </span>
            )}
            {product.isFeatured && (
              <span className="bg-accent text-accent-foreground text-[10px] font-bold px-2 py-1 rounded shadow-sm">
                CHEF'S PICK
              </span>
            )}
          </div>
        </div>
        
        <div className="p-4 flex flex-col flex-grow">
          <div className="flex justify-between items-start mb-1">
            <h3 className="font-serif font-semibold text-lg text-foreground line-clamp-1 group-hover:text-primary transition-colors">
              {product.name}
            </h3>
          </div>
          
          <p className="text-muted-foreground text-sm line-clamp-2 mb-3 flex-grow">
            {product.description || "A delicious traditional recipe prepared with authentic ingredients."}
          </p>
          
          <div className="flex items-center justify-between mt-auto">
            <div>
              <div className="flex items-center gap-1 mb-1">
                <Star className="w-3.5 h-3.5 fill-accent text-accent" />
                <span className="text-xs font-medium">{product.rating || 4.5}</span>
                <span className="text-xs text-muted-foreground">({product.reviewCount || 120})</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-semibold text-lg">₹{product.price}</span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-xs text-muted-foreground line-through">₹{product.originalPrice}</span>
                )}
              </div>
            </div>
            
            <Button 
              size="icon" 
              className="rounded-full h-10 w-10 bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm shadow-primary/20 transition-transform active:scale-95"
              onClick={handleAddToCart}
            >
              <Plus className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}