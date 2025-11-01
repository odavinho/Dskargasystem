
'use client';

import { useState, useEffect } from 'react';
import { collection, onSnapshot, QuerySnapshot, DocumentData, orderBy, query } from 'firebase/firestore';
import { useFirestore } from '@/firebase';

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
        setCandidates([]);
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
      
      setCandidates(candidatesData);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching candidates:", error);
      setCandidates([]); 
      setLoading(false);
    });

    return () => unsubscribe();
  }, [firestore]);

  return { candidates, loading };
}
