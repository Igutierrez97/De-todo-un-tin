'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Image as ImageIcon, ShoppingBag } from 'lucide-react';
import { supabase, supabaseConfigured } from '@/lib/supabase';
import { DEMO_PRODUCTS, type Product } from '@/lib/types';
import { useStore } from '@/components/StoreProvider';

export default function DetalleProducto() {
  const params = useParams<{ id: string }>();
  const id = params?.id as string;
  const router = useRouter();
  const { add } = useStore();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!id) return;

    // Sin Supabase configurado → busca en los DEMO
    if (!supabaseConfigured || !supabase) {
      const demo = DEMO_PRODUCTS.find(
        (p) => p.id === id && p.available && p.stock > 0
      );
      setProduct(demo ?? null);
      setLoading(false);
      return;
    }

    let live = true;

    (async () => {
      setLoading(true);

      // Misma consulta que en HomePage + filtro por id
      const { data, error } = await supabase!
        .from('products')
        .select('*, category:categories(id,name)')
        .eq('id', id)
        .maybeSingle();

      if (!live) return;

      if (error) {
        console.error('Error cargando producto:', error);
        setProduct(null);
      } else {
        setProduct(data as Product | null);
      }
      setLoading(false);
    })();

    return () => {
      live = false;
    };
  }, [id]);

  function handleAdd() {
    if (!product) return;
    add(product);
    setNotice(`${product.name} se añadió al carrito.`);
    setTimeout(() => setNotice(''), 2400);
  }

  // ---- Cargando ----
  if (loading) {
    return (
      <section className="inner-page">
        <div className="empty-state">Cargando producto…</div>
      </section>
    );
  }

  // ---- No encontrado ----
  if (!product) {
    return (
      <section className="inner-page">
        <div className="empty-state">
          <h2>Producto no encontrado</h2>
          <p>Puede que ya no esté disponible o que el enlace sea incorrecto.</p>
          <Link className="button button-primary" href="/#catalogo">
            Volver al catálogo
          </Link>
        </div>
      </section>
    );
  }

  // ---- Producto encontrado ----
  return (
    <section className="inner-page product-detail-page">
      <Link className="back-link left" href="/#catalogo">
        <ArrowLeft size={20} /> Volver al catálogo
      </Link>

      <div className="product-detail">
        <div className="product-detail-image">
          {product.image_url ? (
            <img
              src={product.image_url}
              alt={product.name}
              className="product-detail-img"
              loading="lazy"
            />
          ) : (
            <div className="placeholder-art">
              <ImageIcon size={48} />
              <span>Foto del producto</span>
            </div>
          )}
        </div>

        <div className="product-detail-info">
          {product.category?.name && (
            <span className="eyebrow blue">{product.category.name}</span>
          )}
          <h1>{product.name}</h1>
          <p className="product-detail-description">{product.description}</p>

          <div className="product-detail-bottom">
            <strong>
              ${Number(product.price).toFixed(2)} <small>USD</small>
            </strong>
            <span className="product-stock">Stock: {product.stock}</span>
          </div>

          <button
            className="button button-primary full-button"
            onClick={handleAdd}
            aria-label={`Añadir ${product.name} al carrito`}
          >
            <ShoppingBag size={18} /> Añadir al carrito
          </button>

          <Link className="back-link left" href="/#catalogo">
            Ver más productos
          </Link>
        </div>
      </div>

      {notice && (
        <div className="toast" role="status">
          ✓ {notice}
        </div>
      )}
    </section>
  );
}