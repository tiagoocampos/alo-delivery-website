"use client";

import { useRef } from "react";
import type { KeyboardEvent } from "react";

import { DEMO_STORES, type DemoSlug } from "@/lib/site";

type DemoTabsProps = {
  slug: DemoSlug;
  onSelect: (slug: DemoSlug) => void;
  // Prefixo dos ids: o Hero e o modal têm cada um as suas abas.
  idPrefix: string;
  panelId: string;
};

// Abas Hamburgueria / Pizzaria, navegáveis por setas, Home e End.
export function DemoTabs({ slug, onSelect, idPrefix, panelId }: DemoTabsProps) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = DEMO_STORES.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    if (event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = last;
    if (next === null) return;

    event.preventDefault();
    tabRefs.current[next]?.focus();
    onSelect(DEMO_STORES[next].slug);
  };

  return (
    <div className="demo-tabs" role="tablist" aria-label="Escolha a loja de demonstração">
      {DEMO_STORES.map((store, index) => (
        <button
          key={store.slug}
          ref={(node) => {
            tabRefs.current[index] = node;
          }}
          type="button"
          role="tab"
          id={`${idPrefix}-tab-${store.slug}`}
          aria-selected={slug === store.slug}
          aria-controls={panelId}
          tabIndex={slug === store.slug ? 0 : -1}
          className="demo-tab"
          onClick={() => onSelect(store.slug)}
          onKeyDown={(event) => onKeyDown(event, index)}
        >
          {store.label}
        </button>
      ))}
    </div>
  );
}
