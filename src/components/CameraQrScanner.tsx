import React, { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { X, Camera, AlertCircle } from 'lucide-react';

interface CameraQrScannerProps {
  onScanSuccess: (decodedUrl: string) => void;
  onClose: () => void;
}

export const CameraQrScanner: React.FC<CameraQrScannerProps> = ({ onScanSuccess, onClose }) => {
  const [error, setError] = useState<string | null>(null);
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const isStoppedRef = useRef(false);

  useEffect(() => {
    const elementId = 'camera-qr-reader';
    const scanner = new Html5Qrcode(elementId);
    scannerRef.current = scanner;

    const startScanner = async () => {
      try {
        await scanner.start(
          { facingMode: 'environment' },
          {
            fps: 15,
            qrbox: (viewfinderWidth, viewfinderHeight) => {
              const minEdge = Math.min(viewfinderWidth, viewfinderHeight);
              const qrboxSize = Math.floor(minEdge * 0.75);
              return {
                width: Math.max(200, Math.min(320, qrboxSize)),
                height: Math.max(200, Math.min(320, qrboxSize)),
              };
            },
            aspectRatio: 1.0,
          },
          (decodedText) => {
            if (isStoppedRef.current) return;
            isStoppedRef.current = true;
            scanner
              .stop()
              .catch(() => {})
              .finally(() => {
                onScanSuccess(decodedText);
              });
          },
          () => {
            // Frame parse error - ignore
          }
        );
      } catch (err: any) {
        console.error('Camera QR start error:', err);
        setError(
          err?.name === 'NotAllowedError'
            ? 'Camera permission denied. Please allow camera access in your browser settings.'
            : 'Could not access camera. Please point your phone camera at the screen.'
        );
      }
    };

    startScanner();

    return () => {
      if (scannerRef.current && !isStoppedRef.current) {
        isStoppedRef.current = true;
        scannerRef.current.stop().catch(() => {});
      }
    };
  }, [onScanSuccess]);

  return (
    <div className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-between p-6 select-none animate-fadeIn">
      {/* Top Bar */}
      <div className="w-full flex items-center justify-between text-white pt-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-[18px]">
          <Camera className="w-6 h-6 text-orange-500 animate-pulse" />
          <span>Scan Big Screen QR</span>
        </div>
        <button
          type="button"
          onClick={() => {
            if (scannerRef.current && !isStoppedRef.current) {
              isStoppedRef.current = true;
              scannerRef.current.stop().catch(() => {});
            }
            onClose();
          }}
          className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-700 flex items-center justify-center text-white hover:text-orange-400 hover:border-orange-500 active:scale-95 transition-all cursor-pointer"
          title="Close Scanner"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Viewfinder area */}
      <div className="my-auto w-full max-w-sm flex flex-col items-center">
        <div className="w-full relative overflow-hidden rounded-3xl border-2 border-orange-500 shadow-[0_0_50px_rgba(249,115,22,0.4)] bg-neutral-950 aspect-square flex items-center justify-center">
          <div id="camera-qr-reader" className="w-full h-full" />

          {/* Scanner aiming reticle overlay */}
          <div className="absolute inset-8 pointer-events-none border-2 border-dashed border-orange-400/80 rounded-2xl animate-pulse flex items-center justify-center">
            <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-orange-500 to-transparent shadow-[0_0_12px_#F97316] animate-bounce" />
          </div>
        </div>

        {error ? (
          <div className="mt-4 p-3 bg-red-950/80 border border-red-500 rounded-xl text-red-300 text-sm font-semibold flex items-center gap-2 text-left">
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
            <span>{error}</span>
          </div>
        ) : (
          <p className="text-neutral-300 text-[16px] font-medium text-center mt-4">
            Align the orange QR code on the Big Screen inside the frame.
          </p>
        )}
      </div>

      {/* Bottom Hint */}
      <div className="pb-4 text-center">
        <button
          type="button"
          onClick={() => {
            if (scannerRef.current && !isStoppedRef.current) {
              isStoppedRef.current = true;
              scannerRef.current.stop().catch(() => {});
            }
            onClose();
          }}
          className="text-neutral-400 hover:text-white text-sm font-semibold underline underline-offset-4 cursor-pointer"
        >
          Cancel & Return
        </button>
      </div>
    </div>
  );
};
