import { Container } from "../Components";
import { Footer } from "../Footer";
import { Logo } from "../Logo";
import { Menu } from "../Menu";

type MainTemplatesProps = {children?: React.ReactNode};

export function MainTemplates({children}: MainTemplatesProps) {
  return (
    <>
      <Container>
        <Logo/>
      </Container>
      <Container>
        <Menu/>
      </Container>
      <Container>
        {children}
      </Container>
      <Container>
        <Footer/>
      </Container>
    </>
    
  )
}