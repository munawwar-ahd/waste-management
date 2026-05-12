import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Leaf, RefreshCw, Award, ArrowRight, Recycle, Truck, ShoppingBag } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { db } from '@/lib/mock-db';

export default function LandingPage() {
  const user = db.getUser('u1');
  
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar credits={user?.credits || 0} />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden bg-[url('https://picsum.photos/seed/forest/1200/600')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
          <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl text-white">
              <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl mb-6">
                Turn Your Waste into <span className="text-primary-foreground">Rewards</span>
              </h1>
              <p className="text-xl text-gray-100 mb-10 leading-relaxed">
                EcoLoop connects citizens with local recycling systems. Schedule doorstep pickups, earn credits, and buy premium recycled products. Join the circular economy today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold h-14 px-8" asChild>
                  <Link href="/schedule">
                    Schedule Pickup <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-md border-white text-white hover:bg-white/20 font-bold h-14 px-8" asChild>
                  <Link href="/marketplace">Explore Marketplace</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section className="py-24 bg-card">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-bold mb-4">How EcoLoop Works</h2>
              <p className="text-muted-foreground text-lg italic">Closing the loop on waste, one pickup at a time.</p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { icon: Truck, title: "1. Schedule", desc: "Request a doorstep waste pickup via our app." },
                { icon: Recycle, title: "2. Recirculate", desc: "Our collectors take your waste to recycling facilities." },
                { icon: Award, title: "3. Earn", desc: "Receive reward credits based on the type and weight of waste." },
                { icon: ShoppingBag, title: "4. Shop", desc: "Redeem credits for high-quality recycled products." }
              ].map((step, i) => (
                <div key={i} className="flex flex-col items-center text-center p-6 bg-background rounded-xl shadow-sm border border-border/50">
                  <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <step.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-24 container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-foreground leading-tight">Empowering a Sustainable <br/><span className="text-primary italic">Circular Economy</span></h2>
              <div className="space-y-6">
                {[
                  { title: "Smart Pickup Scheduling", desc: "Map-integrated scheduling system that finds the nearest collector for efficient routing." },
                  { title: "Dynamic Credit System", desc: "Transparent rewards based on market rates for plastic, paper, and metal." },
                  { title: "Curated Marketplace", desc: "Exclusive access to products made directly from the waste we collect." }
                ].map((feature, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-lg hover:bg-white/50 transition-colors">
                    <div className="mt-1"><RefreshCw className="h-6 w-6 text-secondary" /></div>
                    <div>
                      <h4 className="font-bold text-lg">{feature.title}</h4>
                      <p className="text-muted-foreground">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/recycling/800/800" 
                alt="Recycling Process" 
                className="object-cover w-full h-full"
                data-ai-hint="recycling process"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-primary text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Leaf className="h-8 w-8" />
            <span className="text-2xl font-bold tracking-tight">EcoLoop</span>
          </div>
          <p className="text-primary-foreground/80 max-w-md mx-auto mb-8">
            Revolutionizing the way we think about waste. Join us in our mission to create a zero-waste world.
          </p>
          <div className="flex justify-center gap-6 mb-8">
            <Link href="#" className="hover:underline">About</Link>
            <Link href="#" className="hover:underline">Contact</Link>
            <Link href="#" className="hover:underline">Privacy</Link>
          </div>
          <p className="text-primary-foreground/50 text-sm">
            © 2024 EcoLoop. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}