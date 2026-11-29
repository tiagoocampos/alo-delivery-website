"use client";

import { useEffect, useState } from "react";

// Sem onLoad nesse prazo, consideramos que a demonstração não abriu aqui
// (o evento onError de iframe não é confiável).
const LOAD_TIMEOUT_MS = 8000;

type Status = "loading" | "ready" | "failed";

type DemoScreenProps = {
  src: string;
  iframeClassName: string;
  onReady?: () => void;
};

// O iframe da loja demo com "carregando" e a alternativa de falha.
// Quem usa deve passar key={src}: trocar de loja começa do zero.
export function DemoScreen({ src, iframeClassName, onReady }: DemoScreenProps) {
  const [status, setStatus] = useState<Status>("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (status !== "loading") return;
    const timer = window.setTimeout(() => setStatus("failed"), LOAD_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, [status, attempt]);

  const retry = () => {
    setAttempt((n) => n + 1);
    setStatus("loading");
  };

  return (
    <>
      {status !== "failed" && (
        <iframe
          key={attempt}
          className={`${iframeClassName}${status === "ready" ? " is-ready" : ""}`}
          src={src}
          title="Demonstração do cardápio digital do Alô Delivery"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={() => {
            setStatus("ready");
            onReady?.();
          }}
        />
      )}

      {status === "loading" && (
        <div className="demo-overlay" aria-live="polite">
          <span className="demo-loading">Abrindo a loja demo…</span>
        </div>
      )}

      {status === "failed" && (
        <div className="demo-overlay is-failed" role="alert">
          <p>Não conseguimos abrir a demonstração aqui.</p>
          <a className="btn btn-primary" href={src} target="_blank" rel="noopener">
            Abrir em nova aba ↗
          </a>
          <button type="button" className="demo-retry" onClick={retry}>
            Tentar de novo
          </button>
        </div>
      )}
    </>
  );
}
