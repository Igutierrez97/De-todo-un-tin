'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, MessageCircle, MapPin, Store } from 'lucide-react';
import { useStore } from '@/components/StoreProvider';
import { DEFAULT_SETTINGS, type StoreSettings } from '@/lib/types';
import { supabase, supabaseConfigured } from '@/lib/supabase';

type FormData = {
  name: string;
  surname: string;
  phone: string;
  alternatePhone: string;
  address: string;
  houseNumber: string;
  municipality: string;
  province: string;
  delivery: 'delivery' | 'pickup';
  description: string;
};

const initial: FormData = {
  name: '',
  surname: '',
  phone: '',
  alternatePhone: '',
  address: '',
  houseNumber: '',
  municipality: '',
  province: 'La Habana',
  delivery: 'delivery',
  description: '',
};

export default function OrderPage() {
  const { items, clear } = useStore();
  const [form, setForm] = useState<FormData>(initial);
  const [settings, setSettings] = useState<StoreSettings>(DEFAULT_SETTINGS);
  const [error, setError] = useState('');
  const subtotal = items.reduce((n, x) => n + x.product.price * x.quantity, 0);

  useEffect(() => {
    if (supabaseConfigured && supabase) {
      supabase
        .from('store_settings')
        .select('*')
        .eq('id', 1)
        .maybeSingle()
        .then(({ data }) => {
          if (data) setSettings({ ...DEFAULT_SETTINGS, ...data });
        });
    }
  }, []);

  const fee = form.delivery === 'delivery' ? Number(settings.delivery_fee || 0) : 0;
  const total = subtotal + fee;

  function update<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((old) => ({ ...old, [key]: value }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (!items.length) {
      setError('Tu carrito está vacío.');
      return;
    }

    if (items.some((x) => !x.product.available || x.product.stock < x.quantity)) {
      setError(
        'Uno de los productos ya no está disponible en la cantidad solicitada. Regresa al catálogo y revisa el carrito.'
      );
      return;
    }

    const lines = items.map(
      (x) =>
        `• ${x.product.name} — ${x.quantity} x $${x.product.price.toFixed(2)} = $${(
          x.quantity * x.product.price
        ).toFixed(2)} USD`
    );

    const message = [
      '🛍️ *PEDIDO — DE TODO UN TIN*',
      '',
      '*Productos:*',
      ...lines,
      '',
      `*Subtotal:* $${subtotal.toFixed(2)} USD`,
      `*Entrega:* ${form.delivery === 'delivery' ? 'Domicilio' : 'Recogida en tienda'}`,
      ...(form.delivery === 'delivery'
        ? [`*Tarifa de domicilio:* $${fee.toFixed(2)} USD`]
        : []),
      `*TOTAL ESTIMADO:* $${total.toFixed(2)} USD`,
      '',
      '*DATOS DEL CLIENTE*',
      `Nombre: ${form.name}`,
      `Apellidos: ${form.surname}`,
      `Teléfono: ${form.phone}`,
      `Teléfono alternativo: ${form.alternatePhone || 'No indicado'}`,
      ...(form.delivery === 'delivery'
        ? [
            `Dirección: ${form.address}`,
            `Número de casa: ${form.houseNumber}`,
            `Municipio: ${form.municipality}`,
            `Provincia: ${form.province}`,
          ]
        : []),
      ...(form.description.trim()
        ? [`Descripción / indicaciones: ${form.description.trim()}`]
        : []),
      '',
      `Recogida: ${settings.pickup_address}`,
      'Por favor, confirmar disponibilidad y coordinación del pedido.',
    ].join('\n');

    window.location.href = `https://wa.me/${settings.whatsapp.replace(
      /\D/g,
      ''
    )}?text=${encodeURIComponent(message)}`;
  }

  return (
    <section className="inner-page">
      <div className="page-title">
        <span className="eyebrow blue">CASI LISTO</span>
        <h1>Datos del pedido</h1>
        <p>Completa la información para preparar tu mensaje de WhatsApp.</p>
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <h2>No hay productos en el carrito</h2>
          <Link className="button button-primary" href="/#catalogo">
            Volver al catálogo
          </Link>
        </div>
      ) : (
        <form className="checkout-layout" onSubmit={submit}>
          <div className="checkout-form">
            <section className="form-card">
              <h2>Datos personales</h2>
              <div className="form-grid">
                <label>
                  Nombre *
                  <input
                    required
                    maxLength={80}
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    autoComplete="given-name"
                  />
                </label>
                <label>
                  Apellidos *
                  <input
                    required
                    maxLength={100}
                    value={form.surname}
                    onChange={(e) => update('surname', e.target.value)}
                    autoComplete="family-name"
                  />
                </label>
                <label>
                  Teléfono principal *
                  <input
                    required
                    type="tel"
                    maxLength={25}
                    value={form.phone}
                    onChange={(e) => update('phone', e.target.value)}
                    placeholder="Ej. +53 5XXXXXXX"
                    autoComplete="tel"
                  />
                </label>
                <label>
                  Teléfono alternativo
                  <input
                    type="tel"
                    maxLength={25}
                    value={form.alternatePhone}
                    onChange={(e) => update('alternatePhone', e.target.value)}
                    placeholder="Opcional"
                  />
                </label>
              </div>
            </section>

            <section className="form-card">
              <h2>¿Cómo quieres recibirlo?</h2>
              <div className="delivery-options">
                <label
                  className={`delivery-option ${
                    form.delivery === 'delivery' ? 'selected' : ''
                  }`}
                >
                  <input
                    type="radio"
                    name="delivery"
                    checked={form.delivery === 'delivery'}
                    onChange={() => update('delivery', 'delivery')}
                  />
                  <MapPin size={21} />
                  <span>
                    <strong>Domicilio</strong>
                    <small>Entrega en tu dirección</small>
                  </span>
                </label>
                <label
                  className={`delivery-option ${
                    form.delivery === 'pickup' ? 'selected' : ''
                  }`}
                >
                  <input
                    type="radio"
                    name="delivery"
                    checked={form.delivery === 'pickup'}
                    onChange={() => update('delivery', 'pickup')}
                  />
                  <Store size={21} />
                  <span>
                    <strong>Recogida en tienda</strong>
                    <small>{settings.pickup_address}</small>
                  </span>
                </label>
              </div>
              {form.delivery === 'delivery' && (
                <div className="form-grid address-fields">
                  <label className="span-two">
                    Dirección exacta *
                    <input
                      required
                      value={form.address}
                      onChange={(e) => update('address', e.target.value)}
                      autoComplete="street-address"
                      placeholder="Calle, entre calles, reparto…"
                    />
                  </label>
                  <label>
                    Número de casa *
                    <input
                      required
                      value={form.houseNumber}
                      onChange={(e) => update('houseNumber', e.target.value)}
                      placeholder="Número o apto."
                    />
                  </label>
                  <label>
                    Municipio *
                    <input
                      required
                      value={form.municipality}
                      onChange={(e) => update('municipality', e.target.value)}
                      placeholder="Municipio de La Habana"
                    />
                  </label>
                  <label>
                    Provincia *
                    <select
                      required
                      value={form.province}
                      onChange={(e) => update('province', e.target.value)}
                    >
                      <option>La Habana</option>
                    </select>
                  </label>
                </div>
              )}
              <label className="textarea-label">
                Descripción o indicaciones{' '}
                <textarea
                  rows={3}
                  maxLength={500}
                  value={form.description}
                  onChange={(e) => update('description', e.target.value)}
                  placeholder="Referencia para encontrar la dirección u otra indicación (opcional)"
                />
              </label>
            </section>

            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}

            <p className="privacy-note">
              Al continuar se abrirá WhatsApp con los datos y productos del pedido. Revisa el
              mensaje y pulsa Enviar para completar la solicitud.
            </p>

            <button className="button button-primary full-button" type="submit">
              <MessageCircle size={19} /> Hacer el pedido por WhatsApp
            </button>

            <Link className="back-link left" href="/carrito">
              <ArrowLeft size={15} /> Volver al carrito
            </Link>
          </div>

          <aside className="summary-card order-summary">
            <h2>Tu pedido</h2>
            {items.map((x) => (
              <div className="summary-product" key={x.product.id}>
                <span>
                  {x.quantity} × {x.product.name}
                </span>
                <strong>${(x.product.price * x.quantity).toFixed(2)}</strong>
              </div>
            ))}
            <div className="summary-row">
              <span>Subtotal</span>
              <strong>${subtotal.toFixed(2)} USD</strong>
            </div>
            <div className="summary-row">
              <span>{form.delivery === 'delivery' ? 'Domicilio' : 'Recogida'}</span>
              <strong>
                {form.delivery === 'delivery' ? `$${fee.toFixed(2)} USD` : 'Gratis'}
              </strong>
            </div>
            {form.delivery === 'delivery' && settings.delivery_description && (
              <p className="muted small">{settings.delivery_description}</p>
            )}
            <div className="summary-total">
              <span>Total estimado</span>
              <strong>${total.toFixed(2)} USD</strong>
            </div>
            <p className="muted small">
              El total se confirma con la tienda antes de completar la compra.
            </p>
          </aside>
        </form>
      )}
    </section>
  );
}