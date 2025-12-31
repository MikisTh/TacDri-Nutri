import { useState, useMemo } from "react";

// Mock data de artigos (adicione/alterar livremente)
const ARTIGOS = [
  {
    id: 1,
    titulo: "Benefícios das fibras na alimentação",
    categoria: "saude",
    imagem: "https://via.placeholder.com/600x400.png?text=Fibras",
    texto: "As fibras ajudam no funcionamento do intestino e dão maior sensação de saciedade, podendo contribuir para melhores hábitos alimentares."
  },
  {
    id: 2,
    titulo: "Por que consumir mais frutas diariamente?",
    categoria: "frutas",
    imagem: "https://via.placeholder.com/600x400.png?text=Frutas",
    texto: "As frutas são fontes de vitaminas, minerais e compostos antioxidantes importantes para a saúde."
  },
  {
    id: 3,
    titulo: "Cálcio: importância para ossos e dentes",
    categoria: "saude",
    imagem: "https://via.placeholder.com/600x400.png?text=Calcio",
    texto: "O cálcio desempenha papel essencial na saúde óssea e muscular e deve fazer parte de uma alimentação equilibrada."
  },
  {
    id: 4,
    titulo: "Ferro: prevenindo anemia com alimentação",
    categoria: "carnes",
    imagem: "https://via.placeholder.com/600x400.png?text=Ferro",
    texto: "O ferro é um mineral essencial para o transporte de oxigênio no sangue e pode ser encontrado em carnes, leguminosas e vegetais verdes escuros."
  },
  {
    id: 5,
    titulo: "Vantagens do consumo de vegetais",
    categoria: "vegetais",
    imagem: "https://via.placeholder.com/600x400.png?text=Vegetais",
    texto: "Vegetais oferecem fibras, vitaminas e minerais importantes para manter o corpo saudável."
  },
  {
    id: 6,
    titulo: "Zinco e Magnésio: minerais essenciais",
    categoria: "saude",
    imagem: "https://via.placeholder.com/600x400.png?text=Minerais",
    texto: "Zinco e magnésio participam de diversas reações do organismo e são fundamentais para a saúde."
  }
];

