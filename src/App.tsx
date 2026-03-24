import './styles/theme.css'
import './styles/global.css'
import { Heading } from './components/Heading'
import { Container } from './components/Components'
import { Logo } from './components/Logo'
import { Menu } from './components/Menu'
import { CountDown } from './components/CountDown'
import { DefaultInput } from './components/DefaultInput'
import { Cycles } from './components/Cycles'
import {Button} from './components/DefaultButton'

export function App() {
  return (
    <>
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
        <form className="form" action=''>
          <div>
            <label htmlFor="">Task</label>
            <input id="" type="text" 
            placeholder='Digite Algo'/>
          </div>
          
        

          <div>
            <div className='formRow'>
            linha verde
            </div>
          </div>

          <div className='formRow'>
            <Cycles/>
          </div>
          
          <Container>
            <Button/>
          </Container>

          <div></div>
        </form>
      </Container>

      <Container>
        <Heading>Logo</Heading>
      </Container>

      <Container>
        <Heading>Menu</Heading>
      </Container>
    </>
  )
}