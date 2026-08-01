"use client";

import { useEffect, useRef } from "react";

const SHAKE_THRESHOLD = 18;
const SHAKE_COOLDOWN_MS = 1500;

/**
 * Fires onShake when the device is shaken (mobile only).
 * Requires DeviceMotion permission on iOS 13+, so callers should
 * gate the initial request behind a user gesture (e.g. a tap).
 */
export function useShake(onShake: () => void) {
  const lastShake = useRef(0);
  const lastAccel = useRef({ x: 0, y: 0, z: 0 });

  useEffect(() => {
    function handleMotion(e: DeviceMotionEvent) {
      const acc = e.accelerationIncludingGravity;
      if (!acc || acc.x === null || acc.y === null || acc.z === null) return;

      const delta =
        Math.abs(acc.x - lastAccel.current.x) +
        Math.abs(acc.y - lastAccel.current.y) +
        Math.abs(acc.z - lastAccel.current.z);

      lastAccel.current = { x: acc.x, y: acc.y, z: acc.z };

      const now = Date.now();
      if (delta > SHAKE_THRESHOLD && now - lastShake.current > SHAKE_COOLDOWN_MS) {
        lastShake.current = now;
        onShake();
      }
    }

    window.addEventListener("devicemotion", handleMotion);
    return () => window.removeEventListener("devicemotion", handleMotion);
  }, [onShake]);
}

/** Call from a click handler to request iOS motion permission. */
export async function requestShakePermission(): Promise<boolean> {
  const DeviceMotionEventAny = DeviceMotionEvent as unknown as {
    requestPermission?: () => Promise<"granted" | "denied">;
  };
  if (typeof DeviceMotionEventAny.requestPermission === "function") {
    const result = await DeviceMotionEventAny.requestPermission();
    return result === "granted";
  }
  return true;
}
