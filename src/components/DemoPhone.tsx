"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent, ReactNode } from "react";

import { DemoModal } from "@/components/DemoModal";
import { DemoScreen } from "@/components/DemoScreen";
import { DemoTabs } from "@/components/DemoTabs";
import { DEMO_STORES, demoStoreUrl, type DemoSlug } from "@/lib/site";

type DemoPhoneProps = {
  // Cartaz leve (celular desenhado em CSS) mostrado antes do iframe carregar.
  poster: ReactNode;
};

const ExpandIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
  </svg>
);

export function DemoPhone({ poster }: DemoPhoneProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  const [slug, setSlug] = useState<DemoSlug>(DEMO_STORES[0].slug);
  const [active, setActive] = useState(false); // iframe do Hero liberado?
  const [ready, setReady] = useState(false); // iframe do Hero carregou?
  const [interacted, setInteracted] = useState(false); // esconde a dica de toque
  const [modalOpen, setModalOpen] = useState(false);
  // No toque, o iframe só recebe a rolagem depois de um toque explícito,
  // para a página não ficar "presa" dentro da demonstração.
  const [touchUnlocked, setTouchUnlocked] = useState(false);

  const src = demoStoreUrl(slug);
  // Um iframe por vez: com o modal aberto, o do Hero sai e fica o cartaz.
  const showIframe = active && !modalOpen;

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

  // Clique dentro do iframe não chega a esta página; mas a janela perde o
  // foco para ele. É assim que sabemos que o visitante começou a usar.
  useEffect(() => {
    if (interacted) return;
    const onBlur = () => {
      if (document.activeElement?.tagName === "IFRAME") setInteracted(true);
    };
    window.addEventListener("blur", onBlur);
    return () => window.removeEventListener("blur", onBlur);
  }, [interacted]);

  const activate = () => {
    if (!active) setActive(true);
  };

  const selectSlug = (next: DemoSlug) => {
    if (next === slug) return;
    setSlug(next);
    setReady(false);
    setActive(true);
  };

  const openModal = (event: MouseEvent<HTMLButtonElement>) => {
    openerRef.current = event.currentTarget;
    setInteracted(true);
    setReady(false);
    setModalOpen(true);
  };

  const closeModal = (goToContact: boolean) => {
    setModalOpen(false);
    if (goToContact) {
      // Espera o modal sair (e a rolagem destravar) para descer até o formulário.
      requestAnimationFrame(() => {
        document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" });
        history.replaceState(null, "", "#contato");
      });
    } else {
      openerRef.current?.focus();
    }
  };

  return (
    <div
      ref={rootRef}
      className="demo-phone"
      onPointerEnter={activate}
      onTouchStart={() => {
        activate();
        setInteracted(true);
      }}
      onFocus={activate}
    >
      <span className="demo-live">
        <i className="live-dot" aria-hidden="true"></i>
        Demonstração ao vivo, experimente
      </span>

      <p className="demo-hint">
        Faça um pedido de teste: escolha um item, tire ingredientes e finalize. É assim que seu cliente vê.
      </p>

      <DemoTabs slug={slug} onSelect={selectSlug} idPrefix="hero" panelId="demo-panel" />

      <div className="demo-phone-frame" onPointerEnter={() => setInteracted(true)}>
        <div
          id="demo-panel"
          role="tabpanel"
          aria-labelledby={`hero-tab-${slug}`}
          className="phone-card demo-phone-card"
        >
          <div className="phone-notch"></div>

          <div className="demo-screen">
            <div className="demo-poster" aria-hidden={ready ? true : undefined}>
              {poster}
            </div>

            {showIframe && (
              <DemoScreen key={src} src={src} iframeClassName="demo-iframe" onReady={() => setReady(true)} />
            )}

            {!active && (
              <div className="demo-overlay">
                <button type="button" className="btn btn-primary" onClick={activate}>
                  Experimentar o cardápio
                </button>
              </div>
            )}

            {modalOpen && (
              <div className="demo-overlay">
                <span className="demo-loading">Aberta em tela cheia</span>
              </div>
            )}

            {!interacted && !modalOpen && (
              <span className="demo-tap-hint" aria-hidden="true">
                <i></i>
              </span>
            )}

            {ready && showIframe && !touchUnlocked && (
              <button
                type="button"
                className="demo-touch-lock"
                onClick={() => {
                  setTouchUnlocked(true);
                  setInteracted(true);
                }}
              >
                <span>👆 Toque para usar a loja</span>
              </button>
            )}
          </div>
        </div>

        <button
          type="button"
          className="demo-expand-icon"
          aria-label="Abrir demonstração em tela cheia"
          title="Abrir em tela cheia"
          onClick={openModal}
        >
          <ExpandIcon />
        </button>
      </div>

      <div className="demo-actions">
        <button type="button" className="demo-fullscreen-btn" onClick={openModal}>
          <ExpandIcon />
          Abrir em tela cheia
        </button>

        {ready && showIframe && touchUnlocked && (
          <button type="button" className="demo-touch-release" onClick={() => setTouchUnlocked(false)}>
            Voltar a rolar a página
          </button>
        )}
      </div>

      {modalOpen && <DemoModal slug={slug} onSelect={selectSlug} onClose={closeModal} />}
    </div>
  );
}
