
'use client';

import {
  Firestore,
  collection,
  addDoc,
  serverTimestamp,
  Timestamp,
  doc,
  updateDoc,
  query,
  where,
  getDocs,
  limit,
  orderBy
} from 'firebase/firestore';
import { type RequisitionFormValues } from '@/app/dashboard/services/new/page';


async function getNextGuideNumber(firestore: Firestore): Promise<string> {
    const year = new Date().getFullYear();
    const requisitionsRef = collection(firestore, 'service-requisitions');
    
    // Query for the latest guide number of the current year
    const q = query(
        requisitionsRef,
        where('guideNumber', '>=', `GUIA-${year}-0000`),
        where('guideNumber', '<', `GUIA-${year + 1}-0000`),
        orderBy('guideNumber', 'desc'),
        limit(1)
    );

    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
        // First one of the year
        return `GUIA-${year}-0001`;
    } else {
        // Increment the last one
        const lastGuideNumber = querySnapshot.docs[0].data().guideNumber;
        const lastSequence = parseInt(lastGuideNumber.split('-')[2], 10);
        const newSequence = lastSequence + 1;
        const newSequencePadded = String(newSequence).padStart(4, '0');
        return `GUIA-${year}-${newSequencePadded}`;
    }
}


export function addRequisition(
  firestore: Firestore,
  requisitionData: Omit<RequisitionFormValues, 'guideNumber'>
) {
  if (!firestore) {
    throw new Error('Firestore is not initialized');
  }

  const requisitionsCollection = collection(firestore, 'service-requisitions');
  
  // We get the next number, but we don't wait for the addDoc to finish
  // This makes the UI feel fast.
  getNextGuideNumber(firestore).then(nextGuideNumber => {
      addDoc(requisitionsCollection, {
        ...requisitionData,
        guideNumber: nextGuideNumber,
        requestDate: Timestamp.fromDate(requisitionData.requestDate),
        status: 'Pendente', // Default status
        createdAt: serverTimestamp(),
      });
  });
}

export function updateRequisitionStatus(
    firestore: Firestore,
    requisitionId: string,
    status: 'Aprovado' | 'Rejeitado'
) {
    if (!firestore) {
        throw new Error('Firestore is not initialized');
    }

    const requisitionRef = doc(firestore, 'service-requisitions', requisitionId);
    updateDoc(requisitionRef, { status });
}

    

    