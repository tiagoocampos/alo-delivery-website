"use client";

import { useEffect, useRef } from "react";

import { DemoScreen } from "@/components/DemoScreen";
import { DemoTabs } from "@/components/DemoTabs";
import { demoStoreUrl, whatsappLink, type DemoSlug } from "@/lib/site";

type DemoModalProps = {
  slug: DemoSlug;
  onSelect: (slug: DemoSlug) => void;
  // goToContact: fechou pelo "Quero uma loja assim".
  onClose: (goToContact: boolean) => void;
};

// Demonstração em tela cheia com <dialog>: showModal() já cuida do fundo
// bloqueado, do foco preso dentro e do Esc para fechar.
// Só é montado depois do clique em "Abrir em tela cheia".
export function DemoModal({ slug, onSelect, onClose }: DemoModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const goToContactRef = useRef(false);
  const src = demoStoreUrl(slug);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    // Trava a rolagem da página atrás (inclusive no iOS).
    document.documentElement.classList.add("modal-open");
    return () => document.documentElement.classList.remove("modal-open");
  }, []);

  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      className="demo-modal"
      aria-label="Demonstração da loja em tela cheia"
      onClose={() => onClose(goToContactRef.current)}
    >
      <div className="demo-modal-layout">
        <div className="demo-modal-bar">
          <button type="button" className="demo-modal-close" onClick={close}>
            <span aria-hidden="true">✕</span> Fechar
          </button>
          <DemoTabs slug={slug} onSelect={onSelect} idPrefix="modal" panelId="demo-modal-panel" />
        </div>

        <div
          id="demo-modal-panel"
          role="tabpanel"
          aria-labelledby={`modal-tab-${slug}`}
          className="demo-modal-phone"
        >
          <DemoScreen key={src} src={src} iframeClassName="demo-modal-iframe" />
        </div>

        <div className="demo-modal-side">
          <span className="demo-live">
            <i className="live-dot" aria-hidden="true"></i>
            Demonstração ao vivo
          </span>
          <p>Você está vendo a loja como o cliente vê no celular. Monte um pedido até o final.</p>
          <a
            className="btn btn-primary"
            href="#contato"
            onClick={(event) => {
              event.preventDefault();
              goToContactRef.current = true;
              close();
            }}
          >
            Quero uma loja assim →
          </a>
          <a
            className="btn btn-primary btn-whatsapp"
            href={whatsappLink()}
            target="_blank"
            rel="noopener"
          >
            Falar no WhatsApp ↗
          </a>
        </div>
      </div>
    </dialog>
  );
}
