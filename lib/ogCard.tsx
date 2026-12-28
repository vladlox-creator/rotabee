import { ImageResponse } from 'next/og';

export const OG_SIZE = { width: 1200, height: 630 };

// Shared social preview: eyebrow, big title, and the two shift bars from the logo
export function ogCard(eyebrow: string, title: string) {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#f6f8f5', color: '#13201b', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 40, fontWeight: 800 }}>
          <div style={{ display: 'flex', width: 64, height: 64, borderRadius: 16, background: '#13201b', position: 'relative' }}>
            <div style={{ position: 'absolute', left: 11, top: 18, width: 30, height: 11, borderRadius: 6, background: '#f6b80b' }} />
            <div style={{ position: 'absolute', left: 23, top: 36, width: 30, height: 11, borderRadius: 6, background: '#2f8f5b' }} />
          </div>
          Rotabee
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 26, letterSpacing: 3, textTransform: 'uppercase', color: '#56645d' }}>{eyebrow}</div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, maxWidth: 1000 }}>{title}</div>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{ width: 260, height: 22, borderRadius: 11, background: '#f6b80b' }} />
          <div style={{ width: 180, height: 22, borderRadius: 11, background: '#2f8f5b' }} />
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
