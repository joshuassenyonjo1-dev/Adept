import React, { useState, useEffect, useCallback } from 'react';
import { QrCode, Smartphone, Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BigScreenHost } from './components/BigScreenHost';
import { MobilePlayerController } from './components/MobilePlayerController';
import { CameraQrScanner } from './components/CameraQrScanner';
import { getHostRoomCode, getPlayerRoomCode } from './utils/roomCode';

export default function App() {
  const [isMobileMode, setIsMobileMode] = useState<boolean>(false);
  const [roomCode, setRoomCode] = useState<string>('');

  useEffect(() => {
    // Definitive URL Routing:
    // 1. Scanning the QR code embeds ?mode=player (and the room code) -> Opens Mobile Player.
    // 2. Base link (https://adept-gy7c.onrender.com) or any link without ?mode=player -> Opens Big Screen Host.
    const searchParams = new URLSearchParams(window.location.search);
    const mode = searchParams.get('mode');
    const paramRoom = searchParams.get('room');
    const isPlayerParam = mode === 'player' || searchParams.get('player') === 'true';

    if (isPlayerParam) {
      setIsMobileMode(true);
      const targetRoom = paramRoom || getPlayerRoomCode();
      setRoomCode(targetRoom);
    } else {
      setIsMobileMode(false);
      const hostCode = getHostRoomCode();
      setRoomCode(hostCode);
    }
  }, []);

  if (isMobileMode) {
    return <MobilePlayerController roomCode={roomCode || undefined} />;
  }

  return <BigScreenHost roomCode={roomCode || undefined} />;
}


