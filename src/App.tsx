import './styles/theme.css'
import './styles/global.css'
import { Heading } from './components/Heading'
import { Container } from './components/Components'
import { Logo } from './components/Logo'
import { Menu } from './components/Menu'
import { CountDown } from './components/CountDown'
import { DefaultInput } from './components/DefaultInput'
import { Cycles } from './components/Cycles'
import {DefaultButton} from './components/DefaultButton'
import { CirclePlay, CircleStop } from 'lucide-react'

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
          
          <div className="formRow"> 
            <DefaultButton icon = {<CirclePlay/>} color='green'/>
            <DefaultButton icon = {<CircleStop/>}color='red'/>
          </div>
          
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