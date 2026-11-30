import { ImageResponse } from 'next/og';

export const alt = 'DentalVets: limpieza dental para perros y gatos sin anestesia, a domicilio en Bogotá';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '72px 88px',
          background: 'linear-gradient(135deg, #6d9293 0%, #4a6b6c 100%)',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: 1, opacity: 0.9 }}>DentalVets</div>
        <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.1, marginTop: 24, maxWidth: 1000 }}>
          Limpieza dental para perros y gatos sin anestesia
        </div>
        <div style={{ fontSize: 34, marginTop: 32, opacity: 0.92 }}>
          Con ultrasonido · A domicilio en Bogotá
        </div>
      </div>
    ),
    size,
  );
}
