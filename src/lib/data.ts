

export type Worker = {
  id: string;
  name: string;
  department: string;
  role: string;
  contractStatus: 'Ativo' | 'Suspenso' | 'Concluído';
  salary: number;
};

export const workers: Worker[] = [
  { id: 'WRK-001', name: 'Fábio Gomes', department: 'Logística', role: 'Estivador', contractStatus: 'Ativo', salary: 150000 },
  { id: 'WRK-002', name: 'Helena Pinto', department: 'Administração', role: 'Assistente', contractStatus: 'Ativo', salary: 180000 },
  { id: 'WRK-003', name: 'Igor Santos', department: 'Logística', role: 'Operador de Empilhadeira', contractStatus: 'Suspenso', salary: 160000 },
  { id: 'WRK-004', name: 'Joana Almeida', department: 'Armazém', role: 'Separador', contractStatus: 'Ativo', salary: 140000 },
  { id: 'WRK-005', name: 'Luís Pereira', department: 'Logística', role: 'Estivador', contractStatus: 'Concluído', salary: 150000 },
];

export type Service = {
  id: string;
  client: string;
  type: 'Mão de obra' | 'Baseado em evento';
  status: 'Ativo' | 'Concluído' | 'Suspenso';
  startDate: string;
  endDate?: string;
  workerCount: number;
  budget?: number;
  progress: number;
};

export const services: Service[] = [
  { id: 'SRV-001', client: 'CUCA', type: 'Mão de obra', status: 'Ativo', startDate: '2024-06-01', endDate: '2024-12-31', workerCount: 12, budget: 12000000, progress: 30 },
  { id: 'SRV-002', client: 'NOCAL', type: 'Baseado em evento', status: 'Concluído', startDate: '2024-05-20', endDate: '2024-06-20', workerCount: 8, budget: 2500000, progress: 100 },
  { id: 'SRV-003', client: 'BFA', type: 'Mão de obra', status: 'Suspenso', startDate: '2023-11-10', endDate: '2024-11-09', workerCount: 5, budget: 7500000, progress: 65 },
  { id: 'SRV-004', client: 'Cliente D', type: 'Baseado em evento', status: 'Ativo', startDate: '2024-07-15', endDate: '2024-07-25', workerCount: 15, budget: 1800000, progress: 75 },
];


export type RecentActivity = {
  id: string;
  user: string;
  avatar: string;
  action: string;
  target: string;
  time: string;
};

export const recentActivities: RecentActivity[] = [
    { id: '1', user: 'Supervisor A', avatar: 'SA', action: 'registou a assiduidade para', target: 'equipa de Logística', time: 'há 5 minutos' },
    { id: '2', user: 'Admin', avatar: 'AD', action: 'atualizou a taxa de faturação', target: '', time: 'há 1 hora' },
    { id: '3', user: 'Gerente de RH', avatar: 'RH', action: 'adicionou novo candidato', target: 'Carla Dias', time: 'há 3 horas' },
    { id: '4', user: 'Supervisor B', avatar: 'SB', action: 'gerou fatura para', target: 'Cliente A', time: 'há 1 dia' },
];
