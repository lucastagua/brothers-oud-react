import { useMemo, useState } from 'react'

const PRODUCTS = [
  {
    id: 1,
    name: 'Amber Oud Gold Edition',
    brand: 'Al Haramain',
    gender: 'Masculino',
    family: 'Frutal ambarada',
    price: 120000.00,
    intensity: 'Alta',
    notes: ['Oriental', 'Ambarada', 'Frutal'],
    inStock: true,
  },
  {
    id: 2,
    name: 'Khamrah Dukhan',
    brand: 'Lattafa',
    gender: 'Masculino',
    family: 'Especiado dulce',
    price: 97298.00,
    intensity: 'Alta',
    notes: ['Canela', 'Oriental ', 'Especiada'],
    inStock: true,
  },
  {
    id: 3,
    name: 'Yara Pink',
    brand: 'Lattafa',
    gender: 'Femenino',
    family: 'Floral gourmand',
    price: 74031.00,
    intensity: 'Media',
    notes: ['Vainilla', 'Frutas', 'Flores blancas'],
    inStock: true,
  },
  {
    id: 4,
    name: 'Tiramisu Caramel',
    brand: 'Zimaya',
    gender: 'Femenino',
    family: 'Gourmand Dulce',
    price: 80377,
    intensity: 'Media',
    notes: ['Dulce', 'Amabarada', 'Gourmand'],
    inStock: false,
  },
  {
    id: 5,
    name: 'Club de Nuit Milestone',
    brand: 'Armaf ',
    gender: 'Unisex',
    family: 'Woody Floral Musk',
    price: 71916.00,
    intensity: 'Media',
    notes: ['acordes marinos', 'almizcle', 'maderas blancas'],
    inStock: true,
  },
    {
    id: 6,
    name: 'Maahir Legacy',
    brand: 'Lattafa',
    gender: 'Unisex',
    family: 'Floral Amaderada',
    price: 57110,
    intensity: 'Media',
    notes: ['jazmín', 'grosella negra', 'maderas nobles'],
    inStock: false,
  },
    {
    id: 7,
    name: 'Yara Candy',
    brand: 'Lattafa',
    gender: 'Femenino',
    family: 'Floral Dulce',
    price: 48649,
    intensity: 'Alta',
    notes: ['vainilla', 'peonía', 'rosa'],
    inStock: true,
  },
    {
    id: 8,
    name: 'Asad',
    brand: 'Lattafa',
    gender: 'Masculino',
    family: 'Ambarada Especiada',
    price: 50764,
    intensity: 'Alta',
    notes: ['pimienta negra', 'pachuli', 'ámbar'],
    inStock: true,
  },
    {
    id: 9,
    name: '9PM',
    brand: 'Afnan',
    gender: 'Masculino',
    family: 'Ambarada Especiada',
    price: 74031,
    intensity: 'Alta',
    notes: ['manzana', 'azafrán', 'ámbar'],
    inStock: true,
  },
    {
    id: 10,
    name: 'Odyssey Mandarin Sky',
    brand: 'Armaf ',
    gender: 'Unisex',
    family: 'Ambarada Maderada',
    price: 88837,
    intensity: 'Media',
    notes: ['mandarina', 'caramelo', 'vetiver'],
    inStock: true,
  },
    {
    id: 11,
    name: '9AM Dive',
    brand: 'Afnan  ',
    gender: 'Unisex',
    family: 'Woody Floral Musk',
    price: 63455,
    intensity: 'Media',
    notes: ['Acordes marinos', 'Almizcle', 'maderas blancas'],
    inStock: true,
  },
    {
    id: 12,
    name: 'Khamrah',
    brand: 'Lattafa',
    gender: 'Masculino',
    family: 'Oriental ',
    price: 82492,
    intensity: 'Alta',
    notes: ['canela', 'dátiles', 'vainilla'],
    inStock: true,
  },
]

const genderOptions = [
  { value: 'all', label: 'Todos' },
  { value: 'Masculino', label: 'Masculino' },
  { value: 'Femenino', label: 'Femenino' },
  { value: 'Unisex', label: 'Unisex' },
]

