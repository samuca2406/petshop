type Servico = {
  titulo: string;
  preco: string;
};

function Services() {
  const servicos: Servico[] = [
    { titulo: '🛁 Banho & Tosa', preco: 'R$ 80' },
    { titulo: '💉 Vacina', preco: 'R$ 120' },
    { titulo: '🐾 Hotelzinho', preco: 'R$ 50/dia' },
    { titulo: '✂️ Corte de Unhas', preco: 'R$ 30' },
    { titulo: '🦷 Limpeza de Dentes', preco: 'R$ 90' },
    { titulo: '🩺 Consulta Veterinária', preco: 'R$ 150' }
  ];

  function handleAgendar(servico: string) {
    alert(`Você escolheu: ${servico}`);
  }

  return (
    <div className="services">
      <h2>Nossos Serviços</h2>

      <div className="services-grid">
        {servicos.map((servico, index) => (
          <div key={index} className="service-card">
            <h3>{servico.titulo}</h3>
            <p className="preco">{servico.preco}</p>

            <button
              onClick={() => handleAgendar(servico.titulo)}
              className="btn-agendar"
            >
              Agendar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;