export function Footer() {
  return (
    <footer>
      <div className="container footer-top">
        <div className="footer-brand">
          <a className="brand" href="#inicio">
            {/* O rodapé é escuro nos dois temas: sempre a logo branca. */}
            <img className="alo-delivery-logo-white" src="/logo-white.png" alt="Alô Delivery" />
          </a>
          <p>Seu delivery. Mais simples. Mais lucrativo.</p>
          <small>Brasil</small>
        </div>
        <div className="footer-links">
          <div>
            <strong>Produto</strong>
            <a href="#recursos">Funcionalidades</a>
            <a href="#planos">Planos</a>
            <a href="#como-funciona">Como funciona</a>
          </div>
          <div>
            <strong>Empresa</strong>
            <a href="#segmentos">Segmentos</a>
            <a href="#contato">Contato</a>
            <a href="https://www.linkedin.com/in/tiagocamposdasilva" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="https://github.com/tiagoocampos" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Alô Delivery. Todos os direitos reservados.</span>
        <span>Feito no Brasil 💙</span>
      </div>
    </footer>
  );
}
