'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ShoppingCart, Store, Menu, X } from 'lucide-react';
import { useStore } from './StoreProvider';

export default function Header() {
  const { count } = useStore();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand">
          <span className="brand-icon">
            <Store size={22} />
          </span>
          <span>
            De todo un Tin<small>Tu tienda, a tu manera</small>
          </span>
        </Link>

        {/* Nav escritorio — igual que antes */}
        <nav className="desktop-nav">
          <Link href="/">Catálogo</Link>
          <Link href="/transportes">Transportes</Link>
          <Link href="/informacion">Pagos y entregas</Link>
          <Link className="cart-link" href="/carrito">
            <ShoppingCart size={19} /> Carrito <b>{count}</b>
          </Link>
        </nav>

        {/* Menú móvil */}
        <div ref={ref} style={{ position: 'relative', marginLeft: 'auto' }} className="mobile-menu">
          <button
            type="button"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 40,
              height: 40,
              borderRadius: 10,
              border: '1px solid #e5e7eb',
              background: '#fff',
              color: '#111827',
              cursor: 'pointer',
              transition: 'background .15s, box-shadow .15s',
              boxShadow: open ? '0 2px 8px rgba(0,0,0,.08)' : 'none',
            }}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>

          {open && (
            <>
              {/* Backdrop suave */}
              <div
                onClick={() => setOpen(false)}
                style={{
                  position: 'fixed',
                  inset: 0,
                  background: 'rgba(0,0,0,0.25)',
                  zIndex: 40,
                  animation: 'fadeIn .15s ease',
                }}
              />
              {/* Panel */}
              <div
                role="menu"
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 8px)',
                  right: 0,
                  minWidth: 230,
                  background: '#fff',
                  borderRadius: 14,
                  border: '1px solid #eceef1',
                  boxShadow: '0 12px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06)',
                  padding: 8,
                  zIndex: 50,
                  animation: 'dropIn .18s ease',
                  transformOrigin: 'top right',
                }}
              >
                <MenuLink href="/catalogo" onClick={() => setOpen(false)}>Catálogo</MenuLink>
                <MenuLink href="/taxi" onClick={() => setOpen(false)}>Solicitar taxi</MenuLink>
                <MenuLink href="/transportes" onClick={() => setOpen(false)}>Transportes</MenuLink>
                <MenuLink href="/informacion" onClick={() => setOpen(false)}>Pagos y entregas</MenuLink>

                <div style={{ height: 1, background: '#f1f3f5', margin: '6px 4px' }} />

                <MenuLink
                  href="/carrito"
                  onClick={() => setOpen(false)}
                  icon={<ShoppingCart size={17} />}
                  badge={count}
                >
                  Carrito
                </MenuLink>
              </div>
            </>
          )}
        </div>
      </div>

      <style jsx>{`
        .mobile-menu { display: none; }
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
          .mobile-menu { display: block; }
        }
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes dropIn {
          from { opacity: 0; transform: translateY(-6px) scale(.97) }
          to   { opacity: 1; transform: translateY(0) scale(1) }
        }
      `}</style>
    </header>
  );
}

function MenuLink({
  href,
  onClick,
  children,
  icon,
  badge,
}: {
  href: string;
  onClick: () => void;
  children: React.ReactNode;
  icon?: React.ReactNode;
  badge?: number;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '10px 12px',
        borderRadius: 8,
        color: '#111827',
        textDecoration: 'none',
        fontSize: 15,
        fontWeight: 500,
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = '#f5f7fa')}
      onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
    >
      {icon}
      <span style={{ flex: 1 }}>{children}</span>
      {badge !== undefined && badge > 0 && (
        <span
          style={{
            background: '#111827',
            color: '#fff',
            fontSize: 12,
            fontWeight: 700,
            borderRadius: 999,
            padding: '1px 7px',
            minWidth: 20,
            textAlign: 'center',
          }}
        >
          {badge}
        </span>
      )}
    </Link>
  );
}