
'use client';

import { useMemo } from 'react';
import { useCollection, useFirestore } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { type Worker } from '@/app/dashboard/workers/page';
import { useServices, type Service } from './use-services';

export interface WorkerWithService extends Worker {
  assignedToService?: boolean;
}

export function useWorkers() {
    const firestore = useFirestore();
    const { services, loading: servicesLoading } = useServices();

    const workersQuery = useMemo(() => {
        if (!firestore) return null;
        return query(collection(firestore, 'workers'), orderBy('name'));
    }, [firestore]);

    const { data: firestoreWorkers, loading: workersLoading } = useCollection<Worker>(workersQuery);
    
    const workersWithServiceStatus = useMemo(() => {
        if (!firestoreWorkers || !services) return firestoreWorkers || [];
        
        const activeAllocations = new Set<string>();
        services.forEach(service => {
            if (service.status === 'Ativo') {
                service.assignedWorkers?.forEach(worker => {
                    activeAllocations.add(worker.id);
                });
            }
        });

        return firestoreWorkers.map(worker => ({
            ...worker,
            assignedToService: activeAllocations.has(worker.id),
        }));

    }, [firestoreWorkers, services]);

    const loading = workersLoading || servicesLoading;

    return { workers: workersWithServiceStatus, loading };
}
