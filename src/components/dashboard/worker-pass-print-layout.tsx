
'use client';

import { Worker } from "@/lib/data";
import { Logo } from "@/components/icons";
import Image from "next/image";

interface WorkerPassPrintLayoutProps {
    worker: Worker;
}

export function WorkerPassPrintLayout({ worker }: WorkerPassPrintLayoutProps) {

  return (
    <div className="print-this">
        <div className="w-[85.6mm] h-[53.98mm] mx-auto bg-white text-black p-4 flex flex-col justify-between border-2 border-dashed border-gray-400 rounded-lg">
            <header className="flex justify-between items-center">
                <div className="w-1/2">
                    <Logo />
                </div>
                <div className="w-1/2 text-right">
                    <h1 className="text-xs font-bold font-headline">PASSE DE TRABALHADOR</h1>
                </div>
            </header>

            <main className="flex items-center gap-4">
                 <div className="w-24 h-24 border-2 border-gray-300 rounded-md overflow-hidden flex-shrink-0">
                    <Image
                        src={`https://picsum.photos/seed/${worker.id}/100/100`}
                        alt={`Foto de ${worker.name}`}
                        width={96}
                        height={96}
                        className="object-cover w-full h-full"
                    />
                </div>
                <div className="space-y-1">
                    <p className="text-lg font-bold leading-tight">{worker.name}</p>
                    <p className="text-sm">{worker.role}</p>
                    <p className="text-xs text-gray-600">ID: {worker.id}</p>
                </div>
            </main>
            
            <footer className="flex justify-between items-end">
                <div className="w-24 h-24">
                     <Image src={`https://api.qrserver.com/v1/create-qr-code/?size=96x96&data=${worker.id}`} alt="QR Code" width={96} height={96} />
                </div>
                <div className="text-right">
                    <p className="text-[8px] font-semibold">Válido até: 31/12/2024</p>
                    <p className="text-[8px] mt-1">DS KARGA - Tornando leve a sua Karga</p>
                </div>
            </footer>
        </div>
    </div>
  );
}

    