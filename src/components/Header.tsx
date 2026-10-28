'use client';
import Link from 'next/link';
import { ShoppingCart, Store } from 'lucide-react';
import { useStore } from './StoreProvider';
export default function Header(){const {count}=useStore();
return <header className="site-header">
    <div className="header-inner"><Link href="/" className="brand"><span className="brand-icon">
        <Store size={22}/></span><span>De todo un Tin<small>Tu tienda, a tu manera</small></span>
        </Link><nav><Link href="/">Catálogo</Link>
         <Link href="/transportes">Transportes</Link>
    <Link href="/informacion">Pagos y entregas</Link><Link className="cart-link" href="/carrito">
        <ShoppingCart size={19}/> Carrito <b>{count}</b></Link></nav></div></header>}
