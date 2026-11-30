import React, { useState } from "react";

const people = [
  {
    name: "Sofía Ramírez",
    role: "Diseñadora de producto",
    team: "Diseño",
    initials: "SR",
    color: "lilac",
    status: "Disponible",
  },
  {
    name: "Mateo Torres",
    role: "Ingeniero frontend",
    team: "Ingeniería",
    initials: "MT",
    color: "peach",
    status: "En reunión",
  },
  {
    name: "Valentina Cruz",
    role: "Líder de contenido",
    team: "Marketing",
    initials: "VC",
    color: "mint",
    status: "Disponible",
  },
  {
    name: "Diego Morales",
    role: "Ingeniero backend",
    team: "Ingeniería",
    initials: "DM",
    color: "blue",
    status: "Disponible",
  },
  {
    name: "Camila Ortega",
    role: "Investigadora UX",
    team: "Diseño",
    initials: "CO",
    color: "yellow",
    status: "En reunión",
  },
  {
    name: "Lucas Fernández",
    role: "Gerente de producto",
    team: "Producto",
    initials: "LF",
    color: "rose",
    status: "Disponible",
  },
];

function PersonCard({ person }) {
  return (
    <article className="person-card">
      <div className={`avatar avatar-${person.color}`} aria-hidden="true">
        {person.initials}
      </div>
      <div className="person-info">
        <h3>{person.name}</h3>
        <p>{person.role}</p>
        <div className="person-meta">
          <span className="team-tag">{person.team}</span>
          <span className="status">
            <span
              className={`status-dot ${person.status === "En reunión" ? "busy" : ""}`}
            />
            {person.status}
          </span>
        </div>
      </div>
      <button
        className="more-button"
        type="button"
        aria-label={`Más opciones para ${person.name}`}
      >
        ···
      </button>
    </article>
  );
}

function App() {
  const [search, setSearch] = useState("");

  const filteredPeople = people.filter((person) =>
    `${person.name} ${person.role} ${person.team}`
      .toLocaleLowerCase("es")
      .includes(search.trim().toLocaleLowerCase("es")),
  );

  return (
    <main className="page-shell">
      <nav className="topbar" aria-label="Navegación principal">
        <a className="brand" href="#" aria-label="Inicio, El equipo">
          <span className="brand-mark">e.</span>
          <span>el equipo</span>
        </a>
        <div className="topbar-right">
          <span className="workspace-label">ESTUDIO NORTE</span>
          <div className="user-avatar" aria-label="Perfil de Alex">A</div>
        </div>
      </nav>

      <section className="content">
        <div className="heading-row">
          <div>
            <p className="eyebrow">PERSONAS & CULTURA</p>
            <h1>Un gran equipo,<br />mejores ideas.</h1>
            <p className="intro">
              Conoce a las personas que hacen que las cosas sucedan.
            </p>
          </div>
          <div className="team-count" aria-label={`${people.length} miembros`}>
            <div className="mini-avatars" aria-hidden="true">
              <span className="mini mini-one">S</span>
              <span className="mini mini-two">M</span>
              <span className="mini mini-three">V</span>
            </div>
            <span><strong>{people.length}</strong> personas</span>
          </div>
        </div>

        <div className="directory">
          <div className="directory-header">
            <div>
              <h2>Directorio</h2>
              <p>
                {search
                  ? `${filteredPeople.length} de ${people.length} personas`
                  : "Todas las personas"}
              </p>
            </div>
            <label className="search-box">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.2 4.2" />
              </svg>
              <input
                type="search"
                placeholder="Buscar por nombre o equipo..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Buscar personas por nombre, cargo o equipo"
              />
              {search && (
                <button
                  className="clear-search"
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Limpiar búsqueda"
                >
                  ×
                </button>
              )}
            </label>
          </div>

          <div className="people-grid" aria-live="polite">
            {filteredPeople.map((person) => (
              <PersonCard key={person.name} person={person} />
            ))}
          </div>
          {filteredPeople.length === 0 && (
            <div className="empty-state">
              <span className="empty-icon">⌕</span>
              <h3>No encontramos a nadie</h3>
              <p>Prueba con otro nombre, cargo o equipo.</p>
              <button type="button" onClick={() => setSearch("")}>
                Limpiar búsqueda
              </button>
            </div>
          )}
        </div>
        <footer>Hecho para trabajar mejor, juntos <span>✳</span></footer>
      </section>
    </main>
  );
}

export default App;
