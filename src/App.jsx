import { useMemo, useState } from "react";
import {
  IconBell,
  IconBuildingCommunity,
  IconCalendarWeek,
  IconChartBar,
  IconChevronDown,
  IconChevronRight,
  IconCircleCheck,
  IconClipboardList,
  IconClock,
  IconCommand,
  IconCurrencyDollar,
  IconDotsVertical,
  IconFileText,
  IconFolder,
  IconHome,
  IconInvoice,
  IconLayoutDashboard,
  IconMenu2,
  IconMoon,
  IconPlus,
  IconSearch,
  IconShield,
  IconSun,
  IconUsers,
  IconX,
} from "@tabler/icons-react";

const navItems = [
  ["Home", IconHome],
  ["Projects", IconBuildingCommunity],
  ["Quotes", IconFileText],
  ["Schedule", IconCalendarWeek],
  ["Selections", IconClipboardList],
  ["Documents", IconFolder],
  ["Invoices", IconInvoice],
  ["Leads", IconUsers],
  ["Reports", IconChartBar],
];

const kpis = [
  { label: "Active projects", value: "6", meta: "+1 vs last week", tone: "good", icon: IconBuildingCommunity },
  { label: "Contract value", value: "$12.48M", meta: "+$1.24M vs last month", tone: "good", icon: IconCurrencyDollar },
  { label: "Forecast margin", value: "18.7%", meta: "+1.6% vs last month", tone: "good", icon: IconChartBar },
  { label: "Due this week", value: "$356,420", meta: "6 invoices / 4 milestones", tone: "neutral", icon: IconCalendarWeek },
  { label: "Open risks", value: "5", meta: "2 new vs last week", tone: "danger", icon: IconShield },
];

const tasks = [
  ["Overdue quote follow-up", "22 Bay Vista Cres", "2 days overdue", "High", "quote"],
  ["Selection awaiting client", "14 Marrickville Hill", "Kitchen, Ensuite", "High", "selection"],
  ["Subcontractor confirmation", "7 Oak Court", "Electrical rough-in", "Medium", "trade"],
  ["Document approval", "6 Fern Road", "Basix Certificate", "Medium", "document"],
  ["Invoice ready to issue", "14 Marrickville Hill", "Progress Claim #4", "Medium", "invoice"],
  ["Schedule risk", "7 Oak Court", "Lock-up delayed", "High", "schedule"],
];

const projects = [
  ["14 Marrickville Hill", "Marrickville NSW", "Construction", 72, "5.3%", "$148K under", "Lock-up sign-off", "8 Jun 2026", 2, "project-1.jpg"],
  ["7 Oak Court", "Bella Vista NSW", "Construction", 48, "-2.1%", "$34K over", "Roofing complete", "12 Jun 2026", 3, "project-2.jpg"],
  ["22 Bay Vista Cres", "Clontarf NSW", "Pre-Construction", 22, "0.0%", "On budget", "Contract signing", "15 Jun 2026", 1, "project-3.jpg"],
  ["6 Fern Road", "Glenmore Park NSW", "Construction", 61, "3.8%", "$61K under", "First fix plumbing", "9 Jun 2026", 1, "project-4.jpg"],
  ["18 Bellevue Ave", "Castle Hill NSW", "Handover", 90, "8.7%", "$92K under", "Practical completion", "18 Jun 2026", 0, "project-5.jpg"],
  ["31 The Ridgeway", "Kellyville NSW", "Pre-Construction", 15, "-1.3%", "$21K over", "DA approval", "30 Jun 2026", 1, "project-6.jpg"],
];

const risks = [
  ["7 Oak Court", "Lock-up delayed", "High", 76],
  ["14 Marrickville Hill", "Inspections", "Medium", 56],
  ["6 Fern Road", "Materials lead time", "Medium", 55],
  ["18 Bellevue Ave", "Client selections", "Low", 32],
  ["22 Bay Vista Cres", "Design changes", "Low", 27],
];

const activity = [
  ["Invoice #INV-1024 paid", "14 Marrickville Hill • $87,640", "2h ago", IconCurrencyDollar, "good"],
  ["Selections approved", "7 Oak Court • Kitchen", "3h ago", IconCircleCheck, "warn"],
  ["Document uploaded", "6 Fern Road • Basix Certificate", "5h ago", IconFileText, "info"],
  ["Trade confirmed", "14 Marrickville Hill • Electrical", "7h ago", IconUsers, "warn"],
  ["Milestone completed", "18 Bellevue Ave • Fixing Complete", "1d ago", IconCalendarWeek, "good"],
];

