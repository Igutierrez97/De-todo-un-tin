'use client';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { CartItem, Product } from '@/lib/types';
type StoreContextType = { items: CartItem[]; count: number; add: (p: Product, qty?: number) => void; setQty: (id: string, qty: number) => void; remove: (id: string) => void; clear: () => void };
const Ctx = createContext<StoreContextType | null>(null);
export function StoreProvider({children}:{children:React.ReactNode}) {
 const [items,setItems]=useState<CartItem[]>([]);
 useEffect(()=>{ try { const saved=localStorage.getItem('detodountin-cart'); if(saved) setItems(JSON.parse(saved)); } catch {} },[]);
 useEffect(()=>{ try { localStorage.setItem('detodountin-cart',JSON.stringify(items)); } catch {} },[items]);
 const value=useMemo<StoreContextType>(()=>({items,count:items.reduce((n,x)=>n+x.quantity,0),add:(p,qty=1)=>setItems(old=>{const found=old.find(x=>x.product.id===p.id); if(found)return old.map(x=>x.product.id===p.id?{...x,quantity:Math.min(x.quantity+qty,Math.max(p.stock,1))}:x);return [...old,{product:p,quantity:Math.min(qty,Math.max(p.stock,1))}]}),setQty:(id,qty)=>setItems(old=>old.map(x=>x.product.id===id?{...x,quantity:Math.max(1,Math.min(qty,x.product.stock||1))}:x)),remove:id=>setItems(old=>old.filter(x=>x.product.id!==id)),clear:()=>setItems([])}),[items]);
 return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
export function useStore(){const value=useContext(Ctx);if(!value)throw new Error('useStore requiere StoreProvider');return value}
