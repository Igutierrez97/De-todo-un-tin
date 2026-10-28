'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, MessageCircle } from 'lucide-react';

type Transport = 'carro' | 'motocicleta' | 'microbus' | 'triciclo';
type Payment = 'efectivo' | 'transferencia';

type TaxiForm = {
  origin: string;
  destination: string;
  transport: Transport;
  people: string;
  payment: Payment;
  luggage: boolean;
  pet: boolean;
  notes: string;
  phone: string;
  name: string;
};

const initial: TaxiForm = {
  origin: '',
  destination: '',
  transport: 'carro',
  people: '1',
  payment: 'efectivo',
  luggage: false,
  pet: false,
  notes: '',
  phone: '',
  name: '',
};

const TRANSPORTS: { value: Transport; label: string; emoji: string }[] = [
  { value: 'carro', label: 'Carro', emoji: '🚗' },
  { value: 'motocicleta', label: 'Motocicleta', emoji: '🏍️' },
  { value: 'microbus', label: 'Microbús', emoji: '🚐' },
  { value: 'triciclo', label: 'Triciclo', emoji: '🛺' },
];

const PAYMENTS: { value: Payment; label: string; emoji: string }[] = [
  { value: 'efectivo', label: 'Efectivo', emoji: '💵' },
  { value: 'transferencia', label: 'Transferencia', emoji: '💳' },
];

