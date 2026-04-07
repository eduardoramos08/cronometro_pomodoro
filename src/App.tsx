import { useState } from 'react'
import './styles/theme.css'
import './styles/global.css'
import { Heading } from './components/Heading'
import { Container } from './components/Components'
import { Logo } from './components/Logo'
import { Menu } from './components/Menu'
import { CountDown } from './components/CountDown'
import { Cycles } from './components/Cycles'
import { DefaultButton } from './components/DefaultButton'
import { CirclePlay, CircleStop } from 'lucide-react'
import { Footer } from './components/Footer'
import { DefaultInput } from './components/DefaultInput'
import { MainTemplates } from './components/MainTemplates'

export function App() {
  const [numero, setNumero] = useState(0);

  function handleClick() {
    setNumero(prevState => prevState + 1);
  }

  return (
    <>
      <Heading>
        <MainTemplates/>
      </Heading>

      <Heading>
        Número: <span id='numero'>{numero}</span>
      </Heading>

      <button onClick={handleClick}>
        Aumentar Número
      </button>

      <Container>
        <Logo/>
      </Container>

      <Container>
        <Menu/>
      </Container>

      <Container>
        <CountDown/>
      </Container>

      <Container>
        <form className='form' action="">
          <div className='formRow'>
            <DefaultInput id='meuInput' type='text' labelText={numero.toString()} placeholder=''/>
            
          </div>
        </form>
      </Container>
      
      <Container>
        <form className="form">
          

          <div className='formRow'>
            linha verde
          </div>

          <div className='formRow'>
            <Cycles/>
          </div>
          
          <div className="formRow"> 
            <DefaultButton icon={<CirclePlay/>} color='green'/>
            <DefaultButton icon={<CircleStop/>} color='red'/>
          </div>
        </form>
      </Container>

      <Container>
        <Footer/>
      </Container>
    </>
  )
}