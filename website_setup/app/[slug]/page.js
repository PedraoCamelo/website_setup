// app/[slug]/page.js
import Link from 'next/link';

// Lista de destinos conhecidos (você pode expandir ou até buscar de um CMS)
const pages = {
  pokemon: {
    title: '🐾 Pokémon',
    content: 'Bem-vindo ao mundo Pokémon! Aqui você encontra informações sobre seus monstrinhos favoritos.'
  },
  filmes: {
    title: '🎬 Filmes',
    content: 'Lista dos melhores filmes de ficção científica.'
  }
};

export default async function SlugPage({ params }) {
  const { slug } = await params;
  const data = pages[slug];

  return (
    <main style={{
      background: '#0a0a0a', minHeight: '100vh', color: '#ddd',
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      fontFamily: 'monospace', padding: '2rem'
    }}>
      <div style={{
        maxWidth: '600px', background: '#111', border: '1px solid #0f0',
        padding: '2rem', borderRadius: '5px'
      }}>
        {data ? (
          <>
            <h2 style={{ color: '#0f0' }}>{data.title}</h2>
            <p>{data.content}</p>
          </>
        ) : (
          <>
            <h2 style={{ color: '#0f0' }}>❓ Página não encontrada</h2>
            <p>Nenhum destino para "{slug}".</p>
          </>
        )}
        <Link href="/" style={{ color: '#0f0', textDecoration: 'underline' }}>
          ← voltar
        </Link>
      </div>
    </main>
  );
}