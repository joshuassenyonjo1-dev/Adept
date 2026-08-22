import React, { useState, useEffect, useCallback } from 'react';
import { QrCode, Smartphone, Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BigScreenHost } from './components/BigScreenHost';
import { MobilePlayerController } from './components/MobilePlayerController';
import { CameraQrScanner } from './components/CameraQrScanner';
import { getHostRoomCode, getPlayerRoomCode } from './utils/roomCode';

export default function App() {
  const [isMobileMode, setIsMobileMode] = useState<boolean>(false);
  const [hasScannedQR, setHasScannedQR] = useState<boolean>(false);
  const [showScanner, setShowScanner] = useState<boolean>(false);
  const [roomCode, setRoomCode] = useState<string>('');

  useEffect(() => {
    // Detect mode from URL query parameters, screen size, or User Agent
    const searchParams = new URLSearchParams(window.location.search);
    const mode = searchParams.get('mode');
    const connect = searchParams.get('connect');
    const isPlayerParam = searchParams.get('player') === 'true';
    const paramRoom = searchParams.get('room');

    if (mode === 'host') {
      setIsMobileMode(false);
      const hostCode = getHostRoomCode();
      setRoomCode(hostCode);
      return;
    }

    const userAgent = navigator.userAgent || '';
    
    // Explicit Smart TV detection (Android TV, FireTV, Tizen, webOS TV, Apple TV, Chromecast, Roku, etc.)
    const isSmartTV = /SmartTV|Smart-TV|AppleTV|GoogleTV|Android.*TV|HbbTV|NetCast|Viera|BRAVIA|Roku|AFTT|AFTM|AFTB|FireTV|POV_TV|Hisense|Tizen|web0s|webOS/i.test(userAgent) &&
      !/iPhone|iPod|Mobile Safari|SamsungBrowser.*Mobile/i.test(userAgent);

    // Explicit mobile phone user agent detection (excluding TVs and tablets on large displays)
    const isMobilePhoneUA = /iPhone|iPod|Android.*Mobile|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);
    
    const isLargeViewport = window.innerWidth >= 1024;
    const isSmallScreen = window.innerWidth < 768;

    // A device is a mobile player IF:
    // 1. Explicitly requested via query parameter (?mode=player, ?player=true, ?connect=qr, ?room=...)
    // 2. OR is a physical mobile phone viewport (< 768px wide)
    // 3. OR is a mobile phone UA AND NOT a large screen / Smart TV
    const shouldBePlayer = 
      mode === 'player' || 
      isPlayerParam || 
      connect === 'qr' ||
      connect === 'live' ||
      (paramRoom && !isLargeViewport) ||
      (!isSmartTV && !isLargeViewport && (isMobilePhoneUA || isSmallScreen));

    if (shouldBePlayer) {
      setIsMobileMode(true);

      const targetRoom = paramRoom || getPlayerRoomCode();
      setRoomCode(targetRoom);

      // Check if user connected via scanning QR code (URL param or active session)
      if (connect === 'qr' || connect === 'live') {
        try {
          sessionStorage.setItem('connected_via_qr', 'true');
          if (targetRoom) {
            sessionStorage.setItem('player_room_code', targetRoom);
          }
        } catch (e) {}
        setHasScannedQR(true);
      } else {
        const sessionConnected = typeof window !== 'undefined' && sessionStorage.getItem('connected_via_qr') === 'true';
        setHasScannedQR(sessionConnected);
      }
    } else {
      const hostCode = getHostRoomCode();
      setRoomCode(hostCode);
    }
  }, []);

  const handleScanSuccess = useCallback((decodedUrl: string) => {
    try {
      sessionStorage.setItem('connected_via_qr', 'true');
      // If the scanned URL contains a room parameter, extract it
      if (decodedUrl.includes('room=')) {
        const urlObj = new URL(decodedUrl, window.location.origin);
        const scannedRoom = urlObj.searchParams.get('room');
        if (scannedRoom) {
          sessionStorage.setItem('player_room_code', scannedRoom);
          setRoomCode(scannedRoom);
        }
      }
    } catch (e) {}
    setShowScanner(false);
    setHasScannedQR(true);
  }, []);

  if (isMobileMode) {
    if (!hasScannedQR) {
      return (
        <div className="h-screen w-screen bg-black text-white flex flex-col items-center justify-between p-6 select-none text-center relative overflow-hidden">
          {/* Ambient Orange Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-orange-600/15 rounded-full blur-[100px] pointer-events-none" />

          <div className="pt-4 z-10">
            <Smartphone className="w-10 h-10 text-orange-500 mx-auto mb-2 animate-bounce" />
          </div>

          <div className="my-auto max-w-sm space-y-6 z-10 w-full">
            {/* Clickable QR Code / Scanner Launcher Icon */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowScanner(true)}
              id="open-qr-scanner-button"
              className="w-28 h-28 rounded-3xl bg-neutral-900 border-2 border-orange-500/90 mx-auto flex flex-col items-center justify-center shadow-[0_0_40px_rgba(249,115,22,0.4)] hover:shadow-[0_0_50px_rgba(249,115,22,0.7)] hover:border-orange-400 transition-all cursor-pointer group"
              title="Click to Open Camera Scanner"
            >
              <QrCode className="w-14 h-14 text-orange-500 group-hover:scale-110 transition-transform" />
              <span className="text-[11px] text-orange-400 font-bold uppercase tracking-wider mt-1 flex items-center gap-1">
                <Camera className="w-3 h-3" /> Tap to Scan
              </span>
            </motion.button>

            <div className="space-y-3">
              <h1 className="text-[32px] md:text-[38px] font-extrabold text-white leading-tight">
                Scan To Connect
              </h1>
              <p className="text-[18px] md:text-[20px] text-neutral-300 font-semibold leading-relaxed">
                Scan the QR code displayed on the Big Screen with your phone's camera to join the live game.
              </p>
            </div>
          </div>

          <div className="h-6" />

          {/* Modal Camera Scanner */}
          <AnimatePresence>
            {showScanner && (
              <CameraQrScanner
                onScanSuccess={handleScanSuccess}
                onClose={() => setShowScanner(false)}
              />
            )}
          </AnimatePresence>
        </div>
      );
    }

    return <MobilePlayerController roomCode={roomCode || undefined} />;
  }

  return <BigScreenHost roomCode={roomCode || undefined} />;
}


