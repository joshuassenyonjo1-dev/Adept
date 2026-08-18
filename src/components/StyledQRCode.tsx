import React, { useEffect, useRef } from 'react';
import QRCodeStyling, { Options } from 'qr-code-styling';

interface StyledQRCodeProps {
  url: string;
  size?: number;
}

export const StyledQRCode: React.FC<StyledQRCodeProps> = ({ url, size = 320 }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const qrCodeRef = useRef<QRCodeStyling | null>(null);

  useEffect(() => {
    const qrOptions: Options = {
      width: size,
      height: size,
      type: 'svg',
      data: url,
      margin: 0,
      qrOptions: {
        typeNumber: 0,
        mode: 'Byte',
        errorCorrectionLevel: 'Q',
      },
      dotsOptions: {
        color: '#FF6B00',
        type: 'extra-rounded', // Smooth circuit-like rounded dots matching user screenshot
      },
      backgroundOptions: {
        color: 'transparent', // Transparent background, no white tile
      },
      cornersSquareOptions: {
        color: '#FF6B00',
        type: 'extra-rounded', // Rounded corner square frames
      },
      cornersDotOptions: {
        color: '#FF6B00',
        type: 'dot', // Rounded circular corner center dots
      },
    };

    if (!qrCodeRef.current) {
      qrCodeRef.current = new QRCodeStyling(qrOptions);
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
        qrCodeRef.current.append(containerRef.current);
      }
    } else {
      qrCodeRef.current.update({
        ...qrOptions,
        width: size,
        height: size,
        data: url,
      });
    }
  }, [url, size]);

  return (
    <div
      ref={containerRef}
      className="flex items-center justify-center transition-transform duration-300 drop-shadow-[0_0_40px_rgba(255,107,0,0.4)]"
      style={{ width: size, height: size }}
    />
  );
};
