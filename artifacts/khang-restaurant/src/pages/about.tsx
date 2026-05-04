import React from 'react';
import { Layout } from '@/components/layout/Layout';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <Layout>
      {/* Hero */}
      <div className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/unnamed_1777895555943.webp" 
            alt="Khang Restaurant Exterior" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/70"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-accent font-bold tracking-[0.3em] uppercase text-sm mb-4 block">Our Story</span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6">Tradition meets<br/>Soul</h1>
          </motion.div>
        </div>
      </div>

      {/* Story Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">The Heritage of Khang</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Founded on a deep passion for authentic Chinese culinary arts, Khang was born from a simple desire: to bring the true flavors of traditional dimsum to our neighborhood.
              </p>
              <p>
                What started as a modest 6-table eatery has blossomed into a beloved local institution. We believe that great food doesn't need to be complicated, but it must be honest. Every dumpling is folded by hand, every broth is simmered for hours, and every ingredient is selected with care.
              </p>
              <p>
                Our master chefs bring decades of experience from the bustling kitchens of Canton, preserving age-old techniques while embracing modern culinary sensibilities.
              </p>
            </div>
          </div>
          <div className="flex-1 w-full relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden border-8 border-white shadow-2xl rotate-3 transform transition-transform hover:rotate-0 duration-500">
              <img 
                src="/assets/7925ebcd959bb480bd051353faa04089_1777895546141.jpg" 
                alt="Dimsum Preparation" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-accent text-accent-foreground p-6 rounded-2xl shadow-xl max-w-[200px] -rotate-6">
              <p className="font-serif font-bold text-lg leading-tight">"Folded by hand, steamed to perfection."</p>
            </div>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="bg-primary text-primary-foreground py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Our Philosophy</h2>
            <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto bg-white/10 rounded-full flex items-center justify-center text-3xl mb-6">🥬</div>
              <h3 className="text-xl font-bold mb-3">Fresh Ingredients</h3>
              <p className="text-primary-foreground/80 text-sm leading-relaxed">We source our produce locally daily and import specialty spices directly from traditional markets to ensure absolute authenticity.</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto bg-white/10 rounded-full flex items-center justify-center text-3xl mb-6">👨‍🍳</div>
              <h3 className="text-xl font-bold mb-3">Master Craftsmanship</h3>
              <p className="text-primary-foreground/80 text-sm leading-relaxed">Dimsum making is an art. Our chefs have dedicated their lives to mastering the delicate folds, perfect dough thickness, and precise steaming times.</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto bg-white/10 rounded-full flex items-center justify-center text-3xl mb-6">❤️</div>
              <h3 className="text-xl font-bold mb-3">Warm Hospitality</h3>
              <p className="text-primary-foreground/80 text-sm leading-relaxed">Food tastes better when served with warmth. We treat every guest like family visiting our home for a special meal.</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}