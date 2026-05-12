import { db } from '@/lib/mock-db';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { PlusCircle, Wallet, Recycle, History } from 'lucide-react';
import Link from 'next/link';

export default function UserDashboard() {
  const user = db.getUser('u1');
  const pickups = db.getPickups().filter(p => p.userId === 'u1');
  
  return (
    <div className="min-h-screen bg-background">
      <Navbar credits={user?.credits || 0} />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">Welcome back, {user?.name}</h1>
            <p className="text-muted-foreground">Monitor your environmental impact and rewards.</p>
          </div>
          <Button size="lg" className="bg-primary" asChild>
            <Link href="/schedule">
              <PlusCircle className="mr-2 h-5 w-5" /> Schedule New Pickup
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-primary text-primary-foreground shadow-lg border-none">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Credit Balance</CardTitle>
              <Wallet className="h-4 w-4 opacity-70" />
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">{user?.credits}</div>
              <p className="text-xs text-primary-foreground/70 mt-1">Available for marketplace redemption</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Waste Collected</CardTitle>
              <Recycle className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">
                {pickups.filter(p => p.status === 'completed').reduce((acc, p) => acc + p.estimatedWeightKg, 0)} kg
              </div>
              <p className="text-xs text-muted-foreground mt-1">Total across all waste types</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Pending Pickups</CardTitle>
              <History className="h-4 w-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">{pickups.filter(p => p.status === 'pending').length}</div>
              <p className="text-xs text-muted-foreground mt-1">Requests waiting for collector assignment</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Pickup History</CardTitle>
            <CardDescription>View your recent waste contribution requests.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Weight</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Credits Earned</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pickups.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium">{p.pickupDate}</TableCell>
                    <TableCell className="capitalize">{p.wasteType}</TableCell>
                    <TableCell>{p.estimatedWeightKg} kg</TableCell>
                    <TableCell>
                      <Badge variant={p.status === 'completed' ? 'default' : p.status === 'assigned' ? 'secondary' : 'outline'} className="capitalize">
                        {p.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-bold text-primary">
                      {p.status === 'completed' ? `+${p.estimatedWeightKg * (p.wasteType === 'plastic' ? 10 : p.wasteType === 'paper' ? 5 : p.wasteType === 'metal' ? 15 : 8)}` : '-'}
                    </TableCell>
                  </TableRow>
                ))}
                {pickups.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                      No pickups found. Start recycling today!
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}