import React from 'react';
import { Link } from 'wouter';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-foreground text-background pt-16 pb-8 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary"></div>
      
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <h2 className="font-serif text-3xl font-bold text-primary">Khang</h2>
            <p className="text-muted/80 text-sm leading-relaxed max-w-xs">
              Authentic dimsum and Chinese fusion cuisine crafted with passion, tradition, and the finest ingredients.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors text-background">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors text-background">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors text-background">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg text-background">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-muted/80 hover:text-primary transition-colors text-sm">Home</Link></li>
              <li><Link href="/menu" className="text-muted/80 hover:text-primary transition-colors text-sm">Menu</Link></li>
              <li><Link href="/about" className="text-muted/80 hover:text-primary transition-colors text-sm">About Us</Link></li>
              <li><Link href="/track" className="text-muted/80 hover:text-primary transition-colors text-sm">Track Order</Link></li>
              <li><Link href="/login" className="text-muted/80 hover:text-primary transition-colors text-sm">Login / Sign Up</Link></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg text-background">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-muted/80 text-sm">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>123 Culinary Avenue, Food District, City, 10001</span>
              </li>
              <li className="flex items-center gap-3 text-muted/80 text-sm">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-muted/80 text-sm">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>hello@khangrestaurant.com</span>
              </li>
            </ul>
          </div>
          
          {/* Hours */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg text-background">Opening Hours</h3>
            <ul className="space-y-2">
              <li className="flex justify-between text-muted/80 text-sm border-b border-background/10 pb-2">
                <span>Mon - Thu</span>
                <span>11:00 AM - 10:00 PM</span>
              </li>
              <li className="flex justify-between text-muted/80 text-sm border-b border-background/10 pb-2">
                <span>Fri - Sat</span>
                <span>11:00 AM - 11:00 PM</span>
              </li>
              <li className="flex justify-between text-muted/80 text-sm pb-2">
                <span>Sunday</span>
                <span>12:00 PM - 10:00 PM</span>
              </li>
            </ul>
          </div>
          
        </div>
        
        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted/60">
          <p>© {new Date().getFullYear()} Khang Restaurant. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}