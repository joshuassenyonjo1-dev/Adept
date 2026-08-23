/**
 * Helper to generate and parse short, easy-to-read room codes and random 4-character alphanumeric PINs.
 * E.g., "7492", "3819", "7K9A", "X4B8"
 */

export function generateGamePin(): string {
  const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  let pin = '';
  for (let i = 0; i < 4; i++) {
    pin += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return pin;
}

export function generateRoomCode(): string {
  // Generate a clean 4-digit code e.g. "4821"
  return Math.floor(1000 + Math.random() * 9000).toString();
}

export function getHostRoomCode(): string {
  if (typeof window === 'undefined') return 'MAIN';
  
  const searchParams = new URLSearchParams(window.location.search);
  const paramRoom = searchParams.get('room');
  if (paramRoom && paramRoom.trim()) {
    const cleaned = paramRoom.trim().toUpperCase();
    try {
      sessionStorage.setItem('host_room_code', cleaned);
    } catch (e) {}
    return cleaned;
  }

  // Check sessionStorage
  let stored = '';
  try {
    stored = sessionStorage.getItem('host_room_code') || '';
  } catch (e) {}

  if (stored && stored.trim()) {
    return stored.trim().toUpperCase();
  }

  // Create new unique room code
  const newCode = generateRoomCode();
  try {
    sessionStorage.setItem('host_room_code', newCode);
  } catch (e) {}

  // Update browser URL without reloading so the URL is bookmarkable and shareable
  try {
    const newUrl = new URL(window.location.href);
    newUrl.searchParams.set('room', newCode);
    window.history.replaceState({}, '', newUrl.toString());
  } catch (e) {}

  return newCode;
}

export function getPlayerRoomCode(): string {
  if (typeof window === 'undefined') return 'MAIN';

  const searchParams = new URLSearchParams(window.location.search);
  const paramRoom = searchParams.get('room');
  if (paramRoom && paramRoom.trim()) {
    const cleaned = paramRoom.trim().toUpperCase();
    try {
      sessionStorage.setItem('player_room_code', cleaned);
    } catch (e) {}
    return cleaned;
  }

  try {
    const stored = sessionStorage.getItem('player_room_code');
    if (stored && stored.trim()) {
      return stored.trim().toUpperCase();
    }
  } catch (e) {}

  return 'MAIN';
}
