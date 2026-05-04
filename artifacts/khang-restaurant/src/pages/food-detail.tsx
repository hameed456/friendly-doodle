import React, { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { useRoute } from 'wouter';
import { useGetProduct, useListReviews } from '@workspace/api-client-react';
import { useCart } from '@/hooks/use-cart';
import { getFallbackImage } from '@/lib/image-map';
import { Minus, Plus, ShoppingCart, Star, ArrowLeft, Info, Leaf, Flame } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { Link } from 'wouter';
import { toast } from 'sonner';

export default function FoodDetail() {
  const [, params] = useRoute('/menu/:id');
  const id = parseInt(params?.id || '0');
  
  const { data: product, isLoading, isError } = useGetProduct(id);
  const { data: reviews, isLoading: reviewsLoading } = useListReviews({ productId: id });
  
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (isError) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
          <p className="text-muted-foreground mb-8">The dish you're looking for doesn't exist or has been removed.</p>
          <Link href="/menu">
            <Button>Return to Menu</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
      toast.success(`Added ${quantity} ${product.name} to cart`);
    }
  };

  const handleQuantityChange = (delta: number) => {
    const newQty = quantity + delta;
    if (newQty >= 1 && newQty <= 20) {
      setQuantity(newQty);
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <Link href="/menu" className="inline-flex items-center text-muted-foreground hover:text-primary mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Menu
        </Link>

        {isLoading ? (
          <div className="grid md:grid-cols-2 gap-10">
            <Skeleton className="w-full aspect-square rounded-2xl" />
            <div className="space-y-6">
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-6 w-1/4" />
              <Skeleton className="h-24 w-full" />
              <div className="flex gap-4">
                <Skeleton className="h-12 w-32" />
                <Skeleton className="h-12 flex-1" />
              </div>
            </div>
          </div>
        ) : product ? (
          <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
            {/* Image Column */}
            <div className="relative">
              <div className="aspect-square bg-muted rounded-3xl overflow-hidden shadow-lg border border-border">
                <img 
                  src={product.imageUrl || getFallbackImage(product.categoryId, product.id)} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isFeatured && (
                  <span className="bg-accent text-accent-foreground text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                    Chef's Pick
                  </span>
                )}
                {product.isVeg ? (
                  <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1.5 border border-green-200">
                    <Leaf className="w-3 h-3" /> Vegetarian
                  </span>
                ) : (
                  <span className="bg-red-100 text-red-800 text-xs font-bold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1.5 border border-red-200">
                    <Flame className="w-3 h-3" /> Non-Veg
                  </span>
                )}
              </div>
            </div>

            {/* Details Column */}
            <div className="flex flex-col">
              <div className="mb-2 text-primary font-medium text-sm tracking-wider uppercase">
                {product.categoryName || 'Menu Item'}
              </div>
              
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4 leading-tight">
                {product.name}
              </h1>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1 bg-accent/20 text-accent-foreground px-3 py-1 rounded-full font-medium">
                  <Star className="w-4 h-4 fill-accent text-accent" />
                  <span>{product.rating || 4.8}</span>
                  <span className="text-muted-foreground ml-1">({product.reviewCount || 120} reviews)</span>
                </div>
                
                {product.servingSize && (
                  <span className="text-muted-foreground text-sm flex items-center gap-1">
                    <Info className="w-4 h-4" /> {product.servingSize}
                  </span>
                )}
              </div>
              
              <div className="flex items-baseline gap-3 mb-8">
                <span className="text-4xl font-bold text-foreground">₹{product.price}</span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-xl text-muted-foreground line-through">₹{product.originalPrice}</span>
                )}
              </div>
              
              <div className="prose prose-sm md:prose-base dark:prose-invert mb-8">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {product.description || "A delicious traditional recipe prepared with authentic ingredients. Our master chefs ensure every bite is perfectly balanced and bursting with flavor."}
                </p>
                
                {product.ingredients && (
                  <div className="mt-6 p-4 bg-muted/50 rounded-xl border border-border">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-foreground mb-2 flex items-center gap-2">
                      Ingredients
                    </h3>
                    <p className="text-muted-foreground">{product.ingredients}</p>
                  </div>
                )}
              </div>
              
              <div className="mt-auto pt-6 border-t border-border">
                {product.isAvailable ? (
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex items-center bg-muted rounded-full p-1 border border-border h-14 w-full sm:w-36 shrink-0">
                      <button 
                        onClick={() => handleQuantityChange(-1)}
                        className="w-12 h-12 rounded-full flex items-center justify-center hover:bg-background text-foreground transition-colors"
                        disabled={quantity <= 1}
                      >
                        <Minus className="w-5 h-5" />
                      </button>
                      <span className="flex-1 text-center font-bold text-lg">{quantity}</span>
                      <button 
                        onClick={() => handleQuantityChange(1)}
                        className="w-12 h-12 rounded-full flex items-center justify-center hover:bg-background text-foreground transition-colors"
                        disabled={quantity >= 20}
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                    
                    <Button 
                      size="lg" 
                      onClick={handleAddToCart}
                      className="flex-1 rounded-full h-14 text-lg bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20"
                    >
                      <ShoppingCart className="w-5 h-5 mr-2" />
                      Add to Cart — ₹{product.price * quantity}
                    </Button>
                  </div>
                ) : (
                  <div className="bg-destructive/10 text-destructive p-4 rounded-xl text-center font-bold border border-destructive/20">
                    Currently Unavailable
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : null}

        {/* Reviews Section */}
        {product && (
          <div className="mt-20">
            <Separator className="mb-10" />
            <h2 className="text-2xl font-serif font-bold mb-8">Customer Reviews</h2>
            
            {reviewsLoading ? (
              <div className="grid md:grid-cols-2 gap-6">
                <Skeleton className="h-32 rounded-xl" />
                <Skeleton className="h-32 rounded-xl" />
              </div>
            ) : reviews && reviews.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {reviews.map(review => (
                  <div key={review.id} className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center font-bold">
                          {review.customerName.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-sm">{review.customerName}</p>
                          <p className="text-xs text-muted-foreground">{review.createdAt || 'Recently'}</p>
                        </div>
                      </div>
                      <div className="flex">
                        {Array(5).fill(0).map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-3 h-3 ${i < review.rating ? 'fill-accent text-accent' : 'text-muted'}`} 
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm italic">"{review.comment}"</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground italic">No reviews yet for this dish. Be the first to try it!</p>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
}