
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
  recruiter?: string;
}

export function useCandidates() {
  const [candidates, setCandidates] = useState<Candidate[]>(staticCandidates);
  const [loading, setLoading] = useState(false);
  const firestore = useFirestore();

  // The Firestore listener is kept for when real-time data is preferred again.
  // For now, we serve the static data to ensure the UI is populated as requested.
  useEffect(() => {
    // If you want to switch back to Firestore, uncomment the following lines
    // and comment out the static initialization of `candidates`.
    /*
    if (!firestore) return;

    setLoading(true);
    const candidatesQuery = query(collection(firestore, 'candidates'), orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(candidatesQuery, (snapshot: QuerySnapshot<DocumentData>) => {
      if (snapshot.empty) {
        setCandidates(staticCandidates); // Fallback to static data if Firestore is empty
      } else {
        const candidatesData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        } as Candidate));
        setCandidates(candidatesData);
      }
      setLoading(false);
    }, (error) => {
      console.error("Error fetching candidates:", error);
      setCandidates(staticCandidates); // Fallback on error
      setLoading(false);
    });

    return () => unsubscribe();
    */
  }, [firestore]);

  return { candidates, loading };
}
