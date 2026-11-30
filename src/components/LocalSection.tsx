import { Reveal } from "@/components/Reveal";

export function LocalSection() {
  return (
    <section className="local section">
      <Reveal as="div" className="container local-card">
        <div>
          <span className="section-kicker">Feito no Brasil</span>
          <h2>
            Tecnologia simples para o seu <span>delivery crescer.</span>
          </h2>
          <p>
            O Alô Delivery nasceu para tornar a tecnologia acessível a quem empreende com delivery, em
            qualquer cidade do Brasil.
          </p>
        </div>
        <div className="local-badge">
          <strong>Brasil</strong>
          <span>100% ONLINE</span>
          <i>•</i>
          <small>feito para crescer com a sua loja</small>
        </div>
      </Reveal>
    </section>
  );
}