function Severity({ value }) {
  return <span className={`severity ${value.toLowerCase()}`}>{value}</span>;
}

function MiniCashChart() {
  const points = "0,88 25,75 48,68 70,72 95,58 116,66 140,52 162,75 184,90 207,100 230,78 252,71 276,82 300,67";
  return (
    <svg className="cash-chart" viewBox="0 0 300 130" role="img" aria-label="Cash forecast rising and dipping over 30 days">
      <defs>
        <linearGradient id="cashFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity=".48" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`M0,130 L${points} L300,130 Z`} fill="url(#cashFill)" />
      <polyline points={points} fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="34" x2="34" y1="12" y2="121" stroke="var(--accent)" strokeDasharray="2 5" opacity=".55" />
      <circle cx="34" cy="75" r="5" fill="var(--accent)" />
    </svg>
  );
}

function TaskModal({ onClose }) {
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section className="modal" onMouseDown={(event) => event.stopPropagation()} aria-label="Add task">
        <button className="icon-button close" onClick={onClose} aria-label="Close">
          <IconX size={18} />
        </button>
        <p className="eyebrow">New priority</p>
        <h2>Add a builder action</h2>
        <label>
          Task name
          <input defaultValue="Confirm window delivery for Marrickville" />
        </label>
        <label>
          Project
          <select defaultValue="14 Marrickville Hill">
            <option>14 Marrickville Hill</option>
            <option>7 Oak Court</option>
            <option>22 Bay Vista Cres</option>
          </select>
        </label>
        <div className="field-row">
          <label>
            Priority
            <select defaultValue="High">
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </label>
          <label>
            Due
            <input type="date" defaultValue="2026-06-08" />
          </label>
        </div>
        <button className="primary wide" onClick={onClose}>Add task</button>
      </section>
    </div>
  );
}

