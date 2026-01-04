import { useEffect, useState } from "react";

export default function App() {
  const [status, setStatus] = useState("Cargando app");

  useEffect(() => {
    const isIframe = window.top !== window.self;

    if (!isIframe) {
      setStatus("No embebido. Esperando Admin de Tiendanube.");
      return;
    }

    setStatus("Embebido en iframe");
  }, []);

  return (
    <div style={{ fontFamily: "system-ui", padding: 24 }}>
      <h1>InfoGalatec - App Tiendanube</h1>
      <p>{status}</p>
    </div>
  );
}
