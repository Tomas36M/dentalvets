import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Productos de higiene dental para perros y gatos',
  description:
    'Cepillos, spray dental y snacks para mantener los dientes de tu perro o gato limpios entre limpiezas. Envíos en Bogotá.',
  alternates: { canonical: '/productos' },
  openGraph: {
    url: '/productos',
    title: 'Productos de higiene dental para mascotas | DentalVets',
    description: 'Cepillos, spray dental y snacks para el cuidado dental diario de tu mascota.',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
