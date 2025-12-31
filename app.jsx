import { useState } from "react";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("home");
  const [tab, setTab] = useState("artigos");

  const artigos = [
    { t: "Benefícios das frutas", c: "frutas" },
    { t: "Saúde intestinal", c: "saude" },
    { t: "Carnes e proteínas", c: "carnes" },
    { t: "Poder dos vegetais", c: "vegetais" },
  ];

  return (
    <>
      <header className="topo">
        <h1>⚡ NutriApp TACDRI</h1>

        <nav>
          {["home","registro","dieta","planejamento","tacdri","calc","login"]
            .map(p => (
            <button
              key={p}
              className={page === p ? "ativo" : ""}
              onClick={() => setPage(p)}
            >
              {p.toUpperCase()}
            </button>
          ))}
        </nav>
      </header>

      <main className="container">

        {/* HOME */}
        {page === "home" && (
          <section className="card">
            <h2>🎵📸 Portal da Nutrição</h2>

            <div className="top-controls">
              <input placeholder="Buscar artigos..." />
              <select>
                <option>Todas categorias</option>
                <option>Frutas</option>
                <option>Vegetais</option>
                <option>Carnes</option>
                <option>Saúde</option>
              </select>
              <button>🌙 Tema</button>
            </div>

            <div className="tabs">
              <button
                className={tab === "artigos" ? "ativo" : ""}
                onClick={() => setTab("artigos")}
              >
                Artigos
              </button>
              <button
                className={tab === "podcasts" ? "ativo" : ""}
                onClick={() => setTab("podcasts")}
              >
                Podcasts
              </button>
              <button
                className={tab === "videos" ? "ativo" : ""}
                onClick={() => setTab("videos")}
              >
                Vídeos
              </button>
            </div>

            {tab === "artigos" && (
              <div className="grid">
                {artigos.map(a => (
                  <div key={a.t} className="card">{a.t}</div>
                ))}
              </div>
            )}

            {tab === "podcasts" && (
              <div className="grid">
                <div className="card"><h4>Ferro</h4><audio controls /></div>
                <div className="card"><h4>Cálcio</h4><audio controls /></div>
                <div className="card"><h4>Magnésio</h4><audio controls /></div>
                <div className="card"><h4>Zinco</h4><audio controls /></div>
              </div>
            )}

            {tab === "videos" && (
              <div className="grid">
                <div className="card"><video controls /></div>
                <div className="card"><video controls /></div>
              </div>
            )}
          </section>
        )}

        {/* REGISTRO */}
        {page === "registro" && (
          <section className="card">
            <h2>📝 Registro Alimentar</h2>
            <input placeholder="Descreva a refeição" />
            <button>Salvar</button>
          </section>
        )}

        {/* DIETA */}
        {page === "dieta" && (
          <section className="card">
            <h2>🥗 Dieta</h2>
            <textarea placeholder="Seu plano alimentar" />
          </section>
        )}

        {/* PLANEJAMENTO */}
        {page === "planejamento" && (
          <section className="card">
            <h2>📅 Planejamento</h2>
            <input placeholder="Meta semanal" />
          </section>
        )}

        {/* TAC / DRI */}
        {page === "tacdri" && (
          <section className="card">
            <h2>📘 TAC / DRIs</h2>
            <p>Consulta de recomendações nutricionais.</p>
          </section>
        )}

        {/* CALCULADORAS */}
        {page === "calc" && (
          <section className="card">
            <h2>🧮 Calculadoras</h2>
            <p>Ferramentas nutricionais em breve.</p>
          </section>
        )}

        {/* LOGIN */}
        {page === "login" && (
          <section className="card">
            <h2>🔐 Login</h2>
            <input placeholder="Email" />
            <input type="password" placeholder="Senha" />
            <button>Entrar</button>
          </section>
        )}
      </main>

      <footer>© 2026 — NutriAppMikis TACDRI</footer>
    </>
  );
}
