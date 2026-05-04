import React from 'react';
import { Layout } from '@/components/layout/Layout';
import { useCart } from '@/hooks/use-cart';
import { useAuth } from '@/hooks/use-auth';
import { useCreateOrder } from '@workspace/api-client-react';
import { useLocation } from 'wouter';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Banknote, CreditCard, Smartphone, Wallet, Loader2 } from 'lucide-react';
import { CreateOrderBodyPaymentMethod } from '@workspace/api-client-react';

const formSchema = z.object({
  customerName: z.string().min(2, 'Name must be at least 2 characters'),
  customerPhone: z.string().min(10, 'Valid phone number required'),
  customerEmail: z.string().email('Valid email required').optional().or(z.literal('')),
  deliveryAddress: z.string().min(10, 'Full delivery address is required'),
  notes: z.string().optional(),
  paymentMethod: z.enum(['cod', 'card', 'upi', 'wallet'] as const)
});

export default function Checkout() {
  const [, setLocation] = useLocation();
  const { items, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  
  const deliveryFee = cartTotal < 500 ? 50 : 0;
  const tax = cartTotal * 0.05;
  const finalTotal = cartTotal + deliveryFee + tax;

  const createOrder = useCreateOrder();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      customerName: user?.name || '',
      customerPhone: user?.phone || '',
      customerEmail: user?.email || '',
      deliveryAddress: '',
      notes: '',
      paymentMethod: 'cod',
    },
  });

  // Redirect if cart is empty
  React.useEffect(() => {
    if (items.length === 0 && !createOrder.isSuccess) {
      setLocation('/cart');
    }
  }, [items.length, setLocation, createOrder.isSuccess]);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      const orderItems = items.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.price
      }));

      const orderData = {
        ...values,
        paymentMethod: values.paymentMethod as CreateOrderBodyPaymentMethod,
        items: orderItems
      };

      createOrder.mutate({ data: orderData }, {
        onSuccess: (order) => {
          clearCart();
          setLocation(`/order-success?id=${order.orderId}`);
        },
        onError: (error) => {
          toast.error(error.message || 'Failed to place order. Please try again.');
        }
      });
    } catch (error) {
      console.error('Checkout error:', error);
    }
  };

  if (items.length === 0 && !createOrder.isSuccess) {
    return null; // Will redirect
  }

  return (
    <Layout>
      <div className="bg-foreground text-background py-8 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-center">Checkout</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col lg:flex-row gap-10">
            
            {/* Left Column - Forms */}
            <div className="flex-1 space-y-8">
              
              {/* Delivery Details */}
              <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
                <h2 className="text-xl font-serif font-bold mb-6 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm">1</span>
                  Delivery Details
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <FormField
                    control={form.control}
                    name="customerName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="customerPhone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="+91 9876543210" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="customerEmail"
                  render={({ field }) => (
                    <FormItem className="mb-4">
                      <FormLabel>Email Address (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="john@example.com" type="email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="deliveryAddress"
                  render={({ field }) => (
                    <FormItem className="mb-4">
                      <FormLabel>Complete Delivery Address</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="House/Flat No., Building Name, Street, Landmark, Area, City, Pincode" 
                          className="min-h-[100px]"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="notes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Delivery Instructions (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="E.g. Leave at front door, ring bell twice" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Payment Method */}
              <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
                <h2 className="text-xl font-serif font-bold mb-6 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm">2</span>
                  Payment Method
                </h2>
                
                <FormField
                  control={form.control}
                  name="paymentMethod"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="grid grid-cols-1 md:grid-cols-2 gap-4"
                        >
                          <FormItem>
                            <FormControl>
                              <div className={`relative flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${field.value === 'cod' ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-border hover:border-primary/50'}`}>
                                <RadioGroupItem value="cod" id="cod" className="absolute right-4" />
                                <div className="w-10 h-10 bg-background rounded-full flex items-center justify-center text-primary shadow-sm">
                                  <Banknote className="w-5 h-5" />
                                </div>
                                <Label htmlFor="cod" className="cursor-pointer font-bold flex-1">
                                  Cash on Delivery
                                </Label>
                              </div>
                            </FormControl>
                          </FormItem>

                          <FormItem>
                            <FormControl>
                              <div className={`relative flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${field.value === 'upi' ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-border hover:border-primary/50'}`}>
                                <RadioGroupItem value="upi" id="upi" className="absolute right-4" />
                                <div className="w-10 h-10 bg-background rounded-full flex items-center justify-center text-primary shadow-sm">
                                  <Smartphone className="w-5 h-5" />
                                </div>
                                <Label htmlFor="upi" className="cursor-pointer font-bold flex-1">
                                  UPI
                                </Label>
                              </div>
                            </FormControl>
                          </FormItem>

                          <FormItem>
                            <FormControl>
                              <div className={`relative flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${field.value === 'card' ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-border hover:border-primary/50'}`}>
                                <RadioGroupItem value="card" id="card" className="absolute right-4" />
                                <div className="w-10 h-10 bg-background rounded-full flex items-center justify-center text-primary shadow-sm">
                                  <CreditCard className="w-5 h-5" />
                                </div>
                                <Label htmlFor="card" className="cursor-pointer font-bold flex-1">
                                  Credit / Debit Card
                                </Label>
                              </div>
                            </FormControl>
                          </FormItem>

                          <FormItem>
                            <FormControl>
                              <div className={`relative flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${field.value === 'wallet' ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-border hover:border-primary/50'}`}>
                                <RadioGroupItem value="wallet" id="wallet" className="absolute right-4" />
                                <div className="w-10 h-10 bg-background rounded-full flex items-center justify-center text-primary shadow-sm">
                                  <Wallet className="w-5 h-5" />
                                </div>
                                <Label htmlFor="wallet" className="cursor-pointer font-bold flex-1">
                                  Mobile Wallet
                                </Label>
                              </div>
                            </FormControl>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Right Column - Order Summary */}
            <div className="w-full lg:w-96 shrink-0">
              <div className="bg-card rounded-2xl border border-border p-6 shadow-sm sticky top-24">
                <h2 className="text-xl font-serif font-bold text-foreground mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2">
                  {items.map(item => (
                    <div key={item.productId} className="flex justify-between items-start gap-4">
                      <div className="flex gap-3">
                        <div className="w-12 h-12 bg-muted rounded-lg overflow-hidden shrink-0">
                          <img 
                            src={item.imageUrl || `/images/dimsum_${(item.productId % 4) + 1}.jpg`} 
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-medium text-sm line-clamp-1">{item.name}</p>
                          <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <span className="font-medium text-sm">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
                
                <div className="border-t border-border pt-4 space-y-3 text-sm mb-6">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span className="font-medium text-foreground">₹{cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Tax (5%)</span>
                    <span className="font-medium text-foreground">₹{tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Delivery</span>
                    <span className="font-medium text-foreground">
                      {deliveryFee === 0 ? 'Free' : `₹${deliveryFee.toFixed(2)}`}
                    </span>
                  </div>
                </div>
                
                <div className="border-t border-border pt-4 flex justify-between items-center mb-8">
                  <span className="text-lg font-bold text-foreground">Total</span>
                  <span className="text-2xl font-bold text-primary">₹{finalTotal.toFixed(2)}</span>
                </div>
                
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full rounded-full h-14 text-lg bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
                  disabled={createOrder.isPending}
                >
                  {createOrder.isPending ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" /> Processing...
                    </>
                  ) : (
                    `Pay ₹${finalTotal.toFixed(2)}`
                  )}
                </Button>
                <p className="text-center text-xs text-muted-foreground mt-4">
                  By placing your order, you agree to our Terms of Service and Privacy Policy.
                </p>
              </div>
            </div>
            
          </form>
        </Form>
      </div>
    </Layout>
  );
}