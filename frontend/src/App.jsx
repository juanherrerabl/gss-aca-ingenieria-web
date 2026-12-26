import { useEffect, useState } from 'react'
import { BrowserRouter, NavLink, Route, Routes, Link, useNavigate, useParams } from 'react-router-dom'
import { apiRequest } from './api'
import './App.css'

const ESTADOS = ['ABIERTA', 'EN_PROCESO', 'RESUELTA', 'CANCELADA']
const PRIORIDADES = ['BAJA', 'MEDIA', 'ALTA']
const glyphs = { grid: '▦', users: '♙', ticket: '▤', plus: '+', arrow: '↗', search: '⌕', edit: '✎', trash: '⌫', check: '✓', clock: '◷' }

function Icon({ name }) { return <span aria-hidden="true" className="icon-glyph">{glyphs[name] || '•'}</span> }

function Sidebar() {
  const itemClass = ({ isActive }) => isActive ? 'side-link active' : 'side-link'
  return <aside className="sidebar">
    <Link to="/" className="brand-lockup"><div className="brand-mark">G</div><div><strong>GSS <span>ACA</span></strong><small>Gestión de servicios</small></div></Link>
    <div className="sidebar-section-label">MENÚ PRINCIPAL</div>
    <nav className="side-nav">
      <NavLink to="/" end className={itemClass}><Icon name="grid" /><span>Resumen</span></NavLink>
      <NavLink to="/clientes" className={itemClass}><Icon name="users" /><span>Clientes</span></NavLink>
      <NavLink to="/solicitudes" className={itemClass}><Icon name="ticket" /><span>Solicitudes</span></NavLink>
    </nav>
    <div className="sidebar-bottom"><div className="sidebar-note"><span className="online-dot" /><div><strong>Servicio activo</strong><small>API conectada a PostgreSQL</small></div></div><small className="sidebar-version">Proyecto académico · Ingeniería Web</small></div>
  </aside>
}

function Layout({ children }) {
  return <div className="app-shell"><Sidebar /><main className="main-area">
    <header className="topbar"><div><span className="eyebrow">CUN · INGENIERÍA WEB</span><strong>Panel de administración</strong></div><div className="topbar-user"><div className="avatar">JH</div><span>Juan Carlos Herrera</span></div></header>
    <div className="content-wrap">{children}</div><footer className="app-footer">Gestor de Solicitudes y Servicios <span>·</span> Proyecto ACA</footer>
  </main></div>
}

function PageHeading({ eyebrow, title, description, action }) {
  return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{action}</div>
}
function Notice({ type = 'danger', children }) { return children ? <div className={`notice notice-${type}`} role="alert">{children}</div> : null }
function Loading() { return <div className="loading-state"><span className="spinner-border spinner-border-sm" /> Cargando información…</div> }
function StateBadge({ value }) {
  const labels = { ABIERTA: 'Abierta', EN_PROCESO: 'En proceso', RESUELTA: 'Resuelta', CANCELADA: 'Cancelada' }
  return <span className={`state-badge state-${value || 'ABIERTA'}`}>{labels[value] || value}</span>
}
function PriorityBadge({ value }) { return <span className={`priority-badge priority-${value || 'MEDIA'}`}>{value || 'MEDIA'}</span> }
function EmptyState({ title, text }) { return <div className="empty-state"><div className="empty-icon">▤</div><strong>{title}</strong><p>{text}</p></div> }

function StatCard({ label, value, icon, tone, helper }) {
  return <div className="stat-card"><div className={`stat-icon tone-${tone}`}><Icon name={icon} /></div><span>{label}</span><strong>{value}</strong><small>{helper}</small></div>
}
function ProgressRow({ label, value, total, color }) {
  const percent = total ? Math.round(value * 100 / total) : 0
  return <div className="progress-row"><div><span>{label}</span><strong>{value}</strong></div><div className="progress-track"><div className={`progress-fill fill-${color}`} style={{ width: `${percent}%` }} /></div></div>
}

