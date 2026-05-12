import { Navbar } from '@/components/layout/Navbar';
import { db } from '@/lib/mock-db';
import { schedulePickup } from '@/app/actions';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Truck, MapPin, Calendar, Scale } from 'lucide-react';

export default function SchedulePage() {
  const user = db.getUser('u1');

  return (
    <div className="min-h-screen bg-background">
      <Navbar credits={user?.credits || 0} />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold mb-4">Schedule a Pickup</h1>
            <p className="text-muted-foreground">Select your waste type and tell us when to arrive.</p>
          </div>

          <form action={schedulePickup}>
            <Card className="border-none shadow-xl">
              <CardContent className="space-y-6 pt-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="wasteType">Waste Type</Label>
                    <Select name="wasteType" required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="plastic">Plastic (10 credits/kg)</SelectItem>
                        <SelectItem value="paper">Paper (5 credits/kg)</SelectItem>
                        <SelectItem value="metal">Metal (15 credits/kg)</SelectItem>
                        <SelectItem value="mixed">Mixed (8 credits/kg)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="weight">Estimated Weight (kg)</Label>
                    <div className="relative">
                      <Scale className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input id="weight" name="weight" type="number" step="0.1" placeholder="e.g. 5.5" className="pl-10" required />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="date">Preferred Date</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input id="date" name="date" type="date" className="pl-10" required />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="time">Preferred Time Slot</Label>
                    <Input id="time" name="time" type="time" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Pickup Address</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Textarea 
                      id="address" 
                      name="address" 
                      placeholder="Enter full address and landmarks" 
                      className="pl-10 min-h-[100px]" 
                      required 
                    />
                  </div>
                </div>
                
                <div className="p-4 bg-muted/50 rounded-lg flex items-start gap-3">
                  <div className="mt-1"><Truck className="h-5 w-5 text-primary" /></div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Once scheduled, an admin will assign a collector to your request. You will earn credits immediately after the collector marks the pickup as complete.
                  </p>
                </div>
              </CardContent>
              <CardFooter className="p-8 pt-4">
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 h-12 text-lg font-bold">
                  Confirm Pickup Schedule
                </Button>
              </CardFooter>
            </Card>
          </form>
        </div>
      </main>
    </div>
  );
}