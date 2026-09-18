import { Reveal } from "@/components/Reveal";

const FEATURES = [
  "Cardápio digital com a cara da sua loja",
  "Gestão de pedidos em tempo real",
  "Cardápio de pizza com tamanhos, sabores e borda",
  "Adicionais personalizados por produto",
  "Notificação automática do status do pedido",
  "App instalável (PWA) para seus clientes",
  "Pagamento via Pix direto no checkout",
  "Clientes e fidelização",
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
        * No plano gratuito, alguns recursos ficam indisponíveis, como personalização visual, notificação de
        status do pedido, app instalável e novos pontos de fidelidade.
      </p>
    </section>
  );
}
