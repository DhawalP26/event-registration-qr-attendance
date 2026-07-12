import { Html5QrcodeScanner } from "html5-qrcode";
import { useEffect } from "react";

export function QRScanner({ onScan }: { onScan: (value: string) => void }) {
  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      "qr-scanner",
      {
        fps: 10,
        qrbox: { width: 250, height: 250 }
      },
      false
    );

    scanner.render(
      (decodedText) => {
        const token = decodedText.includes("token=")
          ? new URL(decodedText).searchParams.get("token") ?? decodedText
          : decodedText;
        onScan(token);
      },
      () => {}
    );

    return () => {
      scanner.clear().catch(() => undefined);
    };
  }, [onScan]);

  return <div id="qr-scanner" className="overflow-hidden rounded-lg border border-slate-200 bg-white p-3" />;
}
