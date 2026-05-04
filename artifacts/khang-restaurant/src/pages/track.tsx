import React, { useState, useEffect } from 'react';
import { Layout } from '@/components/layout/Layout';
import { useTrackOrder, getTrackOrderQueryKey } from '@workspace/api-client-react';
import { Search, ClipboardList, ChefHat, Bike, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { motion } from 'framer-motion';

export default function TrackOrder() {
  const searchParams = new URLSearchParams(window.location.search);
  const initialId = searchParams.get('id') || '';
  
  const [searchInput, setSearchInput] = useState(initialId);
  const [orderIdToTrack, setOrderIdToTrack] = useState(initialId);
  
  const { data: order, isLoading, isError, error } = useTrackOrder(orderIdToTrack, {
    query: {
      enabled: !!orderIdToTrack,
      queryKey: getTrackOrderQueryKey(orderIdToTrack),
      refetchInterval: 10000,
    }
  });

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setOrderIdToTrack(searchInput.trim());
      // Update URL without reload
      window.history.pushState({}, '', `/track?id=${searchInput.trim()}`);
    }
  };

  const getStatusIndex = (status: string | undefined) => {
    switch (status) {
      case 'received': return 0;
      case 'preparing': return 1;
      case 'out_for_delivery': return 2;
      case 'delivered': return 3;
      default: return 0;
    }
  };

  const stages = [
    { id: 'received', title: 'Order Received', desc: 'We have received your order', icon: ClipboardList },
    { id: 'preparing', title: 'Preparing', desc: 'Our chefs are crafting your food', icon: ChefHat },
    { id: 'out_for_delivery', title: 'On the Way', desc: 'Your food is out for delivery', icon: Bike },
    { id: 'delivered', title: 'Delivered', desc: 'Enjoy your authentic meal!', icon: CheckCircle2 },
  ];

  const currentStageIndex = getStatusIndex(order?.status);

  return (
    <Layout>
      <div className="bg-foreground text-background py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/chinese-pattern.png')]"></div>
        <div className="container mx-auto px-4 relative z-10 text-center max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Track Your Order</h1>
          
          <form onSubmit={handleTrack} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input 
                placeholder="Enter your Order Reference ID (e.g. ORD-12345)" 
                className="pl-12 h-14 rounded-full bg-white/10 border-white/20 text-white placeholder:text-white/50 focus-visible:ring-primary text-lg"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
            </div>
            <Button type="submit" size="lg" className="h-14 px-8 rounded-full bg-primary hover:bg-primary/90 text-lg shadow-lg">
              Track
            </Button>
          </form>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 min-h-[50vh]">
        {!orderIdToTrack ? (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-serif font-bold mb-2">Enter your Order ID</h2>
            <p className="text-muted-foreground">Find your order ID in the confirmation email or success page.</p>
          </div>
        ) : isLoading ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
            <p className="text-muted-foreground">Locating your order...</p>
          </div>
        ) : isError ? (
          <div className="text-center py-20 bg-destructive/5 rounded-3xl border border-destructive/20 max-w-2xl mx-auto">
            <div className="w-20 h-20 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-8 h-8 text-destructive" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-destructive mb-2">Order Not Found</h2>
            <p className="text-muted-foreground mb-6">We couldn't find an order with ID: <span className="font-mono font-bold text-foreground">{orderIdToTrack}</span></p>
            <p className="text-sm">Please check your ID and try again.</p>
          </div>
        ) : order ? (
          <div className="max-w-4xl mx-auto">
            
            <div className="bg-card border border-border rounded-3xl p-6 md:p-10 shadow-sm mb-8">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 pb-6 border-b border-border gap-4">
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider font-bold mb-1">Order Reference</p>
                  <h2 className="text-2xl font-mono font-bold text-primary">{order.orderId}</h2>
                </div>
                <div className="text-left md:text-right">
                  <p className="text-sm text-muted-foreground mb-1">Estimated Delivery Time</p>
                  <p className="text-xl font-bold text-foreground">30-45 Mins</p>
                </div>
              </div>

              {/* Progress Tracker */}
              <div className="relative mb-12 mt-8">
                {/* Connecting Line background */}
                <div className="absolute top-1/2 left-0 w-full h-1 bg-muted -translate-y-1/2 hidden md:block z-0"></div>
                {/* Active Line */}
                <div 
                  className="absolute top-1/2 left-0 h-1 bg-primary -translate-y-1/2 hidden md:block z-0 transition-all duration-500 ease-in-out"
                  style={{ width: `${(currentStageIndex / (stages.length - 1)) * 100}%` }}
                ></div>

                <div className="relative z-10 flex flex-col md:flex-row justify-between gap-8 md:gap-0">
                  {stages.map((stage, i) => {
                    const Icon = stage.icon;
                    const isActive = i <= currentStageIndex;
                    const isCurrent = i === currentStageIndex;
                    
                    return (
                      <div key={stage.id} className="flex md:flex-col items-center gap-4 md:gap-3 group">
                        <div className={`
                          w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center shrink-0 border-4 transition-all duration-500
                          ${isActive ? 'bg-primary border-white text-white shadow-lg' : 'bg-background border-muted text-muted-foreground'}
                          ${isCurrent ? 'ring-4 ring-primary/20 scale-110' : ''}
                        `}>
                          <Icon className={`w-6 h-6 md:w-8 md:h-8 ${isCurrent ? 'animate-pulse' : ''}`} />
                        </div>
                        
                        {/* Mobile vertical line connecting steps */}
                        {i < stages.length - 1 && (
                          <div className="absolute w-1 h-full bg-muted left-7 md:hidden -z-10 mt-14" style={{ height: 'calc(100% - 3.5rem)' }}>
                            {isActive && <div className="w-full h-full bg-primary"></div>}
                          </div>
                        )}
                        
                        <div className="md:text-center md:absolute md:top-20 md:w-32 md:-ml-8">
                          <h4 className={`font-bold ${isActive ? 'text-foreground' : 'text-muted-foreground'}`}>{stage.title}</h4>
                          <p className="text-xs text-muted-foreground mt-1 hidden md:block">{stage.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Order Details */}
            <div className="bg-muted/30 border border-border rounded-3xl p-6 md:p-8">
              <h3 className="font-serif font-bold text-xl mb-6">Order Summary</h3>
              
              <div className="space-y-4 mb-6">
                {order.items?.map((item: any) => (
                  <div key={item.id} className="flex justify-between items-center bg-card p-4 rounded-xl border border-border">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-sm">
                        {item.quantity}x
                      </div>
                      <span className="font-medium">{item.productName}</span>
                    </div>
                    <span className="font-bold">₹{item.total}</span>
                  </div>
                ))}
              </div>
              
              <div className="flex justify-between items-center pt-4 border-t border-border">
                <span className="font-medium text-muted-foreground">Total Amount Paid</span>
                <span className="text-2xl font-bold text-foreground">₹{order.total}</span>
              </div>
            </div>

          </div>
        ) : null}
      </div>
    </Layout>
  );
}