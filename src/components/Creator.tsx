import Image from "next/image";

import { Reveal } from "@/components/Reveal";
import { whatsappLink } from "@/lib/site";

// Seção "Quem está por trás": mostra quem criou o sistema e leva ao WhatsApp.
// A foto (public/criador.webp) é quadrada; o CSS deixa redonda.
export function Creator() {
  return (
    <section className="creator section" id="quem-somos">
      <Reveal as="div" className="container creator-card">
        <Image
          src="/criador.webp"
          alt="Tiago, criador do Alô Delivery"
          width={400}
          height={400}
          loading="lazy"
          className="creator-photo"
        />

        <div>
          <span className="section-kicker">QUEM ESTÁ POR TRÁS</span>
          <h2>
            Você fala direto com <span>quem criou o sistema.</span>
          </h2>
          <p>
            Eu sou o Tiago, desenvolvedor do Alô Delivery. Criei o sistema para que pequenos negócios de
            delivery tenham um cardápio próprio e um painel simples de usar. Se você tiver uma dúvida ou
            precisar de ajuda, fala direto comigo.
          </p>
          <a
            className="btn btn-primary btn-whatsapp"
            href={whatsappLink("Olá, Tiago! Vim pela página do Alô Delivery e quero tirar uma dúvida.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Falar direto no WhatsApp ↗
          </a>
        </div>
      </Reveal>
    </section>
  );
}
