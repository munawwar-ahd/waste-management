'use client';

import Link from 'next/link';
import { Leaf, ShoppingCart, User, Menu, LayoutDashboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export function Navbar({ credits }: { credits: number }) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2">
              <Leaf className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-primary tracking-tight">EcoLoop</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link href="/dashboard" className="text-foreground/70 hover:text-primary transition-colors">Dashboard</Link>
            <Link href="/marketplace" className="text-foreground/70 hover:text-primary transition-colors">Marketplace</Link>
            <Link href="/schedule" className="text-foreground/70 hover:text-primary transition-colors">Schedule Pickup</Link>
            <Link href="/admin" className="text-foreground/70 hover:text-primary transition-colors">Admin Panel</Link>
          </div>

          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="px-3 py-1 font-semibold flex items-center gap-1.5">
              <span className="text-xs text-muted-foreground uppercase">Credits</span>
              <span className="text-sm">{credits}</span>
            </Badge>
            <Button variant="ghost" size="icon" className="hidden sm:flex">
              <ShoppingCart className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}