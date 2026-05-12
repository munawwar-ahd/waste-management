import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { db } from '@/lib/mock-db';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { CheckCircle2, ArrowRight, LayoutDashboard, Recycle } from 'lucide-react';

export default function ScheduleSuccessPage() {
  const user = db.getUser('u1');

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar credits={user?.credits || 0} />
      
      <main className="flex-1 flex items-center justify-center p-4">
        <Card className="max-w-md w-full border-none shadow-2xl overflow-hidden">
          <div className="h-32 bg-primary flex items-center justify-center">
            <CheckCircle2 className="h-16 w-16 text-white animate-in zoom-in duration-500" />
          </div>
          
          <CardContent className="pt-8 text-center">
            <h1 className="text-3xl font-bold mb-4">Pickup Scheduled!</h1>
            <p className="text-lg text-muted-foreground mb-6">
              Thank you for your service to the planet! Your request has been logged and is awaiting collector assignment.
            </p>
            
            <div className="bg-muted/50 rounded-xl p-4 text-left space-y-2 mb-2">
              <div className="flex items-center gap-2 text-sm font-medium text-primary">
                <Recycle className="h-4 w-4" />
                <span>Next Steps</span>
              </div>
              <ul className="text-xs text-muted-foreground space-y-1 list-disc pl-4">
                <li>An admin will assign a collector soon.</li>
                <li>Make sure your waste is sorted and ready at the doorstep.</li>
                <li>Credits will be credited to your account upon completion.</li>
              </ul>
            </div>
          </CardContent>

          <CardFooter className="flex flex-col gap-3 p-6 pt-0">
            <Button className="w-full bg-primary hover:bg-primary/90 font-bold" asChild>
              <Link href="/dashboard">
                <LayoutDashboard className="mr-2 h-4 w-4" /> Go to Dashboard
              </Link>
            </Button>
            <Button variant="outline" className="w-full" asChild>
              <Link href="/schedule">
                Schedule Another <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </main>
    </div>
  );
}
