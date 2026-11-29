"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";

import { DEMO_STORES, demoStoreUrl, type DemoSlug } from "@/lib/site";

// Sem onLoad nesse prazo, consideramos que a demonstração não abriu aqui.
const LOAD_TIMEOUT_MS = 8000;

type Status = "loading" | "ready" | "failed";

type DemoPhoneProps = {
  // Cartaz leve (celular desenhado em CSS) mostrado antes do iframe carregar.
  poster: ReactNode;
};

export function DemoPhone({ poster }: DemoPhoneProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [slug, setSlug] = useState<DemoSlug>(DEMO_STORES[0].slug);
  const [active, setActive] = useState(false); // iframe montado?
  const [status, setStatus] = useState<Status>("loading");
  const [attempt, setAttempt] = useState(0);
  // No toque, o iframe só recebe a rolagem depois de um toque explícito,
  // para a página não ficar "presa" dentro da demonstração.
  const [touchUnlocked, setTouchUnlocked] = useState(false);

  const src = demoStoreUrl(slug);

  // Carrega sozinho só depois do load da página e quando o celular está
  // perto da tela. Até lá, nenhum byte do storefront é baixado.
  useEffect(() => {
    if (active) return;
    const el = rootRef.current;
    if (!el) return;

    let pageLoaded = document.readyState === "complete";
    let nearViewport = false;
    const tryActivate = () => {
      if (pageLoaded && nearViewport) setActive(true);
    };
    const onLoad = () => {
      pageLoaded = true;
      tryActivate();
    };

    if (!pageLoaded) window.addEventListener("load", onLoad, { once: true });
    const observer = new IntersectionObserver(
      ([entry]) => {
        nearViewport = entry.isIntersecting;
        tryActivate();
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);

    return () => {
      window.removeEventListener("load", onLoad);
      observer.disconnect();
    };
  }, [active]);

  // O evento onError de iframe não é confiável: usamos um prazo.
  useEffect(() => {
    if (!active || status !== "loading") return;
    const timer = window.setTimeout(() => setStatus("failed"), LOAD_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, [active, status, slug, attempt]);

  const activate = () => {
    if (!active) setActive(true);
  };

  const selectSlug = (next: DemoSlug) => {
    if (next === slug && active) return;
    setSlug(next);
    setStatus("loading");
    setActive(true);
  };

  const retry = () => {
    setStatus("loading");
    setAttempt((n) => n + 1);
    setActive(true);
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = DEMO_STORES.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    if (event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = last;
    if (next === null) return;

    event.preventDefault();
    tabRefs.current[next]?.focus();
    selectSlug(DEMO_STORES[next].slug);
  };

  const showIframe = active && status !== "failed";

  return (
    <div
      ref={rootRef}
      className="demo-phone"
      onPointerEnter={activate}
      onTouchStart={activate}
      onFocus={activate}
    >
      <div className="demo-tabs" role="tablist" aria-label="Escolha a loja de demonstração">
        {DEMO_STORES.map((store, index) => (
          <button
            key={store.slug}
            ref={(node) => {
              tabRefs.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`demo-tab-${store.slug}`}
            aria-selected={slug === store.slug}
            aria-controls="demo-panel"
            tabIndex={slug === store.slug ? 0 : -1}
            className="demo-tab"
            onClick={() => selectSlug(store.slug)}
            onKeyDown={(event) => onTabKeyDown(event, index)}
          >
            {store.label}
          </button>
        ))}
      </div>

      <div
        id="demo-panel"
        role="tabpanel"
        aria-labelledby={`demo-tab-${slug}`}
        className={`phone-card demo-phone-card${touchUnlocked ? " is-unlocked" : ""}`}
      >
        <div className="phone-notch"></div>

        <div className="demo-screen">
          <div className="demo-poster" aria-hidden={status === "ready" ? true : undefined}>
            {poster}
          </div>

          {showIframe && (
            <iframe
              key={`${slug}-${attempt}`}
              className={`demo-iframe${status === "ready" ? " is-ready" : ""}`}
              src={src}
              title="Demonstração do cardápio digital do Alô Delivery"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              onLoad={() => setStatus("ready")}
            />
          )}

          {status !== "ready" && (
            <div className={`demo-overlay${status === "failed" ? " is-failed" : ""}`}>
              {status === "failed" ? (
                <>
                  <p>Não conseguimos abrir a demonstração aqui.</p>
                  <a className="btn btn-primary" href={src} target="_blank" rel="noopener">
                    Abrir demonstração em nova aba ↗
                  </a>
                  <button type="button" className="demo-retry" onClick={retry}>
                    Tentar de novo
                  </button>
                </>
              ) : (
                <button type="button" className="btn btn-primary" onClick={activate} disabled={active}>
                  {active ? "Abrindo a loja demo…" : "Experimentar o cardápio"}
                </button>
              )}
            </div>
          )}

          {status === "ready" && !touchUnlocked && (
            <button
              type="button"
              className="demo-touch-lock"
              onClick={() => setTouchUnlocked(true)}
            >
              <span>Toque para experimentar</span>
            </button>
          )}
        </div>
      </div>

      <p className="demo-hint">
        Experimente de verdade: monte um lanche, tire ingredientes e finalize. É assim que seu cliente vê.
      </p>

      {status === "ready" && touchUnlocked && (
        <button type="button" className="demo-touch-release" onClick={() => setTouchUnlocked(false)}>
          Voltar a rolar a página
        </button>
      )}
    </div>
  );
}