export function App() {
  const initialTheme = new URLSearchParams(window.location.search).get("theme") === "light" ? "light" : "dark";
  const [theme, setTheme] = useState(initialTheme);
  const [filter, setFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filteredProjects = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((project) => project[2] === filter);
  }, [filter]);

  return (
    <main className="app-shell" data-theme={theme}>
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="brand">
          <span className="brand-mark"><IconLayoutDashboard size={26} /></span>
          <span>LINTEL</span>
        </div>

        <nav className="main-nav" aria-label="Primary">
          {navItems.map(([label, Icon]) => (
            <button key={label} className={label === "Home" ? "active" : ""}>
              <Icon size={20} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="platforms">
          <p>Platforms</p>
          <button><IconShield size={19} /> Client portal</button>
          <button><IconUsers size={19} /> Subcontractor app</button>
        </div>

        <div className="profile">
          <img src="/assets/project-1.jpg" alt="" />
          <div>
            <strong>Jagan</strong>
            <span>Lintel Homes</span>
          </div>
          <IconChevronDown size={17} />
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <button className="icon-button mobile-menu" onClick={() => setSidebarOpen(!sidebarOpen)} aria-label="Toggle menu">
            <IconMenu2 size={20} />
          </button>
          <div className="search">
            <IconSearch size={19} />
            <input aria-label="Search" placeholder="Search projects, clients, docs..." />
            <kbd>⌘ K</kbd>
          </div>
          <button className="icon-button" aria-label="Command menu"><IconCommand size={19} /></button>
          <button className="icon-button notification" aria-label="Notifications">
            <IconBell size={19} />
            <span>8</span>
          </button>
          <button className="theme-toggle" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle theme">
            {theme === "dark" ? <IconSun size={18} /> : <IconMoon size={18} />}
            <span>{theme === "dark" ? "Light" : "Dark"}</span>
          </button>
          <button className="primary"><IconPlus size={18} /> Create <IconChevronDown size={16} /></button>
          <div className="top-profile">
            <span>Jagan</span>
            <img src="/assets/project-2.jpg" alt="" />
          </div>
        </header>

        <div className="dashboard">
          <section className="content">
            <div className="hero">
              <div>
                <h1>Morning, Jagan</h1>
                <p>Wednesday, 3 June 2026</p>
              </div>
              <div className="day-summary">
                <span>6 active projects</span>
                <span>3 items need review</span>
                <span>2 milestones this week</span>
              </div>
              <div className="blueprint" aria-hidden="true" />
            </div>

            <section className="kpi-band" aria-label="Portfolio KPIs">
              <div className="timeline-spine" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((tick) => <span key={tick} />)}
              </div>
              {kpis.map(({ label, value, meta, tone, icon: Icon }) => (
                <article key={label} className="kpi">
                  <Icon size={27} />
                  <div>
                    <p>{label}</p>
                    <strong>{value}</strong>
                    <span className={tone}>{meta}</span>
                  </div>
                </article>
              ))}
            </section>

            <section className="panel attention-panel">
              <div className="panel-header">
                <h2>Today needs attention <span>6</span></h2>
                <div className="panel-actions">
                  <button>View all</button>
                  <button className="primary small" onClick={() => setModalOpen(true)}><IconPlus size={16} /> Add task</button>
                </div>
              </div>
              <div className="task-list">
                {tasks.map(([name, project, detail, severity, type]) => (
                  <button className="task-row" key={`${name}-${project}`}>
                    <span className={`task-icon ${type}`}><IconClock size={17} /></span>
                    <strong>{name}</strong>
                    <span>{project}</span>
                    <span>{detail}</span>
                    <Severity value={severity} />
                    <IconChevronRight size={18} />
                  </button>
                ))}
              </div>
            </section>

            <section className="panel projects-panel">
              <div className="panel-header">
                <h2>Active projects</h2>
                <div className="segmented">
                  {["All", "Construction", "Pre-Construction", "Handover"].map((item) => (
                    <button key={item} onClick={() => setFilter(item)} className={filter === item ? "selected" : ""}>{item}</button>
                  ))}
                </div>
              </div>
              <div className="project-table">
                <div className="table-head">
                  <span>Project</span><span>Phase</span><span>Progress</span><span>Budget health</span><span>Next milestone</span><span>Attention</span>
                </div>
                {filteredProjects.map((project, index) => {
                  const [name, suburb, phase, progress, delta, budget, milestone, date, attention, image] = project;
                  const negative = String(delta).startsWith("-");
                  return (
                    <button className="project-row" key={name}>
                      <span className="project-name">
                        <img src={`/assets/${image}`} alt={`${name} home`} />
                        <span><strong>{name}</strong><small>{suburb}</small></span>
                      </span>
                      <span className={`phase ${phase.toLowerCase().replace("-", "")}`}>{phase}</span>
                      <span className="progress-cell"><strong>{progress}%</strong><i style={{ "--progress": `${progress}%` }} /></span>
                      <span className={negative ? "budget bad" : "budget good"}>{delta}<small>{budget}</small></span>
                      <span className="milestone"><strong>{milestone}</strong><small>{date}</small></span>
                      <span className="attention">{attention ? <b>{attention}</b> : "—"}<IconDotsVertical size={18} /></span>
                    </button>
                  );
                })}
              </div>
            </section>
          </section>

          <aside className="right-rail">
            <section className="panel cash-panel">
              <div className="panel-header">
                <h2>Cash next 30 days</h2>
                <button>Next 30 days <IconChevronDown size={15} /></button>
              </div>
              <div className="cash-value">
                <strong>$1.27M</strong>
                <span>+$186K</span>
              </div>
              <p>Net cash position vs previous 30 days</p>
              <MiniCashChart />
            </section>

            <section className="panel risk-panel">
              <div className="panel-header">
                <h2>Schedule risk</h2>
                <button>View all</button>
              </div>
              {risks.map(([project, detail, level, score]) => (
                <div className="risk-row" key={project}>
                  <span><strong>{project}</strong><small>{detail}</small></span>
                  <i style={{ "--score": `${score}%` }} className={level.toLowerCase()} />
                  <Severity value={level} />
                </div>
              ))}
            </section>

            <section className="panel activity-panel">
              <div className="panel-header">
                <h2>Recent activity</h2>
                <button>View all</button>
              </div>
              {activity.map(([title, detail, time, Icon, tone]) => (
                <div className="activity-row" key={title}>
                  <span className={`activity-icon ${tone}`}><Icon size={18} /></span>
                  <span><strong>{title}</strong><small>{detail}</small></span>
                  <time>{time}</time>
                </div>
              ))}
              <button className="wide ghost">View all activity</button>
            </section>
          </aside>
        </div>
      </section>

      {modalOpen && <TaskModal onClose={() => setModalOpen(false)} />}
    </main>
  );
}
