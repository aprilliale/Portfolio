import { useState } from 'react'
import './Archived.css'

export default function Archived() {
  const [filter, setFilter] = useState('all')

  const archivedProjects = [
    { id: 1, title: 'Old Portfolio v1', category: 'design', year: 2023 },
    { id: 2, title: 'Weather App', category: 'app', year: 2022 },
    { id: 3, title: 'Todo List', category: 'app', year: 2022 },
    { id: 4, title: 'Blog Concept', category: 'design', year: 2021 },
    { id: 5, title: 'E-commerce Mock', category: 'design', year: 2021 },
    { id: 6, title: 'Chat Interface', category: 'app', year: 2023 },
  ]

  const categories = ['all', 'design', 'app']

  const filtered = filter === 'all'
    ? archivedProjects
    : archivedProjects.filter(p => p.category === filter)

  return (
    <div className="archived">
      <section className="archived-header">
        <h1>Archived Projects</h1>
        <p>A collection of past projects and experiments</p>
      </section>

      <section className="filter-section">
        <h3>Filter by Category</h3>
        <div className="filter-buttons">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${filter === category ? 'active' : ''}`}
              onClick={() => setFilter(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </section>

      <section className="archived-grid">
        {filtered.map(project => (
          <div key={project.id} className="archived-card">
            <div className="archived-thumbnail">
              <div style={{
                background: project.category === 'design'
                  ? 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
                  : 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem',
              }}>
                📦
              </div>
            </div>
            <div className="archived-info">
              <h3>{project.title}</h3>
              <p className="category">{project.category}</p>
              <p className="year">{project.year}</p>
            </div>
          </div>
        ))}
      </section>

      {filtered.length === 0 && (
        <div className="no-results">
          <p>No projects found in this category</p>
        </div>
      )}
    </div>
  )
}
