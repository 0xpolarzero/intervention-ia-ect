// S33 · Q·a — a calm, static screen that stays up during the questions. Left:
// the QR code of RESOURCES_URL (src/config.ts), encoded locally, with the URL
// in clear below; while the URL is empty, an explicit placeholder frame, never
// a made-up code. Right: what the link holds, the loop from S15, the questions.
import { useMemo } from 'react';
import { RESOURCES_URL } from '../../config';
import { Txt } from '../../engine/primitives';
import { C } from '../../theme/tokens';
import { encodeQr, qrPath } from './qr';

const QR = { x: 240, y: 330, size: 400 };
const RX = 800;
const acc = { color: 'var(--accent)' } as const;

function QrCode({ url }: { url: string }) {
  const { d, n } = useMemo(() => {
    const m = encodeQr(url);
    return { d: qrPath(m), n: m.length + 8 };
  }, [url]);
  return (
    <svg
      viewBox={`0 0 ${n} ${n}`}
      width={QR.size}
      height={QR.size}
      shapeRendering="crispEdges"
      style={{ position: 'absolute', left: QR.x, top: QR.y }}
      role="img"
      aria-label={url}
    >
      <rect width={n} height={n} fill={C.paper} />
      <path d={d} fill={C.ink} />
    </svg>
  );
}

function Placeholder() {
  return (
    <>
      <div style={{ position: 'absolute', left: QR.x, top: QR.y, width: QR.size, height: QR.size, border: `3px solid ${C.rule}` }} />
      <Txt x={QR.x + QR.size / 2} y={QR.y + QR.size / 2 - 52} align="center" size={40} color="mute">
        Lien à configurer
      </Txt>
      <Txt x={QR.x + QR.size / 2} y={QR.y + QR.size / 2 + 6} align="center" size={34} color="mute">
        src/config.ts
      </Txt>
    </>
  );
}

export function S33() {
  const url = RESOURCES_URL.trim();
  return (
    <>
      {url ? (
        <>
          <QrCode url={url} />
          <Txt x={QR.x + QR.size / 2} y={QR.y + QR.size + 28} align="center" w={560} size={34} color="mute" style={{ overflowWrap: 'anywhere' }}>
            {url.replace(/^https?:\/\//, '')}
          </Txt>
        </>
      ) : (
        <Placeholder />
      )}

      <Txt x={RX} y={340} size={48}>
        Présentation
      </Txt>
      <Txt x={RX} y={404} size={44}>
        Repères pratiques, texte &amp; bibliographie
      </Txt>
      <Txt x={RX} y={530} size={44} color="mute">
        Guider <span style={acc}>→</span> Repérer <span style={acc}>→</span> Recommencer
      </Txt>
      <Txt x={RX} y={680} size={104}>
        Vos questions
      </Txt>
    </>
  );
}
