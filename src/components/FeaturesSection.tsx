import { Reveal } from "@/components/Reveal";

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
            <p>Uma loja online com a identidade da sua empresa, pronta para seus clientes comprarem pelo celular.</p>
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
          <h3>Gestão de pedidos</h3>
          <p>Acompanhe pedidos novos, em preparo, saiu para entrega e concluídos.</p>
          <div className="mini-kanban">
            <span>
              <i></i> 4 novos
            </span>
            <span>
              <i></i> 7 preparo
            </span>
            <span>
              <i></i> 5 entrega
            </span>
          </div>
        </Reveal>

        <Reveal as="article" className="feature-card">
          <span className="feature-number">03</span>
          <div className="feature-symbol">◎</div>
          <h3>Clientes e fidelização</h3>
          <p>Conheça quem compra de você e crie ações para trazer seus clientes de volta.</p>
          <div className="customer-mini">
            <b>+ 24</b>
            <span>novos clientes</span>
            <strong>este mês</strong>
          </div>
        </Reveal>

        <Reveal as="article" className="feature-card feature-wide">
          <div>
            <span className="feature-number">04</span>
            <h3>Pagamento Pix sem complicação</h3>
            <p>No checkout, a chave Pix da loja aparece na hora certa — o cliente copia, paga e acompanha a confirmação.</p>
            <div className="chips">
              <span>🔑 Chave Pix</span>
              <span>🛵 Na entrega</span>
              <span>🔔 Status automático</span>
              <span>📲 App instalável</span>
            </div>
          </div>
          <div className="campaign-preview">
            <small>PIX NO CHECKOUT</small>
            <strong>R$ 74,90</strong>
            <span>chave Pix da loja exibida direto na tela de pagamento</span>
            <div className="campaign-bar">
              <i></i>
            </div>
            <b>Aguardando confirmação da loja</b>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
