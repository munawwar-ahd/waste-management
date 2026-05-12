'use server';

import { db } from '@/lib/mock-db';
import { PickupRequest, WasteType } from '@/lib/types';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function schedulePickup(formData: FormData) {
  const wasteType = formData.get('wasteType') as WasteType;
  const estimatedWeightKg = parseFloat(formData.get('weight') as string);
  const pickupDate = formData.get('date') as string;
  const pickupTime = formData.get('time') as string;
  const address = formData.get('address') as string;

  const newRequest: PickupRequest = {
    id: `req-${Date.now()}`,
    userId: 'u1', // Hardcoded for demo
    wasteType,
    estimatedWeightKg,
    pickupDate,
    pickupTime,
    address,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  db.addPickup(newRequest);
  revalidatePath('/dashboard');
  redirect('/schedule/success');
}

export async function updatePickupStatusAction(id: string, status: 'assigned' | 'completed', collectorId?: string) {
  db.updatePickupStatus(id, status, collectorId);
  revalidatePath('/admin');
}
