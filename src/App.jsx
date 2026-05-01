import Header from './components/Header'
import './index.css'

export default function App() {
  return (
    <>
      <Header />

      <main>
        <section className="sobre">
          <h2>Sobre mim</h2>
          <p>
            Sou estudante de Análise e Desenvolvimento de Sistemas, apaixonada por tecnologia e aprendizado contínuo com foco em Back-end e Front-end!
            Tenho conhecimento em Java, Python, SQL, HTML e CSS,
            e estou construindo minha base como desenvolvedora através de projetos práticos.
          </p>
        </section>

        <section className="habilidades">
          <h2>Conhecimentos</h2>
          <div className="cards">
            <div className="card"><i className="fa-brands fa-java"></i> Java</div>
            <div className="card"><i className="fa-brands fa-python"></i> Python</div>
            <div className="card"><i className="fa-solid fa-database"></i> SQL</div>
            <div className="card"><i className="fa-solid fa-screwdriver-wrench"></i> Suporte técnico</div>
            <div className="card"><i className="fa-brands fa-html5"></i> HTML</div>
            <div className="card"><i className="fa-brands fa-css3-alt"></i> CSS</div>
          </div>
        </section>

        <section className="projetos">
          <h2>Projetos</h2>

          <div className="projeto">
            <h3>Gerenciador de Estoque</h3>
            <p>
              Esse projeto foi feito para uma casa de material de construção, podendo ser usado em outras lojas também.
              Para o software ser feito, foi utilizado a linguagem Java, a API JDBC e o gerenciador de banco de dados MySQL!
            </p>
            <div>
              <a href="https://github.com/thaysajava/Gerenciador-de-Estoque" target="_blank" rel="noreferrer">
                <i className="fa-solid fa-eye" style={{ color: '#75b39b' }}></i>
              </a>
            </div>
          </div>

          <div className="projeto">
            <h3>Automação de tarefa manual usando Python</h3>
            <p>
              Esse projeto foi feito para automatizar tarefas repetitivas em uma empresa, aumentando a produtividade e reduzindo erros.
              Foi utilizado Python e a biblioteca pyautogui!
            </p>
            <div>
              <a href="https://github.com/thaysajava/Automa-o-em-python-de-tarefa-manual" target="_blank" rel="noreferrer">
                <i className="fa-solid fa-eye" style={{ color: '#75b39b' }}></i>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <p>por Thaysa Marques</p>
      </footer>
    </>
  )
}