function Dashboard() {
  const [summary, setSummary] = useState(null)
  const [recent, setRecent] = useState([])
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    Promise.all([apiRequest('/api/dashboard/resumen'), apiRequest('/api/solicitudes')])
      .then(([data, requests]) => { if (active) { setSummary(data); setRecent(requests.slice(0, 5)) } })
      .catch(err => { if (active) setError(err.message) })
    return () => { active = false }
  }, [])
  return <>
    <PageHeading eyebrow="VISTA GENERAL" title="Resumen" description="Conoce el estado actual de tus clientes y solicitudes." action={<Link to="/solicitudes/nueva" className="btn btn-primary btn-create"><Icon name="plus" /> Nueva solicitud</Link>} />
    <Notice>{error}</Notice>
    {!summary ? <Loading /> : <>
      <div className="stats-grid">
        <StatCard label="Clientes registrados" value={summary.totalClientes} icon="users" tone="blue" helper="Total de clientes" />
        <StatCard label="Solicitudes totales" value={summary.totalSolicitudes} icon="ticket" tone="violet" helper="Registros creados" />
        <StatCard label="Abiertas" value={summary.abiertas} icon="clock" tone="amber" helper="Pendientes de atención" />
        <StatCard label="Resueltas" value={summary.resueltas} icon="check" tone="green" helper="Atendidas correctamente" />
      </div>
      <div className="dashboard-grid">
        <section className="panel-card"><div className="panel-heading"><div><h2>Solicitudes recientes</h2><p>Últimos registros del sistema</p></div><Link to="/solicitudes" className="text-link">Ver todas <Icon name="arrow" /></Link></div>
          {recent.length === 0 ? <EmptyState title="Aún no hay solicitudes" text="Crea la primera solicitud para comenzar a gestionar el servicio." /> :
            <div className="table-responsive"><table className="table data-table mb-0"><thead><tr><th>Solicitud</th><th>Cliente</th><th>Estado</th></tr></thead><tbody>{recent.map(item => <tr key={item.id}><td><strong>{item.titulo}</strong><small className="cell-subtitle">#{item.id}</small></td><td>{item.clienteNombre}</td><td><StateBadge value={item.estado} /></td></tr>)}</tbody></table></div>}
        </section>
        <section className="panel-card progress-card"><div className="panel-heading"><div><h2>Estado de atención</h2><p>Distribución de solicitudes</p></div></div>
          <ProgressRow label="En proceso" value={summary.enProceso} total={summary.totalSolicitudes} color="violet" />
          <ProgressRow label="Abiertas" value={summary.abiertas} total={summary.totalSolicitudes} color="amber" />
          <ProgressRow label="Resueltas" value={summary.resueltas} total={summary.totalSolicitudes} color="green" />
          <ProgressRow label="Canceladas" value={summary.canceladas} total={summary.totalSolicitudes} color="gray" />
        </section>
      </div>
    </>}
  </>
}

function ClientesPage() {
  const [clientes, setClientes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  function load() { apiRequest('/api/clientes').then(setClientes).catch(err => setError(err.message)) }
  useEffect(() => {
    let active = true
    apiRequest('/api/clientes').then(data => { if (active) setClientes(data) })
      .catch(err => { if (active) setError(err.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])
  async function remove(cliente) {
    if (!window.confirm(`¿Deseas eliminar al cliente ${cliente.nombre}?`)) return
    try { await apiRequest(`/api/clientes/${cliente.id}`, { method: 'DELETE' }); load() }
    catch (err) { setError(err.message) }
  }
  const filtered = clientes.filter(c => [c.nombre, c.correo, c.telefono].filter(Boolean).join(' ').toLowerCase().includes(search.toLowerCase()))
  return <>
    <PageHeading eyebrow="DIRECTORIO" title="Clientes" description="Administra la información de las personas y organizaciones registradas." action={<Link to="/clientes/nuevo" className="btn btn-primary btn-create"><Icon name="plus" /> Nuevo cliente</Link>} />
    <Notice>{error}</Notice>
    <section className="panel-card"><div className="list-toolbar"><div><h2>Directorio de clientes</h2><p>{clientes.length} registros en total</p></div><div className="search-box"><Icon name="search" /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar cliente…" aria-label="Buscar cliente" /></div></div>
      {loading ? <Loading /> : filtered.length === 0 ? <EmptyState title="No encontramos clientes" text={search ? 'Prueba con otro término de búsqueda.' : 'Registra el primer cliente para empezar.'} /> :
        <div className="table-responsive"><table className="table data-table align-middle mb-0"><thead><tr><th>Cliente</th><th>Correo electrónico</th><th>Teléfono</th><th>Registro</th><th className="text-end">Acciones</th></tr></thead><tbody>
          {filtered.map(c => <tr key={c.id}><td><div className="table-person"><div className="person-avatar">{c.nombre.slice(0, 1).toUpperCase()}</div><div><strong>{c.nombre}</strong><small className="cell-subtitle">Cliente #{c.id}</small></div></div></td><td>{c.correo}</td><td>{c.telefono || '—'}</td><td>{c.fechaCreacion ? new Date(c.fechaCreacion).toLocaleDateString('es-CO') : '—'}</td><td className="text-end"><div className="action-group"><Link to={`/clientes/${c.id}/editar`} className="btn btn-sm btn-light action-btn" title="Editar"><Icon name="edit" /></Link><button onClick={() => remove(c)} className="btn btn-sm btn-light action-btn danger-action" title="Eliminar"><Icon name="trash" /></button></div></td></tr>)}
        </tbody></table></div>}
    </section>
  </>
}

function ClienteForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const editing = Boolean(id)
  const [form, setForm] = useState({ nombre: '', correo: '', telefono: '' })
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  useEffect(() => {
    if (!editing) return
    let active = true
    apiRequest(`/api/clientes/${id}`).then(c => { if (active) setForm({ nombre: c.nombre, correo: c.correo, telefono: c.telefono || '' }) })
      .catch(err => { if (active) setError(err.message) })
    return () => { active = false }
  }, [id, editing])
  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }) }
  async function submit(e) {
    e.preventDefault(); setError(''); setSaving(true)
    try {
      await apiRequest(editing ? `/api/clientes/${id}` : '/api/clientes', { method: editing ? 'PUT' : 'POST', body: JSON.stringify(form) })
      navigate('/clientes')
    } catch (err) { setError(err.message) } finally { setSaving(false) }
  }
  return <>
    <PageHeading eyebrow="DIRECTORIO" title={editing ? 'Editar cliente' : 'Nuevo cliente'} description="Completa los datos para mantener actualizado el directorio." />
    <Notice>{error}</Notice>
    <section className="panel-card form-panel"><form onSubmit={submit}><div className="form-section-title">Información del cliente</div><div className="row g-3">
      <div className="col-12"><label className="form-label" htmlFor="nombre">Nombre completo *</label><input id="nombre" name="nombre" className="form-control" value={form.nombre} onChange={change} required maxLength="120" placeholder="Ej. María Fernanda López" /></div>
      <div className="col-md-6"><label className="form-label" htmlFor="correo">Correo electrónico *</label><input type="email" id="correo" name="correo" className="form-control" value={form.correo} onChange={change} required maxLength="160" placeholder="nombre@correo.com" /></div>
      <div className="col-md-6"><label className="form-label" htmlFor="telefono">Teléfono</label><input id="telefono" name="telefono" className="form-control" value={form.telefono} onChange={change} maxLength="30" placeholder="300 000 0000" /></div>
    </div><div className="form-actions"><Link to="/clientes" className="btn btn-light">Cancelar</Link><button className="btn btn-primary" disabled={saving}>{saving ? 'Guardando…' : editing ? 'Guardar cambios' : 'Registrar cliente'}</button></div></form></section>
  </>
}

function SolicitudesPage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [estado, setEstado] = useState('')
  const [prioridad, setPrioridad] = useState('')
  useEffect(() => {
    let active = true
    const query = new URLSearchParams()
    if (estado) query.set('estado', estado)
    if (prioridad) query.set('prioridad', prioridad)
    apiRequest(`/api/solicitudes${query.size ? `?${query.toString()}` : ''}`)
      .then(data => { if (active) setItems(data) })
      .catch(err => { if (active) setError(err.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [estado, prioridad])
  async function remove(item) {
    if (!window.confirm(`¿Deseas eliminar la solicitud “${item.titulo}”?`)) return
    try { await apiRequest(`/api/solicitudes/${item.id}`, { method: 'DELETE' }); setItems(current => current.filter(row => row.id !== item.id)) }
    catch (err) { setError(err.message) }
  }
  return <>
    <PageHeading eyebrow="SEGUIMIENTO" title="Solicitudes" description="Consulta, prioriza y actualiza el estado de atención de cada solicitud." action={<Link to="/solicitudes/nueva" className="btn btn-primary btn-create"><Icon name="plus" /> Nueva solicitud</Link>} />
    <Notice>{error}</Notice>
    <section className="panel-card"><div className="list-toolbar"><div><h2>Bandeja de solicitudes</h2><p>{items.length} resultados con los filtros actuales</p></div><div className="filter-group">
      <select className="form-select" value={estado} onChange={e => setEstado(e.target.value)} aria-label="Filtrar por estado"><option value="">Todos los estados</option>{ESTADOS.map(s => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}</select>
      <select className="form-select" value={prioridad} onChange={e => setPrioridad(e.target.value)} aria-label="Filtrar por prioridad"><option value="">Todas las prioridades</option>{PRIORIDADES.map(p => <option key={p} value={p}>{p}</option>)}</select>
    </div></div>
    {loading ? <Loading /> : items.length === 0 ? <EmptyState title="No hay solicitudes para mostrar" text="Cambia los filtros o registra una solicitud nueva." /> :
      <div className="table-responsive"><table className="table data-table align-middle mb-0"><thead><tr><th>Solicitud</th><th>Cliente</th><th>Prioridad</th><th>Estado</th><th>Fecha</th><th className="text-end">Acciones</th></tr></thead><tbody>
        {items.map(item => <tr key={item.id}><td><strong>{item.titulo}</strong><small className="cell-subtitle">#{item.id}</small></td><td>{item.clienteNombre}</td><td><PriorityBadge value={item.prioridad} /></td><td><StateBadge value={item.estado} /></td><td>{item.fechaCreacion ? new Date(item.fechaCreacion).toLocaleDateString('es-CO') : '—'}</td><td className="text-end"><div className="action-group"><Link to={`/solicitudes/${item.id}/editar`} className="btn btn-sm btn-light action-btn" title="Editar"><Icon name="edit" /></Link><button onClick={() => remove(item)} className="btn btn-sm btn-light action-btn danger-action" title="Eliminar"><Icon name="trash" /></button></div></td></tr>)}
      </tbody></table></div>}
    </section>
  </>
}

function SolicitudForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const editing = Boolean(id)
  const [clientes, setClientes] = useState([])
  const [form, setForm] = useState({ titulo: '', descripcion: '', estado: 'ABIERTA', prioridad: 'MEDIA', clienteId: '' })
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  useEffect(() => {
    let active = true
    apiRequest('/api/clientes').then(data => { if (active) setClientes(data) }).catch(err => { if (active) setError(err.message) })
    if (editing) apiRequest(`/api/solicitudes/${id}`).then(s => { if (active) setForm({ titulo: s.titulo, descripcion: s.descripcion || '', estado: s.estado, prioridad: s.prioridad, clienteId: String(s.clienteId) }) }).catch(err => { if (active) setError(err.message) })
    return () => { active = false }
  }, [id, editing])
  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }) }
  async function submit(e) {
    e.preventDefault(); setError(''); setSaving(true)
    try {
      await apiRequest(editing ? `/api/solicitudes/${id}` : '/api/solicitudes', {
        method: editing ? 'PUT' : 'POST', body: JSON.stringify({ ...form, clienteId: Number(form.clienteId) }),
      })
      navigate('/solicitudes')
    } catch (err) { setError(err.message) } finally { setSaving(false) }
  }
  return <>
    <PageHeading eyebrow="SEGUIMIENTO" title={editing ? 'Editar solicitud' : 'Nueva solicitud'} description="Registra el requerimiento y asígnalo al cliente correspondiente." />
    <Notice>{error}</Notice>
    <section className="panel-card form-panel">{clientes.length === 0 && <Notice type="warning">Primero debes registrar al menos un cliente.</Notice>}
      <form onSubmit={submit}><div className="form-section-title">Detalle de la solicitud</div><div className="row g-3">
        <div className="col-12"><label className="form-label" htmlFor="titulo">Título *</label><input id="titulo" name="titulo" className="form-control" value={form.titulo} onChange={change} required maxLength="160" placeholder="Ej. Mantenimiento de equipo" /></div>
        <div className="col-12"><label className="form-label" htmlFor="descripcion">Descripción</label><textarea id="descripcion" name="descripcion" rows="4" className="form-control" value={form.descripcion} onChange={change} maxLength="5000" placeholder="Describe brevemente la necesidad del cliente…" /></div>
        <div className="col-md-6"><label className="form-label" htmlFor="clienteId">Cliente *</label><select id="clienteId" name="clienteId" className="form-select" value={form.clienteId} onChange={change} required><option value="">Selecciona un cliente</option>{clientes.map(c => <option key={c.id} value={c.id}>{c.nombre} · {c.correo}</option>)}</select></div>
        <div className="col-md-3"><label className="form-label" htmlFor="prioridad">Prioridad *</label><select id="prioridad" name="prioridad" className="form-select" value={form.prioridad} onChange={change}>{PRIORIDADES.map(p => <option key={p} value={p}>{p}</option>)}</select></div>
        <div className="col-md-3"><label className="form-label" htmlFor="estado">Estado *</label><select id="estado" name="estado" className="form-select" value={form.estado} onChange={change}>{ESTADOS.map(s => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}</select></div>
      </div><div className="form-actions"><Link to="/solicitudes" className="btn btn-light">Cancelar</Link><button className="btn btn-primary" disabled={saving || clientes.length === 0}>{saving ? 'Guardando…' : editing ? 'Guardar cambios' : 'Crear solicitud'}</button></div></form>
    </section>
  </>
}

function NotFound() { return <div className="not-found"><div>404</div><h1>Página no encontrada</h1><Link to="/" className="btn btn-primary">Volver al resumen</Link></div> }
function AppRoutes() {
  return <Layout><Routes>
    <Route path="/" element={<Dashboard />} />
    <Route path="/clientes" element={<ClientesPage />} />
    <Route path="/clientes/nuevo" element={<ClienteForm />} />
    <Route path="/clientes/:id/editar" element={<ClienteForm />} />
    <Route path="/solicitudes" element={<SolicitudesPage />} />
    <Route path="/solicitudes/nueva" element={<SolicitudForm />} />
    <Route path="/solicitudes/:id/editar" element={<SolicitudForm />} />
    <Route path="*" element={<NotFound />} />
  </Routes></Layout>
}
export default function App() { return <BrowserRouter><AppRoutes /></BrowserRouter> }
