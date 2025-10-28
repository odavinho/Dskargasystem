'use client';

import { useState, useEffect } from 'react';
import { collection, onSnapshot, QuerySnapshot, DocumentData } from 'firebase/firestore';
import { useFirestore } from '@/firebase';

export interface Candidate {
  id: string;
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
  status: 'Pendente' | 'Em entrevista' | 'Contratado' | 'Rejeitado';
}

export function useCandidates() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const firestore = useFirestore();

  useEffect(() => {
    if (!firestore) return;

    setLoading(true);
    const candidatesCollection = collection(firestore, 'candidates');
    
    const unsubscribe = onSnapshot(candidatesCollection, (snapshot: QuerySnapshot<DocumentData>) => {
      const candidatesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      } as Candidate));
      setCandidates(candidatesData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [firestore]);

  return { candidates, loading };
}
