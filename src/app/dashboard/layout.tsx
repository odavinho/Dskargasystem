
'use client';

import Link from 'next/link';
import {
  BarChart,
  Briefcase,
  CalendarCheck,
  FileText,
  Home,
  Settings,
  User,
  Users,
  Shield,
  Siren,
  Banknote,
} from 'lucide-react';
import { usePathname } from 'next/navigation';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Logo } from '@/components/icons';
import { ReactNode } from 'react';
import { FirebaseClientProvider } from '@/firebase/client-provider';

const navItems = [
  { href: '/dashboard', icon: Home, label: 'Painel' },
  { href: '/dashboard/candidates', icon: Users, label: 'Candidatos' },
  { href: '/dashboard/workers', icon: User, label: 'Trabalhadores' },
  { href: '/dashboard/services', icon: Briefcase, label: 'Serviços' },
  { href: '/dashboard/epi', icon: Shield, label: 'EPI' },
  { href: '/dashboard/attendance', icon: CalendarCheck, label: 'Assiduidade' },
  { href: '/dashboard/accidents', icon: Siren, label: 'Acidentes' },
  { href: '/dashboard/billing', icon: FileText, label: 'Faturação' },
  { href: '/dashboard/payroll', icon: Banknote, label: 'Salários' },
  { href: '/dashboard/reports', icon: BarChart, label: 'Relatórios' },
  { href: '/dashboard/settings', icon: Settings, label: 'Configurações' },
];

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <FirebaseClientProvider>
      <SidebarProvider>
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="shrink-0">
                <Logo className="size-5 text-primary" />
              </Button>
              <h1 className="text-lg font-semibold font-headline">Workforce Pro</h1>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                   <SidebarMenuButton
                      asChild
                      isActive={pathname === item.href}
                      tooltip={item.label}
                    >
                      <Link href={item.href}>
                        <item.icon />
                        <span>{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <div className="flex items-center gap-3 p-2 rounded-md bg-muted/50">
              <Avatar className="h-9 w-9">
                <AvatarImage src="https://picsum.photos/seed/1/100/100" alt="Admin User" />
                <AvatarFallback>AD</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-sm font-medium">Administrador</span>
                <span className="text-xs text-muted-foreground">admin@workforce.pro</span>
              </div>
            </div>
          </SidebarFooter>
        </Sidebar>
        <div className="p-4 sm:p-6 lg:p-8">
              {children}
          </div>
      </SidebarProvider>
    </FirebaseClientProvider>
  );
}
