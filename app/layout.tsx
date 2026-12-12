import type { Metadata } from "next"; import "./globals.css";
export const metadata: Metadata = { title: "Turbo Panda — Infraestrutura sem complicação", description: "Hospedagem, VPS, domínios e automações em um só lugar.", icons: { icon: "/favicon.svg" } };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="pt-BR"><body>{children}</body></html>; }