export default function TaxiPage() {
  const [form, setForm] = useState<TaxiForm>(initial);
  const [error, setError] = useState('');

  function update<K extends keyof TaxiForm>(key: K, value: TaxiForm[K]) {
    setForm((old) => ({ ...old, [key]: value }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (!form.origin.trim() || !form.destination.trim()) {
      setError('Indica el origen y el destino del viaje.');
      return;
    }

    if (!form.name.trim() || !form.phone.trim()) {
      setError('Necesitamos tu nombre y un teléfono de contacto.');
      return;
    }

    const message = [
      '🚕 *SOLICITUD DE TAXI — DE TODO UN TIN*',
      '',
      '*RUTA*',
      `📍 Origen: ${form.origin.trim()}`,
      `📍 Destino: ${form.destination.trim()}`,
      '',
      '*DETALLES DEL VIAJE*',
      `🚕 Transporte: ${TRANSPORTS.find((t) => t.value === form.transport)?.label}`,
      `👩🏻‍🦰 Personas: ${form.people}`,
      `💳 Pago: ${PAYMENTS.find((p) => p.value === form.payment)?.label}`,
      `🧳 Equipaje: ${form.luggage ? 'Sí' : 'No'}`,
      `🐾 Mascota: ${form.pet ? 'Sí' : 'No'}`,
      ...(form.notes.trim() ? [`📝 Notas: ${form.notes.trim()}`] : []),
      '',
      '*CONTACTO*',
      `Nombre: ${form.name.trim()}`,
      `Teléfono: ${form.phone.trim()}`,
      '',
      'Por favor, confirmar disponibilidad y precio del viaje.',
    ].join('\n');

    const whatsapp = '5355133787';
    window.location.href = `https://wa.me/${whatsapp.replace(
      /\D/g,
      ''
    )}?text=${encodeURIComponent(message)}`;
  }

  return (
    <section className="inner-page taxi-page">
      <div className="page-title">
        <span className="eyebrow blue">SERVICIO DE TAXI</span>
        <h1>Solicita tu viaje</h1>
        <p>Completa los datos y te enviamos la solicitud por WhatsApp para cotizar tu viaje.</p>
      </div>

      <form className="checkout-layout" onSubmit={submit}>
        <div className="checkout-form">
          <section className="form-card">
            <h2>Ruta del viaje</h2>

            <label>
              📍 Origen (calle, entre calles, reparto y municipio) *
              <input
                required
                value={form.origin}
                onChange={(e) => update('origin', e.target.value)}
                placeholder="Ej. Calle 23 #456, entre 10 y 12, Vedado, Plaza de la Revolución"
              />
            </label>

            <label>
              📍 Destino (calle, entre calles, reparto y municipio) *
              <input
                required
                value={form.destination}
                onChange={(e) => update('destination', e.target.value)}
                placeholder="Ej. Calle 1ra #100, entre A y B, Miramar, Playa"
              />
            </label>
          </section>

          <section className="form-card">
            <h2>Detalles del viaje</h2>

            <label>
              🚕 Tipo de transporte *
              <select
                value={form.transport}
                onChange={(e) => update('transport', e.target.value as Transport)}
              >
                {TRANSPORTS.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.emoji} {t.label}
                  </option>
                ))}
              </select>
            </label>

            <div className="form-grid">
              <label>
                👩🏻‍🦰 Cantidad de personas *
                <input
                  required
                  type="number"
                  min="1"
                  max="20"
                  value={form.people}
                  onChange={(e) => update('people', e.target.value)}
                />
              </label>

              <label>
                💳 Método de pago *
                <select
                  value={form.payment}
                  onChange={(e) => update('payment', e.target.value as Payment)}
                >
                  {PAYMENTS.map((p) => (
                    <option key={p.value} value={p.value}>
                      {p.emoji} {p.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={form.luggage}
                  onChange={(e) => update('luggage', e.target.checked)}
                />

             
             
                🧳 Viaja con equipaje
              </label>

              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={form.pet}
                  onChange={(e) => update('pet', e.target.checked)}
                />

             
             
                🐾 Viaja con mascota
              </label>
            </div>

            <label className="textarea-label">
             
              📝 Notas o indicaciones
              <textarea
                rows={3}
                maxLength={400}
                value={form.notes}
                onChange={(e) => update('notes', e.target.value)}
                placeholder="Ej. Llevo una maleta grande, salgo a las 8:00 AM…"
              />
            </label>
          </section>

          <section className="form-card">
            <h2>Datos de contacto</h2>
            <div className="form-grid">
              <label>
                Nombre *
                <input
                  required
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  autoComplete="given-name"
                />
              </label>
              <label>
                Teléfono *
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  placeholder="Ej. +53 5XXXXXXX"
                  autoComplete="tel"
                />
              </label>
            </div>
          </section>

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <p className="privacy-note">
            Al continuar se abrirá WhatsApp con los datos del viaje. Revisa el mensaje y pulsa
            Enviar para completar la solicitud.
          </p>

          <button className="button button-primary full-button" type="submit">
            <MessageCircle size={19} /> Solicitar taxi por WhatsApp
          </button>

          <Link className="back-link left" href="/">
            <ArrowLeft size={15} /> Volver a la tienda
          </Link>
        </div>

        <aside className="summary-card taxi-summary">
          <h2>Resumen del viaje</h2>

          <div className="summary-product">
            <span>📍 Origen</span>
            <strong>{form.origin || '—'}</strong>
          </div>
          <div className="summary-product">
            <span>📍 Destino</span>
            <strong>{form.destination || '—'}</strong>
          </div>

          <div className="summary-row">
            <span>🚕 Transporte</span>
            <strong>{TRANSPORTS.find((t) => t.value === form.transport)?.label}</strong>
          </div>
          <div className="summary-row">
            <span>👩🏻‍🦰 Personas</span>
            <strong>{form.people}</strong>
          </div>
          <div className="summary-row">
            <span>💳 Pago</span>
            <strong>{PAYMENTS.find((p) => p.value === form.payment)?.label}</strong>
          </div>
          <div className="summary-row">
            <span>🧳 Equipaje</span>
            <strong>{form.luggage ? 'Sí' : 'No'}</strong>
          </div>
          <div className="summary-row">
            <span>🐾 Mascota</span>
            <strong>{form.pet ? 'Sí' : 'No'}</strong>
          </div>

          <p className="muted small">
            El precio se confirma con la tienda por WhatsApp antes de completar el viaje.
          </p>
        </aside>
      </form>
    </section>
  );
}