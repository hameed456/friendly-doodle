import React, { useEffect } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Link, useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function OrderSuccess() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const orderId = searchParams.get('id');

  // Add a simple confetti effect using framer motion
  const ConfettiPiece = ({ color, style }: { color: string, style: any }) => (
    <motion.div
      initial={{ y: -50, x: style.x, opacity: 1, rotate: 0 }}
      animate={{ 
        y: window.innerHeight, 
        x: style.x + style.xOffset, 
        opacity: 0,
        rotate: style.rotation 
      }}
      transition={{ duration: style.duration, ease: "easeOut" }}
      className={`absolute w-3 h-3 ${color} rounded-sm z-50`}
    />
  );

  const colors = ['bg-primary', 'bg-accent', 'bg-secondary', 'bg-blue-500', 'bg-purple-500'];
  const confetti = Array.from({ length: 50 }).map((_, i) => ({
    id: i,
    color: colors[Math.floor(Math.random() * colors.length)],
    style: {
      x: Math.random() * window.innerWidth,
      xOffset: (Math.random() - 0.5) * 200,
      rotation: Math.random() * 360 * 5,
      duration: 2 + Math.random() * 3
    }
  }));

  if (!orderId) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">No Order Found</h1>
          <Link href="/menu">
            <Button>Return to Menu</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 pointer-events-none opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, black 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent/10 rounded-full blur-3xl mix-blend-multiply"></div>

        {/* Confetti */}
        {confetti.map(c => <ConfettiPiece key={c.id} color={c.color} style={c.style} />)}

        <div className="container mx-auto px-4 relative z-10 flex flex-col items-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", bounce: 0.5, duration: 0.8 }}
            className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-8 border-4 border-white shadow-xl"
          >
            <CheckCircle2 className="w-12 h-12 text-green-600" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-center max-w-lg"
          >
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Order Confirmed!</h1>
            <p className="text-lg text-muted-foreground mb-8">
              Your order has been successfully placed and is now being prepared by our master chefs.
            </p>

            <div className="bg-card border border-border rounded-2xl p-6 mb-8 shadow-sm text-left inline-block w-full max-w-sm">
              <p className="text-sm text-muted-foreground mb-1">Order Reference ID</p>
              <div className="flex items-center justify-between">
                <span className="font-mono text-2xl font-bold tracking-wider text-primary">{orderId}</span>
                <Button variant="outline" size="sm" onClick={() => {
                  navigator.clipboard.writeText(orderId);
                }}>
                  Copy
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-4 bg-muted p-2 rounded">
                Please save this ID to track your order status.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href={`/track?id=${orderId}`}>
                <Button size="lg" className="w-full sm:w-auto rounded-full h-14 px-8 text-lg bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">
                  <Package className="w-5 h-5 mr-2" /> Track Order
                </Button>
              </Link>
              <Link href="/menu">
                <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full h-14 px-8 text-lg border-border hover:bg-muted">
                  Return to Menu
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}