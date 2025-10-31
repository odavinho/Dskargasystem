
'use client';

import { ReactNode } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import Link from "next/link";
import { usePathname } from "next/navigation";

const servicesNav = [
    { name: "Gestão de Serviços", href: "/dashboard/services" },
    { name: "Nova Requisição", href: "/dashboard/services/new" },
    { name: "Guias de Pagamento", href: "/dashboard/services/payment-guide" },
];

export default function ServicesLayout({ children }: { children: ReactNode }) {
    const pathname = usePathname();

    return (
        <div className="space-y-6">
             <Tabs value={pathname} className="w-full">
                <TabsList>
                    {servicesNav.map((item) => (
                         <Link key={item.name} href={item.href} passHref>
                            <TabsTrigger value={item.href}>
                                {item.name}
                            </TabsTrigger>
                        </Link>
                    ))}
                </TabsList>
            </Tabs>
            {children}
        </div>
    );
}
