import { Reveal } from "@/components/Reveal";

// Só recursos confirmados no código (storefront, backend e painel).
// "novo: true" mostra o selo "Novo". Para tirar o selo, apague o campo.
type Feature = { text: string; novo?: boolean; nota?: boolean };

const FEATURE_GROUPS: { title: string; items: Feature[] }[] = [
  {
    title: "Para o seu cliente",
    items: [
      { text: "Cardápio digital com nome, logo e cores da sua loja" },
      { text: "Cliente tira ingredientes e escolhe adicionais" },
      { text: "Cardápio de pizza com tamanhos, sabores e borda" },
      { text: "Notificação no celular quando o status do pedido muda" },
      { text: "App instalável (PWA) com o nome e a logo da loja" },
      { text: "Programa de fidelidade com pontos por pedido" },
      { text: "Pix com a chave da loja ou pagamento na entrega" },
    ],
  },
  {
    title: "Para você, lojista",
    items: [
      { text: "Impressão da comanda em impressora térmica", novo: true, nota: true },
      { text: "Lançar pedidos de entrega e retirada pelo painel", novo: true },
      { text: "Modo escuro no painel", novo: true },
      { text: "Pedidos chegando no painel em segundos" },
      { text: "PDV por mesa, com impressão da conta" },
      { text: "Cadastre e atualize o cardápio por foto, com IA" },
    ],
  },
];

export function Pricing() {
  return (
    <section className="plans section" id="planos">
      <Reveal as="div" className="container narrow-heading">
        <span className="section-kicker">SEM RISCO PARA COMEÇAR</span>
        <h2>
          Uma mensalidade que cabe no <span>seu negócio.</span>
        </h2>
        <p>
          Experimente grátis por 30 dias com acesso completo à plataforma. Depois, você decide: continuar
          assinando ou seguir no plano gratuito, sem perder sua loja do ar.
        </p>
      </Reveal>

      <Reveal as="div" className="container pricing-card">
        <div>
          <span className="pricing-label">30 DIAS GRÁTIS, DEPOIS VOCÊ ESCOLHE</span>
          <h3>Alô Delivery</h3>
          <p>Para colocar seu delivery próprio no ar com uma experiência profissional.</p>
          <div className="feature-groups">
            {FEATURE_GROUPS.map((group) => (
              <div key={group.title}>
                <h4>{group.title}</h4>
                <ul>
                  {group.items.map((feature) => (
                    <li key={feature.text}>
                      ✓ {feature.text}
                      {feature.nota && <sup aria-label="veja a nota abaixo">**</sup>}
                      {feature.novo && <span className="badge-new">Novo</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="price-box">
          <small>Grátis por 30 dias, depois</small>
          <div>
            <strong>R$ 49,90</strong>
            <span>/mês</span>
          </div>
          <p>Não assinou? Sua loja continua no ar no plano gratuito.*</p>
          <a className="btn btn-primary" href="#contato">
            Quero começar grátis →
          </a>
        </div>
      </Reveal>
      <p className="price-note">
        * No plano gratuito ficam indisponíveis: logo, banner e favicon da loja, acompanhamento do status
        do pedido pelo cliente (e o aviso no celular), app instalável, novos pontos de fidelidade, PDV por
        mesa, lançar pedidos pelo painel e cadastro do cardápio com IA.
      </p>
      <p className="price-note">
        ** A impressão direta funciona no Edge ou Chrome, no computador, com impressora térmica que o
        Windows reconheça como porta serial (COM), como as Bluetooth pareadas no Windows.
      </p>
    </section>
  );
}
