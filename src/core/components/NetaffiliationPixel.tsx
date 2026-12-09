"use client";

import { useEffect, useState } from "react";

export const NETAFF_KEY = "netaff-lead";

/**
 * Pixel de conversão Netaffiliation (Lead Image).
 * Lê o email e o id do evento guardados pelo formulário antes do redirecionamento.
 */
export function NetaffiliationPixel() {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(NETAFF_KEY);
      if (!raw) return;
      sessionStorage.removeItem(NETAFF_KEY); // evita contar a conversão duas vezes
      const { eventId, email } = JSON.parse(raw) as {
        eventId: string;
        email: string;
      };
      setSrc(
        `https://action.metaffiliation.com/trk.php?mclic=G513E051013&argann=${encodeURIComponent(
          eventId
        )}&altid=${encodeURIComponent(email)}`
      );
    } catch {
      /* sem dados, sem pixel */
    }
  }, []);

  if (!src) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} width={1} height={1} alt="" style={{ border: 0 }} />;
}
