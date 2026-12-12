"use client";
import Link from "next/link";
import {usePathname,useRouter} from "next/navigation";
import {useState} from "react";
import {LayoutDashboard,Server,Globe,Workflow,Package,Users,Wallet,Headset,Settings,LogOut,Menu,X,Gift,ChartNoAxesCombined,Shield,PlugZap,Tags,ClipboardList,ChevronRight,Grid2X2} from "lucide-react";
import {PandaMark} from "./panda-mark";

const client=[["Visão geral","/dashboard",LayoutDashboard],["Hospedagem","/dashboard/hosting",Server],["VPS","/dashboard/vps",Package],["Domínios","/dashboard/domains",Globe],["Automações","/dashboard/automations",Workflow],["Planos","/plans",ClipboardList],["Indique e ganhe","/referrals",Gift],["Área de afiliados","/affiliate",ChartNoAxesCombined],["Faturamento","/billing",Wallet],["Suporte","/support",Headset],["Minha conta","/account",Settings]];
const admin=[["Visão geral","/admin",LayoutDashboard],["Clientes","/admin/customers",Users],["Serviços","/admin/services",Server],["Planos e preços","/admin/plans",Tags],["Integrações","/admin/integrations",PlugZap],["Pedidos","/admin/orders",ClipboardList],["Suporte","/admin/support",Headset],["Auditoria","/admin/audit",Shield]];

export function PortalShell({children,adminMode=false}:{children:React.ReactNode;adminMode?:boolean}){
 const path=usePathname(),router=useRouter(),[open,setOpen]=useState(false);
 const links:any[]=adminMode?admin:client;
 const mobilePrimary=adminMode?admin.slice(0,4):[client[0],client[1],client[5],client[6]];
 async function logout(){await fetch("/api/auth/logout",{method:"POST"});router.push("/login");router.refresh()}
 return <div className="portal">
  <aside className="portalSide">
   <Link href="/dashboard" className="portalBrand"><PandaMark size={38}/><span>TURBO <b>PANDA</b><small>{adminMode?"CENTRAL ADMINISTRATIVA":"ÁREA DO CLIENTE"}</small></span></Link>
   <div className="portalLabel">{adminMode?"ADMINISTRAÇÃO":"WORKSPACE"}</div>
   <nav>{links.map(([label,url,Icon]:any)=><Link key={url} href={url} className={path===url?"active":""}><Icon size={17}/><span>{label}</span>{path===url&&<ChevronRight size={14}/>}</Link>)}</nav>
   <div className="sideBottom"><div className="sideStatus"><i/> Plataforma operacional</div><button onClick={logout}><LogOut size={16}/> Sair da conta</button></div>
  </aside>
  {open&&<button className="mobileMenuBackdrop" aria-label="Fechar menu" onClick={()=>setOpen(false)}/>}
  <main className="portalMain">
   <header className="portalTop">
    <button className="portalMenu" aria-label="Abrir menu" onClick={()=>setOpen(!open)}>{open?<X size={20}/>:<Menu size={20}/>}</button>
    <div className="portalTopTitle"><small>{adminMode?"TURBO PANDA / ADMIN":"TURBO PANDA / CONTA"}</small><b>{adminMode?"Painel administrativo":"Seu espaço de trabalho"}</b></div>
    <div className="topRight"><span className="onlinePill"><i/> Sistema seguro</span><Link href="/account" className="avatar">TP</Link></div>
   </header>
   <div className="portalContent">{children}</div>
  </main>
  <nav className="iosDock" aria-label="Navegação principal">
   {mobilePrimary.map(([label,url,Icon]:any)=><Link key={url} href={url} onClick={()=>setOpen(false)} className={path===url?"selected":""}><Icon size={19}/><span>{label==="Visão geral"?"Início":label==="Hospedagem"?"Serviços":label==="Planos"?"Planos":label==="Indique e ganhe"?"Indique":label}</span></Link>)}
   <button type="button" onClick={()=>setOpen(!open)} className={open?"selected":""}><Grid2X2 size={19}/><span>Mais</span></button>
  </nav>
  <section className={open?"iosMenuSheet visible":"iosMenuSheet"} aria-label="Todas as páginas">
   <div className="iosSheetHandle"/>
   <div className="iosSheetHead"><div><small>{adminMode?"CENTRAL ADMINISTRATIVA":"SUA CONTA"}</small><b>{adminMode?"Ferramentas administrativas":"Explore seu workspace"}</b></div><button onClick={()=>setOpen(false)} aria-label="Fechar"><X size={18}/></button></div>
   <div className="iosSheetGrid">{links.map(([label,url,Icon]:any)=><Link key={url} href={url} onClick={()=>setOpen(false)} className={path===url?"active":""}><span><Icon size={19}/></span><b>{label}</b>{path===url&&<i>Ativo</i>}</Link>)}</div>
   <button className="iosLogout" onClick={logout}><LogOut size={17}/> Sair da conta</button>
  </section>
 </div>
}
