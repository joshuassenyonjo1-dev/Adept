import React, { useState, useEffect, useCallback } from 'react';
import { QrCode, Smartphone, Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BigScreenHost } from './components/BigScreenHost';
import { MobilePlayerController } from './components/MobilePlayerController';
import { CameraQrScanner } from './components/CameraQrScanner';
import { getHostRoomCode, getPlayerRoomCode } from './utils/roomCode';

export default function App() {
  const [isMobileMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const searchParams = new URLSearchParams(window.location.search);
    const mode = searchParams.get('mode');
    return mode === 'player' || searchParams.get('player') === 'true';
  });

  const [roomCode] = useState<string>(() => {
    if (typeof window === 'undefined') return 'MAIN';
    const searchParams = new URLSearchParams(window.location.search);
    const mode = searchParams.get('mode');
    const paramRoom = searchParams.get('room');
    const isPlayerParam = mode === 'player' || searchParams.get('player') === 'true';
    if (isPlayerParam) {
      return (paramRoom || getPlayerRoomCode() || 'MAIN').toUpperCase();
    }
    return getHostRoomCode().toUpperCase();
  });

  if (isMobileMode) {
    return <MobilePlayerController roomCode={roomCode} />;
  }

  return <BigScreenHost roomCode={roomCode} />;
}


