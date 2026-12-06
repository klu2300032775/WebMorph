import { useMemo, useState } from 'react'
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, CalendarDays, Check,
  CheckCircle2, ChevronDown, CircleHelp, Command, CreditCard, LayoutDashboard,
  Menu, MoreHorizontal, Search, Settings, Sparkles, Target, Users, Wallet,
  X, Zap, Moon, Sun, Plus, Filter, Clock3, TrendingUp, ListTodo, BarChart3
} from 'lucide-react'
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
  BarChart, Bar
} from 'recharts'

const salesData = [
  { name: 'Mon', revenue: 4200, orders: 34 }, { name: 'Tue', revenue: 5100, orders: 42 },
  { name: 'Wed', revenue: 4700, orders: 38 }, { name: 'Thu', revenue: 6300, orders: 51 },
  { name: 'Fri', revenue: 5800, orders: 47 }, { name: 'Sat', revenue: 7600, orders: 64 },
  { name: 'Sun', revenue: 6900, orders: 58 },
]
const initialTasks = [
  { id: 1, title: 'Review Q4 campaign performance', tag: 'Marketing', due: 'Today', done: false },
  { id: 2, title: 'Prepare weekly stakeholder update', tag: 'Operations', due: 'Today', done: false },
  { id: 3, title: 'Send product feedback summary', tag: 'Product', due: 'Tomorrow', done: true },
  { id: 4, title: 'Finalize customer onboarding flow', tag: 'Product', due: 'Dec 10', done: false },
]
const customers = [
  { name: 'Olivia Rhye', company: 'Layers', email: 'olivia@layers.com', status: 'Active', spend: '$12,450', initials: 'OR', color: 'violet' },
  { name: 'Phoenix Baker', company: 'Catalog', email: 'phoenix@catalog.com', status: 'Active', spend: '$8,240', initials: 'PB', color: 'blue' },
  { name: 'Lana Steiner', company: 'Circooles', email: 'lana@circooles.com', status: 'At risk', spend: '$6,180', initials: 'LS', color: 'pink' },
  { name: 'Demi Wilkinson', company: 'Quotient', email: 'demi@quotient.com', status: 'Active', spend: '$4,920', initials: 'DW', color: 'amber' },
]
const intents = {
  analytics: { label: 'Analytics', title: 'Sales performance', description: 'Your analytics workspace is ready. Focused metrics and revenue trends are now in view.', icon: BarChart3, order: ['revenue', 'chart', 'channels', 'activity'] },
  productivity: { label: 'Productivity', title: 'Your tasks & priorities', description: 'Your workspace has shifted to help you plan, prioritize, and finish work.', icon: ListTodo, order: ['tasks', 'focus', 'chart', 'activity'] },
  customers: { label: 'Customers', title: 'Customer insights', description: 'Customer relationships, account health, and recent activity are now prioritized.', icon: Users, order: ['customers', 'revenue', 'activity', 'chart'] },
  overview: { label: 'Overview', title: 'Good morning, Alex', description: 'Here’s what’s happening across your workspace today.', icon: LayoutDashboard, order: ['revenue', 'chart', 'tasks', 'activity'] },
}
function detectIntent(value) {
  const text = value.toLowerCase()
  const rules = [
    { key: 'analytics', words: ['sales', 'revenue', 'analytics', 'performance', 'chart', 'report', 'orders', 'growth'] },
    { key: 'productivity', words: ['task', 'todo', 'deadline', 'schedule', 'plan', 'priority', 'work', 'project'] },
    { key: 'customers', words: ['customer', 'client', 'user', 'account', 'retention', 'crm', 'relationship'] },
  ]
  let best = { key: 'overview', score: 0, matches: [] }
  for (const rule of rules) {
    const matches = rule.words.filter(word => text.includes(word))
    const score = matches.length
    if (score > best.score) best = { key: rule.key, score, matches }
  }
  return { ...best, confidence: best.score ? Math.min(98, 68 + best.score * 10) : 72 }
}

function Metric({ label, value, change, positive, icon: Icon, tint }) {
  return <div className="metric-card">
    <div className="metric-top"><span>{label}</span><span className={`metric-icon ${tint}`}><Icon size={17}/></span></div>
    <div className="metric-value">{value}</div>
    <div className="metric-foot"><span className={positive ? 'positive' : 'negative'}>{positive ? <ArrowUpRight size={14}/> : <ArrowDownRight size={14}/>} {change}</span><span>vs last month</span></div>
  </div>
}

