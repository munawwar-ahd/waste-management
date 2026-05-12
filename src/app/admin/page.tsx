import { db } from '@/lib/mock-db';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Users, Recycle, Coins, ShoppingCart, CheckCircle2, Bot } from 'lucide-react';
import { summarizeWasteTrends } from '@/ai/flows/ai-waste-trend-summary';
import { CollectorAssignment } from '@/components/admin/CollectorAssignment';

export default async function AdminDashboard() {
  const admin = db.getUser('admin1');
  const allUsers = db.getUsers();
  const allPickups = db.getPickups();
  const allOrders = db.getOrders();
  const collectors = db.getCollectors();

  // AI Summary for admin
  const wasteDataForAi = allPickups.map(p => ({
    id: p.id,
    userId: p.userId,
    wasteType: p.wasteType,
    estimatedWeightKg: p.estimatedWeightKg,
    pickupDate: new Date(p.pickupDate).toISOString(),
    status: p.status,
  }));
  
  const aiSummary = await summarizeWasteTrends({ wasteData: wasteDataForAi });

  const stats = [
    { label: 'Total Users', value: allUsers.length, icon: Users, color: 'text-blue-600' },
    { label: 'Waste (kg)', value: allPickups.reduce((acc, p) => acc + p.estimatedWeightKg, 0), icon: Recycle, color: 'text-green-600' },
    { label: 'Credits Issued', value: allUsers.reduce((acc, u) => acc + u.credits, 0), icon: Coins, color: 'text-yellow-600' },
    { label: 'Orders', value: allOrders.length, icon: ShoppingCart, color: 'text-purple-600' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar credits={admin?.credits || 0} />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Organization Management Console</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, i) => (
            <Card key={i}>
              <CardContent className="p-6 flex items-center gap-4">
                <div className={`p-3 rounded-xl bg-muted`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Recent Pickup Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Weight</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {allPickups.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="font-medium">{allUsers.find(u => u.id === p.userId)?.name}</TableCell>
                      <TableCell className="capitalize">{p.wasteType}</TableCell>
                      <TableCell>{p.estimatedWeightKg} kg</TableCell>
                      <TableCell>
                        <Badge variant={p.status === 'completed' ? 'default' : p.status === 'assigned' ? 'secondary' : 'outline'} className="capitalize">
                          {p.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {p.status === 'pending' ? (
                          <CollectorAssignment 
                            requestId={p.id}
                            location={p.address}
                            wasteType={p.wasteType}
                            weight={p.estimatedWeightKg}
                            date={p.pickupDate}
                            collectors={collectors}
                          />
                        ) : p.status === 'assigned' ? (
                          <Button size="sm" variant="outline" className="text-green-600">
                             <CheckCircle2 className="mr-1 h-3 w-3" /> Complete
                          </Button>
                        ) : (
                          <span className="text-xs text-muted-foreground">None</span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border-primary/20">
            <CardHeader className="flex flex-row items-center gap-2">
              <Bot className="h-6 w-6 text-primary" />
              <CardTitle>AI Operations Insight</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-wrap">
                  {aiSummary.summary}
                </p>
                <div className="pt-4 border-t border-primary/10">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-primary mb-2">Operational Tip:</h4>
                  <p className="text-xs text-muted-foreground">
                    Assign Sarah Wilson to northern pickups as she has higher capacity for metal waste processing today.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}