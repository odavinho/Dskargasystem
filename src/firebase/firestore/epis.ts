'use client';

import {
  Firestore,
  collection,
  addDoc,
  doc,
  runTransaction,
  serverTimestamp,
  getDoc,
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
  const workerRef = doc(firestore, 'workers', workerId);
  const deliveriesCollection = collection(firestore, 'epi-deliveries');

  try {
    const epiDoc = await getDoc(epiRef);
    if (!epiDoc.exists()) {
      throw new Error('Equipamento não encontrado!');
    }

    const workerDoc = await getDoc(workerRef);
    if (!workerDoc.exists()) {
      throw new Error("Trabalhador não encontrado!");
    }

    const currentQuantity = epiDoc.data().quantity;
    if (currentQuantity < quantity) {
      throw new Error('Stock insuficiente!');
    }

    await runTransaction(firestore, async (transaction) => {
      const newQuantity = currentQuantity - quantity;
      transaction.update(epiRef, { quantity: newQuantity });
      
      transaction.set(doc(deliveriesCollection), {
          workerId,
          workerName: workerDoc.data().name,
          epiId,
          epiName: epiDoc.data().name,
          quantity,
          date: serverTimestamp(),
          responsible: 'Admin' // Assuming a default responsible user
      });
    });

  } catch (e) {
    console.error('Transaction failed: ', e);
    // As the error is likely a string from our checks, or a Firestore error, we re-throw it.
    if (e instanceof Error) {
        throw e;
    }
    throw new Error('Ocorreu um erro durante a transação.');
  }
}
