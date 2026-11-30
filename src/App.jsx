import { useMemo, useState } from 'react';

const teammates = [
  {
    name: 'Sofía Ramírez',
    role: 'Diseñadora de producto',
    team: 'Diseño',
    email: 'sofia.ramirez@equipo.dev',
    initials: 'SR',
    color: 'lavender',
    status: 'Disponible',
  },
  {
    name: 'Mateo Torres',
    role: 'Desarrollador frontend',
    team: 'Ingeniería',
    email: 'mateo.torres@equipo.dev',
    initials: 'MT',
    color: 'mint',
    status: 'En una reunión',
  },
  {
    name: 'Valentina Cruz',
    role: 'Líder de producto',
    team: 'Producto',
    email: 'valentina.cruz@equipo.dev',
    initials: 'VC',
    color: 'peach',
    status: 'Disponible',
  },
  {
    name: 'Diego Morales',
    role: 'Desarrollador backend',
    team: 'Ingeniería',
    email: 'diego.morales@equipo.dev',
    initials: 'DM',
    color: 'sky',
    status: 'Disponible',
  },
  {
    name: 'Camila Herrera',
    role: 'Investigadora UX',
    team: 'Diseño',
    email: 'camila.herrera@equipo.dev',
    initials: 'CH',
    color: 'rose',
    status: 'En una reunión',
  },
  {
    name: 'Andrés Vega',
    role: 'Analista de datos',
    team: 'Datos',
    email: 'andres.vega@equipo.dev',
    initials: 'AV',
    color: 'butter',
    status: 'Disponible',
  },
];

function normalizeSearch(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('es');
}

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="search-icon"
    >
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 4.2 4.2" />
    </svg>
  );
}

function ContactCard({ teammate }) {
  return (
    <article className="contact-card">
      <div className={`avatar avatar-${teammate.color}`} aria-hidden="true">
        {teammate.initials}
      </div>
      <div className="contact-details">
        <div className="contact-heading">
          <div>
            <h2>{teammate.name}</h2>
            <p className="contact-role">{teammate.role}</p>
          </div>
          <span
            className={`status ${teammate.status === 'Disponible' ? 'status-available' : ''}`}
          >
            <span className="status-dot" />
            {teammate.status}
          </span>
        </div>
        <div className="contact-footer">
          <a href={`mailto:${teammate.email}`}>{teammate.email}</a>
          <span className="team-tag">{teammate.team}</span>
        </div>
      </div>
    </article>
  );
}

function App() {
  const [search, setSearch] = useState('');
  const filteredTeammates = useMemo(() => {
    const query = normalizeSearch(search.trim());
    if (!query) return teammates;

    return teammates.filter((teammate) =>
      normalizeSearch([teammate.name, teammate.role, teammate.team].join(' ')).includes(
        query,
      ),
    );
  }, [search]);

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Directorio, inicio">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span>directorio<span className="brand-period">.</span></span>
        </a>
        <span className="workspace-label">
          <span className="workspace-dot" />
          Equipo creativo
        </span>
      </header>

      <section className="directory" aria-labelledby="page-title">
        <div className="intro">
          <p className="eyebrow">PERSONAS Y EQUIPO</p>
          <h1 id="page-title">Todas las conexiones,<br />en un solo lugar.</h1>
          <p className="intro-copy">
            Encuentra a la persona indicada y ponte en contacto.
          </p>
        </div>

        <div className="directory-toolbar">
          <label className="search-field">
            <SearchIcon />
            <span className="visually-hidden">Buscar por nombre, rol o equipo</span>
            <input
              type="search"
              placeholder="Buscar por nombre, rol o equipo..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <kbd>/</kbd>
          </label>
          <p className="result-count" aria-live="polite">
            <strong>{filteredTeammates.length}</strong>{' '}
            {filteredTeammates.length === 1 ? 'persona' : 'personas'}
          </p>
        </div>

        {filteredTeammates.length > 0 ? (
          <div className="contact-list">
            {filteredTeammates.map((teammate) => (
              <ContactCard key={teammate.email} teammate={teammate} />
            ))}
          </div>
        ) : (
          <div className="empty-state" role="status">
            <span className="empty-icon" aria-hidden="true">⌕</span>
            <h2>No encontramos resultados</h2>
            <p>Prueba con otro nombre, rol o equipo.</p>
            <button type="button" onClick={() => setSearch('')}>
              Limpiar búsqueda
            </button>
          </div>
        )}

        <footer className="directory-footer">
          <span>Un equipo, muchas ideas.</span>
          <span>Directorio interno <span aria-hidden="true">·</span> 2026</span>
        </footer>
      </section>
    </main>
  );
}

export default App;
