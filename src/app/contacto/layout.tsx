import type { Metadata } from 'next';
import { faqs } from '@/data/faqs';

export const metadata: Metadata = {
  title: 'Agenda la limpieza dental de tu mascota',
  description:
    'Agenda por WhatsApp la limpieza dental sin anestesia para tu perro o gato en Bogotá. Atendemos a domicilio todos los días de 8:00 a 18:00. Resolvemos tus preguntas frecuentes.',
  alternates: { canonical: '/contacto' },
  openGraph: {
    url: '/contacto',
    title: 'Agenda con DentalVets: limpieza dental para mascotas a domicilio',
    description: 'Escríbenos por WhatsApp y llevamos la limpieza dental a tu casa en Bogotá.',
  },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }}
      />
      {children}
    </>
  );
}
