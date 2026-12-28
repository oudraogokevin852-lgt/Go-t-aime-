"use client";

import { useState } from "react";
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, BriefcaseBusiness,
  ChartNoAxesCombined, CheckCircle2, ChevronDown, CircleHelp, Contact,
  CreditCard, LayoutDashboard, Menu, Package, Plus, Search, Settings,
  Sparkles, Target, Users, Wallet, X
} from "lucide-react";

const nav = [
  { label: "Vue d'ensemble", icon: LayoutDashboard },
  { label: "Clients", icon: Contact },
  { label: "Produits & services", icon: Package },
  { label: "Ventes", icon: CreditCard },
  { label: "Dépenses", icon: Wallet },
  { label: "Prospects", icon: Target },
  { label: "Équipe & tâches", icon: Users },
  { label: "Analyses", icon: ChartNoAxesCombined }
];

const metrics = [
  { label: "Chiffre d'affaires", value: "—", note: "Connectez vos données pour commencer", icon: Wallet, trend: "neutral" },
  { label: "Nouveaux clients", value: "—", note: "Aucune donnée chargée", icon: Users, trend: "neutral" },
  { label: "Ventes", value: "—", note: "Suivez vos transactions", icon: CreditCard, trend: "neutral" },
  { label: "Prospects actifs", value: "—", note: "Organisez votre pipeline", icon: Target, trend: "neutral" }
];

export default function Home() {
  const [active, setActive] = useState("Vue d'ensemble");
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  return (
    <main className="shell">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">M<span>↗</span></div>
          <div><strong>MY BUSINESS</strong><small>ARTIFICIAL INTELLIGENCE</small></div>
          <button className="mobile-close" onClick={() => setMenuOpen(false)} aria-label="Fermer"><X size={19}/></button>
        </div>
        <div className="workspace-label">ESPACE DE TRAVAIL</div>
        <button className="workspace"><span className="workspace-icon"><BriefcaseBusiness size={17}/></span><span><b>Mon entreprise</b><small>Espace principal</small></span><ChevronDown size={15}/></button>
        <div className="nav-label">MENU PRINCIPAL</div>
        <nav>{nav.map(item => {
          const Icon = item.icon;
          return <button key={item.label} className={`nav-item ${active === item.label ? "active" : ""}`} onClick={() => { setActive(item.label); setMenuOpen(false); }}><Icon size={18}/><span>{item.label}</span>{item.label === "Prospects" && <i className="nav-dot"/>}</button>;
        })}</nav>
        <div className="sidebar-bottom">
          <div className="ai-card"><div className="ai-icon"><Sparkles size={17}/></div><b>Votre copilote IA</b><p>Analysez votre activité et identifiez vos prochaines opportunités.</p><button onClick={() => setActive("Assistant IA")}>Découvrir l'assistant <ArrowUpRight size={14}/></button></div>
          <button className="nav-item"><Settings size={18}/><span>Paramètres</span></button>
          <button className="nav-item"><CircleHelp size={18}/><span>Aide & support</span></button>
          <div className="profile"><div className="avatar">MB</div><div><b>Administrateur</b><small>Compte entreprise</small></div><ChevronDown size={15}/></div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMenuOpen(true)} aria-label="Ouvrir le menu"><Menu/></button>
          <div className="breadcrumb">Espace de travail <span>/</span> <b>{active}</b></div>
          <div className="top-actions">
            <label className="search"><Search size={17}/><input placeholder="Rechercher..." value={search} onChange={e => setSearch(e.target.value)}/><kbd>⌘ K</kbd></label>
            <button className="icon-button" aria-label="Notifications"><Bell size={19}/><i/></button>
            <div className="top-avatar">MB</div>
          </div>
        </header>

        <div className="content">
          <div className="welcome-row">
            <div><div className="eyebrow"><span className="live-dot"/> VOTRE CENTRE DE PILOTAGE</div><h1>Bonjour, bienvenue.</h1><p>Pilotez votre entreprise et développez votre activité depuis un seul espace.</p></div>
            <button className="primary-button" onClick={() => setActive("Nouvelle opération")}><Plus size={17}/> Nouvelle opération</button>
          </div>

          <div className="notice"><div className="notice-icon"><CheckCircle2 size={19}/></div><div><b>Votre espace de gestion est prêt à être configuré</b><p>Les indicateurs apparaîtront dès que votre entreprise et vos premières données seront connectées.</p></div><button onClick={() => setActive("Paramètres")}>Configurer <ArrowUpRight size={15}/></button></div>

          <div className="section-heading"><div><h2>Vue d'ensemble</h2><p>Un aperçu de la santé de votre activité.</p></div><button className="period-button">Toutes les périodes <ChevronDown size={15}/></button></div>
          <div className="metric-grid">{metrics.map((m) => { const Icon = m.icon; return <article className="metric-card" key={m.label}><div className="metric-top"><span>{m.label}</span><div className="metric-icon"><Icon size={18}/></div></div><div className="metric-value">{m.value}</div><div className="metric-note">{m.note}</div></article>; })}</div>

          <div className="dashboard-grid">
            <article className="panel revenue-panel"><div className="panel-heading"><div><h3>Performance commerciale</h3><p>Suivez l'évolution de votre chiffre d'affaires.</p></div><button className="more-button">•••</button></div><div className="empty-chart"><div className="chart-art"><ChartNoAxesCombined size={31}/></div><b>Vos performances apparaîtront ici</b><span>Ajoutez vos ventes pour visualiser vos résultats.</span></div></article>
            <article className="panel activity-panel"><div className="panel-heading"><div><h3>Activité récente</h3><p>Les dernières opérations de votre entreprise.</p></div><Activity size={18} className="muted"/></div><div className="empty-activity"><div className="activity-line"><span><Plus size={16}/></span></div><div><b>Aucune activité pour le moment</b><p>Les ventes, contacts et tâches seront affichés ici.</p></div></div></article>
          </div>

          <div className="bottom-grid">
            <article className="panel"><div className="panel-heading"><div><h3>À suivre</h3><p>Gardez le contrôle de vos priorités.</p></div></div><div className="empty-small"><CheckCircle2 size={20}/><span>Vos tâches prioritaires apparaîtront ici.</span></div></article>
            <article className="panel"><div className="panel-heading"><div><h3>Développement commercial</h3><p>Transformez vos opportunités en clients.</p></div><Target size={18} className="muted"/></div><div className="empty-small"><ArrowDownRight size={20}/><span>Votre pipeline commercial sera disponible ici.</span></div></article>
          </div>
          <footer>MY BUSINESS AI <span>•</span> Votre entreprise. Votre intelligence. Votre croissance.</footer>
        </div>
      </section>
    </main>
  );
}