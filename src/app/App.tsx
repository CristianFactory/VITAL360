import { useState } from "react";
import { Activity, Apple, ArrowUpRight, BarChart3, Droplets, HeartPulse, Home, Moon, Settings, ShieldCheck, Sparkles, Utensils, Scale } from "lucide-react";

type Section = "home" | "nutrition" | "activity" | "health" | "progress";
const nav: { id: Section; label: string; icon: typeof Home }[] = [
  { id: "home", label: "Inicio", icon: Home },
  { id: "nutrition", label: "Comida", icon: Utensils },
  { id: "activity", label: "Actividad", icon: Activity },
  { id: "health", label: "Salud", icon: HeartPulse },
  { id: "progress", label: "Progreso", icon: BarChart3 },
];
const modules = [
  { title: "Alimentación", detail: "Comidas, nutrientes y agua", icon: Apple, section: "nutrition" as Section },
  { title: "Peso y cuerpo", detail: "Peso, medidas y objetivos", icon: Scale, section: "progress" as Section },
  { title: "Actividad física", detail: "Movimiento y entrenamientos", icon: Activity, section: "activity" as Section },
  { title: "Sueño", detail: "Descanso y horarios", icon: Moon, section: "health" as Section },
  { title: "Hidratación", detail: "Agua y objetivos diarios", icon: Droplets, section: "nutrition" as Section },
  { title: "Salud y bienestar", detail: "Mediciones y sensaciones", icon: HeartPulse, section: "health" as Section },
];
export default function App() {
  const [active, setActive] = useState<Section>("home");
  const [showAll, setShowAll] = useState(false);
  const title = nav.find((item) => item.id === active)?.label ?? "Inicio";
  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#" onClick={(e) => { e.preventDefault(); setActive("home"); }}><span className="brand-mark"><HeartPulse size={21}/></span>VITAL<span className="brand-light">360</span></a>
      <div className="top-actions"><span className="privacy-chip"><ShieldCheck size={14}/> Datos en tu dispositivo</span><button className="icon-button" aria-label="Configuración"><Settings size={19}/></button></div>
    </header>
    <main className="main-content">
      <div className="welcome-row"><div><p className="eyebrow">TU ESPACIO DE BIENESTAR</p><h1>{active === "home" ? "Tu salud, en equilibrio." : title}</h1><p className="subheading">Pequeños hábitos. Una evolución que puedes ver.</p></div><div className="date-pill">HOY · {new Intl.DateTimeFormat("es-ES",{day:"numeric",month:"short"}).format(new Date()).toUpperCase()}</div></div>
      {active === "home" ? <>
        <section className="hero-card"><div className="hero-copy"><span className="hero-kicker"><Sparkles size={15}/> TU RESUMEN DIARIO</span><h2>Empieza por<br/>un pequeño paso.</h2><p>Registra tus hábitos para descubrir cómo evolucionas con el tiempo.</p><button className="primary-button" onClick={()=>setActive("nutrition")}>Registrar hoy <ArrowUpRight size={17}/></button></div><div className="hero-orbit" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit-core"><HeartPulse size={42}/></div><span className="orbit-dot dot-one"/><span className="orbit-dot dot-two"/></div></section>
        <section className="section-block"><div className="section-heading"><div><p className="eyebrow">VISTA GENERAL</p><h2>Tus indicadores</h2></div><span className="muted-label">Aún sin registros</span></div><div className="metric-grid">
          <Metric icon={<Scale/>} label="Peso actual" value="—" unit="kg" hint="Añade tu primer registro"/>
          <Metric icon={<Activity/>} label="Pasos" value="—" unit="pasos" hint="Registra tu actividad"/>
          <Metric icon={<Droplets/>} label="Agua" value="—" unit="ml" hint="Registra tu hidratación"/>
          <Metric icon={<Moon/>} label="Sueño" value="—" unit="h" hint="Registra tu descanso"/>
        </div></section>
        <section className="section-block"><div className="section-heading"><div><p className="eyebrow">EXPLORA</p><h2>Tu salud en un solo lugar</h2></div><button className="text-button" onClick={()=>setShowAll(v=>!v)}>{showAll?"Ver menos":"Ver todos"} <ArrowUpRight size={15}/></button></div><div className="module-grid">{modules.slice(0,showAll?modules.length:4).map((m)=>{const Icon=m.icon;return <button className="module-card" key={m.title} onClick={()=>setActive(m.section)}><span className="module-icon"><Icon size={20}/></span><span className="module-text"><strong>{m.title}</strong><small>{m.detail}</small></span><ArrowUpRight className="module-arrow" size={17}/></button>;})}</div></section>
      </> : <section className="empty-section"><div className="empty-icon"><Sparkles size={25}/></div><p className="eyebrow">MÓDULO VITAL360</p><h2>{title}</h2><p>La estructura está preparada. Este módulo se implementará con formularios, historial, validaciones y almacenamiento local en su fase correspondiente.</p><button className="primary-button" onClick={()=>setActive("home")}>Volver al inicio</button></section>}
      <p className="disclaimer"><ShieldCheck size={14}/> VITAL360 es una herramienta de seguimiento personal. No sustituye la atención de profesionales sanitarios.</p>
    </main>
    <nav className="bottom-nav" aria-label="Navegación principal">{nav.map(item=>{const Icon=item.icon;return <button key={item.id} className={`nav-item ${active===item.id?"active":""}`} onClick={()=>setActive(item.id)}><Icon size={19}/><span>{item.label}</span></button>;})}</nav>
  </div>;
}
function Metric({icon,label,value,unit,hint}:{icon:React.ReactNode;label:string;value:string;unit:string;hint:string}) {
  return <article className="metric-card"><div className="metric-top"><span className="metric-icon">{icon}</span><span className="metric-unit">{unit}</span></div><p>{label}</p><strong>{value}</strong><small>{hint}</small></article>;
}