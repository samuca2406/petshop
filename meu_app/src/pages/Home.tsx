import PetCard from '../components/PetCard';

type Pet = {
  id: number;
  nome: string;
  tipo: string;
  img: string;
  descricao: string;
};

type HomeProps = {
  petType: string;
  setPetType: (type: string) => void;
};

const pets: Pet[] = [
  { id: 1, nome: 'Rex', tipo: 'cachorro', img: '/pets/rex.jpg', descricao: 'Golden Retriever fofinho!' },
  { id: 2, nome: 'Miau', tipo: 'gato', img: '/pets/miau.jpg', descricao: 'Siamês elegante' },
  { id: 3, nome: 'Luna', tipo: 'cachorro', img: '/pets/luna.jpg', descricao: 'Pastor Alemão protetora' }
];

function Home({ petType, setPetType }: HomeProps) {
  const petsFiltrados =
    petType === 'todos'
      ? pets
      : pets.filter((p) => p.tipo === petType);

  return (
    <div className="home">
      <section className="hero">
        <h2>🐾 Bem-vindo ao PetLovers!</h2>
        <p>Cuidamos do seu melhor amigo com amor ❤️</p>
      </section>

      {/* Filtro */}
      <section className="filtro">
        <button
          onClick={() => setPetType('todos')}
          className={petType === 'todos' ? 'active' : ''}
        >
          Todos
        </button>

        <button
          onClick={() => setPetType('cachorro')}
          className={petType === 'cachorro' ? 'active' : ''}
        >
          🐶 Cachorros
        </button>

        <button
          onClick={() => setPetType('gato')}
          className={petType === 'gato' ? 'active' : ''}
        >
          🐱 Gatos
        </button>
      </section>

      {/* Lista de Pets */}
      <section className="pets-grid">
        {petsFiltrados.length > 0 ? (
          petsFiltrados.map((pet) => (
            <PetCard key={pet.id} pet={pet} />
          ))
        ) : (
          <p>Nenhum pet encontrado 😢</p>
        )}
      </section>
    </div>
  );
}

export default Home;