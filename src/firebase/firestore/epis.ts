'use client';

import {
  Firestore,
  collection,
  addDoc,
  doc,
  runTransaction,
  serverTimestamp,
} from 'firebase/firestore';

interface EpiDeliveryData {
  workerId: string;
  epiId: string;
  quantity: number;
}

export async function registerEpiDelivery(
  firestore: Firestore,
  deliveryData: EpiDeliveryData
) {
  if (!firestore) {
    throw new Error('Firestore is not initialized');
  }

  const { workerId, epiId, quantity } = deliveryData;
  const epiRef = doc(firestore, 'epis', epiId);
  const deliveriesCollection = collection(firestore, 'epi-deliveries');

  try {
    await runTransaction(firestore, async (transaction) => {
      const epiDoc = await transaction.get(epiRef);
      if (!epiDoc.exists()) {
        throw new Error('Equipamento não encontrado!');
      }

      const currentQuantity = epiDoc.data().quantity;
      if (currentQuantity < quantity) {
        throw new Error('Stock insuficiente!');
      }

      const newQuantity = currentQuantity - quantity;
      transaction.update(epiRef, { quantity: newQuantity });
      
      const workerDoc = await transaction.get(doc(firestore, 'workers', workerId));
      if (!workerDoc.exists()) {
          throw new Error("Trabalhador não encontrado!");
      }

      // Add to deliveries subcollection
      await addDoc(deliveriesCollection, {
        workerId,
        workerName: workerDoc.data().name,
        epiId,
        epiName: epiDoc.data().name,
        quantity,
        date: serverTimestamp(),
      });
    });
  } catch (e) {
    console.error('Transaction failed: ', e);
    throw e;
  }
}