const sortOptions = [
  { value: 'name-asc', label: 'Nombre (A-Z)' },
  { value: 'name-desc', label: 'Nombre (Z-A)' },
  { value: 'price-asc', label: 'Precio (menor a mayor)' },
  { value: 'price-desc', label: 'Precio (mayor a menor)' },
]

function App() {
  const [search, setSearch] = useState('')
  const [gender, setGender] = useState('all')
  const [onlyInStock, setOnlyInStock] = useState(false)
  const [sortBy, setSortBy] = useState('name-asc')

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS]

    const term = search.trim().toLowerCase()
    if (term) {
      list = list.filter((p) => {
        const hayNotas = p.notes?.join(' ') ?? ''
        return (
          p.name.toLowerCase().includes(term) ||
          p.brand.toLowerCase().includes(term) ||
          hayNotas.toLowerCase().includes(term)
        )
      })
    }

    if (gender !== 'all') {
      list = list.filter((p) => p.gender === gender)
    }

    if (onlyInStock) {
      list = list.filter((p) => p.inStock)
    }

    list.sort((a, b) => {
      switch (sortBy) {
        case 'name-asc':
          return a.name.localeCompare(b.name)
        case 'name-desc':
          return b.name.localeCompare(a.name)
        case 'price-asc':
          return a.price - b.price
        case 'price-desc':
          return b.price - a.price
        default:
          return 0
      }
    })

    return list
  }, [search, gender, onlyInStock, sortBy])

  return (
    <div className="app">
      <div className="top-bar">
        <span className="brand-title">Brothers Oud</span>
        <span className="brand-sub">Catálogo Demo · React</span>
      </div>
      <header className="app-header">
        <h1>Brothers Oud · Catálogo React</h1>
        <p>
          Explorá algunos perfumes árabes con búsqueda, filtros y orden en tiempo real.
        </p>
      </header>

      <section className="controls">
        <div className="control-group">
          <label htmlFor="search">Buscar</label>
          <input
            id="search"
            type="text"
            placeholder="Nombre, marca o notas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="control-group">
          <label htmlFor="gender">Género</label>
          <select
            id="gender"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            {genderOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="control-group">
          <label htmlFor="sort">Ordenar por</label>
          <select
            id="sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="control-group checkbox">
          <label>
            <input
              type="checkbox"
              checked={onlyInStock}
              onChange={(e) => setOnlyInStock(e.target.checked)}
            />
            Solo en stock
          </label>
        </div>
      </section>

      <section className="results-info">
        {filteredProducts.length === 0 ? (
          <p>No se encontraron perfumes con esos filtros.</p>
        ) : (
          <p>
            Mostrando <strong>{filteredProducts.length}</strong> de{' '}
            <strong>{PRODUCTS.length}</strong> perfumes ·{' '}
            <span className="results-highlight">
              {PRODUCTS.filter((p) => p.inStock).length} disponibles ahora
            </span>
          </p>
        )}
      </section>


      <section className="grid">
        {filteredProducts.map((p) => (
          <article key={p.id} className="card">
            <header className="card-header">
              <h2>{p.name}</h2>
              <span className="brand">{p.brand}</span>
            </header>

            <div className="pill-row">
              <span className="pill">{p.gender}</span>
              <span className="pill">{p.family}</span>
              <span className="pill intensity">Intensidad: {p.intensity}</span>
            </div>

            <div className="notes">
              {p.notes?.map((n) => (
                <span key={n} className="note">
                  {n}
                </span>
              ))}
            </div>

            <footer className="card-footer">
              <div className="price">
                <span className="price-label">Precio </span>
                <span className="price-value">${p.price}</span>
              </div>
              <div className="stock">
                {p.inStock ? (
                  <span className="badge badge-in">En stock</span>
                ) : (
                  <span className="badge badge-out">Sin stock</span>
                )}
              </div>
            </footer>
          </article>
        ))}
      </section>
    </div>
  )
}

export default App
