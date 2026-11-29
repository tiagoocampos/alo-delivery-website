import { Reveal } from "@/components/Reveal";

// Só recursos confirmados no código (storefront, backend e painel).
const FEATURES = [
  "Cardápio digital com nome, logo e cores da sua loja",
  "Pedidos chegando no painel em segundos",
  "PDV por mesa para o balcão",
  "Cliente tira ingredientes e escolhe adicionais",
  "Cardápio de pizza com tamanhos, sabores e borda",
  "Cadastro do cardápio por foto, com IA",
  "Notificação no celular quando o status do pedido muda",
  "App instalável (PWA) com o nome e a logo da loja",
  "Programa de fidelidade com pontos por pedido",
  "Pix com a chave da loja ou pagamento na entrega",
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
          <ul>
            {FEATURES.map((feature) => (
              <li key={feature}>✓ {feature}</li>
            ))}
          </ul>
        </div>
        <div className="price-box">
          <small>Grátis por 30 dias, depois</small>
          <div>
            <strong>R$ 49,90</strong>
            <span>/mês</span>
          </div>
          <p>Não assinou? Sua loja continua no ar no plano gratuito.</p>
          <a className="btn btn-primary" href="#contato">
            Quero começar grátis →
          </a>
        </div>
      </Reveal>
      <p className="price-note">
        * No plano gratuito ficam indisponíveis: logo, banner e favicon da loja, acompanhamento do status
        do pedido pelo cliente (e o aviso no celular), app instalável, novos pontos de fidelidade, PDV por
        mesa e cadastro do cardápio com IA.
      </p>
    </section>
  );
}
