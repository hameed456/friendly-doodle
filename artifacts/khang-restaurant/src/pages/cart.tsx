import React from 'react';
import { Layout } from '@/components/layout/Layout';
import { useCart } from '@/hooks/use-cart';
import { Link } from 'wouter';
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

export default function Cart() {
  const { items, updateQuantity, removeFromCart, cartTotal } = useCart();
  
  const deliveryFee = cartTotal < 500 ? 50 : 0;
  const tax = cartTotal * 0.05;
  const finalTotal = cartTotal + deliveryFee + tax;

  if (items.length === 0) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 min-h-[60vh] flex flex-col items-center justify-center text-center">
          <div className="w-32 h-32 bg-muted rounded-full flex items-center justify-center mb-6 text-primary/50">
            <ShoppingBag className="w-16 h-16" />
          </div>
          <h1 className="text-3xl font-serif font-bold text-foreground mb-4">Your Cart is Empty</h1>
          <p className="text-muted-foreground max-w-md mb-8">
            Looks like you haven't added anything to your cart yet. Explore our menu to find delicious authentic Chinese dishes.
          </p>
          <Link href="/menu">
            <Button size="lg" className="rounded-full px-8 h-12 text-lg">
              Explore Menu
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-foreground text-background py-10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/chinese-pattern.png')]"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-3xl md:text-4xl font-serif font-bold">Your Cart</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Cart Items */}
          <div className="flex-1 space-y-6">
            <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
              <div className="p-6 border-b border-border hidden sm:grid grid-cols-12 gap-4 text-sm font-bold text-muted-foreground uppercase tracking-wider">
                <div className="col-span-6">Product</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-2 text-right">Price</div>
                <div className="col-span-1"></div>
              </div>
              
              <div className="divide-y divide-border">
                {items.map(item => (
                  <div key={item.productId} className="p-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                    <div className="sm:col-span-6 flex items-center gap-4">
                      <div className="w-20 h-20 bg-muted rounded-xl overflow-hidden shrink-0 border border-border">
                        <img 
                          src={item.imageUrl || `/images/dimsum_${(item.productId % 4) + 1}.jpg`} 
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <Link href={`/menu/${item.productId}`}>
                          <h3 className="font-bold text-foreground hover:text-primary transition-colors">{item.name}</h3>
                        </Link>
                        <p className="text-sm text-muted-foreground">₹{item.price}</p>
                      </div>
                    </div>
                    
                    <div className="sm:col-span-3 flex justify-start sm:justify-center">
                      <div className="flex items-center bg-muted rounded-full p-1 border border-border">
                        <button 
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-background text-foreground transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center font-bold">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-background text-foreground transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="sm:col-span-2 text-left sm:text-right font-bold text-lg">
                      ₹{item.price * item.quantity}
                    </div>
                    
                    <div className="sm:col-span-1 text-right">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => removeFromCart(item.productId)}
                        className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-96 shrink-0">
            <div className="bg-card rounded-2xl border border-border p-6 shadow-sm sticky top-24">
              <h2 className="text-xl font-serif font-bold text-foreground mb-6">Order Summary</h2>
              
              <div className="space-y-4 text-sm mb-6">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal ({items.length} items)</span>
                  <span className="font-medium text-foreground">₹{cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax (5%)</span>
                  <span className="font-medium text-foreground">₹{tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Delivery Fee</span>
                  <span className="font-medium text-foreground">
                    {deliveryFee === 0 ? (
                      <span className="text-green-600 font-bold">Free</span>
                    ) : (
                      `₹${deliveryFee.toFixed(2)}`
                    )}
                  </span>
                </div>
                {deliveryFee > 0 && (
                  <p className="text-xs text-primary/80 bg-primary/5 p-2 rounded">
                    Add ₹{(500 - cartTotal).toFixed(2)} more to get free delivery!
                  </p>
                )}
              </div>
              
              <Separator className="mb-4" />
              
              <div className="flex justify-between items-center mb-8">
                <span className="text-lg font-bold text-foreground">Total</span>
                <span className="text-2xl font-bold text-primary">₹{finalTotal.toFixed(2)}</span>
              </div>
              
              <Link href="/checkout">
                <Button size="lg" className="w-full rounded-full h-14 text-lg bg-primary hover:bg-primary/90">
                  Proceed to Checkout <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              
              <div className="mt-4 text-center">
                <Link href="/menu" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}