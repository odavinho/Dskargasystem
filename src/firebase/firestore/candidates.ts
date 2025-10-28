'use client';

import {
  Firestore,
  collection,
  addDoc,
  serverTimestamp,
} from 'firebase/firestore';

export interface CandidateData {
  name: string;
  age?: number;
  qualifications?: string;
  course?: string;
  address?: string;
  skills?: string;
  certifications?: string;
  previousCompanies?: string;
  areaOfSpecialization?: string;
  workExperience?: string;
  phoneNumber?: string;
  email?: string;
}

export async function addCandidate(
  firestore: Firestore,
  candidateData: CandidateData
) {
  if (!firestore) {
    throw new Error('Firestore is not initialized');
  }

  const candidatesCollection = collection(firestore, 'candidates');
  await addDoc(candidatesCollection, {
    ...candidateData,
    status: 'Pendente', // Default status
    createdAt: serverTimestamp(),
  });
}
