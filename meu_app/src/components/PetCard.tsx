type Pet = {
  id: number;
  nome: string;
  tipo: string;
  img: string;
  descricao: string;
};

type PetCardProps = {
  pet: Pet;
};

function PetCard({ pet }: PetCardProps) {
  return (
    <div className="pet-card">
      <img src={pet.img} alt={pet.nome} />
      <h3>{pet.nome}</h3>
      <p>{pet.descricao}</p>
      <span className="tipo">{pet.tipo}</span>
      <button>Agendar Visita</button>
    </div>
  );
}

export default PetCard;