import React from 'react';
import { Layout } from '@/components/layout/Layout';
import { useAuth } from '@/hooks/use-auth';
import { useGetUserOrders, useGetProfile, getGetUserOrdersQueryKey, getGetProfileQueryKey } from '@workspace/api-client-react';
import { useLocation } from 'wouter';
import { LogOut, User, Package, MapPin, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Link } from 'wouter';

export default function Profile() {
  const [location, setLocation] = useLocation();
  const { isAuthenticated, logout, user } = useAuth();
  
  const { data: orders, isLoading: ordersLoading } = useGetUserOrders({
    query: {
      enabled: isAuthenticated,
      queryKey: getGetUserOrdersQueryKey(),
    }
  });

  const { data: profile, isLoading: profileLoading } = useGetProfile({
    query: {
      enabled: isAuthenticated,
      queryKey: getGetProfileQueryKey(),
    }
  });

  React.useEffect(() => {
    if (!isAuthenticated) {
      setLocation('/login');
    }
  }, [isAuthenticated, setLocation]);

  if (!isAuthenticated) return null;

  const handleLogout = () => {
    logout();
    setLocation('/');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-green-100 text-green-800 border-green-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  return (
    <Layout>
      <div className="bg-foreground text-background py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/chinese-pattern.png')]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-6 max-w-4xl mx-auto">
            <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-4xl font-serif text-white border-4 border-white/20 shadow-xl">
              {profile?.name?.charAt(0) || user?.name?.charAt(0) || 'U'}
            </div>
            <div className="text-center md:text-left flex-1">
              <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">
                {profile?.name || user?.name || 'Guest User'}
              </h1>
              <p className="text-white/70 font-medium">Member since {new Date(profile?.createdAt || Date.now()).getFullYear()}</p>
            </div>
            <Button onClick={handleLogout} variant="outline" className="bg-transparent border-white/30 text-white hover:bg-white/10 rounded-full">
              <LogOut className="w-4 h-4 mr-2" /> Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          
          {/* Profile Details */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
              <h2 className="text-xl font-bold font-serif mb-6 flex items-center gap-2">
                <User className="w-5 h-5 text-primary" /> Contact Info
              </h2>
              
              {profileLoading ? (
                <div className="space-y-4">
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="w-4 h-4 text-muted-foreground shrink-0" />
                    <span className="truncate">{profile?.email || user?.email}</span>
                  </div>
                  {profile?.phone && (
                    <div className="flex items-center gap-3 text-sm">
                      <Phone className="w-4 h-4 text-muted-foreground shrink-0" />
                      <span>{profile.phone}</span>
                    </div>
                  )}
                  <Button variant="outline" className="w-full mt-4">Edit Profile</Button>
                </div>
              )}
            </div>
            
            <div className="bg-primary/5 border border-primary/20 rounded-3xl p-6">
              <h3 className="font-bold mb-2">Need Help?</h3>
              <p className="text-sm text-muted-foreground mb-4">Have an issue with a recent order or your account?</p>
              <Button className="w-full bg-primary text-white hover:bg-primary/90">Contact Support</Button>
            </div>
          </div>
          
          {/* Order History */}
          <div className="md:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold font-serif flex items-center gap-2 mb-6">
              <Package className="w-6 h-6 text-primary" /> Order History
            </h2>
            
            {ordersLoading ? (
              <div className="space-y-4">
                {[1,2,3].map(i => (
                  <Skeleton key={i} className="h-32 w-full rounded-2xl" />
                ))}
              </div>
            ) : orders && orders.length > 0 ? (
              <div className="space-y-4">
                {orders.map((order: any) => (
                  <div key={order.id} className="bg-card border border-border hover:border-primary/30 transition-colors rounded-2xl p-6 shadow-sm group">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-mono font-bold text-lg">{order.orderId}</h3>
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border capitalize ${getStatusColor(order.status)}`}>
                            {order.status.replace('_', ' ')}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {new Date(order.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                          })}
                        </p>
                      </div>
                      <div className="text-left sm:text-right">
                        <p className="font-bold text-xl">₹{order.total}</p>
                        <p className="text-xs text-muted-foreground">{order.items?.length || 0} Items</p>
                      </div>
                    </div>
                    
                    <div className="bg-muted/50 rounded-xl p-4 text-sm text-muted-foreground line-clamp-1">
                      {order.items?.map((i: any) => `${i.quantity}x ${i.productName}`).join(', ')}
                    </div>
                    
                    <div className="mt-4 flex justify-end">
                      <Link href={`/track?id=${order.orderId}`}>
                        <Button variant="outline" size="sm" className="rounded-full">
                          View Details
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-muted/30 rounded-3xl border border-dashed border-border">
                <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-bold mb-2">No Orders Yet</h3>
                <p className="text-muted-foreground mb-6">You haven't placed any orders with us yet.</p>
                <Link href="/menu">
                  <Button>Start Exploring Menu</Button>
                </Link>
              </div>
            )}
          </div>
          
        </div>
      </div>
    </Layout>
  );
}