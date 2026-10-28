'use client';

import { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, ShoppingBag, Image as ImageIcon } from 'lucide-react';
import { supabase, supabaseConfigured } from '@/lib/supabase';
import { DEMO_CATEGORIES, DEMO_PRODUCTS, type Category, type Product } from '@/lib/types';
import { useStore } from '@/components/StoreProvider';
import { useRouter } from 'next/navigation';
export default function HomePage() {
  const [products, setProducts] = useState<Product[]>(
    supabaseConfigured ? [] : DEMO_PRODUCTS.filter((p) => p.available && p.stock > 0)
  );
  const [categories, setCategories] = useState<Category[]>(
    supabaseConfigured ? [] : DEMO_CATEGORIES
  );
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [min, setMin] = useState('');
  const [max, setMax] = useState('');
  const [notice, setNotice] = useState('');
  const { add } = useStore();
  const router = useRouter();

  useEffect(() => {
    if (!supabaseConfigured || !supabase) return;
    let live = true;

    (async () => {
      setLoading(true);
      const [p, c] = await Promise.all([
        supabase
          .from('products')
          .select('*, category:categories(id,name)')
          .eq('available', true)
          .gt('stock', 0)
          .order('created_at', { ascending: false }),
        supabase.from('categories').select('*').order('name'),
      ]);

      if (live) {
        if (!p.error && p.data) setProducts(p.data as Product[]);
        if (!c.error && c.data) setCategories(c.data as Category[]);
        setLoading(false);
      }
    })();

    return () => {
      live = false;
    };
  }, []);

  const shown = useMemo(
    () =>
      products.filter(
        (p) =>
          p.name.toLowerCase().includes(search.toLowerCase()) &&
          (category === 'all' || p.category_id === category) &&
          (!min || p.price >= Number(min)) &&
          (!max || p.price <= Number(max))
      ),
    [products, search, category, min, max]
  );

  function clearFilters() {
    setSearch('');
    setCategory('all');
    setMin('');
    setMax('');
  }

  function handleAdd(product: Product) {
    add(product);
    setNotice(`${product.name} se añadió al carrito.`);
    setTimeout(() => setNotice(''), 2400);
  }

  return (
    <>
      {/* -------------------- HERO -------------------- */}
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">BIENVENIDA A TU TIENDA</span>
          <h1>
            Encuentra eso que
            <br />
            <em>te hace falta.</em>
          </h1>
          <p>
            Productos para tu hogar y tu día a día, en un catálogo fácil de explorar. Elige tus
            favoritos y prepara tu pedido por WhatsApp.
          </p>
          <a className="button button-light" href="#catalogo">
            Explorar catálogo <ShoppingBag size={17} />
          </a>
        </div>
        <div className="hero-art">
          <div className="art-circle circle-one" />
          <div className="art-circle circle-two" />
          <div className="art-card">
            <span>DE TODO</span>
            <strong>un Tin</strong>
            <div className="art-goods">
              <span>🏠</span>
              <span>🛍️</span>
              <span>✨</span>
            </div>
            <small>Lo que buscas, más cerca</small>
          </div>
          <span className="sparkle sparkle-a">✦</span>
          <span className="sparkle sparkle-b">✧</span>
        </div>
      </section>

      {/* -------------------- CATÁLOGO -------------------- */}
      <section id="catalogo" className="catalog-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow blue">NUESTRO CATÁLOGO</span>
            <h2>Explora los productos</h2>
            <p>Encuentra lo que necesitas y agrégalo al carrito.</p>
          </div>
          <span className="result-count">{shown.length} productos</span>
        </div>

        {/* Filtros */}
        <div className="filters">
          <label className="search-box">
            <Search size={19} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por nombre..."
              aria-label="Buscar productos por nombre"
            />
          </label>

          <label className="select-box">
            <SlidersHorizontal size={17} />
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="all">Todas las categorías</option>
              {categories
                .filter((c) => !c.id.startsWith('demo-') || !supabaseConfigured)
                .map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
            </select>
          </label>

          <div className="price-filter">
            <span>Precio USD</span>
            <input
              type="number"
              min="0"
              value={min}
              onChange={(e) => setMin(e.target.value)}
              placeholder="Mín."
              aria-label="Precio mínimo"
            />
            <span>—</span>
            <input
              type="number"
              min="0"
              value={max}
              onChange={(e) => setMax(e.target.value)}
              placeholder="Máx."
              aria-label="Precio máximo"
            />
          </div>
        </div>

        {/* Aviso demo */}
        {!supabaseConfigured && (
          <div className="demo-notice">
            <strong>Vista de demostración.</strong> Conecta Supabase para publicar tu catálogo real.
            Los artículos visibles son ejemplos y debes sustituirlos antes de lanzar la tienda.
          </div>
        )}

        {/* Listado */}
        {loading ? (
          <div className="empty-state">Cargando catálogo…</div>
        ) : shown.length === 0 ? (
          <div className="empty-state">
            <Search size={30} />
            <h3>No encontramos productos</h3>
            <p>Prueba con otro nombre o cambia los filtros.</p>
            <button className="button button-outline" onClick={clearFilters}>
              Limpiar filtros
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {shown.map((p, i) => (
              <article className="product-card" key={p.id} onClick={()=>router.push(`/producto/${p.id}`)}>
                <div className={`product-image product-image-${i % 4}`}>
                  {p.image_url ? (
                    <img src={p.image_url} alt={p.name} />
                  ) : (
                    <div className="placeholder-art">
                      <ImageIcon size={35} />
                      <span>Foto del producto</span>
                    </div>
                  )}
                  <span className="available-tag">Disponible</span>
                </div>
                <div className="product-info">
                  <span className="product-category">
                    {p.category?.name ||
                      categories.find((c) => c.id === p.category_id)?.name ||
                      'Productos'}
                  </span>
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                  <div className="product-bottom">
                    <strong>
                      ${Number(p.price).toFixed(2)} <small>USD</small>
                    </strong>
                    <button
                      className="add-button"
                      onClick={() => handleAdd(p)}
                      aria-label={`Añadir ${p.name} al carrito`}
                    >
                      <ShoppingBag size={17} />
                      <span>Añadir</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* -------------------- TOAST -------------------- */}
      {notice && (
        <div className="toast" role="status">
          ✓ {notice}
        </div>
      )}
    </>
  );
}