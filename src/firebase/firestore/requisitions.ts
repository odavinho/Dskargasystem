
'use client';

import {
  Firestore,
  collection,
  addDoc,
  serverTimestamp,
  Timestamp,
  doc,
  updateDoc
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
  
  addDoc(requisitionsCollection, {
    ...requisitionData,
    requestDate: Timestamp.fromDate(requisitionData.requestDate),
    status: 'Pendente', // Default status
    createdAt: serverTimestamp(),
  });
}

export async function updateRequisitionStatus(
    firestore: Firestore,
    requisitionId: string,
    status: 'Aprovado' | 'Rejeitado'
) {
    if (!firestore) {
        throw new Error('Firestore is not initialized');
    }

    const requisitionRef = doc(firestore, 'service-requisitions', requisitionId);
    await updateDoc(requisitionRef, { status });
}
    

