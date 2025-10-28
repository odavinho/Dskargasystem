export type Candidate = {
  id: string;
  name: string;
  specialization: string;
  skills: string[];
  status: 'New' | 'Interviewing' | 'Hired' | 'Rejected';
};

export const candidates: Candidate[] = [
  { id: 'CAN-001', name: 'Ana Silva', specialization: 'Frontend Developer', skills: ['React', 'TypeScript', 'CSS'], status: 'Interviewing' },
  { id: 'CAN-002', name: 'Bruno Costa', specialization: 'Backend Developer', skills: ['Node.js', 'Python', 'SQL'], status: 'New' },
  { id: 'CAN-003', name: 'Carla Dias', specialization: 'UX/UI Designer', skills: ['Figma', 'Adobe XD', 'Prototyping'], status: 'Hired' },
  { id: 'CAN-004', name: 'Daniel Martins', specialization: 'Project Manager', skills: ['Agile', 'Scrum', 'Jira'], status: 'Rejected' },
  { id: 'CAN-005', name: 'Elsa Ferreira', specialization: 'Data Scientist', skills: ['Python', 'R', 'Machine Learning'], status: 'New' },
];

export type Worker = {
  id: string;
  name: string;
  department: string;
  role: string;
  contractStatus: 'Active' | 'Suspended' | 'Completed';
  salary: number;
};

export const workers: Worker[] = [
  { id: 'WRK-001', name: 'Fábio Gomes', department: 'Logistics', role: 'Stevedore', contractStatus: 'Active', salary: 150000 },
  { id: 'WRK-002', name: 'Helena Pinto', department: 'Administration', role: 'Assistant', contractStatus: 'Active', salary: 180000 },
  { id: 'WRK-003', name: 'Igor Santos', department: 'Logistics', role: 'Forklift Operator', contractStatus: 'Suspended', salary: 160000 },
  { id: 'WRK-004', name: 'Joana Almeida', department: 'Warehouse', role: 'Picker', contractStatus: 'Active', salary: 140000 },
  { id: 'WRK-005', name: 'Luís Pereira', department: 'Logistics', role: 'Stevedore', contractStatus: 'Completed', salary: 150000 },
];

export type Service = {
  id: string;
  client: string;
  type: 'Manpower' | 'Event-based';
  status: 'Active' | 'Completed' | 'Suspended';
  startDate: string;
};

export const services: Service[] = [
  { id: 'SRV-001', client: 'Client A', type: 'Manpower', status: 'Active', startDate: '2023-01-15' },
  { id: 'SRV-002', client: 'Client B', type: 'Event-based', status: 'Completed', startDate: '2023-05-20' },
  { id: 'SRV-003', client: 'Client C', type: 'Manpower', status: 'Suspended', startDate: '2022-11-10' },
  { id: 'SRV-004', client: 'Client A', type: 'Event-based', status: 'Active', startDate: '2023-08-01' },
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
    { id: '1', user: 'Supervisor A', avatar: 'SA', action: 'logged attendance for', target: 'Logistics team', time: '5 minutes ago' },
    { id: '2', user: 'Admin', avatar: 'AD', action: 'updated billing rate', target: '', time: '1 hour ago' },
    { id: '3', user: 'HR Manager', avatar: 'HR', action: 'added new candidate', target: 'Carla Dias', time: '3 hours ago' },
    { id: '4', user: 'Supervisor B', avatar: 'SB', action: 'generated invoice for', target: 'Client A', time: '1 day ago' },
];
