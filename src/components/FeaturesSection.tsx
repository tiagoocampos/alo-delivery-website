import Image from "next/image";

import { Reveal } from "@/components/Reveal";

// Só recursos confirmados no código do storefront, backend e painel.
const MINI_FEATURES = [
  {
    icon: "🧾",
    title: "O cliente monta o pedido",
    text: "Vê os ingredientes de cada lanche, tira o que não quer e escolhe adicionais. O pedido chega com o “SEM” em destaque.",
  },
  {
    icon: "🍕",
    title: "Cardápio de pizzaria",
    text: "Tamanhos com preço próprio, quantidade de sabores por tamanho e bordas.",
  },
  {
    icon: "⭐",
    title: "Programa de fidelidade",
    text: "O cliente ganha pontos a cada pedido entregue.",
  },
  {
    icon: "🔔",
    title: "Aviso no celular",
    text: "Notificação quando o status do pedido muda: em preparo, saiu para entrega, entregue.",
  },
  {
    icon: "📲",
    title: "App instalável da sua loja",
    text: "Seu cliente instala o cardápio como app (PWA), com o nome e a logo da sua loja.",
  },
  {
    icon: "🎨",
    title: "Tema com as cores da logo",
    text: "As cores do cardápio se ajustam automaticamente à logo da sua loja.",
  },
  {
    icon: "🧭",
    title: "Tutorial guiado",
    text: "Passo a passo na tela para o cliente fazer o primeiro pedido e para você configurar a loja.",
  },
  {
    icon: "🔑",
    title: "Pix com a chave da loja",
    text: "No checkout, o cliente vê a chave Pix da loja para pagar. Também dá para pagar na entrega.",
  },
];

export function FeaturesSection() {
  return (
    <section className="features section" id="recursos">
      <Reveal as="div" className="container feature-intro">
        <div>
          <span className="section-kicker">TUDO EM UM SÓ LUGAR</span>
          <h2>
            Uma plataforma para <span>vender, organizar e crescer.</span>
          </h2>
        </div>
        <p>Do primeiro clique ao pedido entregue, o Alô Delivery acompanha a rotina do seu negócio.</p>
      </Reveal>

      <div className="container feature-grid">
        <Reveal as="article" className="feature-card feature-large">
          <div className="feature-copy">
            <span className="feature-number">01</span>
            <h3>
              Seu próprio
              <br />
              cardápio digital
            </h3>
            <p>Uma loja online com o nome, a logo e as cores da sua empresa, pronta para seus clientes comprarem pelo celular.</p>
            <a href="#contato">Quero meu cardápio →</a>
          </div>
          {/* Prints reais das lojas de demonstração (refaça com scripts/capturar-prints.mjs). */}
          <div className="showcase-phones">
            <div className="phone-card showcase-phone showcase-back">
              <div className="phone-notch"></div>
              <Image
                src="/demo/pizzaria.webp"
                width={780}
                height={1688}
                sizes="200px"
                loading="lazy"
                alt="Loja de demonstração de pizzaria no celular, com cores e logo próprios"
              />
            </div>
            <div className="phone-card showcase-phone showcase-front">
              <div className="phone-notch"></div>
              <Image
                src="/demo/hamburgueria.webp"
                width={780}
                height={1688}
                sizes="220px"
                loading="lazy"
                alt="Loja de demonstração Alô Burger no celular, com logo, banner e cardápio"
              />
            </div>
          </div>
        </Reveal>

        <Reveal as="article" className="feature-card">
          <span className="feature-number">02</span>
          <div className="feature-symbol">▦</div>
          <h3>Pedidos chegando no painel em segundos</h3>
          <p>Acompanhe cada pedido: recebido, em preparo, saiu para entrega e entregue.</p>
          <div className="mini-kanban">
            <span>
              <i></i> Novos
            </span>
            <span>
              <i></i> Em preparo
            </span>
            <span>
              <i></i> Saiu para entrega
            </span>
          </div>
        </Reveal>

        <Reveal as="article" className="feature-card">
          <span className="feature-number">03</span>
          <div className="feature-symbol">▤</div>
          <h3>PDV por mesa no balcão</h3>
          <p>Abra a mesa, adicione os itens, feche a conta e receba. Tudo no mesmo painel do delivery.</p>
          <div className="customer-mini">
            <b>Mesa 4</b>
            <span>itens lançados no balcão</span>
            <strong>Fechar e receber</strong>
          </div>
        </Reveal>

        <Reveal as="article" className="feature-card feature-wide">
          <div>
            <span className="feature-number">04</span>
            <h3>Cadastre o cardápio com uma foto</h3>
            <p>
              Tire uma foto do cardápio (ou cole o texto) e a IA monta categorias, produtos e preços. Mudou o
              preço? Mande a foto nova para atualizar. Você revisa tudo antes de salvar.
            </p>
            <div className="chips">
              <span>📷 Foto do cardápio</span>
              <span>🏷️ Atualiza preços</span>
              <span>✅ Revisão antes de salvar</span>
            </div>
          </div>
          <div className="campaign-preview">
            <small>IMPORTAR COM IA · PLANO COMPLETO</small>
            <strong>Foto → cardápio</strong>
            <span>categorias, produtos, ingredientes e preços prontos para revisar</span>
            <div className="campaign-bar">
              <i></i>
            </div>
            <b>Nada é salvo antes da sua confirmação</b>
          </div>
        </Reveal>

        <Reveal as="article" className="feature-card feature-new">
          <span className="feature-number">05</span>
          <span className="badge-new">Novo</span>
          <div className="feature-symbol">🖨️</div>
          <h3>Comanda na impressora térmica</h3>
          <p>
            A comanda sai quando você inicia o preparo, com botão para reimprimir. No PDV, imprime a conta da
            mesa. Funciona no Edge ou Chrome, no computador.
          </p>
          <div className="ticket-mini" aria-hidden="true">
            <b>COMANDA · ENTREGA</b>
            <span>1x X-Salada</span>
            <span className="ticket-sem">SEM cebola</span>
            <span>1x Fritas</span>
          </div>
        </Reveal>

        <Reveal as="article" className="feature-card feature-new">
          <span className="feature-number">06</span>
          <span className="badge-new">Novo</span>
          <div className="feature-symbol">☎</div>
          <h3>Pedido por telefone? Lance no painel</h3>
          <p>
            Pedidos de entrega ou retirada que chegam por telefone ou WhatsApp entram no painel com a mesma
            montagem do cardápio: tirar ingredientes, adicionais e pizza.
          </p>
          <div className="chips">
            <span>📞 Telefone</span>
            <span>💬 WhatsApp</span>
            <span>🛵 Entrega</span>
            <span>🏃 Retirada</span>
          </div>
        </Reveal>
      </div>

      <ul className="container feature-mini-grid">
        {MINI_FEATURES.map((feature) => (
          <Reveal as="li" className="feature-mini" key={feature.title}>
            <span className="feature-mini-icon" aria-hidden="true">
              {feature.icon}
            </span>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
