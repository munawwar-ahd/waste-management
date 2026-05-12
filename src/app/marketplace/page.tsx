'use client';

import { db } from '@/lib/mock-db';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Wallet, Sparkles, IndianRupee } from 'lucide-react';

export default function MarketplacePage() {
  const user = db.getUser('u1');
  const products = db.getProducts();
  
  return (
    <div className="min-h-screen bg-background">
      <Navbar credits={user?.credits || 0} />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
          <div>
            <h1 className="text-4xl font-bold mb-2">Marketplace</h1>
            <p className="text-muted-foreground">Premium products crafted from your contributions.</p>
          </div>
          <div className="flex gap-2">
            <Badge variant="outline" className="text-sm p-4 h-12 flex gap-4 bg-white/50">
              <span className="flex items-center gap-2">
                <Wallet className="h-4 w-4 text-primary" /> 
                My Credits: <strong>{user?.credits}</strong>
              </span>
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-xl transition-shadow flex flex-col h-full border-none shadow-md">
              <div className="relative h-64 w-full">
                <img 
                  src={product.imageUrl} 
                  alt={product.name} 
                  className="object-cover w-full h-full"
                  data-ai-hint="recycled product"
                />
                <Badge className="absolute top-4 right-4 bg-primary/90 text-white font-bold">
                  {product.creditPrice} Credits
                </Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">{product.name}</CardTitle>
                <CardDescription className="text-sm line-clamp-2">{product.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="flex flex-col mb-4">
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-foreground flex items-center">
                      <IndianRupee className="h-5 w-5 mr-0.5 text-primary" />
                      {product.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-muted-foreground">Stock: {product.stock} left</span>
                  </div>
                  <div className="mt-4 p-3 bg-primary/10 rounded-lg flex items-start gap-3 border border-primary/20">
                    <Sparkles className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] text-primary font-bold uppercase tracking-tight">
                        Redeem Reward Credits
                      </p>
                      <p className="text-xs text-primary/80">
                        Final Price: ₹0 with {product.creditPrice} credits
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="gap-2 p-6 pt-0">
                <Button className="flex-1 bg-primary hover:bg-primary/90">
                  <ShoppingCart className="mr-2 h-4 w-4" /> Pay ₹{product.price.toLocaleString('en-IN')}
                </Button>
                <Button variant="secondary" className="flex-1" disabled={(user?.credits || 0) < product.creditPrice}>
                  Use {product.creditPrice} Credits
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