export default function PortalNutricao() {
  const [temaEscuro, setTemaEscuro] = useState(false);
  const [pagina, setPagina] = useState("artigos");
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("todas");
  const [paginaAtual, setPaginaAtual] = useState(1);
  const [lightboxImg, setLightboxImg] = useState(null);

  const porPagina = 4;

  const artigosFiltrados = useMemo(() => {
    return ARTIGOS.filter((a) => {
      const correspondeBusca = a.titulo.toLowerCase().includes(busca.toLowerCase());
      const correspondeCategoria = categoria === "todas" || a.categoria === categoria;
      return correspondeBusca && correspondeCategoria;
    });
  }, [busca, categoria]);

  const totalPaginas = Math.max(1, Math.ceil(artigosFiltrados.length / porPagina));

  const artigosPaginados = useMemo(() => {
    const inicio = (paginaAtual - 1) * porPagina;
    return artigosFiltrados.slice(inicio, inicio + porPagina);
  }, [artigosFiltrados, paginaAtual]);

  function trocarTema() {
    setTemaEscuro((v) => !v);
  }

  function abrirLightbox(src) {
    setLightboxImg(src);
  }

  function fecharLightbox() {
    setLightboxImg(null);
  }

  return (
    <div className={temaEscuro ? "min-h-screen bg-gray-900 text-gray-100" : "min-h-screen bg-gray-100 text-gray-900"}>
      {/* HEADER */}
      <header className="p-6 shadow-sm bg-white/80 backdrop-blur dark:bg-gray-800/80">
        <h1 className="text-3xl font-bold flex items-center gap-2">🎵📸 Portal da Nutrição</h1>

        <div className="mt-4 flex flex-wrap gap-3 items-center">
          <input
            value={busca}
            onChange={(e) => { setBusca(e.target.value); setPaginaAtual(1); }}
            placeholder="Buscar artigos..."
            className="px-3 py-2 rounded-xl border w-60 bg-white dark:bg-gray-700"
          />

          <select
            value={categoria}
            onChange={(e) => { setCategoria(e.target.value); setPaginaAtual(1); }}
            className="px-3 py-2 rounded-xl border bg-white dark:bg-gray-700"
          >
            <option value="todas">Todas categorias</option>
            <option value="frutas">Frutas</option>
            <option value="vegetais">Legumes e Vegetais</option>
            <option value="carnes">Carnes</option>
            <option value="saude">Saúde</option>
          </select>

          <button
            onClick={trocarTema}
            className="px-4 py-2 rounded-2xl shadow bg-gradient-to-r from-indigo-500 to-sky-500 text-white hover:scale-[1.02] transition"
          >
            🌙 Alternar tema (Claro/Escuro)
          </button>
        </div>

        <nav className="mt-6 flex gap-3">
          <button onClick={() => setPagina("artigos")} className={`px-4 py-2 rounded-2xl shadow ${pagina === "artigos" ? "bg-indigo-500 text-white" : "bg-white dark:bg-gray-700"}`}>Artigos</button>
          <button onClick={() => setPagina("podcasts")} className={`px-4 py-2 rounded-2xl shadow ${pagina === "podcasts" ? "bg-indigo-500 text-white" : "bg-white dark:bg-gray-700"}`}>Podcasts</button>
          <button onClick={() => setPagina("videos")} className={`px-4 py-2 rounded-2xl shadow ${pagina === "videos" ? "bg-indigo-500 text-white" : "bg-white dark:bg-gray-700"}`}>Vídeos</button>
        </nav>
      </header>

      <main className="p-6 max-w-7xl mx-auto">
        {/* ARTIGOS */}
        {pagina === "artigos" && (
          <section>
            <h2 className="text-2xl font-semibold mb-4">📰 Artigos</h2>

            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {artigosPaginados.map((a) => (
                <div key={a.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow hover:shadow-lg transition overflow-hidden">
                  <img
                    src={a.imagem}
                    alt={a.titulo}
                    className="w-full h-44 object-cover cursor-pointer"
                    onClick={() => abrirLightbox(a.imagem)}
                  />
                  <div className="p-4">
                    <h3 className="font-bold text-lg">{a.titulo}</h3>
                    <p className="mt-2 text-sm opacity-80">{a.texto}</p>
                    <span className="mt-3 inline-block px-3 py-1 rounded-full text-xs bg-indigo-100 text-indigo-700 dark:bg-indigo-900/60 dark:text-indigo-200">{a.categoria}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Paginação */}
            <div className="mt-6 flex items-center gap-3 justify-center">
              <button
                onClick={() => setPaginaAtual((p) => Math.max(1, p - 1))}
                className="px-4 py-2 rounded-xl bg-white dark:bg-gray-700 shadow"
              >⬅ Anterior</button>
              <span>página {paginaAtual} de {totalPaginas}</span>
              <button
                onClick={() => setPaginaAtual((p) => Math.min(totalPaginas, p + 1))}
                className="px-4 py-2 rounded-xl bg-white dark:bg-gray-700 shadow"
              >Próxima ➡</button>
            </div>
          </section>
        )}

        {/* PODCASTS */}
        {pagina === "podcasts" && (
          <section>
            <h2 className="text-2xl font-semibold mb-4">🎧 Podcasts</h2>

            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {[
                { titulo: "Ferro", arquivo: "musicas/musica1.mp3" },
                { titulo: "Cálcio", arquivo: "musicas/musica2.mp3" },
                { titulo: "Magnésio", arquivo: "musicas/musica1.mp3" },
                { titulo: "Zinco", arquivo: "musicas/musica2.mp3" }
              ].map((m, i) => (
                <div key={i} className="bg-white dark:bg-gray-800 rounded-2xl shadow p-4">
                  <h3 className="font-semibold mb-2">{m.titulo}</h3>
                  <audio controls className="w-full">
                    <source src={m.arquivo} type="audio/mpeg" />
                  </audio>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* VIDEOS */}
        {pagina === "videos" && (
          <section>
            <h2 className="text-2xl font-semibold mb-4">🎬 Vídeos</h2>
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
              {[
                "videos/video1.mp4",
                "videos/video2.mp4"
              ].map((v, i) => (
                <div key={i} className="bg-white dark:bg-gray-800 rounded-2xl shadow p-4">
                  <video controls className="w-full rounded-xl">
                    <source src={v} type="video/mp4" />
                  </video>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="py-6 text-center opacity-80">
        Portal da Nutrição — Conteúdo educativo multimídia
      </footer>

      {/* LIGHTBOX */}
      {lightboxImg && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50"
          onClick={fecharLightbox}
        >
          <img src={lightboxImg} alt="Lightbox" className="max-h-[90vh] rounded-2xl shadow-lg" />
        </div>
      )}
    </div>
  );
}
