
'use client';

import {
  Firestore,
  collection,
  addDoc,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';
import { type RequisitionFormValues } from '@/app/dashboard/services/new/page';

export function addRequisition(
  firestore: Firestore,
  requisitionData: RequisitionFormValues
) {
  if (!firestore) {
    throw new Error('Firestore is not initialized');
  }

  const requisitionsCollection = collection(firestore, 'service-requisitions');
  
  return addDoc(requisitionsCollection, {
    ...requisitionData,
    requestDate: Timestamp.fromDate(requisitionData.requestDate),
    status: 'Pendente', // Default status
    createdAt: serverTimestamp(),
  });
}

    