function App() {
  const [intent, setIntent] = useState('overview')
  const [prompt, setPrompt] = useState('')
  const [detected, setDetected] = useState(null)
  const [tasks, setTasks] = useState(initialTasks)
  const [query, setQuery] = useState('')
  const [range, setRange] = useState('Last 7 days')
  const [dark, setDark] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showAddTask, setShowAddTask] = useState(false)
  const [newTask, setNewTask] = useState('')
  const [toast, setToast] = useState('')
  const config = intents[intent]

  const runIntent = (value) => {
    if (!value.trim()) return
    const result = detectIntent(value)
    setIntent(result.key)
    setDetected({ ...result, query: value })
    setPrompt('')
    setSidebarOpen(false)
  }
  const notify = (message) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2400)
  }
  const toggleTask = id => setTasks(old => old.map(task => task.id === id ? { ...task, done: !task.done } : task))
  const addTask = () => {
    if (!newTask.trim()) return
    setTasks(old => [{ id: Date.now(), title: newTask.trim(), tag: 'Personal', due: 'Today', done: false }, ...old])
    setNewTask('')
    setShowAddTask(false)
    notify('Task added to your list')
  }
  const filteredCustomers = customers.filter(c => `${c.name} ${c.company} ${c.email}`.toLowerCase().includes(query.toLowerCase()))
  const completed = tasks.filter(t => t.done).length

  const navItems = [
    { label: 'Overview', key: 'overview', icon: LayoutDashboard },
    { label: 'Analytics', key: 'analytics', icon: BarChart3 },
    { label: 'My tasks', key: 'productivity', icon: CheckCircle2 },
    { label: 'Customers', key: 'customers', icon: Users },
  ]

  const renderWidget = (id) => {
    if (id === 'revenue') return <section className="panel metric-panel" key={id}>
      <div className="panel-heading"><div><div className="eyebrow">PERFORMANCE</div><h3>Key metrics</h3></div><button className="icon-button" onClick={() => notify('Metrics are up to date')}><MoreHorizontal size={19}/></button></div>
      <div className="metric-grid">
        <Metric label="Total revenue" value="$48,290" change="+12.8%" positive icon={Wallet} tint="purple"/>
        <Metric label="Total orders" value="1,284" change="+8.2%" positive icon={CreditCard} tint="cyan"/>
        <Metric label="Active customers" value="846" change="+5.4%" positive icon={Users} tint="green"/>
        <Metric label="Conversion rate" value="3.62%" change="-0.4%" positive={false} icon={Target} tint="orange"/>
      </div>
    </section>
    if (id === 'chart') return <section className="panel chart-panel" key={id}>
      <div className="panel-heading"><div><div className="eyebrow">{intent === 'productivity' ? 'WEEKLY PROGRESS' : 'REVENUE OVERVIEW'}</div><h3>{intent === 'productivity' ? 'Work completed' : 'Revenue over time'}</h3></div>
        <select className="range-select" value={range} onChange={e => setRange(e.target.value)}><option>Last 7 days</option><option>Last 30 days</option><option>This quarter</option></select>
      </div>
      <div className="chart-summary"><strong>{intent === 'productivity' ? `${completed} / ${tasks.length}` : '$48,290'}</strong><span className="positive"><TrendingUp size={14}/> 12.8%</span><span className="muted">compared to previous period</span></div>
      <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={salesData} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}><defs><linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8b7cff" stopOpacity={0.32}/><stop offset="95%" stopColor="#8b7cff" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 5" stroke="var(--grid)"/><XAxis dataKey="name" tick={{ fill: 'var(--muted)', fontSize: 11 }} axisLine={false} tickLine={false}/><YAxis tick={{ fill: 'var(--muted)', fontSize: 11 }} axisLine={false} tickLine={false}/><Tooltip contentStyle={{ background: 'var(--tooltip)', border: '1px solid var(--border)', borderRadius: 10, color: 'var(--text)' }}/><Area type="monotone" dataKey={intent === 'productivity' ? 'orders' : 'revenue'} stroke="#9a8cff" strokeWidth={2.5} fill="url(#revenueFill)"/></AreaChart></ResponsiveContainer></div>
    </section>
    if (id === 'tasks') return <section className="panel tasks-panel" key={id}>
      <div className="panel-heading"><div><div className="eyebrow">YOUR WORKSPACE</div><h3>Priority tasks <span className="count-pill">{tasks.filter(t=>!t.done).length}</span></h3></div><button className="text-button" onClick={() => setShowAddTask(true)}><Plus size={15}/> Add task</button></div>
      <div className="task-progress"><div><span>{completed} of {tasks.length} completed</span><b>{tasks.length ? Math.round(completed/tasks.length*100) : 0}%</b></div><div className="progress-track"><span style={{width: `${tasks.length ? completed/tasks.length*100 : 0}%`}}/></div></div>
      <div className="task-list">{tasks.map(task=><div className={`task-row ${task.done?'task-done':''}`} key={task.id}><button className={`task-check ${task.done?'checked':''}`} onClick={()=>toggleTask(task.id)} aria-label="Toggle task">{task.done&&<Check size={13}/>}</button><div className="task-copy"><strong>{task.title}</strong><span>{task.tag}</span></div><span className="task-due"><Clock3 size={12}/>{task.due}</span></div>)}</div>
    </section>
    if (id === 'customers') return <section className="panel customers-panel" key={id}>
      <div className="panel-heading"><div><div className="eyebrow">RELATIONSHIP MANAGEMENT</div><h3>Customer accounts</h3></div><button className="text-button" onClick={()=>notify('Customer list exported')}><ArrowUpRight size={15}/> Export</button></div>
      <div className="table-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search customers..."/></div>
      <div className="customer-table"><div className="customer-head"><span>NAME</span><span>STATUS</span><span>SPEND</span></div>{filteredCustomers.map(c=><div className="customer-row" key={c.email}><div className="customer-person"><span className={`avatar ${c.color}`}>{c.initials}</span><span><b>{c.name}</b><small>{c.company}</small></span></div><span><i className={`status-dot ${c.status==='Active'?'active':'risk'}`}/>{c.status}</span><b>{c.spend}</b></div>)}</div>
    </section>
    if (id === 'channels') return <section className="panel channel-panel" key={id}><div className="panel-heading"><div><div className="eyebrow">ACQUISITION</div><h3>Revenue by channel</h3></div><button className="icon-button" onClick={()=>notify('Channel report opened')}><MoreHorizontal size={18}/></button></div><div className="channel-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={[{n:'Direct',v:42},{n:'Organic',v:68},{n:'Social',v:36},{n:'Referral',v:52}]}><XAxis dataKey="n" tick={{fill:'var(--muted)',fontSize:11}} axisLine={false} tickLine={false}/><Tooltip cursor={{fill:'var(--grid)'}} contentStyle={{background:'var(--tooltip)',border:'1px solid var(--border)',borderRadius:8}}/><Bar dataKey="v" fill="#8b7cff" radius={[5,5,0,0]}/></BarChart></ResponsiveContainer></div></section>
    if (id === 'focus') return <section className="panel focus-panel" key={id}><div className="focus-icon"><Zap size={20}/></div><div><div className="eyebrow">FOCUS SESSION</div><h3>Make space for deep work</h3><p>Block distractions and work on your highest-priority task.</p><button className="primary-button small" onClick={()=>notify('Focus session started — 25 minutes')}>Start focus session <ArrowUpRight size={14}/></button></div></section>
    if (id === 'activity') return <section className="panel activity-panel" key={id}><div className="panel-heading"><div><div className="eyebrow">LIVE UPDATES</div><h3>Recent activity</h3></div><span className="live-label"><i/> LIVE</span></div><div className="activity-list"><div className="activity-item"><span className="activity-avatar purple-bg"><Users size={15}/></span><p><b>New customer joined</b><small>Olivia Rhye created an account</small></p><time>12m ago</time></div><div className="activity-item"><span className="activity-avatar blue-bg"><CreditCard size={15}/></span><p><b>Payment received</b><small>Invoice #INV-2024 paid successfully</small></p><time>48m ago</time></div><div className="activity-item"><span className="activity-avatar green-bg"><CheckCircle2 size={15}/></span><p><b>Task completed</b><small>Product feedback summary</small></p><time>2h ago</time></div></div></section>
    return null
  }

  return <div className={`app-shell ${dark?'dark':'light'}`}>
    <aside className={`sidebar ${sidebarOpen?'sidebar-open':''}`}>
      <div className="brand"><div className="brand-mark"><Sparkles size={18}/></div><span>web<span className="brand-accent">morph</span></span><button className="mobile-close" onClick={()=>setSidebarOpen(false)}><X size={18}/></button></div>
      <div className="workspace-switch"><div className="workspace-avatar">A</div><div><b>Acme Studio</b><small>Free workspace</small></div><ChevronDown size={15}/></div>
      <div className="side-label">WORKSPACE</div>
      <nav>{navItems.map(item=><button key={item.key} className={`nav-item ${intent===item.key?'active':''}`} onClick={()=>{setIntent(item.key);setDetected(null);setSidebarOpen(false)}}><item.icon size={17}/><span>{item.label}</span>{item.key==='productivity'&&<small>{tasks.filter(t=>!t.done).length}</small>}</button>)}</nav>
      <div className="side-label tools-label">TOOLS</div>
      <button className="nav-item" onClick={()=>notify('Reports are coming soon')}><Activity size={17}/><span>Reports</span></button>
      <button className="nav-item" onClick={()=>notify('Settings panel is coming soon')}><Settings size={17}/><span>Settings</span></button>
      <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><CircleHelp size={17}/></div><b>Need a hand?</b><p>Explore tips to get more from WebMorph.</p><button onClick={()=>notify('Help center opened')}>Visit help center <ArrowUpRight size={13}/></button></div><div className="profile"><div className="profile-avatar">AC</div><div><b>Alex Carter</b><small>alex@acme.studio</small></div><MoreHorizontal size={18}/></div></div>
    </aside>
    {sidebarOpen&&<button className="mobile-scrim" onClick={()=>setSidebarOpen(false)} aria-label="Close menu"/>}
    <main className="main-area">
      <header className="topbar"><div className="topbar-left"><button className="mobile-menu icon-button" onClick={()=>setSidebarOpen(true)}><Menu size={19}/></button><div className="breadcrumb">Workspace <span>/</span> <b>{config.label}</b></div></div><div className="topbar-actions"><div className="search-shortcut"><Search size={15}/><span>Search</span><kbd>⌘ K</kbd></div><button className="icon-button" onClick={()=>setDark(!dark)} aria-label="Toggle theme">{dark?<Sun size={18}/>:<Moon size={18}/>}</button><div className="notification-wrap"><button className="icon-button notification-button" onClick={()=>setShowNotifications(!showNotifications)}><Bell size={18}/><i/></button>{showNotifications&&<div className="notification-pop"><b>Notifications</b><p>You’re all caught up. We’ll let you know when something needs attention.</p></div>}</div><div className="top-avatar">AC</div></div></header>
      <div className="content">
        <div className="welcome-row"><div><div className="date-line"><CalendarDays size={14}/> {new Date().toLocaleDateString('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  year: 'numeric'
}).toUpperCase()}</div><h1>{config.title}</h1><p>{config.description}</p></div><button className="outline-button" onClick={()=>notify('Your dashboard is up to date')}><Activity size={15}/> Live overview <span className="live-dot"/></button></div>
        <section className="intent-box"><div className="intent-badge"><Sparkles size={16}/></div><div className="intent-content"><div className="intent-title">Make this workspace work for you <span className="new-pill">ADAPTIVE</span></div><p>Tell WebMorph what you want to do. Your dashboard will rearrange itself around your goal.</p><form className="intent-form" onSubmit={e=>{e.preventDefault();runIntent(prompt)}}><Command size={16}/><input value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="Try “Show me sales performance this month”..." aria-label="Describe your goal"/><button className="primary-button" type="submit">Transform <Zap size={14}/></button></form>
          {detected&&<div className="detection-result"><span className="detection-check"><Check size={12}/></span><span>Intent detected: <b>{intents[detected.key].label}</b></span><span className="confidence">{detected.confidence}% confidence</span><span className="detection-match">Matched: {detected.matches.length?detected.matches.join(', '):'general overview'}</span></div>}
        </div></section>
        <div className="section-toolbar"><div><span className="section-title">Your dashboard</span><span className="widget-count">· {config.order.length} widgets</span></div><button className="filter-button" onClick={()=>notify('Showing all dashboard widgets')}><Filter size={14}/> Customize</button></div>
        <div className="dashboard-grid">{config.order.map(renderWidget)}</div>
        <footer><span>© 2025 WebMorph</span><span><span className="footer-status"/> All systems operational</span><span>Made to adapt <Sparkles size={12}/></span></footer>
      </div>
    </main>
    {showAddTask&&<div className="modal-backdrop" onClick={()=>setShowAddTask(false)}><div className="modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><div><div className="eyebrow">NEW ITEM</div><h3>Add a task</h3></div><button className="icon-button" onClick={()=>setShowAddTask(false)}><X size={18}/></button></div><input className="modal-input" autoFocus value={newTask} onChange={e=>setNewTask(e.target.value)} onKeyDown={e=>e.key==='Enter'&&addTask()} placeholder="What needs to get done?"/><div className="modal-actions"><button className="outline-button" onClick={()=>setShowAddTask(false)}>Cancel</button><button className="primary-button" onClick={addTask}>Add task <Plus size={14}/></button></div></div></div>}
    {toast&&<div className="toast"><CheckCircle2 size={16}/>{toast}</div>}
  </div>
}

export default App
