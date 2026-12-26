import './navbar.css'
import { Container, Section } from '../primitives/container';
export function Navbar({secciones = []}) {
  return (
    <Container>
        <Section>
            <ul className="lista">
                {
                    secciones.map((titulo, i)=>{
                        return (
                            <li key={i} className="lista__item">{titulo}</li>
                        );
                    })
                }
            </ul>
        </Section>
    </Container>
  )
}
