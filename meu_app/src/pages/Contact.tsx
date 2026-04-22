// pages/Contact.jsx
function Contact() {
  return (
    <div className="contact">
      <h2>📞 Fale Conosco</h2>
      
      <div className="contact-grid">
        <div className="contact-info">
          <h3> Onde estamos:</h3>
          <br />
          <p>Rua dos Pets, 123 - Centro</p>
          <p>São Paulo - SP</p>
          <br />
          <br />
          <h4>Contatos:</h4>
          <br />
          <p>WhatsApp: (11) 99999-9999</p>
          <p>Tel: (11) 3333-4444</p>
          <p>email@petlovers.com</p>
         <br />
        </div>
        
        <form className="contact-form">
          <h5>informe seu nome aqui:</h5>
          <input type="text" placeholder="Seu nome" />
          <br />
          <br />
           <h5>informe seu WhatsApp aqui:</h5>
          <input type="tel" placeholder="Seu WhatsApp" />
          <br /><br />
          <h5>Deseja falar Algo? se sim so mandar a seguir:</h5>
          <textarea placeholder="Sua mensagem"></textarea>
          <br /><br />
          <button type="submit">Enviar Mensagem</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;