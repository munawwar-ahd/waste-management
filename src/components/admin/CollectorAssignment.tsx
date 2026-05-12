'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Collector } from '@/lib/types';
import { aiPickupAssignmentSuggestion } from '@/ai/flows/ai-pickup-assignment-suggestion';
import { updatePickupStatusAction } from '@/app/actions';
import { Bot, UserPlus, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface Props {
  requestId: string;
  location: string;
  wasteType: string;
  weight: number;
  date: string;
  collectors: Collector[];
}

export function CollectorAssignment({ requestId, location, wasteType, weight, date, collectors }: Props) {
  const [suggestion, setSuggestion] = useState<{ id: string; reason: string } | null>(null);
  const [selectedId, setSelectedId] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const getAiSuggestion = async () => {
    setLoading(true);
    try {
      const result = await aiPickupAssignmentSuggestion({
        pickupRequest: {
          requestId,
          location,
          wasteType,
          estimatedWeightKg: weight,
          pickupDateTime: date,
        },
        availableCollectors: collectors.map(c => ({
          collectorId: c.id,
          name: c.name,
          currentLocation: c.currentLocation,
          availabilityStatus: c.availabilityStatus,
          currentPickupVolumeKg: c.currentPickupVolumeKg,
        }))
      });
      setSuggestion({ id: result.suggestedCollectorId, reason: result.reason });
      setSelectedId(result.suggestedCollectorId);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleAssign = async () => {
    if (!selectedId) return;
    await updatePickupStatusAction(requestId, 'assigned', selectedId);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline">
          <UserPlus className="mr-1 h-3 w-3" /> Assign
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Assign Collector</DialogTitle>
        </DialogHeader>
        
        <div className="py-4">
          <Button 
            onClick={getAiSuggestion} 
            disabled={loading} 
            variant="secondary" 
            className="w-full mb-6 gap-2"
          >
            {loading ? 'Thinking...' : <><Bot className="h-4 w-4" /> Get AI Suggestion</>}
          </Button>

          {suggestion && (
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-sm font-bold">AI Recommendation</span>
              </div>
              <p className="text-sm mb-1">Suggesting: <strong>{collectors.find(c => c.id === suggestion.id)?.name}</strong></p>
              <p className="text-xs text-muted-foreground leading-relaxed italic">"{suggestion.reason}"</p>
            </div>
          )}

          <div className="space-y-4">
            <h4 className="text-sm font-medium">Select Manually:</h4>
            <RadioGroup value={selectedId} onValueChange={setSelectedId} className="space-y-3">
              {collectors.map((c) => (
                <div key={c.id} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                  <RadioGroupItem value={c.id} id={c.id} />
                  <Label htmlFor={c.id} className="flex-1 flex items-center justify-between cursor-pointer">
                    <div>
                      <span className="font-bold">{c.name}</span>
                      <p className="text-xs text-muted-foreground">{c.currentLocation}</p>
                    </div>
                    <Badge variant={c.availabilityStatus === 'available' ? 'default' : 'secondary'} className="text-[10px]">
                      {c.availabilityStatus === 'available' ? 'Free' : 'Busy'}
                    </Badge>
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleAssign} disabled={!selectedId} className="bg-primary">Confirm Assignment</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}