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
          <div className="mock-menu">
            <div className="mock-top">
              <span>Alô Burger</span>
              <small>🛒 2</small>
            </div>
            <div className="mock-cover"></div>
            <div className="store-status">
              <span className="status-open">
                <i></i> Aberto agora
              </span>
              <span>· Abre às 08:00</span>
              <span>· Entrega grátis</span>
            </div>
            <div className="store-categories">
              <div className="category-card cat-burger">
                <span className="category-icon">🍔</span>
                <div className="category-info">
                  <strong>Hambúrgueres</strong>
                  <small>2 itens</small>
                </div>
              </div>
              <div className="category-card cat-pizza">
                <span className="category-icon">🍕</span>
                <div className="category-info">
                  <strong>Pizzas</strong>
                  <small>1 item</small>
                </div>
              </div>
            </div>
            <div className="menu-section-title">MAIS PEDIDOS</div>
            <div className="mock-food">
              <div className="product-photo">
                <div className="food-img">🍔</div>
                <span className="badge-tag">Mais pedido</span>
                <i className="add-btn">+</i>
              </div>
              <div>
                <b>Alô Bacon</b>
                <small>R$ 32,90</small>
              </div>
            </div>
            <div className="mock-food">
              <div className="product-photo">
                <div className="food-img fries">🍟</div>
                <i className="add-btn">+</i>
              </div>
              <div>
                <b>Fritas Cheddar</b>
                <small>R$ 19,90</small>
              </div>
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
