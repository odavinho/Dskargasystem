export type Candidate = {
  id: string;
  name: string;
  specialization: string;
  skills: string[];
  status: 'Novo' | 'Em entrevista' | 'Contratado' | 'Rejeitado';
};

export const candidates: Candidate[] = [
  { id: 'CAN-001', name: 'Ana Silva', specialization: 'Frontend Developer', skills: ['React', 'TypeScript', 'CSS'], status: 'Em entrevista' },
  { id: 'CAN-002', name: 'Bruno Costa', specialization: 'Backend Developer', skills: ['Node.js', 'Python', 'SQL'], status: 'Novo' },
  { id: 'CAN-003', name: 'Carla Dias', specialization: 'UX/UI Designer', skills: ['Figma', 'Adobe XD', 'Prototyping'], status: 'Contratado' },
  { id: 'CAN-004', name: 'Daniel Martins', specialization: 'Project Manager', skills: ['Agile', 'Scrum', 'Jira'], status: 'Rejeitado' },
  { id: 'CAN-005', name: 'Elsa Ferreira', specialization: 'Data Scientist', skills: ['Python', 'R', 'Machine Learning'], status: 'Novo' },
];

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
};

export const services: Service[] = [
  { id: 'SRV-001', client: 'Cliente A', type: 'Mão de obra', status: 'Ativo', startDate: '2023-01-15' },
  { id: 'SRV-002', client: 'Cliente B', type: 'Baseado em evento', status: 'Concluído', startDate: '2023-05-20' },
  { id: 'SRV-003', client: 'Cliente C', type: 'Mão de obra', status: 'Suspenso', startDate: '2022-11-10' },
  { id: 'SRV-004', client: 'Cliente A', type: 'Baseado em evento', status: 'Ativo', startDate: '2023-08-01' },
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
