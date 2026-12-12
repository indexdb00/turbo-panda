import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Turbo Panda — Infraestrutura sem limites', description: 'Hospedagem, VPS, domínios e automações em um só lugar.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="pt-BR"><body>{children}</body></html>; }
