import { useMemo } from 'react';
import qrcode from 'qrcode-generator';

// QR image generated locally in the browser from the otpauth link.
// The TOTP secret is never sent to any external QR service.
export default function QrCode({ value, size = 196 }) {
  const path = useMemo(() => {
    if (!value) return '';
    try {
      const qr = qrcode(0, 'M');
      qr.addData(value);
      qr.make();
      const count = qr.getModuleCount();
      let d = '';
      for (let r = 0; r < count; r += 1) {
        for (let c = 0; c < count; c += 1) {
          if (qr.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`;
        }
      }
      return { d, count };
    } catch {
      return '';
    }
  }, [value]);
  if (!path) return null;
  const quiet = 2;
  const total = path.count + quiet * 2;
  return (
    <svg className="qr-image" width={size} height={size} viewBox={`0 0 ${total} ${total}`}
      role="img" aria-label="QR code for authenticator app">
      <rect width={total} height={total} fill="#ffffff" />
      <path d={path.d} fill="#111111" transform={`translate(${quiet} ${quiet})`} />
    </svg>
  );
}
