'use client';

import Link from 'next/link';
import {
  ArrowLeft,
  Car,
  Bike,
  Bus,
  Caravan,
  Truck,
  Package,
  Home,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react';

const WHATSAPP_NUMBER = '5355133787'; // 👈 cámbialo por tu número real (sin +, sin espacios)

const TAXIS = [
  {
    id: 'carro',
    name: 'Carro',
    icon: Car,
    description:
      'Viajes cómodos para hasta 4 pasajeros con equipaje ligero. Ideal para citas, aeropuerto o recorridos por la ciudad.',
    capacity: '1–4 pasajeros',
    ideal: 'Viajes urbanos y aeropuerto',
    emoji: '🚗',
  },
  {
    id: 'moto',
    name: 'Moto',
    icon: Bike,
    description:
      'La opción más rápida para moverte solo o con un acompañante. Perfecta para trayectos cortos y horas pico.',
    capacity: '1–2 pasajeros',
    ideal: 'Trayectos rápidos y cortos',
    emoji: '🏍️',
  },
  {
    id: 'microbus',
    name: 'Microbús',
    icon: Bus,
    description:
      'Para grupos, familias o equipaje voluminoso. Más espacio y comodidad en un solo viaje.',
    capacity: '6–12 pasajeros',
    ideal: 'Grupos y familias',
    emoji: '🚐',
  },
  {
    id: 'triciclo',
    name: 'Triciclo',
    icon: Caravan,
    description:
      'Alternativa económica y ecológica para distancias cortas. Ideal para barrios y calles estrechas.',
    capacity: '1–3 pasajeros',
    ideal: 'Distancias cortas',
    emoji: '🛺',
  },
];

const CARGA = [
  {
    id: 'carga',
    name: 'Carga pesada',
    icon: Truck,
    description:
      'Transporte de mercancía, equipos o materiales voluminosos. Coordinamos vehículo y personal según el peso y destino.',
    emoji: '🚚',
  },
  {
    id: 'mudanzas',
    name: 'Mudanzas',
    icon: Home,
    description:
      'Traslado de muebles, electrodomésticos y pertenencias. Te acompañamos desde la carga hasta la descarga.',
    emoji: '📦',
  },
];

function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function TransportesPage() {
  return (
    <section className="inner-page transportes-page">
      <Link className="back-link left" href="/">
        <ArrowLeft size={20} /> Volver al inicio
      </Link>

      {/* ---------- HERO ---------- */}
      <header className="transportes-hero">
        <span className="eyebrow blue"> NUESTROS TRANSPORTES</span>
        <h1>Muévete y traslada lo que necesites</h1>
        <p>
          Contamos con taxi en carro, moto, microbús y triciclo para tus viajes en La
          Habana. Además, ofrecemos servicio de carga pesada y mudanzas coordinado
          directamente por WhatsApp.
        </p>
        <div className="transportes-hero-actions">
          <a
            className="button button-primary"
            href={waLink('Hola, quiero solicitar un taxi. ¿Me pueden ayudar?')}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={18} /> Solicitar taxi por WhatsApp
          </a>
          <Link className="button button-outline" href="/taxi">
            <Car size={18} /> Formulario de taxi
          </Link>
        </div>
      </header>

      {/* ---------- TAXIS ---------- */}
      <div className="transportes-section-heading">
       
        <h2>
            Tipos de taxi disponibles</h2>
        <p>Elige el vehículo que mejor se adapte a tu viaje.</p>
      </div>

      <div className="transportes-grid">
        {TAXIS.map((t) => {
          const Icon = t.icon;
          return (
            <article className="transporte-card" key={t.id}>
              <div className="transporte-card-head">
                <span className="transporte-emoji" aria-hidden="true">
                  {t.emoji}
                </span>
                <Icon size={22} className="transporte-icon" />
              </div>
              <h3>{t.name}</h3>
              <p>{t.description}</p>
              <ul className="transporte-meta">
                <li>
                  <CheckCircle2 size={15} /> {t.capacity}
                </li>
                <li>
                  <CheckCircle2 size={15} /> {t.ideal}
                </li>
              </ul>
              <a
                className="button button-primary full-button"
                href={waLink(
                  `Hola, quiero solicitar un taxi en ${t.name}. ¿Me pueden ayudar con la cotización?`
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={16} /> Pedir {t.name}
              </a>
            </article>
          );
        })}
      </div>

      {/* ---------- CARGA / MUDANZAS ---------- */}
      <div className="transportes-section-heading">
        <h2>Carga pesada y mudanzas</h2>
        <p>
          Estos servicios se coordinan directamente por WhatsApp: cuéntanos qué
          necesitas mover, desde dónde y hasta dónde, y te atendemos con los detalles.
        </p>
      </div>

      <div className="transportes-grid transportes-grid-carga">
        {CARGA.map((c) => {
          const Icon = c.icon;
          return (
            <article className="transporte-card transporte-card-carga" key={c.id}>
              <div className="transporte-card-head">
                <span className="transporte-emoji" aria-hidden="true">
                  {c.emoji}
                </span>
                <Icon size={22} className="transporte-icon" />
              </div>
              <h3>{c.name}</h3>
              <p>{c.description}</p>
              <ul className="transporte-meta">
                <li>
                  <Package size={15} /> Coordinación por WhatsApp
                </li>
                <li>
                  <CheckCircle2 size={15} /> Atención personalizada
                </li>
              </ul>
              <a
                className="button button-primary full-button"
                href={waLink(
                  `Hola, necesito el servicio de ${c.name}. ¿Me pueden dar más detalles?`
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={16} /> Solicitar {c.name}
              </a>
            </article>
          );
        })}
      </div>

      {/* ---------- CTA FINAL ---------- */}
      <div className="transportes-cta">
        <h3>¿No sabes cuál elegir?</h3>
        <p>
          Escríbenos por WhatsApp y te ayudamos a seleccionar el vehículo o servicio
          adecuado según tu necesidad.
        </p>
        <a
          className="button button-light"
          href={waLink('Hola, necesito ayuda para elegir un servicio de transporte.')}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle size={18} /> Escríbenos por WhatsApp
        </a>
      </div>
    </section>
  );
}