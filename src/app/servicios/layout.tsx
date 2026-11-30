import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Servicios: limpieza dental sin anestesia a domicilio',
  description:
    'Profilaxis dental para perros y gatos sin anestesia general, con ultrasonido y a domicilio en Bogotá. Conoce el protocolo: ultrasonido, cepillado profiláctico, polvo bactericida y desensibilización.',
  alternates: { canonical: '/servicios' },
  openGraph: {
    url: '/servicios',
    title: 'Servicios de DentalVets: limpieza dental sin anestesia a domicilio en Bogotá',
    description:
      'Profilaxis dental con ultrasonido para perros y gatos, sin anestesia general y en tu casa.',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
