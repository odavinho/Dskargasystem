
'use client';

import { useState, useEffect } from 'react';
import { collection, onSnapshot, QuerySnapshot, DocumentData, orderBy, query } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { candidates as staticCandidates } from '@/lib/data';

export interface Candidate {
  id: string;
  name: string;
  role?: string;
  email?: string;
  phoneNumber?: string;
  seniority?: string;
  gender?: string;
  age?: number;
  areaOfSpecialization?: string;
  yearsOfExperience?: number;
  course?: string;
  skills?: string;
  qualifications?: string;
  languages?: string;
  previousCompanies?: string;
  certifications?: string;
  experienceSummary?: string;
  status?: 'Pendente' | 'Em entrevista' | 'Contratado' | 'Rejeitado';
  createdAt?: any;
}

export function useCandidates() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const firestore = useFirestore();

  useEffect(() => {
    if (!firestore) {
        // Fallback to static data if firestore is not available
        setCandidates(staticCandidates);
        setLoading(false);
        return;
    }

    setLoading(true);
    const candidatesQuery = query(collection(firestore, 'candidates'), orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(candidatesQuery, (snapshot: QuerySnapshot<DocumentData>) => {
      const candidatesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      } as Candidate));
      
      // You can decide if you want to merge or just use firestore data
      setCandidates(candidatesData);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching candidates:", error);
      // Fallback to static data on error
      setCandidates(staticCandidates); 
      setLoading(false);
    });

    return () => unsubscribe();
  }, [firestore]);

  return { candidates, loading };
}
