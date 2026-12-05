import Header from '../Header/Header.jsx'
import Card from '../Card/Card.jsx'
import Lista from '../Lista/Lista.jsx'
import Footer from '../Footer/Footer.jsx'
import Button from '../Button/Button.jsx'
import Badge from '../Badge/Badge.jsx'
import Input from '../Input/Input.jsx'
import Alert from '../Alert/Alert.jsx'

const conceitos = ['JSX', 'Componentes funcionais', 'Props', 'Fragments', 'Keys']

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-slate-800">
      <Header titulo="Biblioteca de Componentes UI" />

      <main className="mx-auto w-full max-w-4xl flex-1 space-y-8 px-4 py-8">
        <section className="grid gap-4 sm:grid-cols-3">
          <Card titulo="JSX" descricao="Interface escrita dentro do JavaScript.">
            <Badge variant="info">Sintaxe</Badge>
          </Card>
          <Card titulo="Componentes" descricao="Partes reutilizáveis da interface.">
            <Badge variant="success">Reuso</Badge>
          </Card>
          <Card titulo="Props" descricao="Dados enviados do pai para o filho.">
            <Badge variant="warning">Dados</Badge>
          </Card>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold">Botões</h2>
          <div className="flex flex-wrap gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold">Campos</h2>
          <Input label="Nome" placeholder="Digite seu nome" />
          <Input label="E-mail (exemplo de erro)" variant="error" type="email" placeholder="voce@exemplo.com" />
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold">Alertas</h2>
          <Alert variant="success">Operação realizada com sucesso.</Alert>
          <Alert variant="error">Não foi possível concluir a operação.</Alert>
          <Alert variant="warning">Atenção: revise os dados antes de continuar.</Alert>
        </section>

        <section>
          <h2 className="text-xl font-bold">O que foi praticado</h2>
          <Lista itens={conceitos} />
        </section>
      </main>

      <Footer texto="Atividade de React com Tailwind CSS" />
    </div>
  )
}

export default App
