import Header from '../Header/Header.jsx'
import Card from '../Card/Card.jsx'
import Lista from '../Lista/Lista.jsx'
import Footer from '../Footer/Footer.jsx'

const conceitos = ['JSX', 'Componentes funcionais', 'Props', 'Fragments', 'Keys']

function App() {
  return (
    <>
      <Header titulo="Minha Primeira Aplicação React" />

      <main>
        <section className="cards">
          <Card
            titulo="JSX"
            descricao="Sintaxe que permite escrever a interface dentro do JavaScript."
          />
          <Card
            titulo="Componentes"
            descricao="Funções que retornam partes reutilizáveis da interface."
          />
          <Card
            titulo="Props"
            descricao="Dados que o componente pai envia para o componente filho."
          />
        </section>

        <h2>O que foi praticado</h2>
        <Lista itens={conceitos} />
      </main>

      <Footer texto="Atividade de introdução ao React com Vite" />
    </>
  )
}

export default App
